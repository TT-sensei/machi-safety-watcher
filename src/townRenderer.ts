import {
  ActiveDecoy,
  ActiveIncident,
  DispatchVehicle,
  IncidentVisualType,
  LandmarkId,
  Season,
  TimeOfDay,
  Weather,
} from './types';
import { loadTownSprites, SpriteKey } from './artAssets';
import { LANDMARKS, ROAD_NODES, WORLD_H, WORLD_W } from './townData';

interface AmbientCar {
  waypoints: Array<{ x: number; y: number }>;
  segIdx: number;
  segDist: number;
  x: number;
  y: number;
  angle: number;
  speed: number;
  color: string;
}

interface Pedestrian {
  baseX: number;
  baseY: number;
  rangeX: number;
  rangeY: number;
  phase: number;
  speed: number;
  shirt: string;
  umbrella: string;
}

interface RainStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

interface RainPuddle {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  phase: number;
}

interface Firefly {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  speed: number;
  phase: number;
}

interface SeasonDriftParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  rot: number;
  vrot: number;
  color: string;
  alpha: number;
}

type ParticleKind =
  | 'circle'
  | 'confetti'
  | 'star'
  | 'heart'
  | 'water'
  | 'steam'
  | 'dust'
  | 'leaf'
  | 'plus';

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  kind: ParticleKind;
  size: number;
  rot: number;
  vrot: number;
  gravity: number;
  drag: number;
}

interface SirenRing {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  startR: number;
  endR: number;
  color: string;
}

interface TapRipple {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  color: string;
  isDiscovery: boolean;
}

interface WaterJet {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  life: number;
  maxLife: number;
  splashAccum: number;
}

interface HappyResident {
  x: number;
  y: number;
  shirt: string;
  life: number;
  maxLife: number;
  phase: number;
  icon: 'heart' | 'star' | 'note';
}

interface Bird {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  speed: number;
  phase: number;
  scale: number;
  flapSpeed: number;
}

interface Butterfly {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  speed: number;
  phase: number;
  color: string;
}

interface CloudShadow {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  alpha: number;
}

interface SunMote {
  x: number;
  y: number;
  r: number;
  phase: number;
  driftX: number;
  driftY: number;
}

interface FoliageCluster {
  x: number;
  y: number;
  r: number;
  phase: number;
  color: string;
  amp: number;
}

interface ThankBubble {
  x: number;
  y: number;
  text: string;
  life: number;
  maxLife: number;
  accent?: string;
}

