import {
  ALL_CATEGORIES,
  CategoryId,
  CategoryStat,
  EnvironmentState,
  SaveData,
  Scenario,
  WatcherRank,
} from './types';

const STORAGE_KEY = 'machi_safety_watcher_save_v1';

export function createDefaultSave(): SaveData {
  const categoryStats = {} as Record<CategoryId, CategoryStat>;
  for (const cat of ALL_CATEGORIES) {
    categoryStats[cat] = { attempts: 0, clears: 0, mistakes: 0 };
  }
  return {
    schemaVersion: 1,
    missionsCleared: 0,
    incidentsFound: 0,
    correctReports: 0,
    safeActions: 0,
    categoryStats,
    wrongScenarioIds: [],
    completedScenarioIds: [],
    muted: false,
  };
}

export async function loadSaveData(): Promise<SaveData> {
  const defaults = createDefaultSave();
  let raw: Partial<SaveData> | null = null;
  try {
    const text = window.localStorage.getItem(STORAGE_KEY);
    raw = text ? (JSON.parse(text) as Partial<SaveData>) : null;
  } catch {
    raw = null;
  }
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }

  const categoryStats = { ...defaults.categoryStats };
  if (raw.categoryStats && typeof raw.categoryStats === 'object') {
    for (const cat of ALL_CATEGORIES) {
      const s = raw.categoryStats[cat];
      if (s && typeof s === 'object') {
        categoryStats[cat] = {
          attempts: Number.isFinite(s.attempts) ? s.attempts : 0,
          clears: Number.isFinite(s.clears) ? s.clears : 0,
          mistakes: Number.isFinite(s.mistakes) ? s.mistakes : 0,
        };
      }
    }
  }

  return {
    schemaVersion: 1,
    missionsCleared: Number.isFinite(raw.missionsCleared)
      ? (raw.missionsCleared as number)
      : 0,
    incidentsFound: Number.isFinite(raw.incidentsFound)
      ? (raw.incidentsFound as number)
      : 0,
    correctReports: Number.isFinite(raw.correctReports)
      ? (raw.correctReports as number)
      : 0,
    safeActions: Number.isFinite(raw.safeActions)
      ? (raw.safeActions as number)
      : 0,
    categoryStats,
    wrongScenarioIds: Array.isArray(raw.wrongScenarioIds)
      ? raw.wrongScenarioIds.filter((v): v is string => typeof v === 'string')
      : [],
    completedScenarioIds: Array.isArray(raw.completedScenarioIds)
      ? raw.completedScenarioIds.filter(
          (v): v is string => typeof v === 'string',
        )
      : [],
    muted: typeof raw.muted === 'boolean' ? raw.muted : false,
  };
}

export async function persistSaveData(data: SaveData): Promise<void> {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // 保存できない端末でもゲームはそのまま続けられるようにする
  }
}

