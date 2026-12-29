import {
  getSceneIllustration,
  getUnitSpritePath,
  SPRITE_ART,
} from './artAssets';
import { EVERYDAY_SCENES } from './data/everydayScenes';
import { ALL_SCENARIOS } from './data/scenarios';
import { SoundEffects } from './audio';
import {
  bindAutoSave,
  computeWatcherRank,
  createDefaultSave,
  getUnlearnedCategories,
  loadSaveData,
  persistSaveData,
  selectMissionScenarios,
} from './storage';
import { findRoadPath, LANDMARKS } from './townData';
import { TownRenderer } from './townRenderer';
import {
  ActiveDecoy,
  ActiveIncident,
  ALL_CATEGORIES,
  ALL_SEASONS,
  ALL_TIMES_OF_DAY,
  CATEGORY_LABELS,
  DispatchVehicle,
  EmergencyNumber,
  EnvironmentState,
  formatEnvironmentBadge,
  InvestigationStep,
  SaveData,
  ScreenState,
  Season,
  TimeOfDay,
  Weather,
} from './types';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class MachiSafetyGame {
  private canvas: HTMLCanvasElement;
  private renderer: TownRenderer;
  private sfx: SoundEffects;
  private save: SaveData = createDefaultSave();
  private unsubscribeAutoSave: (() => void) | null = null;

  private screen: ScreenState = 'title';
  private paused = false;
  private rafId = 0;
  private lastTs = 0;

  // Season, Time-of-day & Weather state
  private currentEnv: EnvironmentState = {
    season: 'spring',
    timeOfDay: 'day',
    weather: 'sunny',
  };
  private selectedSeasonPref: Season | 'auto' = 'auto';
  private selectedTimePref: TimeOfDay | 'auto' = 'auto';
  private selectedWeatherPref: Weather | 'auto' = 'auto';
  private lastMissionEnvKey = '';

  // Mission runtime state
  private incidents: ActiveIncident[] = [];
  private decoys: ActiveDecoy[] = [];
  private dispatches: DispatchVehicle[] = [];
  private activeIncidentIndex = -1;
  private activeDecoyIndex = -1;
  private step: InvestigationStep = 'none';
  private recentScenarioIds = new Set<string>();

  // Per-mission stats
  private missionFound = 0;
  private missionFoundTitles: string[] = [];
  private missionSafeTitles: string[] = [];
  private missionCorrectReports = 0;
  private missionSafeActions = 0;
  private score = 0;

  // Shuffled options for current investigation
  private currentReportOptions: ActiveIncident['scenario']['reportOptions'] = [];
  private selectedReportIds = new Set<string>();
  private currentActionOptions: ActiveIncident['scenario']['actionOptions'] = [];
  private feedbackMsg = '';
  private feedbackKind: 'info' | 'warn' | 'good' = 'info';

  // Pointer interaction state
  private pointerDown = false;
  private pointerMoved = false;
  private pointerStartX = 0;
  private pointerStartY = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;

  // DOM references
  private titleOverlay: HTMLElement;
  private hudBar: HTMLElement;
  private zoomBar: HTMLElement;
  private envPill: HTMLElement;
  private missionPillText: HTMLElement;
  private titleRankBadge: HTMLElement;
  private muteButtons: HTMLButtonElement[];
  private panelSlot: HTMLElement;
  private modalSlot: HTMLElement;
  private dispatchBanner: HTMLElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new TownRenderer(canvas);
    this.sfx = new SoundEffects(false);

    this.titleOverlay = this.mustGet('title-overlay');
    this.hudBar = this.mustGet('hud-bar');
    this.zoomBar = this.mustGet('zoom-bar');
    this.envPill = this.mustGet('env-pill');
    this.missionPillText = this.mustGet('mission-pill-text');
    this.titleRankBadge = this.mustGet('title-rank-badge');
    this.panelSlot = this.mustGet('panel-slot');
    this.modalSlot = this.mustGet('modal-slot');
    this.dispatchBanner = this.mustGet('dispatch-banner');
    this.muteButtons = Array.from(
      document.querySelectorAll<HTMLButtonElement>('[data-action="toggle-mute"]'),
    );

    this.bindUIEvents();
    this.bindCanvasEvents();
    this.applyEnvironment(this.currentEnv);
    this.registerWindowHandle();
  }

  public async init(): Promise<void> {
    this.save = await loadSaveData();
    this.sfx.setMuted(this.save.muted);
    this.updateMuteButtons();
    this.updateTitleRank();
    this.unsubscribeAutoSave = bindAutoSave(() => this.save);

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    this.handleResize();

    this.lastTs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  public destroy(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    if (this.unsubscribeAutoSave) {
      this.unsubscribeAutoSave();
      this.unsubscribeAutoSave = null;
    }
  }

  private mustGet(id: string): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing DOM element #${id}`);
    return el;
  }

  private handleResize = (): void => {
    this.renderer.resize(window.innerWidth, window.innerHeight);
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (
      (e.key === 'Enter' || e.key === ' ') &&
      this.screen === 'title' &&
      this.modalSlot.classList.contains('hidden')
    ) {
      e.preventDefault();
      this.sfx.unlock();
      this.sfx.play('tap');
      this.startMission();
      return;
    }
    if (e.key === 'Escape') {
      if (!this.modalSlot.classList.contains('hidden')) {
        this.closeModal();
      } else if (this.step !== 'none' && this.step !== 'dispatching') {
        this.closeInvestigation();
      }
    } else if (e.key === '+' || e.key === '=') {
      if (this.screen === 'playing') this.renderer.zoomBy(1.25);
    } else if (e.key === '-') {
      if (this.screen === 'playing') this.renderer.zoomBy(0.8);
    } else if (e.key === '0') {
      if (this.screen === 'playing') this.renderer.resetCamera();
    }
  };

  private bindUIEvents(): void {
    const startBtn = this.mustGet('btn-start-mission');
    startBtn.addEventListener('click', () => {
      this.sfx.unlock();
      this.sfx.play('tap');
      this.startMission();
    });

    document.querySelectorAll('[data-action="open-records"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sfx.unlock();
        this.sfx.play('tap');
        this.openRecordsModal();
      });
    });

    this.muteButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sfx.unlock();
        const muted = this.sfx.toggleMute();
        this.save.muted = muted;
        void persistSaveData(this.save);
        this.updateMuteButtons();
        if (!muted) this.sfx.play('tap');
      });
    });

    this.mustGet('btn-exit-mission').addEventListener('click', () => {
      this.sfx.play('tap');
      this.returnToTitle();
    });

    this.mustGet('btn-zoom-in').addEventListener('click', () => {
      this.sfx.play('zoom');
      this.renderer.zoomBy(1.32);
    });

    this.mustGet('btn-zoom-out').addEventListener('click', () => {
      this.sfx.play('zoom');
      this.renderer.zoomBy(0.76);
    });

    this.mustGet('btn-reset-view').addEventListener('click', () => {
      this.sfx.play('tap');
      this.renderer.resetCamera();
    });

    this.mustGet('btn-hint').addEventListener('click', () => {
      this.sfx.play('tap');
      this.triggerHint();
    });

    // Optional title-screen season/time/weather preview & selection chips
    document.querySelectorAll<HTMLButtonElement>('[data-season-pref]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.seasonPref as Season | 'auto' | undefined;
        if (!val) return;
        this.sfx.unlock();
        this.sfx.play('tap');
        this.selectedSeasonPref = val;
        document
          .querySelectorAll<HTMLButtonElement>('[data-season-pref]')
          .forEach((b) => b.classList.toggle('active', b === btn));
        // Live preview on the miniature town canvas behind the title card
        this.applyEnvironment({
          season: val === 'auto' ? 'spring' : val,
          timeOfDay:
            this.selectedTimePref === 'auto'
              ? this.currentEnv.timeOfDay
              : this.selectedTimePref,
          weather:
            this.selectedWeatherPref === 'auto'
              ? this.currentEnv.weather
              : this.selectedWeatherPref,
        });
      });
    });

    document.querySelectorAll<HTMLButtonElement>('[data-time-pref]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.timePref as TimeOfDay | 'auto' | undefined;
        if (!val) return;
        this.sfx.unlock();
        this.sfx.play('tap');
        this.selectedTimePref = val;
        document
          .querySelectorAll<HTMLButtonElement>('[data-time-pref]')
          .forEach((b) => b.classList.toggle('active', b === btn));
        // Live preview on the miniature town canvas behind the title card
        this.applyEnvironment({
          season:
            this.selectedSeasonPref === 'auto'
              ? this.currentEnv.season
              : this.selectedSeasonPref,
          timeOfDay: val === 'auto' ? 'day' : val,
          weather:
            this.selectedWeatherPref === 'auto'
              ? this.currentEnv.weather
              : this.selectedWeatherPref,
        });
      });
    });

    document.querySelectorAll<HTMLButtonElement>('[data-weather-pref]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.weatherPref as Weather | 'auto' | undefined;
        if (!val) return;
        this.sfx.unlock();
        this.sfx.play('tap');
        this.selectedWeatherPref = val;
        document
          .querySelectorAll<HTMLButtonElement>('[data-weather-pref]')
          .forEach((b) => b.classList.toggle('active', b === btn));
        this.applyEnvironment({
          season:
            this.selectedSeasonPref === 'auto'
              ? this.currentEnv.season
              : this.selectedSeasonPref,
          timeOfDay:
            this.selectedTimePref === 'auto'
              ? this.currentEnv.timeOfDay
              : this.selectedTimePref,
          weather: val === 'auto' ? 'sunny' : val,
        });
      });
    });
  }

  private pickMissionEnvironment(): EnvironmentState {
    const pickRandomSeason = (): Season =>
      ALL_SEASONS[Math.floor(Math.random() * ALL_SEASONS.length)];
    const pickRandomTime = (): TimeOfDay =>
      ALL_TIMES_OF_DAY[Math.floor(Math.random() * ALL_TIMES_OF_DAY.length)];
    const pickRandomWeather = (): Weather =>
      Math.random() < 0.36 ? 'rainy' : 'sunny';

    const allFixed =
      this.selectedSeasonPref !== 'auto' &&
      this.selectedTimePref !== 'auto' &&
      this.selectedWeatherPref !== 'auto';

    for (let attempt = 0; attempt < 8; attempt++) {
      const season =
        this.selectedSeasonPref === 'auto'
          ? pickRandomSeason()
          : this.selectedSeasonPref;
      const timeOfDay =
        this.selectedTimePref === 'auto'
          ? pickRandomTime()
          : this.selectedTimePref;
      const weather =
        this.selectedWeatherPref === 'auto'
          ? pickRandomWeather()
          : this.selectedWeatherPref;
      const key = `${season}:${timeOfDay}:${weather}`;
      if (key !== this.lastMissionEnvKey || allFixed) {
        this.lastMissionEnvKey = key;
        return { season, timeOfDay, weather };
      }
    }
    const fallback: EnvironmentState = {
      season:
        this.selectedSeasonPref === 'auto' ? 'summer' : this.selectedSeasonPref,
      timeOfDay:
        this.selectedTimePref === 'auto' ? 'evening' : this.selectedTimePref,
      weather:
        this.selectedWeatherPref === 'auto' ? 'sunny' : this.selectedWeatherPref,
    };
    this.lastMissionEnvKey = `${fallback.season}:${fallback.timeOfDay}:${fallback.weather}`;
    return fallback;
  }

  private applyEnvironment(env: EnvironmentState): void {
    this.currentEnv = { ...env };
    this.renderer.setEnvironment(env.timeOfDay, env.weather, env.season);
    this.envPill.textContent = formatEnvironmentBadge(env);
    this.envPill.className = `env-pill env-${env.timeOfDay}`;
    this.syncWindowState();
  }

  private bindCanvasEvents(): void {
    this.canvas.addEventListener('pointerdown', (e) => {
      this.sfx.unlock();
      if (this.screen !== 'playing') return;
      if (this.step === 'dispatching') return;
      this.pointerDown = true;
      this.pointerMoved = false;
      this.pointerStartX = e.clientX;
      this.pointerStartY = e.clientY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.canvas.setPointerCapture(e.pointerId);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.pointerDown || this.screen !== 'playing') return;
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      const totalDist = Math.hypot(
        e.clientX - this.pointerStartX,
        e.clientY - this.pointerStartY,
      );
      if (totalDist > 10) {
        this.pointerMoved = true;
        this.renderer.panByScreenDelta(dx, dy);
      }
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
    });

    const onPointerEnd = (e: PointerEvent) => {
      if (!this.pointerDown) return;
      this.pointerDown = false;
      if (this.canvas.hasPointerCapture(e.pointerId)) {
        this.canvas.releasePointerCapture(e.pointerId);
      }
      if (!this.pointerMoved && this.screen === 'playing') {
        this.handleTownTap(e.clientX, e.clientY);
      }
    };
    this.canvas.addEventListener('pointerup', onPointerEnd);
    this.canvas.addEventListener('pointercancel', onPointerEnd);

    this.canvas.addEventListener(
      'wheel',
      (e) => {
        if (this.screen !== 'playing') return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.15 : 0.87;
        this.renderer.zoomBy(factor);
      },
      { passive: false },
    );
  }

  private handleTownTap(clientX: number, clientY: number): void {
    if (this.step !== 'none') return;

    const world = this.renderer.screenToWorld(clientX, clientY);

    // Check if player tapped near an active incident
    const hitRadius = this.renderer.getZoomRatio() < 1.35 ? 64 : 52;
    let closestIdx = -1;
    let closestDist = Infinity;
    this.incidents.forEach((inc, idx) => {
      if (inc.status !== 'active') return;
      const d = Math.hypot(inc.x - world.x, inc.y - world.y);
      if (d <= hitRadius && d < closestDist) {
        closestDist = d;
        closestIdx = idx;
      }
    });

    if (closestIdx >= 0) {
      const inc = this.incidents[closestIdx];
      this.renderer.spawnTapRipple(inc.x, inc.y, true);
      this.openInvestigation(closestIdx);
      return;
    }

    // Check if player tapped near an everyday decoy scene (紛らわしい日常の風景)
    let closestDecoyIdx = -1;
    let closestDecoyDist = Infinity;
    this.decoys.forEach((decoy, idx) => {
      if (decoy.checked) return;
      const d = Math.hypot(decoy.x - world.x, decoy.y - world.y);
      if (d <= hitRadius && d < closestDecoyDist) {
        closestDecoyDist = d;
        closestDecoyIdx = idx;
      }
    });

    if (closestDecoyIdx >= 0) {
      const decoy = this.decoys[closestDecoyIdx];
      this.renderer.spawnTapRipple(decoy.x, decoy.y, true);
      this.openDecoyCheck(closestDecoyIdx);
      return;
    }

    // Otherwise smoothly zoom & pan into the tapped area for closer observation
    this.sfx.play('zoom');
    this.renderer.spawnTapRipple(world.x, world.y, false);
    const nextZoom = Math.min(2.35, Math.max(1.85, this.renderer.getZoomRatio() + 0.55));
    this.renderer.focusOn(world.x, world.y, nextZoom, false);
  }

  public startMission(): void {
    this.closeModal();
    this.screen = 'playing';
    this.step = 'none';
    this.activeIncidentIndex = -1;
    this.activeDecoyIndex = -1;
    this.dispatches = [];
    this.missionFound = 0;
    this.missionFoundTitles = [];
    this.missionSafeTitles = [];
    this.missionCorrectReports = 0;
    this.missionSafeActions = 0;

    // Pick time-of-day and weather for this patrol mission
    const missionEnv = this.pickMissionEnvironment();
    this.applyEnvironment(missionEnv);

    const chosen = selectMissionScenarios(
      ALL_SCENARIOS,
      this.save,
      this.recentScenarioIds,
      missionEnv,
    );
    const usedLocations = new Set<string>();
    this.incidents = chosen.map((scenario) => {
      const lm = LANDMARKS[scenario.locationId];
      const spot = lm.spots[Math.floor(Math.random() * lm.spots.length)];
      usedLocations.add(scenario.locationId);
      this.recentScenarioIds.add(scenario.id);
      if (this.recentScenarioIds.size > 18) {
        const first = this.recentScenarioIds.values().next().value;
        if (first) this.recentScenarioIds.delete(first);
      }
      return {
        scenario,
        x: spot.x,
        y: spot.y,
        status: 'active',
        hadNumberMistake: false,
        hadReportMistake: false,
        hadActionMistake: false,
        resolvedAt: 0,
      };
    });

    // Place 1-2 everyday decoy scenes in unused landmarks, prioritizing ones matching current season/time/weather
    const decoyCount = this.save.missionsCleared === 0 ? 1 : 2;
    const eligibleDecoys = EVERYDAY_SCENES.filter((s) => {
      if (usedLocations.has(s.locationId)) return false;
      if (s.onlySeasons && !s.onlySeasons.includes(missionEnv.season)) return false;
      if (s.onlyTimes && !s.onlyTimes.includes(missionEnv.timeOfDay)) return false;
      if (s.onlyWeathers && !s.onlyWeathers.includes(missionEnv.weather)) return false;
      return true;
    });
    const seasonalDecoys = shuffle(
      eligibleDecoys.filter((s) => Boolean(s.onlySeasons)),
    );
    const matchedDecoys = shuffle(
      eligibleDecoys.filter(
        (s) => !s.onlySeasons && Boolean(s.onlyTimes || s.onlyWeathers),
      ),
    );
    const generalDecoys = shuffle(
      eligibleDecoys.filter(
        (s) => !s.onlySeasons && !s.onlyTimes && !s.onlyWeathers,
      ),
    );
    const decoyPool = [...seasonalDecoys, ...matchedDecoys, ...generalDecoys];

    this.decoys = [];
    const usedDecoyLocations = new Set<string>();
    for (const scene of decoyPool) {
      if (this.decoys.length >= decoyCount) break;
      if (usedDecoyLocations.has(scene.locationId)) continue;
      const lm = LANDMARKS[scene.locationId];
      const spot = lm.spots[Math.floor(Math.random() * lm.spots.length)];
      usedDecoyLocations.add(scene.locationId);
      this.decoys.push({
        scene,
        x: spot.x,
        y: spot.y,
        checked: false,
      });
    }

    this.titleOverlay.classList.add('hidden');
    this.hudBar.classList.remove('hidden');
    this.zoomBar.classList.remove('hidden');
    this.dispatchBanner.classList.add('hidden');
    this.panelSlot.innerHTML = '';
    this.panelSlot.classList.add('hidden');

    this.renderer.resetCamera(false);
    this.updateMissionPill();
    this.syncWindowState();
  }

  private returnToTitle(): void {
    this.screen = 'title';
    this.step = 'none';
    this.activeIncidentIndex = -1;
    this.activeDecoyIndex = -1;
    this.incidents = [];
    this.decoys = [];
    this.dispatches = [];

    this.titleOverlay.classList.remove('hidden');
    this.hudBar.classList.add('hidden');
    this.zoomBar.classList.add('hidden');
    this.dispatchBanner.classList.add('hidden');
    this.panelSlot.innerHTML = '';
    this.panelSlot.classList.add('hidden');
    this.closeModal();

    this.updateTitleRank();
    this.renderer.resetCamera(false);
    this.syncWindowState();
  }

  private triggerHint(): void {
    const active = this.incidents.find((i) => i.status === 'active');
    if (!active) return;
    this.renderer.showHintRing(active.x, active.y);
    // Gently pan toward the region if zoomed in elsewhere
    if (this.renderer.getZoomRatio() > 1.35) {
      this.renderer.focusOn(active.x, active.y, 1.45, false);
    }
  }

  private updateMissionPill(): void {
    const remaining = this.incidents.filter((i) => i.status !== 'resolved').length;
    const total = this.incidents.length;
    if (remaining > 0) {
      this.missionPillText.textContent = `拡大して観察しよう！ のこり確認：${remaining} / ${total}`;
    } else {
      this.missionPillText.textContent = `すべての確認が完了しました！`;
    }
  }

  private updateMuteButtons(): void {
    const muted = this.sfx.isMuted();
    this.muteButtons.forEach((btn) => {
      btn.textContent = muted ? '🔇 消音' : '🔊 音あり';
      btn.setAttribute('aria-pressed', String(muted));
    });
  }

  private updateTitleRank(): void {
    const info = computeWatcherRank(this.save);
    this.titleRankBadge.textContent = `${info.badge} ${info.rank}`;
  }

  public openInvestigation(index: number): void {
    const inc = this.incidents[index];
    if (!inc || inc.status === 'resolved') return;

    this.sfx.play('discover');
    this.activeDecoyIndex = -1;
    this.activeIncidentIndex = index;
    inc.status = 'investigating';
    this.step = 'choose_number';
    this.feedbackMsg = '';
    this.feedbackKind = 'info';

    this.currentReportOptions = shuffle(inc.scenario.reportOptions);
    this.selectedReportIds.clear();
    this.currentActionOptions = shuffle(inc.scenario.actionOptions);

    this.renderer.focusOn(inc.x, inc.y, 2.35, true);
    this.renderInvestigationCard();
    this.syncWindowState();
  }

  public openDecoyCheck(index: number): void {
    const decoy = this.decoys[index];
    if (!decoy || decoy.checked) return;

    this.sfx.play('discover');
    this.activeIncidentIndex = -1;
    this.activeDecoyIndex = index;
    this.step = 'decoy_check';
    this.feedbackMsg = '';
    this.feedbackKind = 'info';

    this.renderer.focusOn(decoy.x, decoy.y, 2.35, true);
    this.renderInvestigationCard();
    this.syncWindowState();
  }

  private closeInvestigation(): void {
    const inc = this.incidents[this.activeIncidentIndex];
    if (inc && inc.status === 'investigating') {
      inc.status = 'active';
    }
    this.activeIncidentIndex = -1;
    this.activeDecoyIndex = -1;
    this.step = 'none';
    this.panelSlot.innerHTML = '';
    this.panelSlot.classList.add('hidden');
    this.syncWindowState();
  }

  private renderCallButtonsHtml(): string {
    return `
      <div class="call-btn-row">
        <button class="btn-call btn-110" id="btn-call-110" type="button">
          <div class="call-art-row">
            <img class="call-art-img" src="${SPRITE_ART.unitPolice}" alt="パトカー">
          </div>
          <span class="call-num">110番</span>
          <span class="call-sub">警察（事件・防犯・交通）</span>
        </button>
        <button class="btn-call btn-119" id="btn-call-119" type="button">
          <div class="call-art-row">
            <img class="call-art-img" src="${SPRITE_ART.unitFire}" alt="消防車">
            <img class="call-art-img" src="${SPRITE_ART.unitAmbulance}" alt="救急車">
          </div>
          <span class="call-num">119番</span>
          <span class="call-sub">消防・救急（火事・急病・救助）</span>
        </button>
        <button class="btn-call btn-none" id="btn-call-none" type="button">
          <img class="call-art-img" src="${SPRITE_ART.iconSafeCheck}" alt="安全な日常の確認">
          <span class="btn-none-text">
            <span class="call-num">通報しない（様子見・安全な日常）</span>
            <span class="call-sub">緊急ではない・安全な日常の風景</span>
          </span>
        </button>
      </div>
    `;
  }

  private getSceneEnvClass(): string {
    const classes: string[] = [];
    if (this.currentEnv.timeOfDay === 'evening') classes.push('env-evening');
    else if (this.currentEnv.timeOfDay === 'night') classes.push('env-night');
    if (this.currentEnv.weather === 'rainy') classes.push('env-rainy');
    return classes.join(' ');
  }

  private renderInvestigationCard(): void {
    const envCls = this.getSceneEnvClass();

    // Handle everyday decoy inspection cards
    if (this.step === 'decoy_check' || this.step === 'decoy_resolved') {
      const decoy = this.decoys[this.activeDecoyIndex];
      if (!decoy) return;
      const sc = decoy.scene;
      const artSrc = getSceneIllustration(sc.visualType);
      this.panelSlot.classList.remove('hidden');

      if (this.step === 'decoy_check') {
        this.panelSlot.innerHTML = `
          <div class="inv-card" role="dialog" aria-label="街の様子の確認">
            <div class="scene-visual-wrap ${envCls}">
              <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
              <div class="scene-overlay-top">
                <span class="pill-cat">🔍 観察チェック</span>
                <span class="pill-loc">📍 ${sc.locationName}</span>
                <button class="btn-close-sm" id="btn-inv-close" type="button" aria-label="閉じる">✕</button>
              </div>
              <div class="scene-caption-bar">${sc.title}</div>
            </div>
            <p class="inv-desc">${sc.sceneDesc}</p>
            <div class="inv-question">絵をよく見て考えよう！通報は必要かな？</div>
            ${this.renderFeedbackBox()}
            ${this.renderCallButtonsHtml()}
          </div>
        `;

        this.panelSlot
          .querySelector('#btn-inv-close')
          ?.addEventListener('click', () => {
            this.sfx.play('tap');
            this.closeInvestigation();
          });
        this.panelSlot
          .querySelector('#btn-call-110')
          ?.addEventListener('click', () => this.handleDecoyChoice('110'));
        this.panelSlot
          .querySelector('#btn-call-119')
          ?.addEventListener('click', () => this.handleDecoyChoice('119'));
        this.panelSlot
          .querySelector('#btn-call-none')
          ?.addEventListener('click', () => this.handleDecoyChoice('none'));
        return;
      }

      // decoy_resolved
      this.panelSlot.innerHTML = `
        <div class="inv-card inv-resolved" role="dialog" aria-label="観察チェック完了">
          <div class="scene-visual-wrap compact ${envCls}">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">✓ 安心確認！</span>
              <span class="pill-loc">📍 ${sc.locationName}</span>
            </div>
          </div>
          <div class="resolved-hero-row">
            <img class="resolved-unit-img" src="${SPRITE_ART.iconSafeCheck}" alt="安心確認">
            <h2 class="inv-title">${sc.safeFeedback}</h2>
          </div>
          <div class="explain-box">
            <div class="explain-label">観察のポイント</div>
            <p class="explain-text">${sc.explanation}</p>
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-decoy-done">街の見回りを続ける</button>
        </div>
      `;

      this.panelSlot
        .querySelector('#btn-decoy-done')
        ?.addEventListener('click', () => {
          this.sfx.play('tap');
          this.closeInvestigation();
          this.renderer.resetCamera(false);
        });
      return;
    }

    const inc = this.incidents[this.activeIncidentIndex];
    if (!inc) return;
    const sc = inc.scenario;
    const artSrc = getSceneIllustration(sc.visualType, sc.category);

    this.panelSlot.classList.remove('hidden');

    if (this.step === 'choose_number') {
      this.panelSlot.innerHTML = `
        <div class="inv-card" role="dialog" aria-label="状況の確認と通報判断">
          <div class="scene-visual-wrap ${envCls}">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-cat">${CATEGORY_LABELS[sc.category]}</span>
              <span class="pill-diff">${sc.difficulty}</span>
              <span class="pill-loc">📍 ${sc.locationName}</span>
              <button class="btn-close-sm" id="btn-inv-close" type="button" aria-label="閉じる">✕</button>
            </div>
            <div class="scene-caption-bar">${sc.title}</div>
          </div>
          <p class="inv-desc">${sc.sceneDesc}</p>
          <div class="inv-question">絵をよく見て考えよう！どこに通報する？</div>
          ${this.renderFeedbackBox()}
          ${this.renderCallButtonsHtml()}
        </div>
      `;

      this.panelSlot
        .querySelector('#btn-inv-close')
        ?.addEventListener('click', () => {
          this.sfx.play('tap');
          this.closeInvestigation();
        });
      this.panelSlot
        .querySelector('#btn-call-110')
        ?.addEventListener('click', () => this.handleChooseNumber('110'));
      this.panelSlot
        .querySelector('#btn-call-119')
        ?.addEventListener('click', () => this.handleChooseNumber('119'));
      this.panelSlot
        .querySelector('#btn-call-none')
        ?.addEventListener('click', () => this.handleChooseNumber('none'));
      return;
    }

    if (this.step === 'report_info') {
      const numLabel = sc.correctNumber === '110' ? '110番（警察）' : '119番（消防・救急）';
      const optionsHtml = this.currentReportOptions
        .map((opt) => {
          const checked = this.selectedReportIds.has(opt.id);
          return `
            <button type="button" class="report-opt ${checked ? 'selected' : ''}" data-opt-id="${opt.id}" aria-pressed="${checked}">
              <span class="check-box">${checked ? '✓' : ''}</span>
              <span class="opt-text">${opt.label}</span>
            </button>
          `;
        })
        .join('');

      this.panelSlot.innerHTML = `
        <div class="inv-card" role="dialog" aria-label="模擬通報">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-num ${sc.correctNumber === '110' ? 'p110' : 'p119'}">📞 ${numLabel}</span>
              <span class="pill-loc">📍 ${sc.locationName}</span>
            </div>
            <div class="scene-caption-bar">${sc.title}</div>
          </div>
          <h2 class="inv-title">必要な情報をすべて選ぼう！</h2>
          <p class="inv-sub">「何が・どこで・けが人/状況・自分の名前や連絡先」を伝えよう（複数選択）</p>
          ${this.renderFeedbackBox()}
          <div class="report-list">${optionsHtml}</div>
          <button type="button" class="btn-primary btn-full" id="btn-submit-report">この内容で通報する</button>
        </div>
      `;

      this.panelSlot.querySelectorAll<HTMLButtonElement>('.report-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.optId;
          if (!id) return;
          this.sfx.play('tap');
          if (this.selectedReportIds.has(id)) {
            this.selectedReportIds.delete(id);
          } else {
            this.selectedReportIds.add(id);
          }
          this.feedbackMsg = '';
          this.renderInvestigationCard();
        });
      });

      this.panelSlot
        .querySelector('#btn-submit-report')
        ?.addEventListener('click', () => this.handleSubmitReport());
      return;
    }

    if (this.step === 'choose_action') {
      const actionsHtml = this.currentActionOptions
        .map(
          (opt) => `
          <button type="button" class="action-opt" data-act-id="${opt.id}">
            ${opt.label}
          </button>
        `,
        )
        .join('');

      const badgeText =
        sc.correctNumber === 'none' ? '✓ 通報不要を見抜いた！' : '✓ 通報完了！';

      this.panelSlot.innerHTML = `
        <div class="inv-card" role="dialog" aria-label="自分の安全行動を選択">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">${badgeText}</span>
              <span class="pill-loc">📍 ${sc.locationName}</span>
            </div>
            <div class="scene-caption-bar">${sc.title}</div>
          </div>
          <h2 class="inv-title">つぎに、自分はどう行動する？</h2>
          <p class="inv-sub">絵の状況を見て、いちばん安全な行動を選ぼう！</p>
          ${this.renderFeedbackBox()}
          <div class="action-list">${actionsHtml}</div>
        </div>
      `;

      this.panelSlot.querySelectorAll<HTMLButtonElement>('.action-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.actId;
          if (id) this.handleChooseAction(id);
        });
      });
      return;
    }

    if (this.step === 'resolved') {
      const remaining = this.incidents.filter((i) => i.status !== 'resolved').length;
      const nextLabel = remaining > 0 ? '次の場所をさがす' : '任務の結果を見る';
      const unitArt = getUnitSpritePath(sc.dispatchUnit);
      const titleText =
        sc.dispatchUnit === 'none'
          ? '安全な日常をしっかり見極められたよ！'
          : `${
              sc.dispatchUnit === 'fire'
                ? '消防隊'
                : sc.dispatchUnit === 'ambulance'
                  ? '救急隊'
                  : '警察官'
            }が到着し、安全を守れたよ！`;

      this.panelSlot.innerHTML = `
        <div class="inv-card inv-resolved" role="dialog" aria-label="解決レポート">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">${sc.dispatchUnit === 'none' ? '★ 安心確認！' : '★ 解決！'}</span>
              <span class="pill-loc">📍 ${sc.locationName}</span>
            </div>
          </div>
          <div class="resolved-hero-row">
            <img class="resolved-unit-img" src="${unitArt}" alt="対応ユニット">
            <h2 class="inv-title">${titleText}</h2>
          </div>
          <div class="explain-box">
            <div class="explain-label">安全のポイント</div>
            <p class="explain-text">${sc.explanation}</p>
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-after-resolve">${nextLabel}</button>
        </div>
      `;

      this.panelSlot
        .querySelector('#btn-after-resolve')
        ?.addEventListener('click', () => {
          this.sfx.play('tap');
          this.finishResolvedCard();
        });
    }
  }

  private renderFeedbackBox(): string {
    if (!this.feedbackMsg) return '';
    return `<div class="feedback-box fb-${this.feedbackKind}">${this.feedbackMsg}</div>`;
  }

  private handleDecoyChoice(num: EmergencyNumber): void {
    const decoy = this.decoys[this.activeDecoyIndex];
    if (!decoy) return;

    if (num === 'none') {
      this.sfx.play('clear');
      decoy.checked = true;
      this.missionSafeTitles.push(decoy.scene.title);
      this.score += 30;
      this.renderer.spawnCelebration(decoy.x, decoy.y, 'あんしん！');
      this.step = 'decoy_resolved';
      this.feedbackMsg = '';
      this.renderInvestigationCard();
      this.syncWindowState();
    } else {
      this.sfx.play('wrong');
      this.feedbackKind = 'warn';
      this.feedbackMsg = `ヒント：${decoy.scene.wrongCallHint}`;
      this.renderInvestigationCard();
    }
  }

  private handleChooseNumber(num: EmergencyNumber): void {
    const inc = this.incidents[this.activeIncidentIndex];
    if (!inc) return;
    const sc = inc.scenario;

    if (num === sc.correctNumber) {
      this.sfx.play('correct');
      this.step = sc.correctNumber === 'none' ? 'choose_action' : 'report_info';
      this.feedbackMsg = '';
      this.renderInvestigationCard();
      this.syncWindowState();
    } else {
      this.sfx.play('wrong');
      inc.hadNumberMistake = true;
      this.feedbackKind = 'warn';
      this.feedbackMsg = `ヒント：${sc.numberHint}`;
      this.renderInvestigationCard();
    }
  }

  private handleSubmitReport(): void {
    const inc = this.incidents[this.activeIncidentIndex];
    if (!inc) return;

    const requiredIds = this.currentReportOptions
      .filter((o) => o.required)
      .map((o) => o.id);
    const wrongSelected = this.currentReportOptions.filter(
      (o) => !o.required && this.selectedReportIds.has(o.id),
    );
    const missingRequired = requiredIds.filter(
      (id) => !this.selectedReportIds.has(id),
    );

    if (wrongSelected.length === 0 && missingRequired.length === 0) {
      this.sfx.play('correct');
      this.step = 'choose_action';
      this.feedbackMsg = '';
      this.renderInvestigationCard();
      this.syncWindowState();
    } else {
      this.sfx.play('wrong');
      inc.hadReportMistake = true;
      this.feedbackKind = 'warn';
      if (wrongSelected.length > 0 && missingRequired.length > 0) {
        this.feedbackMsg =
          'いらない情報が混ざっていて、まだ足りない情報もあるよ！もう一度よく見よう。';
      } else if (wrongSelected.length > 0) {
        this.feedbackMsg = `「${wrongSelected[0].label}」は通報に必要ない情報だよ。はずして選ぼう！`;
      } else {
        this.feedbackMsg = `まだ伝え忘れている大事な情報が ${missingRequired.length} つあるよ！（何が・どこで・けが人/状況・名前や連絡先）`;
      }
      this.renderInvestigationCard();
    }
  }

  private handleChooseAction(actionId: string): void {
    const inc = this.incidents[this.activeIncidentIndex];
    if (!inc) return;
    const opt = this.currentActionOptions.find((a) => a.id === actionId);
    if (!opt) return;

    if (opt.verdict === 'safe') {
      this.sfx.play('correct');
      if (inc.scenario.dispatchUnit === 'none') {
        this.resolveIncidentImmediately(this.activeIncidentIndex);
      } else {
        this.beginDispatch(this.activeIncidentIndex);
      }
    } else {
      this.sfx.play('wrong');
      inc.hadActionMistake = true;
      this.feedbackKind = 'warn';
      this.feedbackMsg = `⚠️ ${opt.feedback}`;
      this.renderInvestigationCard();
    }
  }

  private resolveIncidentImmediately(incidentIndex: number): void {
    const inc = this.incidents[incidentIndex];
    if (!inc) return;
    this.finalizeIncident(inc, 'あんしん！');
  }

  private beginDispatch(incidentIndex: number): void {
    const inc = this.incidents[incidentIndex];
    if (!inc) return;
    const sc = inc.scenario;
    if (sc.dispatchUnit === 'none') {
      this.resolveIncidentImmediately(incidentIndex);
      return;
    }

    inc.status = 'dispatching';
    this.step = 'dispatching';
    this.panelSlot.innerHTML = '';
    this.panelSlot.classList.add('hidden');

    const startNode =
      sc.dispatchUnit === 'police' ? 'r_ne_police' : 'r_ne_fire';
    const targetNode = LANDMARKS[sc.locationId].roadNode;
    const path = findRoadPath(startNode, targetNode, inc.x, inc.y);
    const startPt = path[0] ?? { x: 1380, y: 280 };

    this.dispatches.push({
      unit: sc.dispatchUnit,
      path,
      segmentIndex: 0,
      t: 0,
      x: startPt.x,
      y: startPt.y,
      angle: 0,
      arrived: false,
      incidentIndex,
      targetX: inc.x,
      targetY: inc.y,
      arrivedElapsed: 0,
      dustAccum: 0,
      sirenAccum: 0,
    });
    this.renderer.spawnDispatchDeparture(startPt.x, startPt.y, sc.dispatchUnit);

    const bannerLabel =
      sc.dispatchUnit === 'fire'
        ? '🚒 消防車が出動しました！現場へ向かっています…'
        : sc.dispatchUnit === 'ambulance'
          ? '🚑 救急車が出動しました！現場へ向かっています…'
          : '🚓 パトカーが出動しました！現場へ向かっています…';

    this.dispatchBanner.textContent = bannerLabel;
    this.dispatchBanner.classList.remove('hidden');

    this.sfx.play('dispatch');
    // Zoom out slightly so the player can watch the emergency vehicle drive through the town!
    this.renderer.resetCamera(false);
    this.syncWindowState();
  }

  private onDispatchArrived(v: DispatchVehicle): void {
    const inc = this.incidents[v.incidentIndex];
    if (!inc) return;
    const bubbleText =
      v.unit === 'fire'
        ? inc.scenario.category === 'fire'
          ? '火が消えたよ！ありがとう！'
          : '助かったよ！ありがとう！'
        : v.unit === 'ambulance'
          ? 'ほっとしたよ！ありがとう！'
          : '安心したよ！ありがとう！';
    this.finalizeIncident(inc, bubbleText, v.x, v.y);
  }

  private finalizeIncident(
    inc: ActiveIncident,
    bubbleText: string,
    vehicleX?: number,
    vehicleY?: number,
  ): void {
    const sc = inc.scenario;

    inc.status = 'resolved';
    this.dispatchBanner.classList.add('hidden');
    this.sfx.play('clear');
    this.renderer.spawnResolutionEffect(
      inc.x,
      inc.y,
      sc.dispatchUnit,
      bubbleText,
      vehicleX,
      vehicleY,
    );
    this.renderer.focusOn(inc.x, inc.y, 2.0, true);

    // Record stats & smart re-queuing
    const cleanReport = !inc.hadNumberMistake && !inc.hadReportMistake;
    const cleanAction = !inc.hadActionMistake;
    const hadAnyMistake = !cleanReport || !cleanAction;

    this.missionFound += 1;
    this.missionFoundTitles.push(
      sc.correctNumber === 'none'
        ? `${sc.title}（通報しない）`
        : `${sc.title}（${sc.correctNumber}番）`,
    );
    if (cleanReport) this.missionCorrectReports += 1;
    if (cleanAction) this.missionSafeActions += 1;
    this.score += 100 + (cleanReport ? 50 : 0) + (cleanAction ? 50 : 0);

    this.save.incidentsFound += 1;
    if (cleanReport) this.save.correctReports += 1;
    if (cleanAction) this.save.safeActions += 1;

    const catStat = this.save.categoryStats[sc.category];
    catStat.attempts += 1;
    catStat.clears += 1;
    if (hadAnyMistake) catStat.mistakes += 1;

    if (!this.save.completedScenarioIds.includes(sc.id)) {
      this.save.completedScenarioIds.push(sc.id);
    }
    if (hadAnyMistake) {
      if (!this.save.wrongScenarioIds.includes(sc.id)) {
        this.save.wrongScenarioIds.push(sc.id);
      }
    } else {
      // Cleared cleanly — remove from mistake retry queue!
      this.save.wrongScenarioIds = this.save.wrongScenarioIds.filter(
        (id) => id !== sc.id,
      );
    }

    void persistSaveData(this.save);
    this.updateMissionPill();

    this.step = 'resolved';
    this.renderInvestigationCard();
    this.syncWindowState();
  }

  private finishResolvedCard(): void {
    this.panelSlot.innerHTML = '';
    this.panelSlot.classList.add('hidden');
    this.activeIncidentIndex = -1;
    this.step = 'none';

    const remaining = this.incidents.filter((i) => i.status !== 'resolved').length;
    if (remaining === 0) {
      this.completeMission();
    } else {
      this.renderer.resetCamera(false);
      this.syncWindowState();
    }
  }

  private completeMission(): void {
    this.screen = 'mission_complete';
    this.save.missionsCleared += 1;
    void persistSaveData(this.save);
    this.sfx.play('clear');
    this.renderer.resetCamera(false);

    const rankInfo = computeWatcherRank(this.save);
    const reviewItems = [
      ...this.missionFoundTitles.map((title) => `<li>見つけた異変：${title}</li>`),
      ...this.missionSafeTitles.map(
        (title) => `<li>安全な日常と見極めた：${title}</li>`,
      ),
    ].join('');
    this.modalSlot.classList.remove('hidden');
    this.modalSlot.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card mission-complete-card" role="dialog" aria-label="監視任務完了">
          <div class="mc-badge">✨ 監視任務 クリア！ ✨</div>
          <h2 class="mc-title">街の安全を守りきりました！</h2>
          <div class="mc-stats">
            <div class="stat-tile">
              <div class="stat-val">${this.missionFound}件</div>
              <div class="stat-lbl">発見した異変</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.missionCorrectReports}回</div>
              <div class="stat-lbl">一発で正しい通報</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.missionSafeActions}回</div>
              <div class="stat-lbl">一発で安全な行動</div>
            </div>
          </div>
          <div class="mc-review">
            <div class="mc-review-title">今回のふりかえり</div>
            <ul>${reviewItems}</ul>
            <p class="mc-principle">近づかない・大人の人に知らせる・安全な場所から通報。この3つを覚えておこう。</p>
          </div>
          <div class="rank-panel">
            <div class="rank-row">
              <span class="rank-label">現在の監視員ランク</span>
              <span class="rank-name">${rankInfo.badge} ${rankInfo.rank}</span>
            </div>
            <div class="rank-bar-bg">
              <div class="rank-bar-fill" style="width: ${rankInfo.progressPct}%"></div>
            </div>
            <div class="rank-hint">${rankInfo.nextGoalText}</div>
          </div>
          <div class="mc-actions">
            <button type="button" class="btn-primary" id="btn-next-mission">次の監視任務へ</button>
            <button type="button" class="btn-secondary" id="btn-mc-records">プレイ記録を見る</button>
            <button type="button" class="btn-ghost" id="btn-mc-title">タイトルへ</button>
          </div>
        </div>
      </div>
    `;

    this.modalSlot
      .querySelector('#btn-next-mission')
      ?.addEventListener('click', () => {
        this.sfx.play('tap');
        this.startMission();
      });
    this.modalSlot
      .querySelector('#btn-mc-records')
      ?.addEventListener('click', () => {
        this.sfx.play('tap');
        this.openRecordsModal();
      });
    this.modalSlot
      .querySelector('#btn-mc-title')
      ?.addEventListener('click', () => {
        this.sfx.play('tap');
        this.returnToTitle();
      });

    this.syncWindowState();
  }

  private openRecordsModal(): void {
    const rankInfo = computeWatcherRank(this.save);
    const unlearned = getUnlearnedCategories(this.save);
    const unlearnedText =
      unlearned.length > 0
        ? unlearned.map((c) => CATEGORY_LABELS[c]).join('・')
        : 'すべての分野をしっかり学習中！';

    const catRows = ALL_CATEGORIES.map((cat) => {
      const st = this.save.categoryStats[cat];
      return `
        <div class="cat-row">
          <span class="cat-name">${CATEGORY_LABELS[cat]}</span>
          <span class="cat-val">解決 ${st.clears}回</span>
        </div>
      `;
    }).join('');

    this.modalSlot.classList.remove('hidden');
    this.modalSlot.innerHTML = `
      <div class="modal-backdrop" id="records-backdrop">
        <div class="modal-card records-card" role="dialog" aria-label="プレイ記録">
          <div class="rec-head">
            <h2 class="rec-title">📋 プレイ記録</h2>
            <button type="button" class="btn-close-sm" id="btn-close-records" aria-label="閉じる">✕</button>
          </div>
          <div class="rank-panel">
            <div class="rank-row">
              <span class="rank-label">監視員ランク</span>
              <span class="rank-name">${rankInfo.badge} ${rankInfo.rank}</span>
            </div>
            <div class="rank-bar-bg">
              <div class="rank-bar-fill" style="width: ${rankInfo.progressPct}%"></div>
            </div>
            <div class="rank-hint">${rankInfo.nextGoalText}</div>
          </div>
          <div class="mc-stats">
            <div class="stat-tile">
              <div class="stat-val">${this.save.incidentsFound}</div>
              <div class="stat-lbl">発見した異変</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.save.correctReports}</div>
              <div class="stat-lbl">正しい通報</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.save.safeActions}</div>
              <div class="stat-lbl">安全な行動</div>
            </div>
          </div>
          <div class="rec-section">
            <div class="rec-sec-title">まだ学習できていない・伸ばせる分野</div>
            <div class="unlearned-pill">${unlearnedText}</div>
          </div>
          <div class="rec-section">
            <div class="rec-sec-title">分野別の記録（全${ALL_SCENARIOS.length}シナリオ中 ${this.save.completedScenarioIds.length}件クリア）</div>
            <div class="cat-grid">${catRows}</div>
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-ok-records">とじる</button>
        </div>
      </div>
    `;

    const close = () => {
      this.sfx.play('tap');
      this.closeModal();
    };
    this.modalSlot
      .querySelector('#btn-close-records')
      ?.addEventListener('click', close);
    this.modalSlot
      .querySelector('#btn-ok-records')
      ?.addEventListener('click', close);
    this.modalSlot
      .querySelector('#records-backdrop')
      ?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) close();
      });
  }

  private closeModal(): void {
    this.modalSlot.innerHTML = '';
    this.modalSlot.classList.add('hidden');
  }

  private stepSimulation(dt: number): void {
    this.renderer.update(dt);

    // Advance dispatched emergency vehicles along road waypoints
    const speed = 340;
    for (const v of this.dispatches) {
      if (v.arrived) {
        this.renderer.emitVehicleTrail(v, dt);
        continue;
      }
      const p0 = v.path[v.segmentIndex];
      const p1 = v.path[v.segmentIndex + 1];
      if (!p0 || !p1) {
        v.arrived = true;
        this.onDispatchArrived(v);
        continue;
      }
      const segLen = Math.max(1, Math.hypot(p1.x - p0.x, p1.y - p0.y));
      v.t += (speed * dt) / segLen;
      v.angle = Math.atan2(p1.y - p0.y, p1.x - p0.x);

      if (v.t >= 1) {
        v.t = 0;
        v.segmentIndex += 1;
        v.x = p1.x;
        v.y = p1.y;
        if (v.segmentIndex >= v.path.length - 1) {
          v.arrived = true;
          this.onDispatchArrived(v);
        }
      } else {
        v.x = p0.x + (p1.x - p0.x) * v.t;
        v.y = p0.y + (p1.y - p0.y) * v.t;
      }
      this.renderer.emitVehicleTrail(v, dt);
    }
  }

  private loop = (ts: number): void => {
    const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
    this.lastTs = ts;

    if (!this.paused) {
      this.stepSimulation(dt);
    }

    this.renderer.render(
      this.incidents,
      this.dispatches,
      this.activeIncidentIndex,
      this.decoys,
      this.activeDecoyIndex,
    );
    this.syncWindowState();

    this.rafId = requestAnimationFrame(this.loop);
  };

  private registerWindowHandle(): void {
    window.game = {
      state: {
        screen: 'title',
        score: 0,
        lives: 3,
        player: { x: 800, y: 500 },
        missionCount: 0,
        incidentsRemaining: 0,
        totalIncidents: 0,
        decoyCount: 0,
        investigationStep: 'none',
        rank: '見習い監視員',
        zoom: 1,
        season: this.currentEnv.season,
        timeOfDay: this.currentEnv.timeOfDay,
        weather: this.currentEnv.weather,
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds / 0.016));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(dt);
        }
        this.renderer.render(
          this.incidents,
          this.dispatches,
          this.activeIncidentIndex,
          this.decoys,
          this.activeDecoyIndex,
        );
        this.syncWindowState();
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
        this.lastTs = performance.now();
      },
      inspectIncident: (index: number) => {
        this.openInvestigation(index);
      },
      inspectDecoy: (index: number) => {
        this.openDecoyCheck(index);
      },
      setEnvironment: (
        timeOfDay: TimeOfDay,
        weather: Weather,
        season?: Season,
      ) => {
        this.applyEnvironment({
          season: season ?? this.currentEnv.season,
          timeOfDay,
          weather,
        });
        this.renderer.render(
          this.incidents,
          this.dispatches,
          this.activeIncidentIndex,
          this.decoys,
          this.activeDecoyIndex,
        );
      },
    };
  }

  private syncWindowState(): void {
    if (!window.game) return;
    const rankInfo = computeWatcherRank(this.save);
    const remaining = this.incidents.filter((i) => i.status !== 'resolved').length;
    window.game.state = {
      screen:
        this.screen === 'mission_complete'
          ? 'gameover'
          : this.screen === 'playing'
            ? 'playing'
            : 'title',
      score: this.score,
      lives: 3,
      player: {
        x: Math.round(this.renderer.camX),
        y: Math.round(this.renderer.camY),
      },
      missionCount: this.save.missionsCleared,
      incidentsRemaining: remaining,
      totalIncidents: this.incidents.length,
      decoyCount: this.decoys.length,
      investigationStep: this.step,
      rank: rankInfo.rank,
      zoom: Number(this.renderer.getZoomRatio().toFixed(2)),
      season: this.currentEnv.season,
      timeOfDay: this.currentEnv.timeOfDay,
      weather: this.currentEnv.weather,
    };
  }
}