export class TownRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private baseCanvas: HTMLCanvasElement;
  private baseCtx: CanvasRenderingContext2D;
  private sprites: Partial<Record<SpriteKey, HTMLImageElement>> = {};

  private viewW = 1280;
  private viewH = 720;
  private dpr = 1;

  // Camera in world coordinates (center of view)
  public camX = WORLD_W * 0.5;
  public camY = WORLD_H * 0.5;
  public camZoom = 0.8;

  private targetX = WORLD_W * 0.5;
  private targetY = WORLD_H * 0.5;
  private targetZoom = 0.8;
  private fitZoom = 0.75;

  private time = 0;
  private trainX = -200;
  private cars: AmbientCar[] = [];
  private pedestrians: Pedestrian[] = [];
  private sparkles: Sparkle[] = [];
  private sirenRings: SirenRing[] = [];
  private tapRipples: TapRipple[] = [];
  private waterJets: WaterJet[] = [];
  private happyResidents: HappyResident[] = [];
  private thankBubbles: ThankBubble[] = [];

  // Miniature diorama ambient life
  private birds: Bird[] = [];
  private butterflies: Butterfly[] = [];
  private cloudShadows: CloudShadow[] = [];
  private sunMotes: SunMote[] = [];
  private foliageClusters: FoliageCluster[] = [];
  private leafAccum = 0;

  // Season, Time-of-day & Weather atmosphere state
  private season: Season = 'spring';
  private timeOfDay: TimeOfDay = 'day';
  private weather: Weather = 'sunny';
  private rainStreaks: RainStreak[] = [];
  private rainPuddles: RainPuddle[] = [];
  private fireflies: Firefly[] = [];
  private seasonParticles: SeasonDriftParticle[] = [];
  private lanternSpots: Array<{ x: number; y: number; color: string }> = [];

  private hintTarget: { x: number; y: number; timer: number } | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not acquire 2D canvas context');
    this.ctx = ctx;

    this.baseCanvas = document.createElement('canvas');
    this.baseCanvas.width = WORLD_W;
    this.baseCanvas.height = WORLD_H;
    const bctx = this.baseCanvas.getContext('2d');
    if (!bctx) throw new Error('Could not acquire offscreen 2D context');
    this.baseCtx = bctx;

    this.initAmbientLife();
    this.initSeasonParticles();
    this.bakeStaticTown();
    this.sprites = loadTownSprites(() => {
      this.bakeStaticTown();
    });
    this.resize(window.innerWidth, window.innerHeight);
    this.resetCamera(true);
  }

  public setEnvironment(
    timeOfDay: TimeOfDay,
    weather: Weather,
    season?: Season,
  ): void {
    this.timeOfDay = timeOfDay;
    this.weather = weather;
    if (season && season !== this.season) {
      this.season = season;
      this.initSeasonParticles();
      this.bakeStaticTown();
    }
  }

  public getEnvironment(): {
    season: Season;
    timeOfDay: TimeOfDay;
    weather: Weather;
  } {
    return {
      season: this.season,
      timeOfDay: this.timeOfDay,
      weather: this.weather,
    };
  }

  public resize(width: number, height: number): void {
    this.viewW = Math.max(320, width);
    this.viewH = Math.max(240, height);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.round(this.viewW * this.dpr);
    this.canvas.height = Math.round(this.viewH * this.dpr);
    this.canvas.style.width = `${this.viewW}px`;
    this.canvas.style.height = `${this.viewH}px`;

    const zx = (this.viewW * 0.96) / WORLD_W;
    const zy = (this.viewH * 0.94) / WORLD_H;
    this.fitZoom = Math.max(0.24, Math.min(zx, zy));

    if (this.targetZoom < this.fitZoom) {
      this.targetZoom = this.fitZoom;
    }
    this.clampCameraTarget();
  }

  public getFitZoom(): number {
    return this.fitZoom;
  }

  public getZoomRatio(): number {
    return this.camZoom / Math.max(0.01, this.fitZoom);
  }

  public resetCamera(instant = false): void {
    this.targetX = WORLD_W * 0.5;
    this.targetY = WORLD_H * 0.5;
    this.targetZoom = this.fitZoom;
    if (instant) {
      this.camX = this.targetX;
      this.camY = this.targetY;
      this.camZoom = this.targetZoom;
    }
  }

  public focusOn(
    worldX: number,
    worldY: number,
    zoomMultiplier = 2.1,
    offsetForCard = false,
  ): void {
    const minZ = this.fitZoom;
    const maxZ = this.fitZoom * 3.1;
    this.targetZoom = Math.max(minZ, Math.min(maxZ, this.fitZoom * zoomMultiplier));

    let tx = worldX;
    let ty = worldY;
    if (offsetForCard) {
      // Shift slightly so the incident stays clearly visible beside/above the investigation card
      if (this.viewW >= 780) {
        tx += (this.viewW * 0.16) / this.targetZoom;
      } else {
        ty += (this.viewH * 0.19) / this.targetZoom;
      }
    }
    this.targetX = tx;
    this.targetY = ty;
    this.clampCameraTarget();
  }

  public zoomBy(factor: number): void {
    const minZ = this.fitZoom;
    const maxZ = this.fitZoom * 3.2;
    this.targetZoom = Math.max(minZ, Math.min(maxZ, this.targetZoom * factor));
    this.clampCameraTarget();
  }

  public panByScreenDelta(dx: number, dy: number): void {
    this.targetX -= dx / this.camZoom;
    this.targetY -= dy / this.camZoom;
    this.clampCameraTarget();
  }

  public screenToWorld(clientX: number, clientY: number): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    return {
      x: (sx - this.viewW * 0.5) / this.camZoom + this.camX,
      y: (sy - this.viewH * 0.5) / this.camZoom + this.camY,
    };
  }

  public showHintRing(x: number, y: number): void {
    this.hintTarget = { x, y, timer: 3.4 };
  }

  public spawnTapRipple(x: number, y: number, isDiscovery = false): void {
    this.tapRipples.push({
      x,
      y,
      life: 0,
      maxLife: isDiscovery ? 0.65 : 0.55,
      color: isDiscovery ? '#f59e0b' : '#38bdf8',
      isDiscovery,
    });
    if (this.tapRipples.length > 8) {
      this.tapRipples.shift();
    }
  }

  public spawnDispatchDeparture(
    x: number,
    y: number,
    unit: 'fire' | 'ambulance' | 'police',
  ): void {
    // Subtle burst of tire dust puffs & beacon glints at station exit
    for (let i = 0; i < 8; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 14 + Math.random() * 28;
      this.pushParticle({
        x: x + (Math.random() - 0.5) * 14,
        y: y + 6 + (Math.random() - 0.5) * 8,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 6,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.25,
        color: '#f3ede0',
        kind: 'dust',
        size: 5 + Math.random() * 4,
        rot: 0,
        vrot: 0,
        gravity: -12,
        drag: 0.94,
      });
    }
    const accent =
      unit === 'police' ? '#2563eb' : unit === 'fire' ? '#dc2626' : '#ef4444';
    this.sirenRings.push({
      x,
      y: y - 8,
      life: 0,
      maxLife: 0.75,
      startR: 12,
      endR: 62,
      color: accent,
    });
    const label =
      unit === 'fire'
        ? '🚒 出動！'
        : unit === 'ambulance'
          ? '🚑 出動！'
          : '🚓 出動！';
    this.thankBubbles.push({
      x,
      y: y - 34,
      text: label,
      life: 0,
      maxLife: 1.5,
      accent,
    });
  }

  public emitVehicleTrail(v: DispatchVehicle, dt: number): void {
    if (v.arrived) {
      v.arrivedElapsed = (v.arrivedElapsed ?? 0) + dt;
      return;
    }

    // Tire dust puffs behind rear wheels
    v.dustAccum = (v.dustAccum ?? 0) + dt;
    if (v.dustAccum >= 0.065) {
      v.dustAccum -= 0.065;
      const backX = v.x - Math.cos(v.angle) * 18;
      const backY = v.y + 8 - Math.sin(v.angle) * 12;
      this.pushParticle({
        x: backX + (Math.random() - 0.5) * 6,
        y: backY + (Math.random() - 0.5) * 4,
        vx: -Math.cos(v.angle) * (10 + Math.random() * 14) + (Math.random() - 0.5) * 10,
        vy: -8 - Math.random() * 10,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.2,
        color: Math.random() < 0.5 ? '#f5f0e3' : '#e6dfd0',
        kind: 'dust',
        size: 4.5 + Math.random() * 3.5,
        rot: 0,
        vrot: 0,
        gravity: -6,
        drag: 0.94,
      });
    }

    // Visual siren wave rings pulsing around moving vehicle
    v.sirenAccum = (v.sirenAccum ?? 0) + dt;
    if (v.sirenAccum >= 0.34) {
      v.sirenAccum -= 0.34;
      const alt = Math.floor(this.time * 4) % 2 === 0;
      const ringColor =
        v.unit === 'police'
          ? alt
            ? '#ef4444'
            : '#3b82f6'
          : v.unit === 'fire'
            ? alt
              ? '#ef4444'
              : '#fb923c'
            : alt
              ? '#ef4444'
              : '#38bdf8';
      this.sirenRings.push({
        x: v.x,
        y: v.y - 6,
        life: 0,
        maxLife: 0.72,
        startR: 16,
        endR: 58,
        color: ringColor,
      });
    }
  }

  public spawnCelebration(x: number, y: number, text = 'ありがとう！'): void {
    this.spawnResolutionEffect(x, y, 'none', text);
  }

  public spawnResolutionEffect(
    x: number,
    y: number,
    unit: 'fire' | 'ambulance' | 'police' | 'none',
    text = 'ありがとう！',
    vehicleX?: number,
    vehicleY?: number,
  ): void {
    const confettiColors = [
      '#ffcf4a',
      '#ff7b6b',
      '#56d1a4',
      '#69b8ff',
      '#f472b6',
      '#ffffff',
    ];

    // 1. Unit-specific lively resolution effects
    if (unit === 'fire') {
      // Water spray arc from fire truck to scene + steam & splash
      const fx = vehicleX ?? x + 48;
      const fy = vehicleY ?? y - 10;
      this.waterJets.push({
        fromX: fx,
        fromY: fy - 8,
        toX: x,
        toY: y,
        life: 0,
        maxLife: 2.1,
        splashAccum: 0,
      });
      // Initial burst of cooling steam & sparkling water droplets
      for (let i = 0; i < 16; i++) {
        const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
        const spd = 24 + Math.random() * 44;
        this.pushParticle({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 26,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.35,
          color: i % 2 === 0 ? '#7dd3fc' : '#e0f2fe',
          kind: 'water',
          size: 3.8 + Math.random() * 2.2,
          rot: 0,
          vrot: 0,
          gravity: 85,
          drag: 0.97,
        });
      }
      for (let i = 0; i < 8; i++) {
        this.pushParticle({
          x: x + (Math.random() - 0.5) * 24,
          y: y - 4 + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 18,
          vy: -22 - Math.random() * 22,
          life: 0,
          maxLife: 1.1 + Math.random() * 0.5,
          color: '#ffffff',
          kind: 'steam',
          size: 7 + Math.random() * 6,
          rot: 0,
          vrot: 0,
          gravity: -8,
          drag: 0.96,
        });
      }
    } else if (unit === 'ambulance') {
      // Gentle rising hearts, mint-green medical sparkles, and relief aura
      this.sirenRings.push({
        x,
        y,
        life: 0,
        maxLife: 1.1,
        startR: 12,
        endR: 68,
        color: '#34d399',
      });
      for (let i = 0; i < 10; i++) {
        const isHeart = i % 2 === 0;
        this.pushParticle({
          x: x + (Math.random() - 0.5) * 34,
          y: y + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 20,
          vy: -28 - Math.random() * 26,
          life: 0,
          maxLife: 1.3 + Math.random() * 0.5,
          color: isHeart ? '#fb7185' : '#34d399',
          kind: isHeart ? 'heart' : 'plus',
          size: isHeart ? 6.5 : 6,
          rot: 0,
          vrot: (Math.random() - 0.5) * 1.2,
          gravity: -6,
          drag: 0.97,
        });
      }
    } else if (unit === 'police') {
      // Golden stars & blue/gold safety sparkles
      this.sirenRings.push({
        x,
        y,
        life: 0,
        maxLife: 1.0,
        startR: 12,
        endR: 64,
        color: '#3b82f6',
      });
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.2;
        const spd = 34 + Math.random() * 44;
        this.pushParticle({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 18,
          life: 0,
          maxLife: 1.0 + Math.random() * 0.45,
          color: i % 2 === 0 ? '#facc15' : '#60a5fa',
          kind: 'star',
          size: 5.5 + Math.random() * 2.5,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 5,
          gravity: 28,
          drag: 0.96,
        });
      }
    }

    // 2. Celebratory confetti ribbons & golden sparkles for every resolution
    const confettiCount = unit === 'none' ? 14 : 22;
    for (let i = 0; i < confettiCount; i++) {
      const ang = (Math.PI * 2 * i) / confettiCount + Math.random() * 0.3;
      const spd = 30 + Math.random() * 58;
      const isConfetti = i % 3 !== 0;
      this.pushParticle({
        x,
        y: y - 4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 32,
        life: 0,
        maxLife: 1.15 + Math.random() * 0.55,
        color: confettiColors[i % confettiColors.length],
        kind: isConfetti ? 'confetti' : 'star',
        size: isConfetti ? 5.2 : 4.6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 9,
        gravity: isConfetti ? 58 : 35,
        drag: 0.96,
      });
    }

    // 3. Happy cheering miniature residents near the resolved scene
    if (unit !== 'none') {
      const shirts = ['#f59e0b', '#ec4899', '#38bdf8', '#22c55e'];
      const icons: Array<'heart' | 'star' | 'note'> =
        unit === 'ambulance'
          ? ['heart', 'heart', 'star']
          : unit === 'fire'
            ? ['star', 'heart', 'note']
            : ['star', 'note', 'heart'];
      for (let i = 0; i < 2; i++) {
        const side = i === 0 ? -1 : 1;
        this.happyResidents.push({
          x: x + side * (22 + Math.random() * 10),
          y: y + 10 + (Math.random() - 0.5) * 8,
          shirt: shirts[Math.floor(Math.random() * shirts.length)],
          life: 0,
          maxLife: 2.5,
          phase: i * 1.9 + Math.random(),
          icon: icons[i % icons.length],
        });
      }
    }

    // 4. Warm thank-you speech bubble
    const accent =
      unit === 'police'
        ? '#2563eb'
        : unit === 'fire'
          ? '#ea580c'
          : unit === 'ambulance'
            ? '#10b981'
            : '#16a34a';
    this.thankBubbles.push({
      x,
      y: y - 30,
      text,
      life: 0,
      maxLife: 2.7,
      accent,
    });
  }

  private pushParticle(p: Sparkle): void {
    if (this.sparkles.length >= 240) {
      this.sparkles.shift();
    }
    this.sparkles.push(p);
  }

  private clampCameraTarget(): void {
    const halfViewW = (this.viewW * 0.5) / this.targetZoom;
    const halfViewH = (this.viewH * 0.5) / this.targetZoom;
    const padX = 120;
    const padY = 90;

    if (halfViewW * 2 >= WORLD_W) {
      this.targetX = WORLD_W * 0.5;
    } else {
      this.targetX = Math.max(
        halfViewW - padX,
        Math.min(WORLD_W - halfViewW + padX, this.targetX),
      );
    }

    if (halfViewH * 2 >= WORLD_H) {
      this.targetY = WORLD_H * 0.5;
    } else {
      this.targetY = Math.max(
        halfViewH - padY,
        Math.min(WORLD_H - halfViewH + padY, this.targetY),
      );
    }
  }

  public update(dt: number): void {
    this.time += dt;

    // Smooth camera easing
    const k = Math.min(1, dt * 7.5);
    this.camX += (this.targetX - this.camX) * k;
    this.camY += (this.targetY - this.camY) * k;
    this.camZoom += (this.targetZoom - this.camZoom) * k;

    // Train movement along northern rail (y=68)
    this.trainX += dt * 115;
    if (this.trainX > WORLD_W + 260) {
      this.trainX = -320;
    }

    // Soft drifting cloud shadows across the miniature diorama
    for (const c of this.cloudShadows) {
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      if (c.x - c.rx > WORLD_W + 120) {
        c.x = -c.rx - 100;
        c.y = 140 + Math.random() * 680;
      }
      if (c.y - c.ry > WORLD_H + 100) {
        c.y = -c.ry - 60;
      }
    }

    // Occasional gentle drifting sunlit leaf from mountain or park trees (sunny daytime/morning/evening)
    if (this.weather === 'sunny' && this.timeOfDay !== 'night') {
      this.leafAccum += dt;
      if (this.leafAccum >= 2.1 && this.foliageClusters.length > 0) {
        this.leafAccum = 0;
        const src =
          this.foliageClusters[
            Math.floor(Math.random() * this.foliageClusters.length)
          ];
        this.pushParticle({
          x: src.x + (Math.random() - 0.5) * src.r,
          y: src.y + (Math.random() - 0.5) * src.r * 0.5,
          vx: 14 + Math.random() * 12,
          vy: 8 + Math.random() * 8,
          life: 0,
          maxLife: 2.8 + Math.random() * 1.4,
          color:
            this.timeOfDay === 'evening'
              ? '#e89d54'
              : Math.random() < 0.7
                ? '#86c66a'
                : '#d8e372',
          kind: 'leaf',
          size: 3.4,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 2.8,
          gravity: 2,
          drag: 0.995,
        });
      }
    }

    // Rain streak animation (non-winter rainy days)
    if (this.weather === 'rainy' && this.season !== 'winter') {
      for (const r of this.rainStreaks) {
        r.x -= r.speed * 0.24 * dt;
        r.y += r.speed * dt;
        if (r.y > WORLD_H + 40) {
          r.y = -30 - Math.random() * 80;
          r.x = Math.random() * (WORLD_W + 280);
        }
        if (r.x < -60) {
          r.x = WORLD_W + 40 + Math.random() * 120;
        }
      }
    }

    // Seasonal drifting particles (Spring sakura petals, Autumn leaves, Winter snowflakes)
    if (this.seasonParticles.length > 0) {
      const snowBoost =
        this.season === 'winter' && this.weather === 'rainy' ? 1.55 : 1.0;
      for (const p of this.seasonParticles) {
        const sway =
          Math.sin(this.time * (this.season === 'winter' ? 1.4 : 2.1) + p.phase) *
          (this.season === 'winter' ? 18 : 22);
        p.x += (p.vx + sway) * dt;
        p.y += p.vy * snowBoost * dt;
        p.rot += p.vrot * dt;
        if (p.y > WORLD_H + 24) {
          p.y = -20 - Math.random() * 40;
          p.x = Math.random() * WORLD_W;
        }
        if (p.x > WORLD_W + 30) p.x = -24;
        if (p.x < -30) p.x = WORLD_W + 24;
      }
    }

    // Traffic light cycle: 0..6 green EW, 6..7.5 yellow EW, 7.5..13.5 green NS, 13.5..15 yellow NS
    const lightPhase = this.time % 15;
    const ewGo = lightPhase < 6.5;
    const nsGo = lightPhase >= 7.5 && lightPhase < 14;

    // Update ambient cars along closed road-loop waypoints
    for (let i = 0; i < this.cars.length; i++) {
      const c = this.cars[i];
      const n = c.waypoints.length;
      if (n < 2) continue;

      const p0 = c.waypoints[c.segIdx];
      const p1 = c.waypoints[(c.segIdx + 1) % n];
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const segLen = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / segLen;
      const uy = dy / segLen;

      let stop = false;

      // Central traffic light at intersection (690, 465)
      if (!ewGo && Math.abs(c.y - 465) < 28 && Math.abs(ux) > 0.7) {
        if (ux > 0 && c.x > 588 && c.x < 626) stop = true;
        if (ux < 0 && c.x > 754 && c.x < 792) stop = true;
      }
      if (!nsGo && Math.abs(c.x - 690) < 34 && Math.abs(uy) > 0.7) {
        if (uy > 0 && c.y > 366 && c.y < 402) stop = true;
        if (uy < 0 && c.y > 528 && c.y < 564) stop = true;
      }

      // Gentle following-distance check so cars in the same lane do not overlap
      if (!stop) {
        for (let j = 0; j < this.cars.length; j++) {
          if (i === j) continue;
          const other = this.cars[j];
          const ox = other.x - c.x;
          const oy = other.y - c.y;
          const forward = ox * ux + oy * uy;
          const lateral = Math.abs(ox * -uy + oy * ux);
          if (forward > 0 && forward < 34 && lateral < 13) {
            const oAngDiff = Math.cos(other.angle - c.angle);
            if (oAngDiff > 0.65) {
              stop = true;
              break;
            }
          }
        }
      }

      if (!stop) {
        let advance = c.speed * dt;
        let guard = 0;
        while (advance > 0 && guard < n) {
          guard++;
          const a = c.waypoints[c.segIdx];
          const b = c.waypoints[(c.segIdx + 1) % n];
          const len = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
          const rem = len - c.segDist;
          if (advance < rem) {
            c.segDist += advance;
            advance = 0;
          } else {
            advance -= rem;
            c.segDist = 0;
            c.segIdx = (c.segIdx + 1) % n;
          }
        }
        const a = c.waypoints[c.segIdx];
        const b = c.waypoints[(c.segIdx + 1) % n];
        const len = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
        const t = c.segDist / len;
        c.x = a.x + (b.x - a.x) * t;
        c.y = a.y + (b.y - a.y) * t;
        c.angle = Math.atan2(b.y - a.y, b.x - a.x);
      }
    }

    if (this.hintTarget) {
      this.hintTarget.timer -= dt;
      if (this.hintTarget.timer <= 0) this.hintTarget = null;
    }

    // Siren wave rings
    for (let i = this.sirenRings.length - 1; i >= 0; i--) {
      const r = this.sirenRings[i];
      r.life += dt;
      if (r.life >= r.maxLife) this.sirenRings.splice(i, 1);
    }

    // Tap ripples
    for (let i = this.tapRipples.length - 1; i >= 0; i--) {
      const r = this.tapRipples[i];
      r.life += dt;
      if (r.life >= r.maxLife) this.tapRipples.splice(i, 1);
    }

    // Fire truck water jets & continuous splash/steam
    for (let i = this.waterJets.length - 1; i >= 0; i--) {
      const j = this.waterJets[i];
      j.life += dt;
      j.splashAccum += dt;
      if (j.splashAccum >= 0.08 && j.life < j.maxLife * 0.85) {
        j.splashAccum -= 0.08;
        this.pushParticle({
          x: j.toX + (Math.random() - 0.5) * 14,
          y: j.toY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 42,
          vy: -24 - Math.random() * 28,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.2,
          color: Math.random() < 0.5 ? '#7dd3fc' : '#ffffff',
          kind: 'water',
          size: 3.2,
          rot: 0,
          vrot: 0,
          gravity: 95,
          drag: 0.96,
        });
        if (Math.random() < 0.45) {
          this.pushParticle({
            x: j.toX + (Math.random() - 0.5) * 16,
            y: j.toY - 4,
            vx: (Math.random() - 0.5) * 14,
            vy: -18 - Math.random() * 14,
            life: 0,
            maxLife: 0.75 + Math.random() * 0.3,
            color: '#ffffff',
            kind: 'steam',
            size: 6 + Math.random() * 5,
            rot: 0,
            vrot: 0,
            gravity: -6,
            drag: 0.96,
          });
        }
      }
      if (j.life >= j.maxLife) this.waterJets.splice(i, 1);
    }

    // Happy cheering residents
    for (let i = this.happyResidents.length - 1; i >= 0; i--) {
      const hr = this.happyResidents[i];
      hr.life += dt;
      if (hr.life >= hr.maxLife) this.happyResidents.splice(i, 1);
    }

    // Multi-shape particles
    const dragPow = dt * 60;
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.life += dt;
      const damp = Math.pow(s.drag, dragPow);
      s.vx *= damp;
      s.vy = s.vy * damp + s.gravity * dt;
      if (s.kind === 'leaf') {
        s.x += (s.vx + Math.sin(this.time * 2.4 + s.rot) * 10) * dt;
      } else if (s.kind === 'confetti') {
        s.x += (s.vx + Math.sin(this.time * 7 + s.rot) * 12) * dt;
      } else {
        s.x += s.vx * dt;
      }
      s.y += s.vy * dt;
      s.rot += s.vrot * dt;
      if (s.life >= s.maxLife) this.sparkles.splice(i, 1);
    }

    // Thank bubbles
    for (let i = this.thankBubbles.length - 1; i >= 0; i--) {
      const b = this.thankBubbles[i];
      b.life += dt;
      b.y -= dt * 14;
      if (b.life >= b.maxLife) this.thankBubbles.splice(i, 1);
    }
  }

  public render(
    incidents: ActiveIncident[],
    dispatches: DispatchVehicle[],
    activeIncidentIndex: number,
    decoys: ActiveDecoy[] = [],
    activeDecoyIndex = -1,
  ): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Picture-book diorama surround matched to time of day & weather
    ctx.fillStyle = this.getSurroundColor();
    ctx.fillRect(0, 0, this.viewW, this.viewH);

    // Apply camera transform
    ctx.translate(this.viewW * 0.5, this.viewH * 0.5);
    ctx.scale(this.camZoom, this.camZoom);
    ctx.translate(-this.camX, -this.camY);

    // Draw baked static miniature town
    ctx.drawImage(this.baseCanvas, 0, 0);

    // Longer soft shadows in evening / gentle morning shadows
    if (this.timeOfDay === 'evening' || this.timeOfDay === 'morning') {
      this.drawDirectionalShadows(ctx);
    }

    // Subtle rain puddles & expanding raindrop ripples on roads/plazas when raining (non-winter)
    if (this.weather === 'rainy' && this.season !== 'winter') {
      this.drawRainPuddles(ctx);
    }

    // Animated river shimmer, sparkles & park pond ripples/ducks (or frozen pond glints in winter)
    this.drawRiverAnimation(ctx);

    // Subtle swaying foliage canopy highlights (tinted per season)
    this.drawSwayingFoliage(ctx);

    // Animated traffic lights at intersection
    this.drawTrafficLights(ctx);

    // Animated commuter train
    this.drawTrain(ctx);

    // Animated ambient cars
    for (const c of this.cars) {
      this.drawMiniCar(ctx, c.x, c.y, c.angle, c.color);
    }

    // Animated pedestrians (with colorful umbrellas on rainy days)
    const showUmbrella = this.weather === 'rainy';
    for (const p of this.pedestrians) {
      const px = p.baseX + Math.sin(this.time * p.speed + p.phase) * p.rangeX;
      const py = p.baseY + Math.cos(this.time * p.speed * 0.8 + p.phase) * p.rangeY;
      this.drawTinyPerson(
        ctx,
        px,
        py,
        p.shirt,
        Math.sin(this.time * 7 + p.phase) * 1.2,
        showUmbrella ? p.umbrella : undefined,
      );
    }

    // Happy cheering residents near recently resolved scenes
    this.drawHappyResidents(ctx);

    // Everyday decoy scenes (紛らわしい日常の風景)
    const zoomRatio = this.getZoomRatio();
    decoys.forEach((decoy, idx) => {
      this.drawDecoyVignette(ctx, decoy, idx === activeDecoyIndex, zoomRatio);
    });

    // Active incidents
    incidents.forEach((inc, idx) => {
      if (inc.status === 'resolved') return;
      this.drawIncidentVignette(ctx, inc, idx === activeIncidentIndex, zoomRatio);
    });

    // Expanding siren wave rings (underneath vehicles so vehicles stay crisp)
    this.drawSirenRings(ctx);

    // Dispatched emergency vehicles with rotating beacon halos
    for (const v of dispatches) {
      this.drawEmergencyVehicle(ctx, v);
    }

    // Animated fire-truck water jets
    this.drawWaterJets(ctx);

    // Tap / zoom feedback ripples
    this.drawTapRipples(ctx);

    // Hint radar ring if requested
    if (this.hintTarget) {
      const p = (this.time * 1.4) % 1;
      const radius = 26 + p * 68;
      ctx.save();
      ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - p) * 0.85})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(this.hintTarget.x, this.hintTarget.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Cozy miniature diorama atmosphere: butterflies/fireflies, soaring birds, soft cloud shadows, sunlight motes
    this.drawDioramaAtmosphere(ctx);

    // Time-of-day & weather lighting wash + warm glowing night/evening lights + festival lanterns
    this.drawEnvironmentLighting(ctx, incidents, dispatches);

    // Animated rain streaks (non-winter) & seasonal drifting petals/leaves/snowflakes
    if (this.weather === 'rainy' && this.season !== 'winter') {
      this.drawRainStreaks(ctx);
    }
    this.drawSeasonParticles(ctx);

    // Landmark wooden signposts
    this.drawLandmarkLabels(ctx);

    // Particles (dust, water splashes, steam, confetti, hearts, stars, drifting leaves)
    this.drawParticles(ctx);

    // Thank-you & dispatch speech bubbles
    for (const b of this.thankBubbles) {
      const alpha = Math.min(1, (b.maxLife - b.life) * 1.4);
      const pop = Math.min(1, b.life * 6);
      const scale = 0.85 + 0.15 * Math.sin(pop * Math.PI * 0.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(b.x, b.y);
      ctx.scale(scale, scale);
      ctx.font = 'bold 17px "VarelaRound", "IPAPGothic", sans-serif';
      const tw = ctx.measureText(b.text).width;
      const bw = tw + 24;
      const bh = 32;
      this.roundRect(ctx, -bw / 2, -bh / 2, bw, bh, 14);
      ctx.fillStyle = '#fffdf5';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = b.accent ?? '#e67e22';
      ctx.stroke();
      ctx.fillStyle = '#5a3921';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.text, 0, 1);
      ctx.restore();
    }

    ctx.restore();
  }

  private buildLaneLoop(
    nodeIds: string[],
    laneOffset = 8,
  ): Array<{ x: number; y: number }> {
    const base = nodeIds
      .map((id) => ROAD_NODES[id])
      .filter(Boolean)
      .map((n) => ({ x: n.x, y: n.y }));
    const n = base.length;
    if (n < 3) return base;

    // Offset each directed edge to the driver's left (Japanese left-hand traffic)
    const lines: Array<{ px: number; py: number; ux: number; uy: number }> = [];
    for (let i = 0; i < n; i++) {
      const a = base[i];
      const b = base[(i + 1) % n];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / len;
      const uy = dy / len;
      // Left normal in screen coords (+x right, +y down) is (uy, -ux)
      const nx = uy;
      const ny = -ux;
      lines.push({
        px: a.x + nx * laneOffset,
        py: a.y + ny * laneOffset,
        ux,
        uy,
      });
    }

    // Intersect consecutive offset lines, clamping sharp miters so corners stay inside asphalt
    const maxMiter = laneOffset * 1.45;
    const out: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < n; i++) {
      const l1 = lines[(i - 1 + n) % n];
      const l2 = lines[i];
      const cross = l1.ux * l2.uy - l1.uy * l2.ux;
      if (Math.abs(cross) < 1e-3) {
        out.push({ x: l2.px, y: l2.py });
      } else {
        const t = ((l2.px - l1.px) * l2.uy - (l2.py - l1.py) * l2.ux) / cross;
        let ix = l1.px + t * l1.ux;
        let iy = l1.py + t * l1.uy;
        const corner = base[i];
        const md = Math.hypot(ix - corner.x, iy - corner.y);
        if (md > maxMiter) {
          const scale = maxMiter / md;
          ix = corner.x + (ix - corner.x) * scale;
          iy = corner.y + (iy - corner.y) * scale;
        }
        out.push({ x: ix, y: iy });
      }
    }
    return out;
  }

  private createLoopCar(
    nodeIds: string[],
    startFraction: number,
    speed: number,
    color: string,
    laneOffset = 8,
  ): AmbientCar {
    const waypoints = this.buildLaneLoop(nodeIds, laneOffset);
    const n = waypoints.length;
    const segLens: number[] = [];
    let totalLen = 0;
    for (let i = 0; i < n; i++) {
      const a = waypoints[i];
      const b = waypoints[(i + 1) % n];
      const len = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
      segLens.push(len);
      totalLen += len;
    }

    let dist = (((startFraction % 1) + 1) % 1) * totalLen;
    let segIdx = 0;
    while (segIdx < n - 1 && dist >= segLens[segIdx]) {
      dist -= segLens[segIdx];
      segIdx++;
    }
    const a = waypoints[segIdx];
    const b = waypoints[(segIdx + 1) % n];
    const t = dist / Math.max(1, segLens[segIdx]);

    return {
      waypoints,
      segIdx,
      segDist: dist,
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      angle: Math.atan2(b.y - a.y, b.x - a.x),
      speed,
      color,
    };
  }

  private initAmbientLife(): void {
    // Closed loops strictly following the illustrated asphalt roads & red bridge
    const outerCW = ['r_n_west', 'r_ne_fire', 'r_e_bridge_jct', 'r_se_fork', 'r_sw'];
    const outerCCW = ['r_n_west', 'r_sw', 'r_se_fork', 'r_e_bridge_jct', 'r_ne_fire'];
    const nwLoopCW = ['r_n_west', 'r_n_mid', 'r_center', 'r_w_mid'];
    const swLoopCCW = ['r_w_mid', 'r_sw', 'r_s_park', 'r_center'];
    const eastLoopCW = ['r_n_mid', 'r_ne_fire', 'r_e_bridge_jct', 'r_se_fork', 'r_s_park', 'r_center'];
    const eastLoopCCW = ['r_n_mid', 'r_center', 'r_s_park', 'r_se_fork', 'r_e_bridge_jct', 'r_ne_fire'];

    this.cars = [
      this.createLoopCar(outerCW, 0.08, 52, '#f2b84b', 8),
      this.createLoopCar(outerCW, 0.56, 52, '#64b587', 8),
      this.createLoopCar(outerCCW, 0.22, 48, '#e88b4f', 8),
      this.createLoopCar(outerCCW, 0.74, 48, '#8f77c9', 8),
      this.createLoopCar(nwLoopCW, 0.35, 50, '#e56b55', 8.5),
      this.createLoopCar(swLoopCCW, 0.62, 50, '#4d96d6', 8.5),
      this.createLoopCar(eastLoopCW, 0.18, 46, '#f4f1ea', 8),
      this.createLoopCar(eastLoopCCW, 0.45, 46, '#d97b93', 8),
    ];

    this.pedestrians = [
      { baseX: 1035, baseY: 462, rangeX: 55, rangeY: 5, phase: 0.2, speed: 0.55, shirt: '#e06c75', umbrella: '#ef4444' },
      { baseX: 1195, baseY: 468, rangeX: 55, rangeY: 5, phase: 1.9, speed: 0.48, shirt: '#569cd6', umbrella: '#38bdf8' },
      { baseX: 730, baseY: 790, rangeX: 45, rangeY: 22, phase: 0.8, speed: 0.4, shirt: '#f0a830', umbrella: '#facc15' },
      { baseX: 830, baseY: 855, rangeX: 30, rangeY: 16, phase: 2.5, speed: 0.35, shirt: '#5cb85c', umbrella: '#34d399' },
      { baseX: 250, baseY: 520, rangeX: 48, rangeY: 14, phase: 1.1, speed: 0.52, shirt: '#4fa3d1', umbrella: '#fb923c' },
      { baseX: 280, baseY: 828, rangeX: 42, rangeY: 4, phase: 3.1, speed: 0.38, shirt: '#d97b93', umbrella: '#f472b6' },
      { baseX: 615, baseY: 205, rangeX: 55, rangeY: 6, phase: 4.0, speed: 0.6, shirt: '#6a89cc', umbrella: '#a78bfa' },
    ];

    // Rain streaks across the miniature diorama (active when weather === 'rainy')
    this.rainStreaks = [];
    for (let i = 0; i < 110; i++) {
      this.rainStreaks.push({
        x: Math.random() * (WORLD_W + 240),
        y: Math.random() * WORLD_H,
        len: 16 + Math.random() * 16,
        speed: 480 + Math.random() * 240,
        alpha: 0.24 + Math.random() * 0.28,
      });
    }

    // Subtle rain puddles on asphalt roads, bridge approaches, and plazas
    this.rainPuddles = [
      { x: 560, y: 282, rx: 18, ry: 7, rot: 0.05, phase: 0.1 },
      { x: 840, y: 278, rx: 22, ry: 8, rot: -0.04, phase: 0.55 },
      { x: 1215, y: 282, rx: 19, ry: 7, rot: 0.06, phase: 0.28 },
      { x: 480, y: 375, rx: 10, ry: 16, rot: 0.08, phase: 0.72 },
      { x: 605, y: 468, rx: 24, ry: 9, rot: -0.05, phase: 0.38 },
      { x: 785, y: 462, rx: 21, ry: 8, rot: 0.04, phase: 0.84 },
      { x: 692, y: 565, rx: 12, ry: 18, rot: -0.06, phase: 0.16 },
      { x: 385, y: 635, rx: 20, ry: 7, rot: 0.03, phase: 0.62 },
      { x: 865, y: 634, rx: 24, ry: 8, rot: -0.04, phase: 0.44 },
      { x: 1075, y: 462, rx: 18, ry: 9, rot: 0.08, phase: 0.91 },
      { x: 1380, y: 555, rx: 10, ry: 17, rot: -0.05, phase: 0.21 },
      { x: 625, y: 206, rx: 16, ry: 7, rot: 0.1, phase: 0.77 },
      { x: 265, y: 828, rx: 16, ry: 6, rot: -0.08, phase: 0.5 },
    ];

    // Gentle fireflies near park pond & riverbank at night (sunny nights)
    this.fireflies = [
      { cx: 845, cy: 860, rx: 58, ry: 34, speed: 0.65, phase: 0.2 },
      { cx: 790, cy: 820, rx: 44, ry: 26, speed: -0.58, phase: 1.5 },
      { cx: 905, cy: 810, rx: 38, ry: 24, speed: 0.72, phase: 2.8 },
      { cx: 1140, cy: 845, rx: 50, ry: 30, speed: -0.6, phase: 3.9 },
      { cx: 1205, cy: 760, rx: 46, ry: 26, speed: 0.55, phase: 5.1 },
      { cx: 185, cy: 195, rx: 52, ry: 28, speed: 0.62, phase: 0.9 },
    ];

    // Tiny picture-book birds soaring softly across the town
    this.birds = [
      { cx: 460, cy: 260, rx: 280, ry: 115, speed: 0.22, phase: 0.3, scale: 1.0, flapSpeed: 6.2 },
      { cx: 1140, cy: 620, rx: 240, ry: 130, speed: -0.19, phase: 2.1, scale: 0.9, flapSpeed: 6.8 },
      { cx: 820, cy: 480, rx: 340, ry: 170, speed: 0.16, phase: 4.2, scale: 0.85, flapSpeed: 5.8 },
      { cx: 360, cy: 760, rx: 210, ry: 95, speed: -0.21, phase: 5.4, scale: 0.8, flapSpeed: 7.1 },
    ];

    // Delicate pastel butterflies fluttering around park, meadow & riverbank
    this.butterflies = [
      { cx: 745, cy: 810, rx: 52, ry: 28, speed: 0.85, phase: 0.4, color: '#fef08a' },
      { cx: 870, cy: 825, rx: 40, ry: 22, speed: -0.78, phase: 2.0, color: '#fbcfe8' },
      { cx: 195, cy: 185, rx: 46, ry: 24, speed: 0.72, phase: 1.2, color: '#fef9c3' },
      { cx: 1140, cy: 830, rx: 44, ry: 26, speed: -0.82, phase: 3.6, color: '#bae6fd' },
      { cx: 635, cy: 745, rx: 36, ry: 20, speed: 0.9, phase: 4.9, color: '#fde68a' },
    ];

    // Ultra-soft drifting cloud shadows (subtle enough never to obscure incidents)
    this.cloudShadows = [
      { x: 260, y: 240, rx: 210, ry: 92, vx: 13, vy: 4.5, alpha: 0.038 },
      { x: 960, y: 540, rx: 250, ry: 105, vx: 11, vy: 3.8, alpha: 0.034 },
      { x: 1420, y: 200, rx: 190, ry: 84, vx: 14, vy: 4.2, alpha: 0.036 },
    ];

    // Warm golden sunlight motes gently floating across the diorama
    this.sunMotes = [
      { x: 210, y: 170, r: 2.4, phase: 0.2, driftX: 16, driftY: 9 },
      { x: 420, y: 310, r: 2.0, phase: 1.1, driftX: 14, driftY: 11 },
      { x: 650, y: 190, r: 2.3, phase: 2.3, driftX: 18, driftY: 8 },
      { x: 880, y: 340, r: 1.9, phase: 3.0, driftX: 12, driftY: 10 },
      { x: 1120, y: 240, r: 2.5, phase: 0.8, driftX: 15, driftY: 9 },
      { x: 1380, y: 320, r: 2.1, phase: 4.1, driftX: 17, driftY: 12 },
      { x: 180, y: 510, r: 2.2, phase: 1.7, driftX: 14, driftY: 8 },
      { x: 540, y: 570, r: 2.0, phase: 2.9, driftX: 16, driftY: 10 },
      { x: 780, y: 740, r: 2.5, phase: 0.5, driftX: 18, driftY: 11 },
      { x: 930, y: 860, r: 2.1, phase: 3.7, driftX: 13, driftY: 9 },
      { x: 1240, y: 770, r: 2.4, phase: 5.1, driftX: 16, driftY: 10 },
      { x: 1450, y: 690, r: 2.2, phase: 2.1, driftX: 15, driftY: 8 },
      { x: 310, y: 810, r: 2.0, phase: 4.5, driftX: 14, driftY: 9 },
      { x: 1060, y: 510, r: 2.3, phase: 1.4, driftX: 15, driftY: 10 },
    ];

    // Subtle sunlit canopy highlights positioned over trees in town_map.png for gentle breeze sway
    const foliageCoords: Array<[number, number, number, string]> = [
      // Mountain trees
      [90, 195, 18, 'rgba(163, 214, 118, 0.24)'],
      [158, 122, 17, 'rgba(176, 224, 126, 0.24)'],
      [212, 142, 16, 'rgba(155, 208, 114, 0.22)'],
      [268, 134, 17, 'rgba(170, 220, 122, 0.24)'],
      [318, 196, 16, 'rgba(155, 208, 114, 0.22)'],
      // Park trees & pond willow
      [602, 712, 20, 'rgba(172, 224, 120, 0.26)'],
      [702, 708, 18, 'rgba(166, 219, 116, 0.25)'],
      [852, 702, 19, 'rgba(176, 226, 124, 0.26)'],
      [910, 810, 21, 'rgba(182, 232, 132, 0.28)'], // Willow by pond
      [615, 862, 19, 'rgba(166, 219, 116, 0.25)'],
      [728, 915, 18, 'rgba(172, 224, 120, 0.25)'],
      // Scattered meadow & street trees
      [42, 330, 15, 'rgba(170, 220, 120, 0.24)'],
      [42, 570, 15, 'rgba(170, 220, 120, 0.24)'],
      [520, 340, 14, 'rgba(176, 224, 124, 0.24)'],
      [1480, 380, 17, 'rgba(170, 220, 120, 0.24)'],
      [1515, 530, 16, 'rgba(176, 224, 124, 0.24)'],
      [1015, 705, 16, 'rgba(170, 220, 120, 0.24)'],
      [1055, 880, 15, 'rgba(170, 220, 120, 0.24)'],
      [1510, 920, 17, 'rgba(170, 220, 120, 0.24)'],
    ];
    this.foliageClusters = foliageCoords.map(([x, y, r, color], i) => ({
      x,
      y,
      r,
      color,
      phase: i * 0.73,
      amp: 1.8 + (i % 3) * 0.55,
    }));
  }

  private initSeasonParticles(): void {
    this.seasonParticles = [];
    if (this.season === 'spring') {
      const petalColors = ['#fbcfe8', '#f9a8d4', '#fce7f3', '#fda4af'];
      for (let i = 0; i < 58; i++) {
        this.seasonParticles.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * WORLD_H,
          vx: 18 + Math.random() * 18,
          vy: 20 + Math.random() * 16,
          size: 3.2 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 2.8,
          color: petalColors[i % petalColors.length],
          alpha: 0.72 + Math.random() * 0.25,
        });
      }
    } else if (this.season === 'autumn') {
      const leafColors = ['#dc2626', '#ea580c', '#d97706', '#eab308', '#c2410c'];
      for (let i = 0; i < 48; i++) {
        this.seasonParticles.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * WORLD_H,
          vx: 14 + Math.random() * 16,
          vy: 22 + Math.random() * 18,
          size: 3.6 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 3.2,
          color: leafColors[i % leafColors.length],
          alpha: 0.78 + Math.random() * 0.2,
        });
      }
    } else if (this.season === 'winter') {
      for (let i = 0; i < 115; i++) {
        this.seasonParticles.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * WORLD_H,
          vx: -8 + Math.random() * 16,
          vy: 30 + Math.random() * 34,
          size: 2.0 + Math.random() * 2.6,
          phase: Math.random() * Math.PI * 2,
          rot: 0,
          vrot: 0,
          color: i % 4 === 0 ? '#e0f2fe' : '#ffffff',
          alpha: 0.62 + Math.random() * 0.34,
        });
      }
    }
  }

  private bakeStaticTown(): void {
    const ctx = this.baseCtx;
    this.lanternSpots = [];

    // If the full illustrated town map is loaded, draw it as the cohesive base
    // and layer seasonal ground decor, crisp illustrated landmark buildings, and seasonal top decor.
    const townMap = this.sprites.townMap;
    if (townMap && townMap.complete && townMap.naturalWidth > 0) {
      ctx.clearRect(0, 0, WORLD_W, WORLD_H);
      ctx.drawImage(townMap, 0, 0, WORLD_W, WORLD_H);
      this.drawSeasonalGroundDecor(ctx);
      this.drawIllustratedBuildingsOverlay(ctx);
      this.drawSeasonalTopDecor(ctx);

      // Subtle warm storybook border
      ctx.save();
      ctx.strokeStyle =
        this.season === 'winter'
          ? 'rgba(148, 178, 210, 0.45)'
          : 'rgba(138, 122, 92, 0.35)';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, WORLD_W - 4, WORLD_H - 4);
      ctx.restore();
      return;
    }

    // Fallback procedural map while town_map.png is still loading
    // 1. Warm meadow base with subtle diorama border
    ctx.fillStyle =
      this.season === 'winter'
        ? '#e8f1f8'
        : this.season === 'autumn'
          ? '#d6cf9a'
          : '#c5dda0';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle soft grass patches for warmth & handcrafted texture
    const patches = [
      { x: 180, y: 820, r: 190, c: '#bdd696' },
      { x: 750, y: 810, r: 210, c: '#add185' },
      { x: 240, y: 470, r: 180, c: '#c9dfa5' },
      { x: 1120, y: 450, r: 190, c: '#d2e2b2' },
      { x: 1360, y: 820, r: 220, c: '#b6d591' },
    ];
    for (const p of patches) {
      ctx.fillStyle =
        this.season === 'winter'
          ? '#eff6fc'
          : this.season === 'autumn'
            ? '#dfd096'
            : p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. River & embankment (SE quadrant)
    this.drawStaticRiver(ctx);

    // 3. Road network & sidewalks
    this.drawRoadNetwork(ctx);

    // 4. Bridge over river
    this.drawBridge(ctx);

    // 5. Railway track across north edge
    this.drawRailway(ctx);

    // 6. Landmarks
    this.drawMountain(ctx);
    this.drawStation(ctx);
    this.drawPoliceStation(ctx);
    this.drawFireStation(ctx);
    this.drawSchool(ctx);
    this.drawIntersectionDecor(ctx);
    this.drawShoppingStreet(ctx);
    this.drawResidentialArea(ctx);
    this.drawPark(ctx);

    // 7. Decorative street trees & soft diorama frame
    this.drawScatterTrees(ctx);
    this.drawSeasonalTopDecor(ctx);
    ctx.strokeStyle = this.season === 'winter' ? '#9bb8d4' : '#8aa86a';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, WORLD_W - 8, WORLD_H - 8);
  }

  /**
   * Ground-level seasonal transformation baked under buildings so roads & sprites remain crisp.
   */
  private drawSeasonalGroundDecor(ctx: CanvasRenderingContext2D): void {
    ctx.save();

    if (this.season === 'spring') {
      // Gentle pastel spring warmth
      ctx.fillStyle = 'rgba(255, 236, 244, 0.10)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Colorful spring flower beds (park borders, intersection planters, school edge, station planter)
      const flowerBeds: Array<[number, number, number, number]> = [
        [640, 222, 40, 12], // Station roundabout planter
        [616, 405, 22, 10], // Intersection planters
        [760, 405, 22, 10],
        [616, 526, 22, 10],
        [760, 526, 22, 10],
        [625, 682, 48, 12], // Park north flower beds
        [810, 682, 52, 12],
        [585, 815, 14, 38], // Park west flower bed
        [670, 922, 56, 12], // Park south flower bed
        [98, 578, 65, 10], // Schoolyard flower bed
        [360, 578, 56, 10],
      ];
      const flowerCols = ['#f472b6', '#facc15', '#fb7185', '#fef08a', '#c084fc', '#ffffff'];
      for (const [bx, by, bw, bh] of flowerBeds) {
        const count = Math.max(6, Math.round((bw + bh) * 0.24));
        for (let i = 0; i < count; i++) {
          const fx = bx - bw * 0.5 + ((i * 37) % 100) * 0.01 * bw;
          const fy = by - bh * 0.5 + ((i * 61) % 100) * 0.01 * bh;
          ctx.fillStyle = flowerCols[i % flowerCols.length];
          ctx.beginPath();
          ctx.arc(fx, fy, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (this.season === 'summer') {
      // Bright lively summer sun warmth
      ctx.fillStyle = 'rgba(254, 249, 195, 0.08)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Festive blue/white plaza mats near park yagura & shopping street festival zone
      ctx.fillStyle = 'rgba(255, 245, 220, 0.35)';
      ctx.beginPath();
      ctx.ellipse(748, 748, 58, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.season === 'autumn') {
      // Warm golden-amber autumn ground wash
      ctx.fillStyle = 'rgba(217, 132, 46, 0.13)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Scattered fallen crimson/orange/gold leaves on park paths, mountain trail, riverbanks, schoolyard
      const leafAreas: Array<[number, number, number, number, number]> = [
        [195, 195, 120, 55, 22], // Mountain
        [740, 800, 165, 110, 34], // Park
        [240, 540, 150, 45, 18], // Schoolyard
        [1080, 810, 95, 110, 20], // Riverbank west
        [1475, 470, 55, 110, 16], // East meadow
        [260, 810, 160, 95, 18], // Residential yards
      ];
      const autumnCols = ['#dc2626', '#ea580c', '#f59e0b', '#d97706', '#b91c1c'];
      for (const [cx, cy, rx, ry, count] of leafAreas) {
        for (let i = 0; i < count; i++) {
          const lx = cx + Math.sin(i * 12.7 + cx) * rx;
          const ly = cy + Math.cos(i * 19.3 + cy) * ry;
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate((i * 1.3) % Math.PI);
          ctx.fillStyle = autumnCols[i % autumnCols.length];
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.ellipse(0, 0, 3.6, 1.9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    } else if (this.season === 'winter') {
      // Crisp winter frost wash across the diorama
      ctx.fillStyle = 'rgba(232, 244, 255, 0.42)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Soft snow blankets on grass, hills, schoolyard, park, residential yards & riverbanks
      // Carefully positioned off the asphalt roads so road markings & vehicles remain super crisp!
      const snowZones: Array<[number, number, number, number]> = [
        // Mountain snow slopes
        [190, 155, 165, 102],
        // North margins & lots
        [645, 152, 205, 80],
        [1060, 152, 130, 78],
        [1392, 152, 145, 80],
        // Schoolyard snow blanket
        [250, 458, 182, 126],
        // Meadow blocks around central intersection
        [578, 372, 72, 54],
        [578, 552, 72, 54],
        [824, 372, 86, 54],
        [824, 552, 86, 54],
        // Shopping street snow edges (light frost on plaza)
        [1124, 456, 178, 122],
        // Residential yards
        [274, 810, 205, 132],
        // Park snow lawn
        [755, 810, 192, 134],
        // Riverbanks & east meadows
        [1058, 795, 92, 145],
        [1485, 365, 95, 72],
        [1485, 560, 95, 75],
        [1460, 885, 135, 105],
      ];
      for (const [sx, sy, rx, ry] of snowZones) {
        const g = ctx.createRadialGradient(sx, sy, rx * 0.15, sx, sy, Math.max(rx, ry));
        g.addColorStop(0, 'rgba(252, 254, 255, 0.88)');
        g.addColorStop(0.75, 'rgba(241, 248, 255, 0.78)');
        g.addColorStop(1, 'rgba(241, 248, 255, 0)');
        ctx.fillStyle = g;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(1, ry / rx);
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Frosted / icy park pond at (845, 868)
      ctx.save();
      ctx.fillStyle = '#dbeafe';
      ctx.beginPath();
      ctx.ellipse(845, 868, 56, 30, -0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.beginPath();
      ctx.ellipse(838, 862, 42, 20, -0.08, 0, Math.PI * 2);
      ctx.fill();
      // Subtle crystalline ice sheen lines
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(816, 862);
      ctx.lineTo(836, 855);
      ctx.moveTo(848, 876);
      ctx.lineTo(874, 868);
      ctx.moveTo(830, 875);
      ctx.lineTo(846, 871);
      ctx.stroke();
      // Snowy stone rim around pond
      ctx.strokeStyle = 'rgba(248, 252, 255, 0.9)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(845, 868, 57, 31, -0.05, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Snowy river sandbar
      ctx.fillStyle = 'rgba(248, 252, 255, 0.88)';
      ctx.beginPath();
      ctx.ellipse(1225, 868, 24, 10, -0.55, 0, Math.PI * 2);
      ctx.fill();

      // Cute miniature snowman (雪だるま) in the park at (710, 748)
      this.drawParkSnowman(ctx, 710, 748);
    }

    ctx.restore();
  }

  /**
   * Top-layer seasonal decorations baked above buildings:
   * Spring sakura canopies, Summer Festival yagura/stalls/lanterns, Autumn foliage, Winter roof snow & snowy trees.
   */
  private drawSeasonalTopDecor(ctx: CanvasRenderingContext2D): void {
    ctx.save();

    // Tree canopy positions matching town_map.png trees
    const treeCrowns: Array<[number, number, number]> = [
      // Mountain trees
      [90, 195, 22],
      [158, 122, 20],
      [212, 142, 19],
      [268, 134, 20],
      [318, 196, 20],
      [130, 165, 18],
      [255, 190, 18],
      // Park trees & pond willow
      [602, 712, 23],
      [702, 708, 21],
      [852, 702, 22],
      [910, 810, 24],
      [615, 862, 22],
      [728, 915, 20],
      // Street & meadow trees
      [42, 330, 16],
      [42, 570, 16],
      [520, 340, 15],
      [1480, 380, 19],
      [1515, 530, 17],
      [1015, 705, 18],
      [1055, 880, 16],
      [1510, 920, 19],
    ];

    const drawFluffyCanopy = (
      tx: number,
      ty: number,
      tr: number,
      baseCol: string,
      midCol: string,
      hiCol: string,
      seed: number,
    ) => {
      const puffs: Array<[number, number, number]> = [
        [-0.42, 0.08, 0.56],
        [0.42, 0.1, 0.54],
        [-0.22, -0.28, 0.58],
        [0.24, -0.26, 0.55],
        [0, 0.24, 0.54],
        [0, -0.06, 0.62],
      ];
      ctx.fillStyle = baseCol;
      for (const [ox, oy, sr] of puffs) {
        const jx = Math.sin(seed * 3.1 + ox * 7) * 2.2;
        const jy = Math.cos(seed * 2.7 + oy * 7) * 1.8;
        ctx.beginPath();
        ctx.arc(tx + ox * tr + jx, ty + oy * tr + jy, tr * sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = midCol;
      for (let k = 0; k < 4; k++) {
        const [ox, oy, sr] = puffs[k];
        ctx.beginPath();
        ctx.arc(tx + ox * tr * 0.72, ty + oy * tr * 0.72 - 2, tr * sr * 0.78, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = hiCol;
      ctx.beginPath();
      ctx.arc(tx - tr * 0.18, ty - tr * 0.26, tr * 0.36, 0, Math.PI * 2);
      ctx.arc(tx + tr * 0.16, ty - tr * 0.18, tr * 0.28, 0, Math.PI * 2);
      ctx.fill();
    };

    if (this.season === 'spring') {
      // Full blooming cherry blossom canopies (桜) with organic multi-puff watercolor look
      for (let i = 0; i < treeCrowns.length; i++) {
        const [tx, ty, tr] = treeCrowns[i];
        drawFluffyCanopy(
          tx,
          ty,
          tr,
          'rgba(244, 158, 200, 0.76)',
          'rgba(252, 208, 232, 0.84)',
          'rgba(255, 244, 248, 0.80)',
          i + 1,
        );
      }
    } else if (this.season === 'autumn') {
      // Rich autumn foliage canopies (紅葉・イチョウ) with organic multi-puff watercolor look
      const palettes: Array<[string, string, string]> = [
        ['rgba(210, 66, 42, 0.78)', 'rgba(242, 118, 38, 0.80)', 'rgba(253, 186, 116, 0.65)'],
        ['rgba(224, 114, 34, 0.78)', 'rgba(245, 178, 36, 0.80)', 'rgba(254, 240, 138, 0.65)'],
        ['rgba(202, 138, 22, 0.78)', 'rgba(234, 179, 8, 0.80)', 'rgba(254, 249, 195, 0.65)'],
        ['rgba(185, 48, 38, 0.78)', 'rgba(234, 88, 52, 0.80)', 'rgba(253, 164, 128, 0.65)'],
      ];
      for (let i = 0; i < treeCrowns.length; i++) {
        const [tx, ty, tr] = treeCrowns[i];
        const [baseCol, midCol, hiCol] = palettes[i % palettes.length];
        drawFluffyCanopy(tx, ty, tr, baseCol, midCol, hiCol, i + 11);
      }
    } else if (this.season === 'winter') {
      // Fluffy snow-dusted tree crowns (sitting snugly on the upper crown of each tree)
      for (let i = 0; i < treeCrowns.length; i++) {
        const [tx, ty, tr] = treeCrowns[i];
        drawFluffyCanopy(
          tx,
          ty - tr * 0.14,
          tr * 0.82,
          'rgba(219, 234, 254, 0.72)',
          'rgba(248, 252, 255, 0.88)',
          'rgba(255, 255, 255, 0.92)',
          i + 23,
        );
      }

      // Snug snow frost blankets along building roofs (softly contoured, never floating above)
      const drawRoofSnow = (cx: number, cy: number, halfW: number, h: number) => {
        ctx.save();
        ctx.fillStyle = 'rgba(252, 254, 255, 0.88)';
        ctx.strokeStyle = 'rgba(186, 214, 240, 0.65)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx - halfW, cy + h * 0.35);
        ctx.quadraticCurveTo(cx - halfW * 0.45, cy - h * 0.7, cx, cy - h * 0.62);
        ctx.quadraticCurveTo(cx + halfW * 0.45, cy - h * 0.7, cx + halfW, cy + h * 0.35);
        ctx.quadraticCurveTo(cx, cy + h * 0.65, cx - halfW, cy + h * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };

      // Station, Police, Fire, School (snug on actual roof silhouettes)
      drawRoofSnow(645, 130, 68, 12);
      drawRoofSnow(1055, 126, 46, 10);
      drawRoofSnow(1392, 124, 52, 11);
      drawRoofSnow(222, 368, 76, 12);

      // Shopping street top & bottom rows
      for (const sx of [994, 1074, 1154, 1234]) {
        drawRoofSnow(sx, 366, 24, 8);
        drawRoofSnow(sx, 514, 24, 8);
      }

      // Residential houses (6 houses)
      const houseRoofs: Array<[number, number, number]> = [
        [125, 725, 26],
        [210, 728, 24],
        [342, 725, 27],
        [430, 728, 25],
        [137, 879, 28],
        [351, 877, 29],
      ];
      for (const [hx, hy, hw] of houseRoofs) {
        drawRoofSnow(hx, hy, hw, 9);
      }
    } else if (this.season === 'summer') {
      // Summer Festival (夏祭り): Park Yagura stage + Shopping street yatai stalls + Chochin lantern strings!
      this.drawSummerFestivalDecor(ctx);
    }

    ctx.restore();
  }

  private drawParkSnowman(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
  ): void {
    ctx.save();
    // Soft shadow
    ctx.fillStyle = 'rgba(100, 130, 165, 0.24)';
    ctx.beginPath();
    ctx.ellipse(x, y + 10, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Bottom snowball
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y + 2, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Red winter scarf
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(x - 7, y - 8, 14, 3.6);
    ctx.fillRect(x + 3, y - 6, 3.2, 7.5);
    // Head snowball
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y - 12, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Eyes & carrot nose
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(x - 2.6, y - 13.2, 1.1, 0, Math.PI * 2);
    ctx.arc(x + 2.6, y - 13.2, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(x, y - 11.8);
    ctx.lineTo(x + 5.5, y - 10.6);
    ctx.lineTo(x, y - 9.8);
    ctx.closePath();
    ctx.fill();
    // Cute red bucket hat
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x - 5.5, y - 24, 11, 7);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x - 7, y - 18, 14, 2);
    // Stick arms
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x - 9, y - 1);
    ctx.lineTo(x - 16, y - 6);
    ctx.moveTo(x + 9, y - 1);
    ctx.lineTo(x + 16, y - 6);
    ctx.stroke();
    ctx.restore();
  }

  private drawSummerFestivalDecor(ctx: CanvasRenderingContext2D): void {
    // 1. Park Bon-Odori Yagura (盆踊りやぐら) at (748, 742) - clear of park incident spots & pond
    const yx = 748;
    const yy = 742;
    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(65, 45, 25, 0.2)';
    ctx.beginPath();
    ctx.ellipse(yx, yy + 18, 28, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    // Wooden pillars
    ctx.fillStyle = '#8b5a2b';
    ctx.fillRect(yx - 19, yy - 16, 4, 34);
    ctx.fillRect(yx + 15, yy - 16, 4, 34);
    // Red-and-white striped festive cloth (紅白幕)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#fffdf7';
      ctx.fillRect(yx - 18 + i * 6, yy - 6, 6, 17);
    }
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(yx - 18, yy - 6, 36, 17);
    // Small taiko drum on top of yagura
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.ellipse(yx, yy - 11, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.ellipse(yx, yy - 11, 4.2, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Top roof canopy
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.moveTo(yx - 25, yy - 16);
    ctx.lineTo(yx, yy - 30);
    ctx.lineTo(yx + 25, yy - 16);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // 2. Festival Food Stalls (屋台) tucked neatly along shopping street edges
    const drawYatai = (sx: number, sy: number, stripeCol: string) => {
      ctx.save();
      ctx.fillStyle = 'rgba(65, 45, 25, 0.18)';
      ctx.fillRect(sx - 18, sy + 7, 36, 7);
      // Stall counter
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(sx - 16, sy - 4, 32, 13);
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(sx - 16, sy - 4, 32, 13);
      // Striped festival awning
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? stripeCol : '#ffffff';
        ctx.fillRect(sx - 18 + i * 6, sy - 14, 6, 11);
      }
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(sx - 18, sy - 14, 36, 11);
      // Tiny glowing lantern hanging at stall corner
      this.lanternSpots.push({ x: sx - 14, y: sy - 2, color: '#ef4444' });
      this.lanternSpots.push({ x: sx + 14, y: sy - 2, color: '#f97316' });
      ctx.restore();
    };
    drawYatai(985, 424, '#ef4444');
    drawYatai(1085, 424, '#2563eb');
    drawYatai(1195, 424, '#f97316');
    drawYatai(1035, 502, '#dc2626');
    drawYatai(1185, 502, '#0ea5e9');

    // 3. Strung Chochin Festival Lanterns (提灯) in park & shopping street
    const drawLanternString = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      count: number,
      sag = 10,
    ) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(92, 64, 42, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      const mx = (x1 + x2) * 0.5;
      const my = (y1 + y2) * 0.5 + sag;
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.stroke();

      for (let i = 1; i <= count; i++) {
        const u = i / (count + 1);
        const inv = 1 - u;
        const lx = inv * inv * x1 + 2 * inv * u * mx + u * u * x2;
        const ly = inv * inv * y1 + 2 * inv * u * my + u * u * y2;
        const isRed = i % 2 === 1;
        const col = isRed ? '#ef4444' : '#fffbeb';
        // Lantern body
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(lx, ly + 4, 4.4, 5.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isRed ? '#991b1b' : '#dc2626';
        ctx.lineWidth = 0.9;
        ctx.stroke();
        // Top/bottom caps
        ctx.fillStyle = '#292524';
        ctx.fillRect(lx - 2.2, ly - 1.5, 4.4, 1.5);
        ctx.fillRect(lx - 2.2, ly + 8.8, 4.4, 1.5);

        this.lanternSpots.push({
          x: lx,
          y: ly + 4,
          color: isRed ? '#ff6b4a' : '#fde047',
        });
      }
      ctx.restore();
    };

    // Park radiating lantern strings from yagura
    drawLanternString(yx, yy - 24, 620, 718, 5, 12);
    drawLanternString(yx, yy - 24, 868, 718, 5, 12);
    drawLanternString(yx, yy - 24, 635, 845, 5, 10);
    drawLanternString(yx, yy - 24, 862, 825, 5, 10);

    // Shopping street overhead festival lantern strings
    drawLanternString(950, 412, 1275, 412, 9, 14);
    drawLanternString(950, 492, 1275, 492, 9, 12);
  }

  private drawIllustratedBuildingsOverlay(ctx: CanvasRenderingContext2D): void {
    const drawGroundedSprite = (
      key: SpriteKey,
      cx: number,
      cy: number,
      maxW: number,
      maxH: number,
      flipX = false,
      shadowRx = maxW * 0.34,
      shadowRy = maxH * 0.14,
      shadowOffsetY = maxH * 0.32,
    ) => {
      const img = this.sprites[key];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.fillStyle = 'rgba(72, 58, 38, 0.12)';
      ctx.beginPath();
      ctx.ellipse(cx, cy + shadowOffsetY, shadowRx, shadowRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      this.drawSpriteFit(ctx, key, cx, cy, maxW, maxH, flipX);
    };

    // Station building
    drawGroundedSprite('landmarkStation', 645, 146, 285, 130, false, 96, 18, 42);

    // Police station & parked patrol car
    drawGroundedSprite('landmarkPolice', 1055, 148, 240, 128, false, 78, 17, 42);
    drawGroundedSprite('unitPolice', 1138, 214, 52, 38, false, 18, 6, 11);

    // Fire station & parked fire truck + ambulance
    drawGroundedSprite('landmarkFire', 1392, 146, 265, 136, false, 84, 18, 46);
    drawGroundedSprite('unitFire', 1330, 216, 56, 40, false, 19, 6, 12);
    drawGroundedSprite('unitAmbulance', 1412, 216, 54, 40, false, 18, 6, 12);

    // Main school building
    drawGroundedSprite('landmarkSchool', 222, 392, 290, 145, false, 102, 20, 48);

    // Shopping street (top & bottom rows of 4 shops each)
    const shopXs = [958, 1038, 1118, 1198];
    shopXs.forEach((x, idx) => {
      drawGroundedSprite('landmarkShop', x + 36, 386, 86, 86, idx % 2 === 1, 30, 9, 28);
      drawGroundedSprite('landmarkShop', x + 36, 534, 84, 84, idx % 2 === 0, 29, 9, 27);
    });

    // Residential houses (6 houses)
    const houses: Array<[number, number, number, number]> = [
      [88, 702, 74, 58],
      [176, 708, 68, 54],
      [304, 702, 76, 58],
      [394, 708, 72, 54],
      [98, 856, 78, 60],
      [310, 854, 82, 60],
    ];
    houses.forEach(([x, y, w, h], idx) => {
      drawGroundedSprite(
        'landmarkHouse',
        x + w * 0.5,
        y + h * 0.65,
        w + 22,
        h + 36,
        idx % 2 === 1,
        30,
        10,
        29,
      );
    });
  }

  private drawStaticRiver(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    // Grassy riverbank (河川敷)
    ctx.beginPath();
    ctx.moveTo(1560, 620);
    ctx.bezierCurveTo(1370, 650, 1210, 720, 1080, 995);
    ctx.lineTo(1595, 995);
    ctx.lineTo(1595, 620);
    ctx.closePath();
    ctx.fillStyle = '#a8cf7e';
    ctx.fill();

    // Stone embankment outline
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(1585, 675);
    ctx.bezierCurveTo(1390, 710, 1265, 785, 1175, 1000);
    ctx.strokeStyle = '#d8d2c3';
    ctx.lineWidth = 132;
    ctx.stroke();

    // River water body
    ctx.beginPath();
    ctx.moveTo(1585, 675);
    ctx.bezierCurveTo(1390, 710, 1265, 785, 1175, 1000);
    ctx.strokeStyle = '#5bb4e0';
    ctx.lineWidth = 104;
    ctx.stroke();

    // Deeper center current
    ctx.beginPath();
    ctx.moveTo(1585, 675);
    ctx.bezierCurveTo(1390, 710, 1265, 785, 1175, 1000);
    ctx.strokeStyle = '#4aa2d0';
    ctx.lineWidth = 54;
    ctx.stroke();

    // Small sandbar (中洲) for river_stranded scenario
    ctx.fillStyle = '#e7d8a8';
    ctx.beginPath();
    ctx.ellipse(1225, 868, 28, 13, -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9ac774';
    ctx.beginPath();
    ctx.ellipse(1225, 865, 18, 7, -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawRoadNetwork(ctx: CanvasRenderingContext2D): void {
    // Sidewalks first
    const drawRoad = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      width: number,
      color: string,
    ) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'square';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const segments: Array<[number, number, number, number, number]> = [
      // Horizontal main roads
      [480, 465, 935, 465, 64], // Central Main Avenue (between School and Shopping Street)
      [1310, 465, 1595, 465, 56], // Far East Avenue
      [350, 280, 1460, 280, 44], // North Station-Police-Fire Road
      [250, 635, 1180, 635, 44], // South Residential-Park Road
      // Vertical main roads
      [690, 235, 690, 635, 64], // Central North-South Avenue (ends cleanly at park road)
      [480, 280, 480, 635, 42], // West Avenue (School / Residential)
      [1065, 240, 1065, 322, 42], // Police Station connector
      [1065, 585, 1065, 645, 42], // Shopping south connector
      [1380, 240, 1380, 745, 42], // Far East Fire Station to Bridge
      // Bridge approach
      [1065, 635, 1315, 745, 40],
      [1315, 745, 1495, 825, 40],
    ];

    // Sidewalk border
    for (const [x1, y1, x2, y2, w] of segments) {
      drawRoad(x1, y1, x2, y2, w + 18, '#ece4d3');
    }
    // Asphalt
    for (const [x1, y1, x2, y2, w] of segments) {
      drawRoad(x1, y1, x2, y2, w, '#606973');
    }

    // Center dashed markings
    ctx.save();
    ctx.strokeStyle = '#f3efe4';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([12, 12]);
    for (const [x1, y1, x2, y2, w] of segments) {
      if (w >= 42) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Intersection center box & zebra crosswalks
    ctx.fillStyle = '#606973';
    ctx.fillRect(654, 429, 72, 72);

    const drawCrosswalk = (
      cx: number,
      cy: number,
      horiz: boolean,
      span = 52,
    ) => {
      ctx.fillStyle = '#f8f5ec';
      for (let i = -2; i <= 2; i++) {
        if (horiz) {
          ctx.fillRect(cx - 10, cy + i * 10 - 3, 20, 5.5);
        } else {
          ctx.fillRect(cx + i * 10 - 3, cy - 10, 5.5, 20);
        }
      }
      void span;
    };
    drawCrosswalk(638, 465, true);
    drawCrosswalk(742, 465, true);
    drawCrosswalk(690, 413, false);
    drawCrosswalk(690, 517, false);
    // School crosswalk
    drawCrosswalk(480, 418, false);
  }

  private drawBridge(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.translate(1315, 745);
    ctx.rotate(0.42);
    // Bridge shadow on river
    ctx.fillStyle = 'rgba(30, 65, 90, 0.24)';
    ctx.fillRect(-62, -22, 124, 54);
    // Deck
    ctx.fillStyle = '#737d87';
    ctx.fillRect(-60, -22, 120, 44);
    // Sidewalks
    ctx.fillStyle = '#e7decb';
    ctx.fillRect(-60, -26, 120, 7);
    ctx.fillRect(-60, 19, 120, 7);
    // Warm timber/red-ochre bridge railings
    ctx.fillStyle = '#c85a3b';
    ctx.fillRect(-60, -28, 120, 4);
    ctx.fillRect(-60, 24, 120, 4);
    for (let x = -54; x <= 54; x += 18) {
      ctx.fillStyle = '#a3442a';
      ctx.fillRect(x - 2, -30, 4, 7);
      ctx.fillRect(x - 2, 23, 4, 7);
    }
    ctx.restore();
  }

  private drawRailway(ctx: CanvasRenderingContext2D): void {
    // Gravel bed
    ctx.fillStyle = '#b9b4a6';
    ctx.fillRect(0, 52, WORLD_W, 30);
    // Ties
    ctx.fillStyle = '#7d6852';
    for (let x = 8; x < WORLD_W; x += 14) {
      ctx.fillRect(x, 57, 4, 20);
    }
    // Steel rails
    ctx.fillStyle = '#535c66';
    ctx.fillRect(0, 60, WORLD_W, 3);
    ctx.fillRect(0, 72, WORLD_W, 3);
  }

  private drawMountain(ctx: CanvasRenderingContext2D): void {
    // Layered warm green hills (NW)
    ctx.save();
    ctx.fillStyle = '#7fb069';
    ctx.beginPath();
    ctx.moveTo(20, 260);
    ctx.quadraticCurveTo(115, 35, 235, 115);
    ctx.quadraticCurveTo(315, 55, 375, 260);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#6da158';
    ctx.beginPath();
    ctx.moveTo(35, 260);
    ctx.quadraticCurveTo(155, 78, 285, 260);
    ctx.closePath();
    ctx.fill();

    // Winding hiking path
    ctx.strokeStyle = '#d9c49e';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(260, 255);
    ctx.quadraticCurveTo(225, 200, 175, 180);
    ctx.quadraticCurveTo(145, 165, 145, 130);
    ctx.stroke();

    // Trees on mountain
    const mTrees = [
      [85, 195, 22], [118, 152, 20], [160, 118, 22], [205, 140, 20],
      [255, 128, 21], [295, 165, 22], [325, 210, 19], [100, 232, 18],
      [188, 218, 19], [285, 218, 18],
    ];
    for (const [x, y, r] of mTrees) {
      this.drawMiniTree(ctx, x, y, r, true);
    }
    ctx.restore();
  }

  private drawSpriteFit(
    ctx: CanvasRenderingContext2D,
    key: SpriteKey,
    cx: number,
    cy: number,
    maxW: number,
    maxH: number,
    flipX = false,
  ): boolean {
    const img = this.sprites[key];
    if (!img || !img.complete || img.naturalWidth === 0) return false;
    const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.save();
    ctx.translate(cx, cy);
    if (flipX) ctx.scale(-1, 1);
    ctx.drawImage(img, -dw * 0.5, -dh * 0.5, dw, dh);
    ctx.restore();
    return true;
  }

  private drawStation(ctx: CanvasRenderingContext2D): void {
    // Platform & plaza
    ctx.fillStyle = '#e5ddcb';
    this.roundRect(ctx, 430, 82, 430, 162, 14);
    ctx.fill();

    // Platform roof canopy
    ctx.fillStyle = '#4c7ba3';
    ctx.fillRect(450, 82, 390, 20);
    ctx.fillStyle = '#6799c4';
    ctx.fillRect(450, 82, 390, 8);

    // Main Station Building (illustrated sprite with vector fallback)
    if (!this.drawSpriteFit(ctx, 'landmarkStation', 645, 146, 285, 130)) {
      this.drawBuilding(ctx, 540, 108, 210, 62, 24, '#f8f3e7', '#4e7da3', '#3b6485');
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(645, 126, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3b6485';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Rotary island
    ctx.fillStyle = '#8dbd6d';
    ctx.beginPath();
    ctx.ellipse(645, 218, 46, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d5ccb8';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Bicycle parking area (east side of station)
    ctx.fillStyle = '#d4dde3';
    ctx.fillRect(765, 148, 78, 36);
    ctx.strokeStyle = '#738594';
    ctx.lineWidth = 2;
    for (let x = 776; x <= 832; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 154);
      ctx.lineTo(x, 178);
      ctx.stroke();
    }
  }

  private drawPoliceStation(ctx: CanvasRenderingContext2D): void {
    // Courtyard
    ctx.fillStyle = '#e5e8ec';
    this.roundRect(ctx, 935, 92, 265, 152, 12);
    ctx.fill();

    // Police Station Building
    if (!this.drawSpriteFit(ctx, 'landmarkPolice', 1055, 148, 240, 128)) {
      this.drawBuilding(ctx, 965, 104, 200, 74, 28, '#f4f6f9', '#355c8a', '#244163');
      ctx.fillStyle = '#f2be38';
      ctx.beginPath();
      ctx.arc(1065, 130, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // Parked patrol car in front
    if (!this.drawSpriteFit(ctx, 'unitPolice', 1138, 214, 52, 38)) {
      this.drawMiniCar(ctx, 1118, 214, 0, '#1e293b', true);
    }
  }

  private drawFireStation(ctx: CanvasRenderingContext2D): void {
    // Apron
    ctx.fillStyle = '#ebe5dc';
    this.roundRect(ctx, 1255, 92, 285, 152, 12);
    ctx.fill();

    // Main Fire Station
    if (!this.drawSpriteFit(ctx, 'landmarkFire', 1392, 146, 265, 136)) {
      this.drawBuilding(ctx, 1278, 104, 215, 76, 28, '#faf4ea', '#d6453a', '#a83128');
      this.drawBuilding(ctx, 1468, 86, 48, 48, 46, '#faf4ea', '#d6453a', '#a83128');
    }

    // Parked miniature fire truck & ambulance
    if (!this.drawSpriteFit(ctx, 'unitFire', 1330, 216, 56, 40)) {
      this.drawMiniCar(ctx, 1327, 214, Math.PI / 2, '#d93829');
    }
    if (!this.drawSpriteFit(ctx, 'unitAmbulance', 1412, 216, 54, 40)) {
      this.drawMiniCar(ctx, 1403, 214, Math.PI / 2, '#ffffff');
    }
  }

  private drawSchool(ctx: CanvasRenderingContext2D): void {
    // Schoolyard sand
    ctx.fillStyle = '#ead7ad';
    this.roundRect(ctx, 68, 326, 368, 265, 14);
    ctx.fill();
    ctx.strokeStyle = '#9db97b';
    ctx.lineWidth = 4;
    ctx.stroke();

    // White oval running track
    ctx.strokeStyle = '#fffaf0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(255, 518, 122, 44, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Main school building
    if (!this.drawSpriteFit(ctx, 'landmarkSchool', 222, 392, 290, 145)) {
      this.drawBuilding(ctx, 94, 342, 232, 68, 34, '#fbf5e6', '#c97b4b', '#9e5c34');
      ctx.fillStyle = '#8bc2db';
      for (let x = 110; x <= 300; x += 24) {
        ctx.fillRect(x, 386, 14, 10);
        ctx.fillRect(x, 400, 14, 10);
      }
    }

    // Gymnasium
    this.drawBuilding(ctx, 348, 362, 68, 78, 24, '#f2ede2', '#709176', '#537059');

    // School gate
    ctx.fillStyle = '#8b6a4e';
    ctx.fillRect(426, 412, 10, 12);
    ctx.fillRect(426, 444, 10, 12);
  }

  private drawIntersectionDecor(ctx: CanvasRenderingContext2D): void {
    // Corner planters around the central intersection
    const corners = [
      [620, 402],
      [760, 402],
      [620, 528],
      [760, 528],
    ];
    for (const [x, y] of corners) {
      ctx.fillStyle = '#d9cfbc';
      this.roundRect(ctx, x - 16, y - 10, 32, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#7bb867';
      ctx.beginPath();
      ctx.arc(x - 6, y, 7, 0, Math.PI * 2);
      ctx.arc(x + 6, y, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawShoppingStreet(ctx: CanvasRenderingContext2D): void {
    // Warm cobblestone promenade
    ctx.fillStyle = '#e7dcc8';
    this.roundRect(ctx, 940, 326, 365, 255, 14);
    ctx.fill();

    // Inner pedestrian street
    ctx.fillStyle = '#d6c6ad';
    ctx.fillRect(952, 444, 340, 42);

    // Top row of 4 charming shops
    const topShops: Array<[number, string, string]> = [
      [958, '#e06c55', '#f7f1e3'],
      [1038, '#4e91c4', '#f7f1e3'],
      [1118, '#e3a53b', '#f7f1e3'],
      [1198, '#5ea87d', '#f7f1e3'],
    ];
    topShops.forEach(([x, roof, wall], idx) => {
      if (!this.drawSpriteFit(ctx, 'landmarkShop', x + 36, 386, 86, 86, idx % 2 === 1)) {
        this.drawBuilding(ctx, x, 344, 70, 62, 24, wall, roof, '#5a4a3f');
      }
    });

    // Bottom row of 4 shops
    const botShops: Array<[number, string, string]> = [
      [958, '#d47fa6', '#fbf6ec'],
      [1038, '#55a6a6', '#fbf6ec'],
      [1118, '#d97a4a', '#fbf6ec'],
      [1198, '#7d8cc4', '#fbf6ec'],
    ];
    botShops.forEach(([x, roof, wall], idx) => {
      if (!this.drawSpriteFit(ctx, 'landmarkShop', x + 36, 534, 84, 84, idx % 2 === 0)) {
        this.drawBuilding(ctx, x, 502, 70, 58, 22, wall, roof, '#5a4a3f');
      }
    });
  }

  private drawResidentialArea(ctx: CanvasRenderingContext2D): void {
    // Quiet neighborhood block
    ctx.fillStyle = '#d7e3b9';
    this.roundRect(ctx, 64, 672, 425, 276, 16);
    ctx.fill();

    // Internal residential lane
    ctx.fillStyle = '#8b939b';
    ctx.fillRect(100, 818, 378, 22);
    ctx.fillRect(258, 672, 22, 250);

    // 6 Charming Japanese Houses
    const houses: Array<[number, number, number, number, string]> = [
      [88, 702, 74, 58, '#d96c4d'],
      [176, 708, 68, 54, '#5180ad'],
      [304, 702, 76, 58, '#df9f44'],
      [394, 708, 72, 54, '#65a67b'],
      [98, 856, 78, 60, '#c97b63'],
      [310, 854, 82, 60, '#5a7ea3'],
    ];
    houses.forEach(([x, y, w, h, roof], idx) => {
      if (
        !this.drawSpriteFit(
          ctx,
          'landmarkHouse',
          x + w * 0.5,
          y + h * 0.65,
          w + 22,
          h + 36,
          idx % 2 === 1,
        )
      ) {
        this.drawHouse(ctx, x, y, w, h, roof);
      }
    });

    // Parked family car in driveway
    this.drawMiniCar(ctx, 212, 878, 0, '#e8e4d8');
  }

  private drawPark(ctx: CanvasRenderingContext2D): void {
    // Lush park lawn
    ctx.fillStyle = '#9fcc76';
    this.roundRect(ctx, 562, 674, 386, 274, 24);
    ctx.fill();
    ctx.strokeStyle = '#7eab58';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Curved walking path
    ctx.strokeStyle = '#ede2c8';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(600, 912);
    ctx.quadraticCurveTo(750, 850, 910, 740);
    ctx.stroke();

    // Duck pond
    ctx.fillStyle = '#62bce6';
    ctx.beginPath();
    ctx.ellipse(845, 868, 64, 36, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d2c9b4';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Playground: Red slide & swings
    ctx.fillStyle = '#e05848';
    ctx.fillRect(622, 738, 12, 34);
    ctx.beginPath();
    ctx.moveTo(634, 742);
    ctx.lineTo(670, 774);
    ctx.lineTo(660, 778);
    ctx.lineTo(630, 750);
    ctx.closePath();
    ctx.fill();

    // Benches
    ctx.fillStyle = '#a86e42';
    ctx.fillRect(720, 792, 32, 9);
    ctx.fillRect(795, 738, 32, 9);

    // Park trees
    const pTrees = [
      [602, 712, 22], [702, 708, 20], [898, 708, 22],
      [615, 862, 21], [728, 915, 20],
    ];
    for (const [x, y, r] of pTrees) {
      this.drawMiniTree(ctx, x, y, r, false);
    }
  }

  private drawScatterTrees(ctx: CanvasRenderingContext2D): void {
    const trees = [
      [42, 330, 18], [42, 570, 18], [520, 340, 16], [902, 340, 16],
      [1330, 350, 18], [1480, 380, 20], [1515, 530, 19],
      [1015, 705, 19], [1055, 880, 18], [1510, 920, 20],
    ];
    for (const [x, y, r] of trees) {
      this.drawMiniTree(ctx, x, y, r, false);
    }
  }

  private drawBuilding(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    depth: number,
    wallColor: string,
    roofColor: string,
    trimColor: string,
  ): void {
    // Soft drop shadow
    ctx.fillStyle = 'rgba(42, 52, 38, 0.17)';
    this.roundRect(ctx, x + 8, y + depth + 6, w, h, 6);
    ctx.fill();

    // Front extruded wall
    ctx.fillStyle = wallColor;
    ctx.fillRect(x, y + h - 8, w, depth + 8);
    ctx.strokeStyle = 'rgba(60, 50, 40, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y + h - 8, w, depth + 8);

    // Roof top
    ctx.fillStyle = roofColor;
    this.roundRect(ctx, x - 2, y, w + 4, h, 5);
    ctx.fill();
    ctx.strokeStyle = trimColor;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  private drawHouse(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    roofColor: string,
  ): void {
    // Shadow
    ctx.fillStyle = 'rgba(42, 52, 38, 0.16)';
    ctx.fillRect(x + 7, y + 20, w, h);

    // Wall
    ctx.fillStyle = '#fcf8ee';
    ctx.fillRect(x, y + h * 0.45, w, h * 0.72);
    ctx.strokeStyle = '#d9cfb9';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y + h * 0.45, w, h * 0.72);

    // Windows
    ctx.fillStyle = '#8cc2dc';
    ctx.fillRect(x + 10, y + h * 0.68, 14, 12);
    ctx.fillRect(x + w - 24, y + h * 0.68, 14, 12);
    // Door
    ctx.fillStyle = '#9c6844';
    ctx.fillRect(x + w * 0.5 - 6, y + h * 0.72, 12, h * 0.45);

    // Gable roof
    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.moveTo(x - 4, y + h * 0.52);
    ctx.lineTo(x + w * 0.5, y);
    ctx.lineTo(x + w + 4, y + h * 0.52);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40, 30, 20, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  private drawMiniTree(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    pine: boolean,
  ): void {
    // Shadow
    ctx.fillStyle = 'rgba(35, 50, 30, 0.18)';
    ctx.beginPath();
    ctx.ellipse(x + 5, y + r * 0.55, r * 0.78, r * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Trunk
    ctx.fillStyle = '#8b5e3c';
    ctx.fillRect(x - 3, y, 6, r * 0.6);

    if (pine) {
      ctx.fillStyle = '#4e8a4d';
      ctx.beginPath();
      ctx.moveTo(x, y - r * 1.15);
      ctx.lineTo(x - r * 0.85, y + r * 0.25);
      ctx.lineTo(x + r * 0.85, y + r * 0.25);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#62a858';
      ctx.beginPath();
      ctx.arc(x, y - r * 0.25, r * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7dc26b';
      ctx.beginPath();
      ctx.arc(x - r * 0.25, y - r * 0.45, r * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawRiverAnimation(ctx: CanvasRenderingContext2D): void {
    const t = this.time;
    ctx.save();

    // 1. Flowing shimmer waves along the river (upstream & downstream of the red bridge)
    ctx.lineCap = 'round';
    const ripplePts: Array<[number, number, number]> = [
      [1530, 686, 1.0],
      [1475, 704, 0.9],
      [1425, 725, 0.85],
      [1300, 792, 0.95],
      [1262, 838, 0.9],
      [1246, 882, 0.85],
      [1202, 922, 0.95],
      [1178, 965, 0.9],
    ];
    ripplePts.forEach(([rx, ry, scale], idx) => {
      const flow = (t * 0.55 + idx * 0.37) % 1;
      const shiftX = -flow * 16 + Math.sin(t * 2.1 + idx) * 3;
      const shiftY = flow * 12;
      const alpha = Math.sin(flow * Math.PI) * 0.62;
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(rx + shiftX - 11 * scale, ry + shiftY);
      ctx.quadraticCurveTo(
        rx + shiftX,
        ry + shiftY - 3.5 * scale,
        rx + shiftX + 11 * scale,
        ry + shiftY,
      );
      ctx.stroke();
    });

    // 2. Twinkling water glints on the river (suppressed in rain; replaced by raindrop rings)
    if (this.weather === 'rainy') {
      const riverRainDrops: Array<[number, number, number]> = [
        [1520, 695, 0.0],
        [1460, 712, 0.35],
        [1395, 735, 0.7],
        [1288, 815, 0.18],
        [1245, 865, 0.52],
        [1215, 920, 0.82],
        [1182, 965, 0.44],
        [835, 862, 0.25],
        [858, 874, 0.68],
      ];
      for (const [rx, ry, off] of riverRainDrops) {
        const p = (t * 1.45 + off) % 1;
        ctx.strokeStyle = `rgba(224, 242, 254, ${((1 - p) * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(rx, ry, 2 + p * 11, 1 + p * 5.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      const glintPts: Array<[number, number]> = [
        [1515, 700],
        [1455, 718],
        [1285, 812],
        [1235, 902],
        [1190, 955],
      ];
      const glintColor =
        this.timeOfDay === 'evening'
          ? '255, 214, 150'
          : this.timeOfDay === 'night'
            ? '196, 224, 255'
            : '255, 253, 230';
      glintPts.forEach(([gx, gy], idx) => {
        const tw = Math.max(0, Math.sin(t * 3.1 + idx * 1.9));
        if (tw < 0.35) return;
        const s = (tw - 0.35) * 6.5;
        ctx.fillStyle = `rgba(${glintColor}, ${(tw * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(gx, gy - s);
        ctx.lineTo(gx + s * 0.28, gy - s * 0.28);
        ctx.lineTo(gx + s, gy);
        ctx.lineTo(gx + s * 0.28, gy + s * 0.28);
        ctx.lineTo(gx, gy + s);
        ctx.lineTo(gx - s * 0.28, gy + s * 0.28);
        ctx.lineTo(gx - s, gy);
        ctx.lineTo(gx - s * 0.28, gy - s * 0.28);
        ctx.closePath();
        ctx.fill();
      });
    }

    // 3. Park pond shimmering ripples & tiny swimming ducks at (845, 868)
    // In winter the pond is frozen: show delicate crystalline glints instead of ripples/duck
    if (this.season === 'winter') {
      const iceGlints: Array<[number, number]> = [
        [825, 860],
        [855, 866],
        [838, 876],
      ];
      iceGlints.forEach(([gx, gy], idx) => {
        const tw = Math.max(0, Math.sin(t * 2.6 + idx * 2.1));
        if (tw < 0.4) return;
        const s = (tw - 0.4) * 5.2;
        ctx.fillStyle = `rgba(255, 255, 255, ${(tw * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(gx, gy - s);
        ctx.lineTo(gx + s * 0.28, gy - s * 0.28);
        ctx.lineTo(gx + s, gy);
        ctx.lineTo(gx + s * 0.28, gy + s * 0.28);
        ctx.lineTo(gx, gy + s);
        ctx.lineTo(gx - s * 0.28, gy + s * 0.28);
        ctx.lineTo(gx - s, gy);
        ctx.lineTo(gx - s * 0.28, gy - s * 0.28);
        ctx.closePath();
        ctx.fill();
      });
    } else {
      const pondRipples: Array<[number, number, number]> = [
        [832, 864, 0],
        [862, 876, 0.5],
      ];
      for (const [px, py, offset] of pondRipples) {
        const p = (t * 0.42 + offset) % 1;
        ctx.strokeStyle = `rgba(255, 255, 255, ${((1 - p) * 0.48).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(px, py, 6 + p * 22, 3.5 + p * 11, -0.1, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Pond shimmer dashes
      const pShift = Math.sin(t * 2.0) * 5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(824 + pShift, 858);
      ctx.quadraticCurveTo(834 + pShift, 855, 844 + pShift, 858);
      ctx.moveTo(850 - pShift, 878);
      ctx.quadraticCurveTo(860 - pShift, 875, 870 - pShift, 878);
      ctx.stroke();

      // Cute miniature duck gliding gently on the park pond
      const duckAng = t * 0.48;
      const dx = 845 + Math.cos(duckAng) * 24;
      const dy = 868 + Math.sin(duckAng * 2) * 8;
      const duckFlip = -Math.sin(duckAng) < 0 ? -1 : 1;
      // Tiny wake behind duck
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(dx - duckFlip * 6, dy + 1, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      // Duck body
      ctx.fillStyle = '#fff9db';
      ctx.beginPath();
      ctx.ellipse(dx, dy, 4.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      // Duck head
      ctx.beginPath();
      ctx.arc(dx + duckFlip * 3.2, dy - 2.4, 2.3, 0, Math.PI * 2);
      ctx.fill();
      // Tiny orange beak
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(dx + duckFlip * 5.2, dy - 2.1, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  private drawSwayingFoliage(ctx: CanvasRenderingContext2D): void {
    const t = this.time;
    ctx.save();
    for (let i = 0; i < this.foliageClusters.length; i++) {
      const f = this.foliageClusters[i];
      const swayX = Math.sin(t * 1.45 + f.phase) * f.amp;
      const swayY = Math.cos(t * 1.15 + f.phase * 1.3) * (f.amp * 0.45);
      ctx.fillStyle =
        this.season === 'spring'
          ? 'rgba(253, 212, 232, 0.34)'
          : this.season === 'autumn'
            ? i % 2 === 0
              ? 'rgba(251, 146, 60, 0.30)'
              : 'rgba(250, 204, 21, 0.28)'
            : this.season === 'winter'
              ? 'rgba(240, 249, 255, 0.34)'
              : f.color;
      ctx.beginPath();
      ctx.ellipse(
        f.x + swayX,
        f.y + swayY,
        f.r * 0.72,
        f.r * 0.55,
        Math.sin(t * 0.9 + f.phase) * 0.12,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.restore();
  }

  private drawTrafficLights(ctx: CanvasRenderingContext2D): void {
    const phase = this.time % 15;
    const ewColor = phase < 6 ? '#2ecc71' : phase < 7.5 ? '#f1c40f' : '#e74c3c';
    const nsColor = phase >= 7.5 && phase < 13.5 ? '#2ecc71' : phase >= 13.5 ? '#f1c40f' : '#e74c3c';

    const drawSignal = (x: number, y: number, color: string) => {
      ctx.fillStyle = '#363d45';
      ctx.fillRect(x - 5, y - 5, 10, 10);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 3.6, 0, Math.PI * 2);
      ctx.fill();
    };
    drawSignal(650, 428, ewColor);
    drawSignal(730, 502, ewColor);
    drawSignal(730, 428, nsColor);
    drawSignal(650, 502, nsColor);
  }

  private drawTrain(ctx: CanvasRenderingContext2D): void {
    const isLit = this.timeOfDay === 'night' || this.timeOfDay === 'evening';
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const cx = this.trainX - i * 74;
      if (cx < -90 || cx > WORLD_W + 90) continue;
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      this.roundRect(ctx, cx + 3, 64, 66, 22, 5);
      ctx.fill();
      // Car body
      ctx.fillStyle = '#f5f2e8';
      this.roundRect(ctx, cx, 60, 66, 20, 5);
      ctx.fill();
      // Blue stripe
      ctx.fillStyle = '#3b82c4';
      ctx.fillRect(cx + 2, 70, 62, 5);
      // Windows (warm lit yellow in evening/night)
      ctx.fillStyle = isLit ? '#fde68a' : '#7ab8db';
      for (let w = 8; w <= 50; w += 14) {
        ctx.fillRect(cx + w, 63, 9, 5);
      }
    }
    ctx.restore();
  }

  private drawMiniCar(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    angle: number,
    color: string,
    isPolice = false,
  ): void {
    const lightsOn =
      this.timeOfDay === 'night' ||
      this.timeOfDay === 'evening' ||
      this.weather === 'rainy';
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    // Soft headlight cone on the asphalt
    if (lightsOn) {
      const coneLen = this.timeOfDay === 'night' ? 42 : 28;
      const alpha = this.timeOfDay === 'night' ? 0.36 : 0.2;
      const g = ctx.createLinearGradient(12, 0, 12 + coneLen, 0);
      g.addColorStop(0, `rgba(255, 245, 190, ${alpha})`);
      g.addColorStop(1, 'rgba(255, 245, 190, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(12, -5);
      ctx.lineTo(12 + coneLen, -14);
      ctx.lineTo(12 + coneLen, 14);
      ctx.lineTo(12, 5);
      ctx.closePath();
      ctx.fill();
    }
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    this.roundRect(ctx, -12, -6, 26, 15, 4);
    ctx.fill();
    // Body
    ctx.fillStyle = isPolice ? '#ffffff' : color;
    this.roundRect(ctx, -13, -7, 26, 14, 4);
    ctx.fill();
    if (isPolice) {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-13, -7, 8, 14);
      ctx.fillRect(5, -7, 8, 14);
    }
    // Windshield
    ctx.fillStyle = '#9dd2ea';
    ctx.fillRect(-4, -5, 9, 10);
    // Tiny front headlights & rear taillights when lights are on
    if (lightsOn) {
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(11, -5.5, 2.5, 3);
      ctx.fillRect(11, 2.5, 2.5, 3);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-13.5, -5.5, 2, 3);
      ctx.fillRect(-13.5, 2.5, 2, 3);
    }
    ctx.restore();
  }

  private drawTinyPerson(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    shirt: string,
    bob = 0,
    umbrellaColor?: string,
  ): void {
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.ellipse(x, y + 6, umbrellaColor ? 6.5 : 4.5, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Body
    ctx.fillStyle = shirt;
    ctx.beginPath();
    ctx.arc(x, y + bob, 4.5, 0, Math.PI * 2);
    ctx.fill();
    // Head
    ctx.fillStyle = '#f8d5b8';
    ctx.beginPath();
    ctx.arc(x, y - 5 + bob, 3.6, 0, Math.PI * 2);
    ctx.fill();
    // Hair cap
    ctx.fillStyle = '#3d2f28';
    ctx.beginPath();
    ctx.arc(x, y - 6.3 + bob, 3.2, Math.PI, Math.PI * 2);
    ctx.fill();

    // Cute colorful miniature umbrella on rainy days
    if (umbrellaColor) {
      const ux = x + 1.5;
      const uy = y - 10 + bob;
      ctx.save();
      // Umbrella canopy
      ctx.fillStyle = umbrellaColor;
      ctx.beginPath();
      ctx.arc(ux, uy, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      // Subtle radial ribs
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 0.7;
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        ctx.beginPath();
        ctx.moveTo(ux, uy);
        ctx.lineTo(ux + Math.cos(a) * 7.8, uy + Math.sin(a) * 7.8);
        ctx.stroke();
      }
      // Center wooden tip
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(ux, uy, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawEmergencyVehicle(
    ctx: CanvasRenderingContext2D,
    v: DispatchVehicle,
  ): void {
    const spriteKey: SpriteKey =
      v.unit === 'fire'
        ? 'unitFire'
        : v.unit === 'ambulance'
          ? 'unitAmbulance'
          : 'unitPolice';
    const goingLeft = Math.cos(v.angle) < -0.15;
    const bounce = v.arrived ? 0 : Math.sin(this.time * 17) * 1.6;
    const speedHz = v.arrived ? 7 : 18;
    const flashPhase = Math.sin(this.time * speedHz);
    const flash = flashPhase > 0;
    const spin = this.time * (v.arrived ? 4.2 : 9.5);

    const primaryRgb = v.unit === 'police' ? (flash ? '239, 68, 68' : '59, 130, 246') : '255, 48, 48';
    const secondaryRgb = v.unit === 'police' ? (flash ? '59, 130, 246' : '239, 68, 68') : '255, 160, 64';

    ctx.save();

    // Colored beacon reflection pool cast onto the asphalt around the vehicle
    const groundGrad = ctx.createRadialGradient(v.x, v.y + 8, 4, v.x, v.y + 8, 36);
    groundGrad.addColorStop(0, `rgba(${primaryRgb}, ${v.arrived ? 0.22 : 0.32})`);
    groundGrad.addColorStop(1, `rgba(${primaryRgb}, 0)`);
    ctx.fillStyle = groundGrad;
    ctx.beginPath();
    ctx.ellipse(v.x, v.y + 8, 36, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft contact shadow under vehicle
    ctx.fillStyle = 'rgba(40, 35, 25, 0.26)';
    ctx.beginPath();
    ctx.ellipse(v.x, v.y + 13, 23, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    const roofX = v.x + (goingLeft ? -2 : 2);
    const roofY = v.y - 15 + bounce;

    if (this.drawSpriteFit(ctx, spriteKey, v.x, v.y - 2 + bounce, 60, 48, goingLeft)) {
      // Rotating sweeping beacon cones above the lightbar
      ctx.save();
      ctx.translate(roofX, roofY);
      const coneLen = v.arrived ? 22 : 30;
      const drawCone = (ang: number, rgb: string, alpha: number) => {
        ctx.save();
        ctx.rotate(ang);
        const cg = ctx.createLinearGradient(0, 0, coneLen, 0);
        cg.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        cg.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(coneLen, -9);
        ctx.lineTo(coneLen, 9);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };
      drawCone(spin, primaryRgb, v.arrived ? 0.32 : 0.48);
      drawCone(spin + Math.PI, secondaryRgb, v.arrived ? 0.28 : 0.42);
      ctx.restore();

      // Dual-color radial halo glow on roof lightbar
      const haloR = v.arrived ? 15 : 21;
      const halo1 = ctx.createRadialGradient(roofX - 4, roofY, 1, roofX - 4, roofY, haloR);
      halo1.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      halo1.addColorStop(0.32, `rgba(${primaryRgb}, 0.72)`);
      halo1.addColorStop(1, `rgba(${primaryRgb}, 0)`);
      ctx.fillStyle = halo1;
      ctx.beginPath();
      ctx.arc(roofX - 4, roofY, haloR, 0, Math.PI * 2);
      ctx.fill();

      const halo2 = ctx.createRadialGradient(roofX + 5, roofY, 1, roofX + 5, roofY, haloR * 0.85);
      halo2.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
      halo2.addColorStop(0.35, `rgba(${secondaryRgb}, 0.58)`);
      halo2.addColorStop(1, `rgba(${secondaryRgb}, 0)`);
      ctx.fillStyle = halo2;
      ctx.beginPath();
      ctx.arc(roofX + 5, roofY, haloR * 0.85, 0, Math.PI * 2);
      ctx.fill();

      // Crisp 4-point beacon glint
      const glintS = flash ? 8 : 5;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      const gx = roofX + (flash ? -4 : 5);
      ctx.beginPath();
      ctx.moveTo(gx, roofY - glintS);
      ctx.lineTo(gx + glintS * 0.24, roofY - glintS * 0.24);
      ctx.lineTo(gx + glintS, roofY);
      ctx.lineTo(gx + glintS * 0.24, roofY + glintS * 0.24);
      ctx.lineTo(gx, roofY + glintS);
      ctx.lineTo(gx - glintS * 0.24, roofY + glintS * 0.24);
      ctx.lineTo(gx - glintS, roofY);
      ctx.lineTo(gx - glintS * 0.24, roofY - glintS * 0.24);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
      return;
    }

    // Vector fallback while sprite loads
    ctx.translate(v.x, v.y);
    ctx.rotate(v.angle);
    ctx.fillStyle = v.unit === 'fire' ? '#e03124' : '#ffffff';
    this.roundRect(ctx, -17, -10, 34, 20, 5);
    ctx.fill();
    ctx.fillStyle = flash ? '#ff2a2a' : v.unit === 'police' ? '#3b82f6' : '#ff9999';
    ctx.beginPath();
    ctx.arc(2, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawSirenRings(ctx: CanvasRenderingContext2D): void {
    if (this.sirenRings.length === 0) return;
    ctx.save();
    for (const r of this.sirenRings) {
      const p = Math.min(1, r.life / r.maxLife);
      const rad = r.startR + (r.endR - r.startR) * (1 - Math.pow(1 - p, 2));
      const alpha = (1 - p) * 0.62;
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 3.2 * (1 - p * 0.55);
      ctx.beginPath();
      ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawWaterJets(ctx: CanvasRenderingContext2D): void {
    if (this.waterJets.length === 0) return;
    ctx.save();
    for (const j of this.waterJets) {
      const p = Math.min(1, j.life / j.maxLife);
      const alpha = p < 0.12 ? p / 0.12 : p > 0.78 ? (1 - p) / 0.22 : 1;
      const mx = (j.fromX + j.toX) * 0.5;
      const my = Math.min(j.fromY, j.toY) - 42 - Math.sin(this.time * 10) * 4;

      ctx.globalAlpha = alpha * 0.85;
      ctx.lineCap = 'round';
      // Outer sky-blue stream
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(j.fromX, j.fromY);
      ctx.quadraticCurveTo(mx, my, j.toX, j.toY);
      ctx.stroke();

      // Inner bright white foam stream with animated dashes
      ctx.strokeStyle = '#f0f9ff';
      ctx.lineWidth = 3.2;
      ctx.setLineDash([10, 8]);
      ctx.lineDashOffset = -this.time * 130;
      ctx.beginPath();
      ctx.moveTo(j.fromX, j.fromY);
      ctx.quadraticCurveTo(mx, my, j.toX, j.toY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Splash foam ring at impact point
      const sp = (this.time * 4.5) % 1;
      ctx.globalAlpha = alpha * (1 - sp) * 0.7;
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(j.toX, j.toY + 2, 8 + sp * 20, 4 + sp * 10, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawTapRipples(ctx: CanvasRenderingContext2D): void {
    if (this.tapRipples.length === 0) return;
    ctx.save();
    for (const r of this.tapRipples) {
      const p = Math.min(1, r.life / r.maxLife);
      const ease = 1 - Math.pow(1 - p, 3);
      const rad = 8 + ease * (r.isDiscovery ? 44 : 34);
      const alpha = (1 - p) * 0.82;

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = (r.isDiscovery ? 3.5 : 2.6) * (1 - p * 0.4);
      ctx.beginPath();
      ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
      ctx.stroke();

      // Inner white highlight ring
      ctx.globalAlpha = alpha * 0.7;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(r.x, r.y, rad * 0.68, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawHappyResidents(ctx: CanvasRenderingContext2D): void {
    if (this.happyResidents.length === 0) return;
    ctx.save();
    for (const hr of this.happyResidents) {
      const fadeIn = Math.min(1, hr.life * 4);
      const fadeOut = Math.min(1, (hr.maxLife - hr.life) * 2);
      const alpha = Math.max(0, Math.min(fadeIn, fadeOut));
      const jump = Math.abs(Math.sin(this.time * 9 + hr.phase)) * -6.5;

      ctx.save();
      ctx.globalAlpha = alpha;
      this.drawTinyPerson(ctx, hr.x, hr.y, hr.shirt, jump);
      // Raised cheering arms
      ctx.strokeStyle = '#f8d5b8';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hr.x - 3, hr.y - 1 + jump);
      ctx.lineTo(hr.x - 7, hr.y - 6 + jump);
      ctx.moveTo(hr.x + 3, hr.y - 1 + jump);
      ctx.lineTo(hr.x + 7, hr.y - 6 + jump);
      ctx.stroke();

      // Tiny floating joy icon above head
      const iy = hr.y - 15 + jump * 0.4;
      if (hr.icon === 'heart') {
        this.drawMiniHeart(ctx, hr.x, iy, 3.6, '#fb7185');
      } else if (hr.icon === 'star') {
        this.drawMiniStar(ctx, hr.x, iy, 4.2, '#facc15');
      } else {
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('♪', hr.x, iy + 3);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  private drawDioramaAtmosphere(ctx: CanvasRenderingContext2D): void {
    const t = this.time;
    const isRainy = this.weather === 'rainy';
    const isNight = this.timeOfDay === 'night';
    ctx.save();

    // 1. Ultra-soft drifting cloud shadows (slightly stronger when rainy, omitted at night)
    if (!isNight) {
      const alphaScale = isRainy ? 1.85 : 1.0;
      for (const c of this.cloudShadows) {
        const a = c.alpha * alphaScale;
        const grad = ctx.createRadialGradient(c.x, c.y, c.ry * 0.15, c.x, c.y, c.rx);
        grad.addColorStop(0, `rgba(68, 86, 110, ${a.toFixed(4)})`);
        grad.addColorStop(0.65, `rgba(68, 86, 110, ${(a * 0.45).toFixed(4)})`);
        grad.addColorStop(1, 'rgba(68, 86, 110, 0)');
        ctx.fillStyle = grad;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(1, c.ry / c.rx);
        ctx.beginPath();
        ctx.arc(0, 0, c.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 2. Delicate pastel butterflies in sunny daytime/morning/evening (not in winter)
    if (!isRainy && !isNight && this.season !== 'winter') {
      for (const b of this.butterflies) {
        const ang = t * b.speed + b.phase;
        const bx = b.cx + Math.cos(ang) * b.rx;
        const by = b.cy + Math.sin(ang * 1.5) * b.ry;
        const flap = 0.35 + Math.abs(Math.sin(t * 14 + b.phase)) * 0.65;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(Math.atan2(Math.cos(ang * 1.5) * b.ry, -Math.sin(ang) * b.rx) * 0.25);
        ctx.fillStyle = b.color;
        ctx.strokeStyle = 'rgba(120, 90, 60, 0.25)';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.ellipse(-2.2, 0, 2.8 * flap, 2.0, -0.3, 0, Math.PI * 2);
        ctx.ellipse(2.2, 0, 2.8 * flap, 2.0, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. Tiny picture-book birds soaring overhead (sheltered during rain and night)
    if (!isRainy && !isNight) {
      const birdColor = this.timeOfDay === 'evening' ? '#fde68a' : '#fffdf7';
      for (const bd of this.birds) {
        const ang = t * bd.speed + bd.phase;
        const bx = bd.cx + Math.cos(ang) * bd.rx;
        const by = bd.cy + Math.sin(ang) * bd.ry;
        const vx = -Math.sin(ang) * bd.rx * bd.speed;
        const vy = Math.cos(ang) * bd.ry * bd.speed;
        const heading = Math.atan2(vy, vx);
        const wing = Math.sin(t * bd.flapSpeed + bd.phase) * 3.2;

        ctx.fillStyle = 'rgba(60, 55, 45, 0.08)';
        ctx.beginPath();
        ctx.ellipse(bx + 18, by + 28, 5 * bd.scale, 2.2 * bd.scale, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(heading);
        ctx.scale(bd.scale, bd.scale);
        ctx.strokeStyle = birdColor;
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-4, -5 + wing);
        ctx.quadraticCurveTo(0, -1, 3, 0);
        ctx.quadraticCurveTo(0, 1, -4, 5 - wing);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 4. Sunlight motes (morning fresh pastel / daytime warm gold / evening sunset amber)
    if (!isRainy && !isNight) {
      const moteRgb =
        this.timeOfDay === 'evening'
          ? '255, 210, 140'
          : this.timeOfDay === 'morning'
            ? '255, 252, 236'
            : '255, 250, 212';
      for (const m of this.sunMotes) {
        const mx = m.x + Math.sin(t * 0.42 + m.phase) * m.driftX;
        const my = m.y + Math.cos(t * 0.35 + m.phase * 1.4) * m.driftY;
        const pulse = 0.22 + 0.32 * (0.5 + 0.5 * Math.sin(t * 1.8 + m.phase * 2));
        ctx.fillStyle = `rgba(${moteRgb}, ${pulse.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  private getSurroundColor(): string {
    if (this.timeOfDay === 'night') {
      return this.weather === 'rainy' ? '#131d33' : '#192542';
    }
    if (this.timeOfDay === 'evening') {
      return this.weather === 'rainy' ? '#d4c3b6' : '#eedac3';
    }
    if (this.season === 'winter') {
      return this.weather === 'rainy' ? '#d6e3ef' : '#e6f0f8';
    }
    if (this.season === 'autumn') {
      return this.weather === 'rainy' ? '#dfd5c6' : '#f2e4cc';
    }
    if (this.season === 'spring') {
      return this.weather === 'rainy' ? '#e2e5ea' : '#f8eff0';
    }
    if (this.timeOfDay === 'morning') {
      return this.weather === 'rainy' ? '#dde4ea' : '#f7f1e3';
    }
    return this.weather === 'rainy' ? '#dde5e8' : '#f4eedb';
  }

  private drawDirectionalShadows(ctx: CanvasRenderingContext2D): void {
    const isEvening = this.timeOfDay === 'evening';
    const isRainy = this.weather === 'rainy';
    const alpha = isEvening ? (isRainy ? 0.08 : 0.17) : isRainy ? 0.04 : 0.08;
    const dx = isEvening ? 34 : -20;
    const dy = isEvening ? 16 : 12;
    const color = isEvening
      ? `rgba(88, 42, 46, ${alpha})`
      : `rgba(65, 88, 122, ${alpha})`;

    const casters: Array<[number, number, number, number]> = [
      // Station, Police, Fire, School
      [645, 180, 118, 22],
      [1055, 180, 96, 20],
      [1392, 182, 104, 22],
      [222, 434, 118, 24],
      // Shopping street rows
      [994, 412, 34, 11],
      [1074, 412, 34, 11],
      [1154, 412, 34, 11],
      [1234, 412, 34, 11],
      [994, 558, 34, 11],
      [1074, 558, 34, 11],
      [1154, 558, 34, 11],
      [1234, 558, 34, 11],
      // Residential houses
      [125, 766, 36, 12],
      [210, 768, 34, 12],
      [342, 766, 36, 12],
      [430, 768, 34, 12],
      [137, 920, 38, 13],
      [351, 918, 38, 13],
      // Key park & mountain trees
      [602, 725, 22, 9],
      [702, 720, 20, 8],
      [852, 715, 22, 9],
      [910, 825, 24, 10],
    ];

    ctx.save();
    ctx.fillStyle = color;
    for (const [cx, cy, rx, ry] of casters) {
      ctx.beginPath();
      ctx.ellipse(
        cx + dx,
        cy + dy,
        rx * (isEvening ? 1.15 : 1.0),
        ry,
        isEvening ? 0.16 : -0.12,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ctx.restore();
  }

  private drawRainPuddles(ctx: CanvasRenderingContext2D): void {
    const t = this.time;
    const isNight = this.timeOfDay === 'night';
    const isEvening = this.timeOfDay === 'evening';
    ctx.save();
    for (const p of this.rainPuddles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      // Subtle glossy puddle sheen
      ctx.fillStyle = isNight
        ? 'rgba(130, 175, 235, 0.24)'
        : isEvening
          ? 'rgba(235, 175, 135, 0.24)'
          : 'rgba(148, 196, 228, 0.34)';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      // Inner wet highlight
      ctx.fillStyle = isNight
        ? 'rgba(253, 230, 138, 0.16)'
        : 'rgba(255, 255, 255, 0.24)';
      ctx.beginPath();
      ctx.ellipse(-p.rx * 0.22, -p.ry * 0.18, p.rx * 0.45, p.ry * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();

      // Expanding raindrop ripple inside puddle
      const rp = (t * 1.65 + p.phase) % 1;
      ctx.strokeStyle = `rgba(224, 242, 254, ${((1 - rp) * 0.58).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(
        Math.sin(p.phase * 12) * p.rx * 0.25,
        0,
        2 + rp * (p.rx * 0.65),
        1 + rp * (p.ry * 0.65),
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();
  }

  private drawEnvironmentLighting(
    ctx: CanvasRenderingContext2D,
    incidents: ActiveIncident[],
    dispatches: DispatchVehicle[],
  ): void {
    const t = this.time;
    const isRainy = this.weather === 'rainy';

    ctx.save();

    // 1. Time-of-day atmospheric color wash
    if (this.timeOfDay === 'morning') {
      const grad = ctx.createLinearGradient(WORLD_W, 0, 0, WORLD_H);
      grad.addColorStop(0, 'rgba(255, 232, 186, 0.18)');
      grad.addColorStop(0.55, 'rgba(255, 246, 226, 0.08)');
      grad.addColorStop(1, 'rgba(186, 222, 255, 0.11)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    } else if (this.timeOfDay === 'evening') {
      const grad = ctx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
      grad.addColorStop(0, 'rgba(251, 146, 60, 0.24)');
      grad.addColorStop(0.55, 'rgba(234, 114, 72, 0.20)');
      grad.addColorStop(1, 'rgba(124, 58, 114, 0.22)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    } else if (this.timeOfDay === 'night') {
      // Cozy deep storybook blue night wash (readable for kids while unmistakably night)
      const grad = ctx.createRadialGradient(
        WORLD_W * 0.5,
        WORLD_H * 0.45,
        160,
        WORLD_W * 0.5,
        WORLD_H * 0.5,
        WORLD_W * 0.72,
      );
      grad.addColorStop(0, 'rgba(16, 30, 68, 0.48)');
      grad.addColorStop(1, 'rgba(10, 19, 46, 0.62)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    }

    // 2. Subtle cool overcast wash when raining
    if (isRainy) {
      ctx.fillStyle =
        this.timeOfDay === 'night'
          ? 'rgba(30, 52, 86, 0.14)'
          : 'rgba(84, 112, 142, 0.16)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    }

    // 3. Warm glowing lights for Night (full) and Evening (soft twilight glow)
    if (this.timeOfDay === 'night' || this.timeOfDay === 'evening') {
      const isNight = this.timeOfDay === 'night';
      const glowMult = isNight ? 1.0 : 0.42;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 3a. Glowing building windows (houses, shops, school, station, police, fire)
      const drawWindowGlow = (
        cx: number,
        cy: number,
        w: number,
        h: number,
        haloR: number,
        rgb = '255, 214, 120',
      ) => {
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, haloR);
        g.addColorStop(0, `rgba(${rgb}, ${(0.42 * glowMult).toFixed(3)})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 241, 184, ${(0.88 * glowMult).toFixed(3)})`;
        this.roundRect(ctx, cx - w * 0.5, cy - h * 0.5, w, h, 2);
        ctx.fill();
      };

      // Station windows & warm concourse
      for (const sx of [578, 610, 645, 680, 712]) {
        drawWindowGlow(sx, 162, 16, 10, 32);
      }
      // Police station windows + iconic glowing red entrance lamp
      for (const px of [1005, 1040, 1072, 1104]) {
        drawWindowGlow(px, 164, 14, 10, 28, '255, 232, 165');
      }
      drawWindowGlow(1055, 140, 8, 8, 22, '255, 92, 92');

      // Fire station warm bays
      for (const fx of [1338, 1384, 1432]) {
        drawWindowGlow(fx, 166, 20, 12, 34, '255, 216, 130');
      }

      // School windows (a few warm lit staffroom/classroom lights)
      for (const scx of [146, 190, 236, 282]) {
        drawWindowGlow(scx, 405, 16, 9, 26, '255, 228, 152');
      }

      // Shopping street glowing storefronts (top & bottom rows)
      const shopXs = [958, 1038, 1118, 1198];
      for (const x of shopXs) {
        drawWindowGlow(x + 36, 400, 22, 10, 34, '255, 210, 120');
        drawWindowGlow(x + 36, 548, 22, 10, 34, '255, 210, 120');
      }

      // Residential houses (6 warm cozy homes)
      const houseCenters: Array<[number, number]> = [
        [125, 748],
        [210, 750],
        [342, 748],
        [430, 750],
        [137, 902],
        [351, 900],
      ];
      for (const [hx, hy] of houseCenters) {
        drawWindowGlow(hx - 10, hy, 11, 9, 26, '255, 212, 118');
        drawWindowGlow(hx + 10, hy, 11, 9, 26, '255, 212, 118');
      }

      // 3b. Streetlamps along roads, intersection, park, shopping street, and bridge
      const streetLamps: Array<[number, number]> = [
        // North road
        [415, 256], [585, 256], [820, 256], [995, 256], [1220, 256], [1430, 256],
        // Central intersection & middle road
        [565, 434], [636, 412], [744, 412], [636, 518], [744, 518], [848, 434],
        // Shopping street promenade
        [988, 444], [1120, 444], [1252, 444],
        // South road
        [345, 610], [560, 610], [805, 610], [995, 610],
        // Park paths
        [662, 782], [818, 756], [742, 895],
        // Bridge & east road
        [1265, 712], [1365, 758], [1408, 385], [1408, 565],
        // Residential lane
        [165, 808], [268, 808], [392, 808],
      ];
      const lampRadius = isNight ? 58 : 34;
      for (const [lx, ly] of streetLamps) {
        const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, lampRadius);
        lg.addColorStop(0, `rgba(255, 240, 175, ${(0.56 * glowMult).toFixed(3)})`);
        lg.addColorStop(0.35, `rgba(255, 210, 115, ${(0.24 * glowMult).toFixed(3)})`);
        lg.addColorStop(1, 'rgba(255, 195, 90, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly, lampRadius, 0, Math.PI * 2);
        ctx.fill();

        // Warm glowing lantern bulb
        ctx.fillStyle = `rgba(255, 250, 215, ${(0.95 * glowMult).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3c. Ambient car headlight cones & train headlight glowing brightly through the night
      if (isNight) {
        for (const c of this.cars) {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.angle);
          const cg = ctx.createLinearGradient(10, 0, 62, 0);
          cg.addColorStop(0, 'rgba(255, 248, 200, 0.52)');
          cg.addColorStop(1, 'rgba(255, 248, 200, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.moveTo(10, -5);
          ctx.lineTo(62, -18);
          ctx.lineTo(62, 18);
          ctx.lineTo(10, 5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        // Train front headlight beam
        if (this.trainX > -40 && this.trainX < WORLD_W + 60) {
          const hx = this.trainX + 66;
          const hy = 70;
          const tg = ctx.createLinearGradient(hx, hy, hx + 85, hy);
          tg.addColorStop(0, 'rgba(255, 248, 200, 0.6)');
          tg.addColorStop(1, 'rgba(255, 248, 200, 0)');
          ctx.fillStyle = tg;
          ctx.beginPath();
          ctx.moveTo(hx, hy - 6);
          ctx.lineTo(hx + 85, hy - 18);
          ctx.lineTo(hx + 85, hy + 18);
          ctx.lineTo(hx, hy + 6);
          ctx.closePath();
          ctx.fill();
        }

        // 3d. Emergency vehicle vivid rotating beacon glow over the night overlay
        for (const v of dispatches) {
          const flash = Math.sin(t * (v.arrived ? 7 : 18)) > 0;
          const rgb =
            v.unit === 'police'
              ? flash
                ? '255, 70, 70'
                : '80, 165, 255'
              : '255, 75, 65';
          const bg = ctx.createRadialGradient(v.x, v.y - 10, 3, v.x, v.y - 10, 56);
          bg.addColorStop(0, `rgba(${rgb}, 0.72)`);
          bg.addColorStop(0.45, `rgba(${rgb}, 0.28)`);
          bg.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.arc(v.x, v.y - 10, 56, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3e. Fire & spark incidents glow warmly in the night
        for (const inc of incidents) {
          if (inc.status === 'resolved') continue;
          const vt = inc.scenario.visualType;
          if (
            vt === 'fire_house' ||
            vt === 'forest_fire' ||
            vt === 'trash_fire' ||
            vt === 'grass_fire' ||
            vt === 'kitchen_oil_fire' ||
            vt === 'bbq_wildfire' ||
            vt === 'spark_pole' ||
            vt === 'fallen_wire' ||
            vt === 'spring_hanami_fire' ||
            vt === 'summer_stall_oil_fire' ||
            vt === 'summer_fireworks_hazard' ||
            vt === 'autumn_bonfire_hazard' ||
            vt === 'winter_heater_fire'
          ) {
            const flick = 48 + Math.sin(t * 15) * 8;
            const fg = ctx.createRadialGradient(inc.x, inc.y, 4, inc.x, inc.y, flick);
            fg.addColorStop(0, 'rgba(255, 175, 75, 0.55)');
            fg.addColorStop(1, 'rgba(255, 120, 40, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.arc(inc.x, inc.y, flick, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 3f. Gentle twinkling fireflies near the park pond & river on clear non-winter nights
        if (!isRainy && this.season !== 'winter') {
          for (const ff of this.fireflies) {
            const ang = t * ff.speed + ff.phase;
            const fx = ff.cx + Math.cos(ang) * ff.rx;
            const fy = ff.cy + Math.sin(ang * 1.4) * ff.ry;
            const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 3.4 + ff.phase * 2));
            const fg = ctx.createRadialGradient(fx, fy, 0.5, fx, fy, 9);
            fg.addColorStop(0, `rgba(235, 255, 160, ${(0.95 * tw).toFixed(3)})`);
            fg.addColorStop(1, 'rgba(190, 242, 100, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.arc(fx, fy, 9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 3g. Warm glowing Summer Festival Chochin lanterns (提灯) at evening & night!
      if (this.season === 'summer' && this.lanternSpots.length > 0) {
        const lRadius = isNight ? 32 : 22;
        const lAlpha = isNight ? 0.62 : 0.34;
        for (let i = 0; i < this.lanternSpots.length; i++) {
          const lp = this.lanternSpots[i];
          const pulse = 0.88 + 0.12 * Math.sin(t * 2.8 + i * 0.9);
          const lg = ctx.createRadialGradient(
            lp.x,
            lp.y,
            1,
            lp.x,
            lp.y,
            lRadius * pulse,
          );
          const rgb =
            lp.color === '#fde047' ? '255, 224, 120' : '255, 130, 82';
          lg.addColorStop(0, `rgba(255, 248, 210, ${(0.9 * lAlpha).toFixed(3)})`);
          lg.addColorStop(0.35, `rgba(${rgb}, ${(0.58 * lAlpha).toFixed(3)})`);
          lg.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(lp.x, lp.y, lRadius * pulse, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    ctx.restore();
  }

  private drawRainStreaks(ctx: CanvasRenderingContext2D): void {
    const isNight = this.timeOfDay === 'night';
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.4;
    for (const r of this.rainStreaks) {
      ctx.strokeStyle = isNight
        ? `rgba(186, 224, 255, ${(r.alpha * 0.85).toFixed(3)})`
        : `rgba(224, 242, 254, ${r.alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - r.len * 0.24, r.y + r.len);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawSeasonParticles(ctx: CanvasRenderingContext2D): void {
    if (this.seasonParticles.length === 0) return;
    ctx.save();
    if (this.season === 'spring') {
      // Drifting sakura petals
      for (const p of this.seasonParticles) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (this.season === 'autumn') {
      // Drifting crimson/orange/gold autumn leaves
      for (const p of this.seasonParticles) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.25, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (this.season === 'winter') {
      // Gentle falling snowflakes (more prominent when weather === 'rainy')
      const count =
        this.weather === 'rainy'
          ? this.seasonParticles.length
          : Math.round(this.seasonParticles.length * 0.62);
      for (let i = 0; i < count; i++) {
        const p = this.seasonParticles[i];
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawParticles(ctx: CanvasRenderingContext2D): void {
    if (this.sparkles.length === 0) return;
    ctx.save();
    for (const s of this.sparkles) {
      const p = Math.min(1, s.life / s.maxLife);
      const alpha =
        s.kind === 'steam' || s.kind === 'dust'
          ? Math.sin(p * Math.PI) * 0.58
          : Math.max(0, 1 - p);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(s.x, s.y);

      switch (s.kind) {
        case 'confetti': {
          ctx.rotate(s.rot);
          const flutter = Math.cos(this.time * 12 + s.rot);
          ctx.fillStyle = s.color;
          ctx.fillRect(-s.size * 0.65, -s.size * 0.32 * flutter, s.size * 1.3, s.size * 0.65);
          break;
        }
        case 'star':
          ctx.rotate(s.rot);
          this.drawMiniStar(ctx, 0, 0, s.size, s.color);
          break;
        case 'heart':
          this.drawMiniHeart(ctx, 0, 0, s.size * 0.65, s.color);
          break;
        case 'plus': {
          const r = s.size * 0.7;
          ctx.fillStyle = s.color;
          ctx.fillRect(-r, -r * 0.35, r * 2, r * 0.7);
          ctx.fillRect(-r * 0.35, -r, r * 0.7, r * 2);
          break;
        }
        case 'water':
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, s.size * 0.65, s.size * 0.95, 0, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'steam':
        case 'dust': {
          const grow = s.size * (0.7 + p * 0.9);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(0, 0, grow, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
        case 'leaf':
          ctx.rotate(s.rot);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, s.size * 1.2, s.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          break;
        default:
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(0, 0, s.size, 0, Math.PI * 2);
          ctx.fill();
          break;
      }
      ctx.restore();
    }
    ctx.restore();
  }

  private drawMiniStar(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    color: string,
  ): void {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r * 0.28, y - r * 0.28);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x + r * 0.28, y + r * 0.28);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r * 0.28, y + r * 0.28);
    ctx.lineTo(x - r, y);
    ctx.lineTo(x - r * 0.28, y - r * 0.28);
    ctx.closePath();
    ctx.fill();
  }

  private drawMiniHeart(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    s: number,
    color: string,
  ): void {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + s);
    ctx.bezierCurveTo(x - s * 1.5, y - s * 0.2, x - s * 0.8, y - s * 1.3, x, y - s * 0.45);
    ctx.bezierCurveTo(x + s * 0.8, y - s * 1.3, x + s * 1.5, y - s * 0.2, x, y + s);
    ctx.closePath();
    ctx.fill();
  }

  private drawDecoyVignette(
    ctx: CanvasRenderingContext2D,
    decoy: ActiveDecoy,
    isFocused: boolean,
    zoomRatio: number,
  ): void {
    const { x, y } = decoy;
    const t = this.time;

    ctx.save();
    if (isFocused) {
      ctx.strokeStyle = 'rgba(22, 163, 74, 0.85)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(x, y, 32 + Math.sin(t * 5) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    this.drawVisualCue(ctx, decoy.scene.visualType, x, y, false, zoomRatio);

    if (decoy.checked) {
      if (zoomRatio >= 1.2) {
        const label = '✓ あんしん';
        ctx.font = 'bold 11px "VarelaRound", "IPAPGothic", sans-serif';
        const tw = ctx.measureText(label).width;
        const pw = tw + 14;
        const ph = 20;
        this.roundRect(ctx, x - pw / 2, y + 18, pw, ph, 10);
        ctx.fillStyle = 'rgba(236, 253, 245, 0.94)';
        ctx.fill();
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.fillStyle = '#166534';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x, y + 28);
      }
    } else if (zoomRatio >= 1.45 && !isFocused) {
      const label = '🔍 調べる';
      ctx.font = 'bold 12px "VarelaRound", "IPAPGothic", sans-serif';
      const tw = ctx.measureText(label).width;
      const pw = tw + 16;
      const ph = 22;
      this.roundRect(ctx, x - pw / 2, y + 18, pw, ph, 11);
      ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#78350f';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x, y + 29);
    }

    ctx.restore();
  }

  private drawIncidentVignette(
    ctx: CanvasRenderingContext2D,
    inc: ActiveIncident,
    isFocused: boolean,
    zoomRatio: number,
  ): void {
    const { x, y } = inc;
    const t = this.time;

    ctx.save();

    // Very subtle warm ground ring when focused
    if (isFocused) {
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(x, y, 32 + Math.sin(t * 5) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    const showAlert = !inc.scenario.subtle || zoomRatio >= 1.35 || isFocused;
    this.drawVisualCue(ctx, inc.scenario.visualType, x, y, showAlert, zoomRatio);

    // When zoomed in close enough, show a helpful tappable cue pill
    if (zoomRatio >= 1.45 && inc.status === 'active') {
      const label = '🔍 調べる';
      ctx.font = 'bold 12px "VarelaRound", "IPAPGothic", sans-serif';
      const tw = ctx.measureText(label).width;
      const pw = tw + 16;
      const ph = 22;
      this.roundRect(ctx, x - pw / 2, y + 18, pw, ph, 11);
      ctx.fillStyle = 'rgba(255, 251, 235, 0.96)';
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#78350f';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x, y + 29);
    }

    ctx.restore();
  }

  private drawVisualCue(
    ctx: CanvasRenderingContext2D,
    vt: IncidentVisualType,
    x: number,
    y: number,
    showAlert: boolean,
    zoomRatio: number,
  ): void {
    const t = this.time;
    const alert = (dx: number, dy: number, char: string, bg: string) => {
      if (showAlert) this.drawSmallAlertIcon(ctx, x + dx, y + dy, char, bg);
    };
    void zoomRatio;

    // Render specific handcrafted miniature animation
    switch (vt) {
      case 'smoke_house':
      case 'smoke_shop':
      case 'smoke_school':
        this.drawSmokePlume(ctx, x, y, '#8f98a1', 5, false);
        break;
      case 'exhaust_smoke':
        // Dark greasy smoke from kitchen vent + tiny crackling sparks
        this.drawSmokePlume(ctx, x, y, '#374151', 5, true);
        if (Math.floor(t * 7) % 3 === 0) {
          this.drawSparks(ctx, x + 2, y - 2);
        }
        alert(14, -18, '!', '#ea580c');
        break;
      case 'lab_smoke':
        // Yellowish chemical plume + pulsing alarm ring
        this.drawSmokePlume(ctx, x, y, '#d4c94e', 5, false);
        ctx.strokeStyle = `rgba(234, 88, 12, ${0.35 + Math.sin(t * 9) * 0.25})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y - 4, 14 + ((t * 14) % 10), 0, Math.PI * 2);
        ctx.stroke();
        alert(14, -18, '!', '#ea580c');
        break;
      case 'kitchen_oil_fire':
        this.drawFlames(ctx, x, y, 1.15);
        this.drawSmokePlume(ctx, x, y - 12, '#374151', 5, true);
        alert(15, -20, '!', '#dc2626');
        break;
      case 'bbq_wildfire':
        // Grill box + spreading flames onto grass
        ctx.fillStyle = '#475569';
        ctx.fillRect(x - 12, y - 2, 12, 8);
        this.drawFlames(ctx, x - 4, y - 2, 0.85);
        this.drawFlames(ctx, x + 10, y + 2, 1.0);
        this.drawSmokePlume(ctx, x + 4, y - 10, '#4b5563', 5, true);
        alert(16, -20, '!', '#dc2626');
        break;
      case 'smoldering_leaves':
        // Pile of autumn leaves with subtle thin smoke & ember glow
        ctx.fillStyle = '#9a5b2c';
        ctx.beginPath();
        ctx.ellipse(x, y + 4, 15, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(239, 68, 68, ${0.45 + Math.sin(t * 7) * 0.3})`;
        ctx.beginPath();
        ctx.arc(x, y + 2, 4.5, 0, Math.PI * 2);
        ctx.fill();
        this.drawSmokePlume(ctx, x, y, '#9ca3af', 3, false);
        alert(13, -16, '!', '#ea580c');
        break;
      case 'fire_house':
      case 'forest_fire':
      case 'trash_fire':
      case 'grass_fire':
        this.drawFlames(ctx, x, y, vt === 'forest_fire' ? 1.3 : 1.0);
        this.drawSmokePlume(ctx, x, y - 10, '#4b5563', 5, true);
        break;
      case 'spark_pole':
        this.drawSmokePlume(ctx, x, y - 6, '#717b85', 3, false);
        this.drawSparks(ctx, x, y);
        break;
      case 'collapsed_person':
      case 'playground_fall':
      case 'choking_person':
      case 'mountain_injury':
        // Person lying/crouched + gentle distress pulse
        ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
        ctx.beginPath();
        ctx.arc(x, y, 16 + Math.sin(t * 4) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(vt === 'choking_person' ? 0 : Math.PI * 0.45);
        this.drawTinyPerson(ctx, 0, 0, '#e67e22', 0);
        ctx.restore();
        alert(12, -16, '!', '#e53e3e');
        break;
      case 'bench_slump':
        // Wooden bench + slumped pale person
        ctx.fillStyle = '#9a643b';
        ctx.fillRect(x - 16, y + 1, 32, 8);
        ctx.save();
        ctx.translate(x, y - 2);
        ctx.rotate(0.55);
        this.drawTinyPerson(ctx, 0, 0, '#64748b', 0);
        ctx.restore();
        // Faint distress pulse
        ctx.fillStyle = 'rgba(147, 197, 253, 0.35)';
        ctx.beginPath();
        ctx.arc(x + 2, y - 4, 11 + Math.sin(t * 3.5) * 2, 0, Math.PI * 2);
        ctx.fill();
        alert(14, -18, '!', '#e53e3e');
        break;
      case 'allergy_reaction':
        ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
        ctx.beginPath();
        ctx.arc(x, y, 15 + Math.sin(t * 5) * 2.5, 0, Math.PI * 2);
        ctx.fill();
        this.drawTinyPerson(ctx, x - 3, y + 2, '#f97316', Math.sin(t * 10) * 0.8);
        this.drawTinyPerson(ctx, x + 10, y + 1, '#3b82f6', 0);
        alert(12, -18, '!', '#e53e3e');
        break;
      case 'ladder_fall':
        // Tipped metal stepladder + person on ground
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x - 18, y - 2);
        ctx.lineTo(x + 2, y - 9);
        ctx.moveTo(x - 16, y + 4);
        ctx.lineTo(x + 4, y - 3);
        ctx.moveTo(x - 12, y - 4);
        ctx.lineTo(x - 10, y + 2);
        ctx.moveTo(x - 5, y - 6);
        ctx.lineTo(x - 3, y);
        ctx.stroke();
        ctx.save();
        ctx.translate(x + 12, y + 2);
        ctx.rotate(1.35);
        this.drawTinyPerson(ctx, 0, 0, '#10b981', 0);
        ctx.restore();
        alert(12, -18, '!', '#e53e3e');
        break;
      case 'bleeding_glass':
        // Glass bottle shards + seated injured person
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x - 13, y + 4, 5, 3);
        ctx.fillRect(x - 6, y + 7, 4, 3);
        ctx.fillStyle = 'rgba(220, 38, 38, 0.55)';
        ctx.beginPath();
        ctx.ellipse(x + 3, y + 6, 7, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        this.drawTinyPerson(ctx, x + 6, y - 1, '#f59e0b', 0);
        alert(14, -18, '!', '#e53e3e');
        break;
      case 'bike_crash':
        // Tipped bicycle + person
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(x - 9, y + 2, 6, 0, Math.PI * 2);
        ctx.arc(x + 6, y + 4, 6, 0, Math.PI * 2);
        ctx.moveTo(x - 9, y + 2);
        ctx.lineTo(x + 6, y + 4);
        ctx.stroke();
        ctx.save();
        ctx.translate(x + 14, y - 2);
        ctx.rotate(1.2);
        this.drawTinyPerson(ctx, 0, 0, '#3b82f6', 0);
        ctx.restore();
        alert(0, -18, '!', '#e53e3e');
        break;
      case 'car_crash':
      case 'car_wall_crash':
      case 'car_bike_crash':
        this.drawMiniCar(ctx, x - 11, y, 0.32, '#e56b55');
        if (vt === 'car_crash') {
          this.drawMiniCar(ctx, x + 12, y + 2, -2.75, '#4d96d6');
        } else if (vt === 'car_bike_crash') {
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(x + 14, y + 4, 5, 0, Math.PI * 2);
          ctx.stroke();
          this.drawTinyPerson(ctx, x + 18, y - 3, '#f59e0b', 0);
        } else {
          this.drawSmokePlume(ctx, x + 2, y - 4, '#94a3b8', 3, false);
        }
        // Flashing hazard blinkers
        if (Math.floor(t * 4) % 2 === 0) {
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(x - 18, y - 6, 3.5, 0, Math.PI * 2);
          ctx.arc(x + 18, y - 6, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'crossing_stuck':
        // Striped yellow/black crossing gate + stalled car + flashing red warning lights
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x - 22, y - 14, 44, 4);
        ctx.fillStyle = '#1e293b';
        for (let sx = -18; sx <= 16; sx += 10) {
          ctx.fillRect(x + sx, y - 14, 5, 4);
        }
        this.drawMiniCar(ctx, x, y + 2, 0.15, '#e56b55');
        // Alternating red crossing flashers
        ctx.fillStyle = Math.floor(t * 5) % 2 === 0 ? '#ef4444' : '#7f1d1d';
        ctx.beginPath();
        ctx.arc(x - 20, y - 18, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = Math.floor(t * 5) % 2 === 1 ? '#ef4444' : '#7f1d1d';
        ctx.beginPath();
        ctx.arc(x + 20, y - 18, 4, 0, Math.PI * 2);
        ctx.fill();
        alert(0, -24, '!', '#dc2626');
        break;
      case 'mirror_broken':
        // Bent orange curve mirror sticking into road
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 10, y + 10);
        ctx.lineTo(x - 6, y);
        ctx.lineTo(x + 12, y - 4);
        ctx.stroke();
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(x + 13, y - 4, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.arc(x + 13, y - 4, 4.5, 0, Math.PI * 2);
        ctx.fill();
        alert(12, -18, '!', '#d97706');
        break;
      case 'oil_slick':
        // Iridescent dark puddle on asphalt
        ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
        ctx.beginPath();
        ctx.ellipse(x, y + 2, 22, 11, 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x - 3, y + 1, 13, 6, 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.beginPath();
        ctx.ellipse(x + 4, y + 3, 8, 4, -0.1, 0, Math.PI * 2);
        ctx.stroke();
        alert(14, -16, '!', '#ea580c');
        break;
      case 'cargo_spill':
        this.drawMiniCar(ctx, x - 16, y, 0, '#94a3b8');
        ctx.fillStyle = '#c88c4b';
        ctx.fillRect(x + 2, y - 8, 12, 10);
        ctx.fillRect(x + 11, y + 1, 12, 10);
        ctx.fillRect(x - 2, y + 4, 11, 9);
        alert(8, -18, '!', '#d97706');
        break;
      case 'intruder':
      case 'car_peering':
      case 'shoplifting':
      case 'bike_theft':
      case 'bag_theft':
      case 'vandalism':
      case 'dangerous_jaywalk': {
        const jiggle = Math.sin(t * 7) * 3.5;
        if (vt === 'car_peering') {
          this.drawMiniCar(ctx, x - 6, y + 5, 0, '#64748b');
        }
        this.drawTinyPerson(ctx, x + jiggle, y - 2, '#334155', 0);
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(x, y, 17, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        alert(12, -18, '?', '#2563eb');
        break;
      }
      case 'stranger_lure': {
        // Parked dark car + adult leaning toward small child
        this.drawMiniCar(ctx, x - 16, y + 4, 0, '#475569');
        this.drawTinyPerson(ctx, x + 2, y, '#334155', 0);
        ctx.save();
        ctx.translate(x + 13, y + 2);
        ctx.scale(0.82, 0.82);
        this.drawTinyPerson(ctx, 0, 0, '#f472b6', Math.sin(t * 7) * 1.2);
        ctx.restore();
        alert(14, -18, '?', '#2563eb');
        break;
      }
      case 'fence_peering': {
        // Person with camera + periodic small camera flash
        this.drawTinyPerson(ctx, x, y, '#334155', 0);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + 3, y - 5, 6, 4);
        if (Math.floor(t * 3) % 4 === 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.beginPath();
          ctx.arc(x + 10, y - 4, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        alert(14, -18, '?', '#2563eb');
        break;
      }
      case 'store_argument': {
        // Two agitated people shaking + thrown box
        const shake = Math.sin(t * 14) * 2.5;
        this.drawTinyPerson(ctx, x - 8 + shake, y, '#ef4444', 0);
        this.drawTinyPerson(ctx, x + 8 - shake, y, '#334155', 0);
        ctx.fillStyle = '#c88c4b';
        ctx.fillRect(x - 3, y + 6, 7, 6);
        alert(0, -18, '!', '#2563eb');
        break;
      }
      case 'porch_theft': {
        // Person sneaking away carrying a brown parcel box
        const sneak = Math.sin(t * 5) * 4;
        this.drawTinyPerson(ctx, x + sneak, y, '#334155', 0);
        ctx.fillStyle = '#c88c4b';
        ctx.fillRect(x + sneak + 3, y - 3, 9, 8);
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + sneak + 3, y - 3, 9, 8);
        alert(14, -18, '?', '#2563eb');
        break;
      }
      case 'drowning':
      case 'river_stranded':
      case 'river_flood': {
        // Splashing water rings
        const ring = (t * 1.6) % 1;
        ctx.strokeStyle = `rgba(255, 255, 255, ${1 - ring})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, 8 + ring * 20, 0, Math.PI * 2);
        ctx.stroke();
        if (vt !== 'river_flood') {
          this.drawTinyPerson(ctx, x, y + Math.sin(t * 8) * 2.5, '#ef4444', 0);
        } else {
          ctx.fillStyle = 'rgba(139, 98, 56, 0.55)';
          ctx.beginPath();
          ctx.ellipse(x, y, 36, 18, -0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        alert(14, -18, '!', '#0284c7');
        break;
      }
      case 'landslide':
        ctx.fillStyle = '#9c6b3b';
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 18);
        ctx.lineTo(x + 22, y + 14);
        ctx.lineTo(x - 18, y + 16);
        ctx.closePath();
        ctx.fill();
        alert(0, -22, '!', '#b45309');
        break;
      case 'fallen_tree':
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(0.4);
        ctx.fillStyle = '#7c4d2b';
        ctx.fillRect(-20, -3, 28, 7);
        ctx.fillStyle = '#4e8a4d';
        ctx.beginPath();
        ctx.arc(14, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        alert(0, -20, '!', '#d97706');
        break;
      case 'fallen_wire':
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x - 16, y - 18);
        ctx.quadraticCurveTo(x, y + 10, x + 16, y + 4);
        ctx.stroke();
        this.drawSparks(ctx, x + 12, y + 4);
        break;
      case 'road_flood':
        ctx.fillStyle = 'rgba(56, 148, 204, 0.65)';
        ctx.beginPath();
        ctx.ellipse(x, y + 2, 34, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        this.drawMiniCar(ctx, x, y, 0.1, '#e56b55');
        alert(0, -20, '!', '#0284c7');
        break;
      case 'leaning_wall':
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(0.32);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-16, -8, 32, 14);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-2, -8);
        ctx.lineTo(3, 0);
        ctx.lineTo(-1, 6);
        ctx.stroke();
        ctx.restore();
        alert(12, -18, '!', '#d97706');
        break;
      case 'sinkhole_road':
        // Dark circular pothole/sinkhole with radial cracks
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.ellipse(x, y + 2, 14, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.ellipse(x, y + 3, 9, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x - 16, y - 4);
        ctx.lineTo(x - 9, y);
        ctx.moveTo(x + 10, y + 4);
        ctx.lineTo(x + 17, y + 8);
        ctx.stroke();
        alert(14, -16, '!', '#d97706');
        break;
      case 'manhole_open': {
        // Open manhole + lid beside + gushing water
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.ellipse(x - 4, y + 2, 9, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        // Displaced iron lid
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.ellipse(x + 13, y + 5, 8, 5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        // Gushing water ring
        const p = (t * 2.2) % 1;
        ctx.strokeStyle = `rgba(56, 189, 248, ${1 - p})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(x - 4, y + 1, 5 + p * 14, 0, Math.PI * 2);
        ctx.stroke();
        alert(12, -18, '!', '#0284c7');
        break;
      }
      case 'loose_sign': {
        // Swaying tilted shop signboard
        const sway = Math.sin(t * 7) * 0.24;
        ctx.save();
        ctx.translate(x, y - 10);
        ctx.rotate(0.35 + sway);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-14, 0, 28, 12);
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 2;
        ctx.strokeRect(-14, 0, 28, 12);
        ctx.restore();
        alert(14, -18, '!', '#d97706');
        break;
      }
      case 'broken_railing':
        // Bridge rail with broken gap
        ctx.fillStyle = '#c85a3b';
        ctx.fillRect(x - 20, y - 3, 12, 4);
        ctx.fillRect(x + 8, y - 3, 12, 4);
        ctx.save();
        ctx.translate(x - 5, y + 2);
        ctx.rotate(0.55);
        ctx.fillStyle = '#9a3412';
        ctx.fillRect(0, 0, 12, 3.5);
        ctx.restore();
        alert(12, -16, '!', '#d97706');
        break;
      case 'signal_out':
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x - 12, y - 12, 24, 12);
        alert(0, -22, '!', '#dc2626');
        break;
      case 'gas_leak':
        this.drawSmokePlume(ctx, x, y, '#c7e35b', 4, false);
        alert(14, -16, '!', '#ca8a04');
        break;
      case 'lost_child':
        this.drawTinyPerson(ctx, x, y, '#f472b6', Math.abs(Math.sin(t * 5)) * -2);
        alert(10, -16, '?', '#db2777');
        break;
      case 'lost_child_station': {
        // Small child with tiny backpack & animated tear drops looking around
        const lookX = Math.sin(t * 3.8) * 3;
        ctx.save();
        ctx.translate(x + lookX, y + 1);
        ctx.scale(0.84, 0.84);
        // Tiny yellow backpack
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-5.5, -2, 4, 6);
        this.drawTinyPerson(ctx, 0, 0, '#fb7185', Math.abs(Math.sin(t * 6)) * -1.8);
        // Tiny animated tear glint
        if (Math.floor(t * 5) % 2 === 0) {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        alert(12, -16, '?', '#db2777');
        break;
      }
      case 'wandering_elderly': {
        // Silver-haired elderly pedestrian with cane walking unsteadily
        const swayX = Math.sin(t * 2.1) * 6;
        const wobble = Math.sin(t * 4.2) * 1.1;
        this.drawTinyPerson(ctx, x + swayX, y, '#93c5fd', wobble);
        // Silver hair cap override
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.arc(x + swayX, y - 6.3 + wobble, 3.4, Math.PI, Math.PI * 2);
        ctx.fill();
        // Wooden walking cane
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x + swayX + 5, y - 1 + wobble);
        ctx.lineTo(x + swayX + 7, y + 6);
        ctx.stroke();
        alert(13, -17, '?', '#d97706');
        break;
      }
      case 'suspicious_follow': {
        // Child walking ahead + dark-coated figure creeping closely behind
        const step = Math.sin(t * 2.6) * 7;
        ctx.save();
        ctx.translate(x + 9 + step, y + 1);
        ctx.scale(0.82, 0.82);
        this.drawTinyPerson(ctx, 0, 0, '#f59e0b', Math.abs(Math.sin(t * 8)) * -1.6);
        ctx.restore();
        this.drawTinyPerson(ctx, x - 9 + step, y, '#334155', Math.sin(t * 6) * 0.8);
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(x + step * 0.5, y, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        alert(14, -18, '?', '#2563eb');
        break;
      }
      case 'suspicious_box':
        ctx.fillStyle = '#a16207';
        ctx.fillRect(x - 9, y - 7, 18, 14);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 9, y - 7, 18, 14);
        this.drawSmokePlume(ctx, x, y - 6, '#cbd5e1', 2, false);
        alert(12, -16, '?', '#2563eb');
        break;
      case 'reckless_car': {
        const swerveX = Math.sin(t * 5) * 14;
        const swerveAng = Math.cos(t * 5) * 0.45;
        this.drawMiniCar(ctx, x + swerveX, y, swerveAng, '#dc2626');
        alert(swerveX, -18, '!', '#dc2626');
        break;
      }
      // --- Everyday / safe confusing scenes (紛らわしい日常の風景) ---
      case 'safe_chimney_smoke':
        // Small brick chimney + gentle thin white smoke
        ctx.fillStyle = '#b45309';
        ctx.fillRect(x - 5, y - 4, 10, 10);
        this.drawSmokePlume(ctx, x, y - 5, '#f8fafc', 3, false);
        break;
      case 'safe_shop_steam':
        // White cooking steam rising softly outside shop
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x - 10, y, 20, 8);
        this.drawSmokePlume(ctx, x, y - 2, '#ffffff', 4, false);
        break;
      case 'safe_roadwork':
        // Two orange cones + yellow sign + helmeted worker
        for (const cx of [x - 14, x + 14]) {
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.moveTo(cx, y - 6);
          ctx.lineTo(cx - 5, y + 6);
          ctx.lineTo(cx + 5, y + 6);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(cx - 3, y - 1, 6, 2);
        }
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x - 6, y - 12, 12, 8);
        this.drawTinyPerson(ctx, x, y + 2, '#0284c7', Math.sin(t * 4) * 0.6);
        // Yellow safety helmet
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(x, y - 5, 4, Math.PI, Math.PI * 2);
        ctx.fill();
        break;
      case 'safe_bbq_smoke':
        // BBQ grill + blue water bucket + gentle white smoke + 2 family members
        ctx.fillStyle = '#475569';
        ctx.fillRect(x - 6, y - 1, 12, 7);
        this.drawSmokePlume(ctx, x, y - 3, '#f1f5f9', 3, false);
        // Blue water bucket for safety
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x + 9, y + 1, 6, 6);
        this.drawTinyPerson(ctx, x - 14, y + 2, '#f59e0b', 0);
        this.drawTinyPerson(ctx, x + 18, y + 3, '#22c55e', Math.sin(t * 4) * 0.6);
        break;
      case 'safe_tag_play': {
        // Two happy kids chasing in a small circle
        const a1 = t * 2.4;
        const a2 = a1 + 1.8;
        this.drawTinyPerson(ctx, x + Math.cos(a1) * 12, y + Math.sin(a1) * 7, '#f59e0b', Math.abs(Math.sin(t * 9)) * -2);
        this.drawTinyPerson(ctx, x + Math.cos(a2) * 12, y + Math.sin(a2) * 7, '#38bdf8', Math.abs(Math.cos(t * 9)) * -2);
        break;
      }
      case 'safe_delivery':
        // White delivery van + uniformed courier with parcel
        this.drawMiniCar(ctx, x - 14, y + 4, 0, '#f8fafc');
        this.drawTinyPerson(ctx, x + 6, y + 1, '#2563eb', 0);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(x + 9, y - 2, 7, 6);
        break;
      case 'safe_cleaning':
        // Teacher + child sweeping with brooms
        this.drawTinyPerson(ctx, x - 8, y, '#10b981', Math.sin(t * 5) * 0.7);
        this.drawTinyPerson(ctx, x + 8, y + 2, '#f59e0b', Math.cos(t * 5) * 0.7);
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x - 4, y - 2);
        ctx.lineTo(x + 1, y + 8);
        ctx.stroke();
        break;
      case 'safe_bench_rest':
        // Bench + upright relaxed reader holding a book
        ctx.fillStyle = '#9a643b';
        ctx.fillRect(x - 15, y + 1, 30, 8);
        this.drawTinyPerson(ctx, x, y - 2, '#8b5cf6', 0);
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(x + 2, y - 3, 6, 5);
        break;
      case 'safe_station_staff':
        // Uniformed station staff inspecting with clipboard
        this.drawTinyPerson(ctx, x, y, '#1e3a8a', 0);
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(x - 4, y - 9, 8, 2.5);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + 4, y - 2, 5, 6);
        break;
      case 'safe_elderly_walk': {
        // Cheerful elderly walker with sunhat & eco-bag strolling steadily
        const walkX = Math.sin(t * 1.4) * 8;
        const bob = Math.abs(Math.sin(t * 5.2)) * -1.2;
        this.drawTinyPerson(ctx, x + walkX, y, '#10b981', bob);
        // Straw sunhat brim
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.ellipse(x + walkX, y - 8 + bob, 5.5, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        // Little shopping eco-bag
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x + walkX + 4, y - 1 + bob, 4.5, 5.5);
        break;
      }
      case 'safe_parent_child': {
        // Parent & small child standing right next to each other holding hands happily
        this.drawTinyPerson(ctx, x - 6, y, '#ec4899', Math.sin(t * 3.5) * 0.5);
        ctx.save();
        ctx.translate(x + 6, y + 2);
        ctx.scale(0.82, 0.82);
        this.drawTinyPerson(ctx, 0, 0, '#38bdf8', Math.abs(Math.sin(t * 5)) * -1.2);
        ctx.restore();
        // Joined hands line
        ctx.strokeStyle = '#f8d5b8';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x - 2, y);
        ctx.lineTo(x + 3, y + 1);
        ctx.stroke();
        break;
      }
      case 'safe_street_performer': {
        // Cheerful balloon performer + floating colorful balloons + 2 happy kids
        this.drawTinyPerson(ctx, x, y, '#f97316', Math.sin(t * 5) * 1.1);
        const balloons: Array<[number, number, string]> = [
          [-5, -16, '#ef4444'],
          [2, -19, '#facc15'],
          [7, -15, '#38bdf8'],
        ];
        for (const [bx, by, bc] of balloons) {
          const sway = Math.sin(t * 3.5 + bx) * 1.5;
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.6)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x + 3, y - 2);
          ctx.lineTo(x + bx + sway, y + by);
          ctx.stroke();
          ctx.fillStyle = bc;
          ctx.beginPath();
          ctx.arc(x + bx + sway, y + by, 3.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.save();
        ctx.translate(x - 13, y + 4);
        ctx.scale(0.82, 0.82);
        this.drawTinyPerson(ctx, 0, 0, '#22c55e', Math.abs(Math.sin(t * 7)) * -1.5);
        ctx.restore();
        ctx.save();
        ctx.translate(x + 13, y + 4);
        ctx.scale(0.82, 0.82);
        this.drawTinyPerson(ctx, 0, 0, '#a855f7', Math.abs(Math.cos(t * 7)) * -1.5);
        ctx.restore();
        break;
      }
      case 'unlit_bike': {
        // Dark speeding unlit bicycle weaving dangerously
        const swerveX = Math.sin(t * 6) * 14;
        const swerveY = Math.cos(t * 6) * 4;
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x + swerveX - 7, y + swerveY + 3, 5, 0, Math.PI * 2);
        ctx.arc(x + swerveX + 7, y + swerveY + 3, 5, 0, Math.PI * 2);
        ctx.moveTo(x + swerveX - 7, y + swerveY + 3);
        ctx.lineTo(x + swerveX + 7, y + swerveY + 3);
        ctx.stroke();
        this.drawTinyPerson(ctx, x + swerveX, y + swerveY - 2, '#334155', 0);
        alert(swerveX + 10, -18, '!', '#dc2626');
        break;
      }
      case 'rain_slip_bike': {
        // Wet puddle + slipped bicycle + injured rider
        ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.beginPath();
        ctx.ellipse(x, y + 5, 22, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x - 10, y + 2, 5.5, 0, Math.PI * 2);
        ctx.arc(x + 4, y + 4, 5.5, 0, Math.PI * 2);
        ctx.moveTo(x - 10, y + 2);
        ctx.lineTo(x + 4, y + 4);
        ctx.stroke();
        ctx.save();
        ctx.translate(x + 13, y);
        ctx.rotate(1.25);
        this.drawTinyPerson(ctx, 0, 0, '#0284c7', 0);
        ctx.restore();
        alert(0, -18, '!', '#e53e3e');
        break;
      }
      case 'dark_prowler': {
        // Dark figure sweeping a narrow flashlight beam toward a house
        const sneak = Math.sin(t * 3.5) * 4;
        const beamAng = -0.8 + Math.sin(t * 2.8) * 0.45;
        ctx.save();
        ctx.translate(x + sneak, y - 3);
        ctx.rotate(beamAng);
        const bg = ctx.createLinearGradient(0, 0, 26, 0);
        bg.addColorStop(0, 'rgba(254, 240, 138, 0.75)');
        bg.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(26, -7);
        ctx.lineTo(26, 7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        this.drawTinyPerson(ctx, x + sneak, y, '#1e293b', 0);
        alert(13, -18, '?', '#2563eb');
        break;
      }
      case 'rain_river_swell': {
        // Muddy swelling waves + floating red ball + child dangerously close
        ctx.fillStyle = 'rgba(139, 98, 56, 0.58)';
        ctx.beginPath();
        ctx.ellipse(x + 4, y + 4, 26, 13, -0.35, 0, Math.PI * 2);
        ctx.fill();
        const ring = (t * 1.9) % 1;
        ctx.strokeStyle = `rgba(224, 242, 254, ${1 - ring})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x + 8, y + 4, 4 + ring * 14, 0, Math.PI * 2);
        ctx.stroke();
        // Floating red ball
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(x + 12, y + 2 + Math.sin(t * 6) * 2, 3.6, 0, Math.PI * 2);
        ctx.fill();
        // Child leaning dangerously close
        ctx.save();
        ctx.translate(x - 10, y - 1);
        ctx.scale(0.84, 0.84);
        this.drawTinyPerson(ctx, 0, 0, '#facc15', Math.sin(t * 7) * 1.2);
        ctx.restore();
        alert(14, -18, '!', '#0284c7');
        break;
      }
      case 'evening_lost_child': {
        const lookX = Math.sin(t * 3.6) * 3;
        ctx.save();
        ctx.translate(x + lookX, y + 1);
        ctx.scale(0.84, 0.84);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-5.5, -2, 4, 6);
        this.drawTinyPerson(ctx, 0, 0, '#f472b6', Math.abs(Math.sin(t * 6)) * -1.6);
        if (Math.floor(t * 5) % 2 === 0) {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        alert(12, -16, '?', '#db2777');
        break;
      }
      case 'night_streetlamp_out': {
        // Dark flickering streetlamp pole + fallen guardrail
        ctx.fillStyle = '#475569';
        ctx.fillRect(x - 14, y - 18, 3, 20);
        if (Math.floor(t * 9) % 5 === 0) {
          ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
          ctx.beginPath();
          ctx.arc(x - 12.5, y - 18, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.save();
        ctx.translate(x + 4, y + 4);
        ctx.rotate(0.28);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-16, -2.5, 32, 5);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-16, -2.5, 32, 5);
        ctx.restore();
        alert(12, -18, '!', '#d97706');
        break;
      }
      case 'safe_rain_umbrella': {
        // Parent and child strolling safely under colorful umbrellas
        const stroll = Math.sin(t * 1.5) * 6;
        this.drawTinyPerson(ctx, x - 7 + stroll, y, '#ec4899', Math.sin(t * 5) * 0.7, '#f43f5e');
        ctx.save();
        ctx.translate(x + 8 + stroll, y + 2);
        ctx.scale(0.84, 0.84);
        this.drawTinyPerson(ctx, 0, 0, '#38bdf8', Math.cos(t * 5) * 0.7, '#facc15');
        ctx.restore();
        break;
      }
      case 'safe_night_patrol': {
        // Two community watch volunteers in reflective yellow vests with gentle flashlight
        const walk = Math.sin(t * 1.3) * 7;
        ctx.save();
        ctx.translate(x + walk + 6, y - 2);
        const fg = ctx.createLinearGradient(0, 0, 22, 0);
        fg.addColorStop(0, 'rgba(254, 249, 195, 0.65)');
        fg.addColorStop(1, 'rgba(254, 249, 195, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(22, -6);
        ctx.lineTo(22, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        this.drawTinyPerson(ctx, x - 7 + walk, y, '#facc15', Math.sin(t * 4.5) * 0.6);
        this.drawTinyPerson(ctx, x + 6 + walk, y + 1, '#a3e635', Math.cos(t * 4.5) * 0.6);
        break;
      }
      case 'safe_morning_walk': {
        // Three cheerful residents doing synchronized morning radio calisthenics
        const stretch = Math.abs(Math.sin(t * 3.8)) * -2.2;
        const pts: Array<[number, number, string]> = [
          [-12, 2, '#f97316'],
          [0, -4, '#10b981'],
          [12, 2, '#3b82f6'],
        ];
        for (const [dx, dy, shirt] of pts) {
          this.drawTinyPerson(ctx, x + dx, y + dy, shirt, stretch);
        }
        break;
      }
      case 'safe_evening_home': {
        // Crossing guard with yellow safety flag + two kids walking neatly home
        const march = Math.sin(t * 1.4) * 7;
        this.drawTinyPerson(ctx, x - 11 + march, y, '#eab308', Math.sin(t * 5) * 0.6);
        // Little yellow safety flag
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x - 7 + march, y + 1);
        ctx.lineTo(x - 5 + march, y - 10);
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x - 5 + march, y - 10, 6, 4.5);
        ctx.save();
        ctx.translate(x + 2 + march, y + 2);
        ctx.scale(0.84, 0.84);
        this.drawTinyPerson(ctx, 0, 0, '#38bdf8', Math.cos(t * 5) * 0.8);
        ctx.restore();
        ctx.save();
        ctx.translate(x + 13 + march, y + 2);
        ctx.scale(0.84, 0.84);
        this.drawTinyPerson(ctx, 0, 0, '#fb7185', Math.sin(t * 5) * 0.8);
        ctx.restore();
        break;
      }
      // ===================== Seasonal Incident Vignettes =====================
      case 'spring_hanami_fire': {
        // Blue picnic tarp + grill + spreading flames into dry grass
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(x - 16, y + 1, 20, 11);
        this.drawSmokePlume(ctx, x + 5, y - 4, '#52525b', 6, true);
        this.drawFlames(ctx, x + 6, y + 2, 0.92);
        this.drawFlames(ctx, x + 14, y + 5, 0.65);
        alert(14, -20, '!', '#dc2626');
        break;
      }
      case 'spring_bee_sting': {
        // Collapsed person near flowers + tiny buzzing yellow-black bee
        ctx.save();
        ctx.translate(x - 2, y + 2);
        ctx.rotate(1.3);
        this.drawTinyPerson(ctx, 0, 0, '#f472b6', 0);
        ctx.restore();
        const bx = x + 6 + Math.cos(t * 10) * 8;
        const by = y - 10 + Math.sin(t * 13) * 4;
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.ellipse(bx, by, 3.2, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(bx - 1, by - 2, 1.5, 4);
        alert(13, -18, '!', '#e53e3e');
        break;
      }
      case 'spring_new_student_lost': {
        // Small first-grader with bright yellow backpack cover crying
        const sway = Math.sin(t * 3.5) * 2.5;
        ctx.save();
        ctx.translate(x + sway, y + 2);
        ctx.scale(0.84, 0.84);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-5.5, -2, 4.5, 6.5);
        this.drawTinyPerson(ctx, 0, 0, '#38bdf8', Math.abs(Math.sin(t * 6)) * -1.4);
        if (Math.floor(t * 5) % 2 === 0) {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        alert(12, -16, '?', '#2563eb');
        break;
      }
      case 'summer_stall_oil_fire': {
        // Striped festival yatai stall with tall orange oil fire & dark smoke
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(x - 14, y - 1, 28, 11);
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#ffffff';
          ctx.fillRect(x - 15 + i * 7.5, y - 9, 7.5, 8);
        }
        this.drawSmokePlume(ctx, x, y - 10, '#3f3f46', 7, true);
        this.drawFlames(ctx, x, y - 2, 1.05);
        alert(15, -22, '!', '#dc2626');
        break;
      }
      case 'summer_festival_lost_child': {
        // Child in summer yukata crying in festival crowd
        const sway = Math.sin(t * 3.8) * 3;
        ctx.save();
        ctx.translate(x + sway, y + 1);
        ctx.scale(0.85, 0.85);
        this.drawTinyPerson(ctx, 0, 0, '#ec4899', Math.abs(Math.sin(t * 6.5)) * -1.5);
        // Pink obi sash
        ctx.fillStyle = '#fde047';
        ctx.fillRect(-3.8, -0.5, 7.6, 2.2);
        if (Math.floor(t * 5) % 2 === 0) {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        alert(12, -17, '?', '#db2777');
        break;
      }
      case 'summer_heatstroke_park': {
        // Person slumped on sunny ground with wavy heat shimmer lines
        ctx.save();
        ctx.translate(x, y + 3);
        ctx.rotate(1.38);
        this.drawTinyPerson(ctx, 0, 0, '#fb923c', 0);
        ctx.restore();
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.72)';
        ctx.lineWidth = 1.4;
        for (let i = -1; i <= 1; i++) {
          const hx = x + i * 7;
          ctx.beginPath();
          ctx.moveTo(hx, y - 5);
          ctx.quadraticCurveTo(hx + Math.sin(t * 6 + i) * 3, y - 11, hx, y - 16);
          ctx.stroke();
        }
        alert(13, -18, '!', '#dc2626');
        break;
      }
      case 'summer_fireworks_hazard': {
        // Tipped firework tube shooting sparks into dry riverside grass
        ctx.save();
        ctx.translate(x - 10, y + 4);
        ctx.rotate(0.45);
        ctx.fillStyle = '#1d4ed8';
        ctx.fillRect(-6, -2.5, 12, 5);
        ctx.restore();
        this.drawSparks(ctx, x + 2, y + 2);
        this.drawFlames(ctx, x + 10, y + 3, 0.82);
        this.drawSmokePlume(ctx, x + 10, y - 4, '#52525b', 5, false);
        alert(14, -20, '!', '#ea580c');
        break;
      }
      case 'autumn_bonfire_hazard': {
        // Pile of autumn leaves burning wildly near trees
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.ellipse(x, y + 5, 16, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        this.drawSmokePlume(ctx, x, y - 6, '#4b5563', 7, true);
        this.drawFlames(ctx, x, y + 1, 1.0);
        this.drawFlames(ctx, x - 9, y + 4, 0.65);
        alert(14, -22, '!', '#dc2626');
        break;
      }
      case 'autumn_mountain_slip': {
        // Hiker fallen on autumn leaves waving for help
        ctx.fillStyle = 'rgba(234, 88, 12, 0.55)';
        ctx.beginPath();
        ctx.ellipse(x, y + 5, 16, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.translate(x, y + 2);
        ctx.rotate(1.15);
        this.drawTinyPerson(ctx, 0, 0, '#16a34a', 0);
        ctx.restore();
        alert(12, -17, '!', '#e53e3e');
        break;
      }
      case 'autumn_dusk_bike': {
        // Bike darting out dangerously at intersection
        const dart = Math.sin(t * 6.5) * 11;
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(x + dart - 6, y + 3, 4.8, 0, Math.PI * 2);
        ctx.arc(x + dart + 6, y + 3, 4.8, 0, Math.PI * 2);
        ctx.moveTo(x + dart - 6, y + 3);
        ctx.lineTo(x + dart + 6, y + 3);
        ctx.stroke();
        this.drawTinyPerson(ctx, x + dart, y - 2, '#ea580c', 0);
        alert(dart + 10, -18, '!', '#dc2626');
        break;
      }
      case 'winter_ice_slip': {
        // Shiny blue ice patch + slipped injured pedestrian
        ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(x, y + 5, 20, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.save();
        ctx.translate(x + 2, y + 2);
        ctx.rotate(1.38);
        this.drawTinyPerson(ctx, 0, 0, '#2563eb', 0);
        ctx.restore();
        alert(13, -18, '!', '#e53e3e');
        break;
      }
      case 'winter_roof_snow_hazard': {
        // Heavy overhanging roof snow chunk & icicles wobbling above a person
        const wobble = Math.sin(t * 9) * 1.4;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(x, y - 14 + wobble, 15, 6.5, 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Icicles
        ctx.fillStyle = '#bae6fd';
        for (const ix of [-8, -2, 4, 10]) {
          ctx.beginPath();
          ctx.moveTo(x + ix - 2, y - 10 + wobble);
          ctx.lineTo(x + ix + 2, y - 10 + wobble);
          ctx.lineTo(x + ix, y - 3 + wobble);
          ctx.closePath();
          ctx.fill();
        }
        // Unaware pedestrian below
        this.drawTinyPerson(ctx, x + 2, y + 6, '#f97316', 0);
        alert(16, -20, '!', '#dc2626');
        break;
      }
      case 'winter_heater_fire': {
        // Dark smoke and bright flame pouring out of winter house
        this.drawSmokePlume(ctx, x, y - 6, '#374151', 8, true);
        this.drawFlames(ctx, x, y + 2, 1.0);
        alert(14, -22, '!', '#dc2626');
        break;
      }
      case 'winter_frozen_pond_child': {
        // Cracked ice patch + child standing nervously in the middle
        ctx.fillStyle = 'rgba(219, 234, 254, 0.9)';
        ctx.beginPath();
        ctx.ellipse(x, y + 4, 22, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        // Jagged ice cracks
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x - 12, y + 1);
        ctx.lineTo(x, y + 5);
        ctx.lineTo(x + 11, y + 2);
        ctx.moveTo(x, y + 5);
        ctx.lineTo(x - 5, y + 11);
        ctx.stroke();
        ctx.save();
        ctx.translate(x, y + 1);
        ctx.scale(0.84, 0.84);
        this.drawTinyPerson(ctx, 0, 0, '#ef4444', Math.sin(t * 8) * 1.1);
        ctx.restore();
        alert(14, -18, '!', '#0284c7');
        break;
      }
      // ===================== Seasonal Everyday Decoy Vignettes =====================
      case 'safe_spring_hanami': {
        // Pink picnic sheet with happy family enjoying sakura viewing
        ctx.fillStyle = '#f9a8d4';
        ctx.fillRect(x - 16, y - 2, 32, 16);
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x - 16, y - 2, 32, 16);
        this.drawTinyPerson(ctx, x - 9, y + 3, '#38bdf8', Math.sin(t * 3) * 0.5);
        this.drawTinyPerson(ctx, x + 9, y + 3, '#f59e0b', Math.cos(t * 3) * 0.5);
        // Bento box in middle
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(x - 3, y + 3, 6, 4.5);
        break;
      }
      case 'safe_spring_planting': {
        // Colorful tiny flowers + two people watering/planting
        const fls = [
          [-10, 5, '#f472b6'],
          [-4, 6, '#facc15'],
          [3, 5, '#fb7185'],
          [9, 6, '#c084fc'],
        ] as const;
        for (const [fx, fy, fc] of fls) {
          ctx.fillStyle = fc;
          ctx.beginPath();
          ctx.arc(x + fx, y + fy, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
        this.drawTinyPerson(ctx, x - 8, y - 1, '#22c55e', Math.sin(t * 3) * 0.6);
        this.drawTinyPerson(ctx, x + 8, y - 1, '#f97316', Math.cos(t * 3) * 0.6);
        break;
      }
      case 'safe_summer_bon_odori': {
        // Three cheerful dancers in colorful yukata orbiting gently in a circle
        const colors = ['#ec4899', '#38bdf8', '#f59e0b'];
        for (let i = 0; i < 3; i++) {
          const ang = t * 1.1 + (i * Math.PI * 2) / 3;
          const dx = Math.cos(ang) * 13;
          const dy = Math.sin(ang) * 7;
          this.drawTinyPerson(
            ctx,
            x + dx,
            y + dy,
            colors[i],
            Math.abs(Math.sin(t * 4.5 + i)) * -1.8,
          );
        }
        break;
      }
      case 'safe_summer_stalls': {
        // Cheerful stall with gentle white steam and happy visitors
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(x - 13, y - 1, 26, 10);
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#2563eb' : '#ffffff';
          ctx.fillRect(x - 14 + i * 7, y - 8, 7, 7);
        }
        this.drawSmokePlume(ctx, x, y - 9, '#ffffff', 3, false);
        this.drawTinyPerson(ctx, x - 6, y + 10, '#f472b6', Math.sin(t * 4) * 0.5);
        this.drawTinyPerson(ctx, x + 7, y + 10, '#22c55e', Math.cos(t * 4) * 0.5);
        break;
      }
      case 'safe_autumn_leaves_play': {
        // Pile of colorful autumn leaves + two happy kids playing (no fire!)
        const lcols = ['#dc2626', '#ea580c', '#facc15', '#d97706'];
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = lcols[i % lcols.length];
          ctx.beginPath();
          ctx.arc(x - 8 + i * 3.2, y + 5 + (i % 2) * 2, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        this.drawTinyPerson(ctx, x - 11, y + 1, '#3b82f6', Math.abs(Math.sin(t * 5)) * -1.8);
        this.drawTinyPerson(ctx, x + 11, y + 1, '#ec4899', Math.abs(Math.cos(t * 5)) * -1.8);
        break;
      }
      case 'safe_autumn_harvest': {
        // Basket of orange persimmons + two smiling family members
        ctx.fillStyle = '#b45309';
        ctx.fillRect(x - 4, y + 3, 8, 6);
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(x - 1.5, y + 2, 2.2, 0, Math.PI * 2);
        ctx.arc(x + 2, y + 2, 2.2, 0, Math.PI * 2);
        ctx.fill();
        this.drawTinyPerson(ctx, x - 10, y + 1, '#16a34a', Math.sin(t * 3) * 0.5);
        this.drawTinyPerson(ctx, x + 10, y + 1, '#f59e0b', Math.cos(t * 3) * 0.5);
        break;
      }
      case 'safe_winter_snowman': {
        // Cute mini snowman + two bundled-up kids rolling snowballs
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x, y + 4, 6.5, 0, Math.PI * 2);
        ctx.arc(x, y - 4, 4.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x - 4, y - 1, 8, 2);
        this.drawTinyPerson(ctx, x - 12, y + 2, '#ef4444', Math.abs(Math.sin(t * 4.5)) * -1.4);
        this.drawTinyPerson(ctx, x + 12, y + 2, '#2563eb', Math.abs(Math.cos(t * 4.5)) * -1.4);
        break;
      }
      case 'safe_winter_snow_shovel': {
        // Two neighbors safely shoveling snow along the sidewalk
        const scoop = Math.sin(t * 3.5) * 2.5;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(x, y + 6, 12, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        this.drawTinyPerson(ctx, x - 9 + scoop * 0.4, y + 1, '#0ea5e9', 0);
        this.drawTinyPerson(ctx, x + 9 - scoop * 0.4, y + 1, '#f97316', 0);
        break;
      }
    }
  }

  private drawSmokePlume(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    count: number,
    heavy: boolean,
  ): void {
    for (let i = 0; i < count; i++) {
      const p = (this.time * 0.55 + i / count) % 1;
      const px = x + Math.sin(this.time * 2 + i * 2) * (6 + p * 12);
      const py = y - p * (heavy ? 48 : 38);
      const r = (heavy ? 7 : 5) + p * (heavy ? 14 : 10);
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.72;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawFlames(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    scale: number,
  ): void {
    const flick = Math.sin(this.time * 16) * 2.5;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    // Outer orange flame
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(-11, 5);
    ctx.quadraticCurveTo(-8, -14 + flick, 0, -20 - flick);
    ctx.quadraticCurveTo(9, -12 - flick, 11, 5);
    ctx.closePath();
    ctx.fill();
    // Inner yellow flame
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(-6, 5);
    ctx.quadraticCurveTo(0, -10 - flick, 6, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private drawSparks(ctx: CanvasRenderingContext2D, x: number, y: number): void {
    if (Math.floor(this.time * 10) % 3 !== 0) {
      ctx.save();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 4; i++) {
        const ang = this.time * 9 + (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(ang) * 12, y + Math.sin(ang) * 12);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  private drawSmallAlertIcon(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    char: string,
    bg: string,
  ): void {
    const bob = Math.sin(this.time * 5.5) * 2.2;
    ctx.save();
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(x, y + bob, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px "VarelaRound", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(char, x, y + bob + 0.5);
    ctx.restore();
  }

  private drawLandmarkLabels(ctx: CanvasRenderingContext2D): void {
    const isNight = this.timeOfDay === 'night';
    ctx.save();
    ctx.font = 'bold 15px "VarelaRound", "IPAPGothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const ids = Object.keys(LANDMARKS) as LandmarkId[];
    for (const id of ids) {
      const lm = LANDMARKS[id];
      const tw = ctx.measureText(lm.name).width;
      const bw = tw + 18;
      const bh = 25;
      const bx = lm.labelX - bw * 0.5;
      const by = lm.labelY - bh * 0.5;

      this.roundRect(ctx, bx, by, bw, bh, 8);
      ctx.fillStyle = isNight
        ? 'rgba(28, 41, 74, 0.9)'
        : 'rgba(255, 250, 238, 0.88)';
      ctx.fill();
      ctx.strokeStyle = isNight
        ? 'rgba(251, 191, 36, 0.72)'
        : 'rgba(133, 98, 66, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = isNight ? '#fef3c7' : '#4b3621';
      ctx.fillText(lm.name, lm.labelX, lm.labelY + 0.5);
    }
    ctx.restore();
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}