export function bindAutoSave(getData: () => SaveData): () => void {
  const timer = window.setInterval(() => {
    void persistSaveData(getData());
  }, 15000);
  const onVisibility = (): void => {
    if (document.visibilityState === 'hidden') {
      void persistSaveData(getData());
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}

export function computeWatcherRank(save: SaveData): {
  rank: WatcherRank;
  badge: string;
  nextGoalText: string;
  progressPct: number;
} {
  const coveredCategories = ALL_CATEGORIES.filter(
    (c) => save.categoryStats[c].clears > 0,
  ).length;

  if (
    save.missionsCleared >= 8 &&
    save.correctReports >= 15 &&
    save.safeActions >= 15 &&
    coveredCategories >= 5
  ) {
    return {
      rank: '街の安全マスター',
      badge: '★',
      nextGoalText: '最高ランク達成！これからも街を見守ろう',
      progressPct: 100,
    };
  }

  if (
    save.missionsCleared >= 3 &&
    save.correctReports >= 5 &&
    save.safeActions >= 5
  ) {
    const pM = Math.min(1, save.missionsCleared / 8);
    const pR = Math.min(1, save.correctReports / 15);
    const pA = Math.min(1, save.safeActions / 15);
    const pC = Math.min(1, coveredCategories / 5);
    const pct = Math.round(((pM + pR + pA + pC) / 4) * 100);
    return {
      rank: '一人前の監視員',
      badge: '◆',
      nextGoalText: `「街の安全マスター」まで：任務8回・正しい通報15回・5分野以上クリア`,
      progressPct: pct,
    };
  }

  const pM = Math.min(1, save.missionsCleared / 3);
  const pR = Math.min(1, save.correctReports / 5);
  const pA = Math.min(1, save.safeActions / 5);
  const pct = Math.round(((pM + pR + pA) / 3) * 100);
  return {
    rank: '見習い監視員',
    badge: '●',
    nextGoalText: `「一人前の監視員」まで：任務3回・正しい通報5回・安全行動5回`,
    progressPct: pct,
  };
}

export function getUnlearnedCategories(save: SaveData): CategoryId[] {
  // Categories with 0 clears first, then lowest clear count / highest mistake rate
  const sorted = [...ALL_CATEGORIES].sort((a, b) => {
    const sa = save.categoryStats[a];
    const sb = save.categoryStats[b];
    if (sa.clears !== sb.clears) return sa.clears - sb.clears;
    return sb.mistakes - sa.mistakes;
  });
  return sorted.filter((c) => save.categoryStats[c].clears < 3).slice(0, 3);
}

/**
 * Pick 1-3 non-overlapping scenarios with smart re-queuing of previously mistaken scenarios,
 * slight bias toward unseen scenarios, and time/weather relevance weighting.
 */
export function selectMissionScenarios(
  allScenarios: Scenario[],
  save: SaveData,
  recentIds: Set<string>,
  env?: EnvironmentState,
): Scenario[] {
  // First mission starts gently with 2 incidents; afterwards random 1 to 3 incidents
  const count =
    save.missionsCleared === 0
      ? 2
      : [1, 2, 2, 3, 3][Math.floor(Math.random() * 5)];

  const wrongSet = new Set(save.wrongScenarioIds);
  const completedSet = new Set(save.completedScenarioIds);

  const eligible = env
    ? allScenarios.filter((s) => {
        if (s.onlySeasons && !s.onlySeasons.includes(env.season)) return false;
        if (s.onlyTimes && !s.onlyTimes.includes(env.timeOfDay)) return false;
        if (s.onlyWeathers && !s.onlyWeathers.includes(env.weather)) return false;
        return true;
      })
    : allScenarios;

  const weightedPool: Array<{ scenario: Scenario; weight: number }> =
    eligible.map((s) => {
      let weight = 1.0;
      if (wrongSet.has(s.id) && !recentIds.has(s.id)) {
        // Re-queue mistaken scenarios with higher weight after a short break
        weight += 2.6;
      } else if (!completedSet.has(s.id)) {
        weight += 1.4;
      }
      if (recentIds.has(s.id)) {
        weight *= 0.15;
      }
      // On very first mission, favor 基本 difficulty
      if (save.missionsCleared === 0 && s.difficulty === '基本') {
        weight *= 2.5;
      }
      // Strongly boost scenarios specifically tailored to the current season/time/weather
      if (env) {
        const seasonMatch =
          (s.onlySeasons && s.onlySeasons.includes(env.season)) ||
          (s.preferredSeasons && s.preferredSeasons.includes(env.season));
        const timeMatch =
          (s.onlyTimes && s.onlyTimes.includes(env.timeOfDay)) ||
          (s.preferredTimes && s.preferredTimes.includes(env.timeOfDay));
        const weatherMatch =
          (s.onlyWeathers && s.onlyWeathers.includes(env.weather)) ||
          (s.preferredWeathers && s.preferredWeathers.includes(env.weather));
        if (seasonMatch) weight *= 5.5;
        if (timeMatch) weight *= 3.8;
        if (weatherMatch) weight *= 4.2;
      }
      return { scenario: s, weight };
    });

  const pickWeighted = (
    candidates: Array<{ scenario: Scenario; weight: number }>,
  ): Scenario => {
    const totalW = candidates.reduce((acc, c) => acc + c.weight, 0);
    let r = Math.random() * totalW;
    let chosen = candidates[0].scenario;
    for (const c of candidates) {
      r -= c.weight;
      if (r <= 0) {
        chosen = c.scenario;
        break;
      }
    }
    return chosen;
  };

  const picked: Scenario[] = [];
  const usedLocations = new Set<string>();

  // Guarantee at least one dedicated seasonal scenario when available for the active season
  if (env) {
    const seasonalCandidates = weightedPool.filter(
      (item) =>
        item.scenario.onlySeasons &&
        item.scenario.onlySeasons.includes(env.season),
    );
    if (seasonalCandidates.length > 0 && count > 0) {
      const firstSeasonal = pickWeighted(seasonalCandidates);
      picked.push(firstSeasonal);
      usedLocations.add(firstSeasonal.locationId);
    }
  }

  while (picked.length < count) {
    const candidates = weightedPool.filter(
      (item) =>
        !picked.some((p) => p.id === item.scenario.id) &&
        !usedLocations.has(item.scenario.locationId),
    );
    if (candidates.length === 0) break;

    const chosen = pickWeighted(candidates);
    picked.push(chosen);
    usedLocations.add(chosen.locationId);
  }

  return picked;
}
