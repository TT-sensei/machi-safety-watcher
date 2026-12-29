export type CategoryId =
  | 'fire'
  | 'medical'
  | 'traffic'
  | 'crime'
  | 'water_disaster'
  | 'comprehensive';

export type Difficulty = '基本' | '標準' | '応用';

export type EmergencyNumber = '110' | '119' | 'none';

export type LandmarkId =
  | 'residential'
  | 'school'
  | 'park'
  | 'shopping'
  | 'station'
  | 'intersection'
  | 'river'
  | 'fire_station'
  | 'police_station'
  | 'mountain';

export type TimeOfDay = 'morning' | 'day' | 'evening' | 'night';

export type Weather = 'sunny' | 'rainy';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export interface EnvironmentState {
  season: Season;
  timeOfDay: TimeOfDay;
  weather: Weather;
}

export const ALL_SEASONS: Season[] = ['spring', 'summer', 'autumn', 'winter'];

export const ALL_TIMES_OF_DAY: TimeOfDay[] = [
  'morning',
  'day',
  'evening',
  'night',
];

export const ALL_WEATHERS: Weather[] = ['sunny', 'rainy'];

export const SEASON_LABELS: Record<
  Season,
  { label: string; shortLabel: string; icon: string }
> = {
  spring: { label: '春', shortLabel: '春', icon: '🌸' },
  summer: { label: '夏・夏祭り', shortLabel: '夏祭り', icon: '🏮' },
  autumn: { label: '秋', shortLabel: '秋', icon: '🍁' },
  winter: { label: '冬・雪景色', shortLabel: '冬・雪', icon: '❄️' },
};

export const TIME_OF_DAY_LABELS: Record<TimeOfDay, { label: string; icon: string }> = {
  morning: { label: '朝', icon: '🌅' },
  day: { label: '昼', icon: '☀️' },
  evening: { label: '夕方', icon: '🌇' },
  night: { label: '夜', icon: '🌙' },
};

export const WEATHER_LABELS: Record<Weather, { label: string; icon: string }> = {
  sunny: { label: '晴れ', icon: '☀️' },
  rainy: { label: '雨', icon: '☔' },
};

export function formatEnvironmentBadge(env: EnvironmentState): string {
  const s = SEASON_LABELS[env.season];
  const t = TIME_OF_DAY_LABELS[env.timeOfDay];
  const wIcon =
    env.weather === 'rainy'
      ? env.season === 'winter'
        ? '🌨️'
        : '☔'
      : env.timeOfDay === 'night'
        ? '✨'
        : '🌤️';
  const wLabel =
    env.weather === 'rainy' && env.season === 'winter'
      ? '雪'
      : WEATHER_LABELS[env.weather].label;
  return `${s.icon} ${s.shortLabel}・${t.icon} ${t.label}・${wIcon} ${wLabel}`;
}

export type IncidentVisualType =
  | 'smoke_house'
  | 'fire_house'
  | 'smoke_shop'
  | 'smoke_school'
  | 'trash_fire'
  | 'forest_fire'
  | 'grass_fire'
  | 'spark_pole'
  | 'exhaust_smoke'
  | 'lab_smoke'
  | 'kitchen_oil_fire'
  | 'bbq_wildfire'
  | 'smoldering_leaves'
  | 'collapsed_person'
  | 'bike_crash'
  | 'playground_fall'
  | 'choking_person'
  | 'bench_slump'
  | 'allergy_reaction'
  | 'ladder_fall'
  | 'bleeding_glass'
  | 'car_crash'
  | 'car_bike_crash'
  | 'car_wall_crash'
  | 'cargo_spill'
  | 'crossing_stuck'
  | 'mirror_broken'
  | 'oil_slick'
  | 'intruder'
  | 'car_peering'
  | 'shoplifting'
  | 'bike_theft'
  | 'bag_theft'
  | 'vandalism'
  | 'dangerous_jaywalk'
  | 'stranger_lure'
  | 'fence_peering'
  | 'store_argument'
  | 'porch_theft'
  | 'drowning'
  | 'river_stranded'
  | 'river_flood'
  | 'landslide'
  | 'fallen_tree'
  | 'fallen_wire'
  | 'road_flood'
  | 'leaning_wall'
  | 'sinkhole_road'
  | 'manhole_open'
  | 'loose_sign'
  | 'broken_railing'
  | 'signal_out'
  | 'gas_leak'
  | 'lost_child'
  | 'lost_child_station'
  | 'wandering_elderly'
  | 'suspicious_follow'
  | 'suspicious_box'
  | 'reckless_car'
  | 'mountain_injury'
  | 'unlit_bike'
  | 'rain_slip_bike'
  | 'dark_prowler'
  | 'rain_river_swell'
  | 'evening_lost_child'
  | 'night_streetlamp_out'
  // Seasonal incident visuals
  | 'spring_hanami_fire'
  | 'spring_bee_sting'
  | 'spring_new_student_lost'
  | 'summer_festival_lost_child'
  | 'summer_stall_oil_fire'
  | 'summer_heatstroke_park'
  | 'summer_fireworks_hazard'
  | 'autumn_bonfire_hazard'
  | 'autumn_mountain_slip'
  | 'autumn_dusk_bike'
  | 'winter_ice_slip'
  | 'winter_roof_snow_hazard'
  | 'winter_heater_fire'
  | 'winter_frozen_pond_child'
  // Everyday & seasonal decoy visuals
  | 'safe_chimney_smoke'
  | 'safe_shop_steam'
  | 'safe_roadwork'
  | 'safe_bbq_smoke'
  | 'safe_tag_play'
  | 'safe_delivery'
  | 'safe_cleaning'
  | 'safe_bench_rest'
  | 'safe_station_staff'
  | 'safe_elderly_walk'
  | 'safe_parent_child'
  | 'safe_street_performer'
  | 'safe_rain_umbrella'
  | 'safe_night_patrol'
  | 'safe_morning_walk'
  | 'safe_evening_home'
  | 'safe_spring_hanami'
  | 'safe_spring_planting'
  | 'safe_summer_bon_odori'
  | 'safe_summer_stalls'
  | 'safe_autumn_leaves_play'
  | 'safe_autumn_harvest'
  | 'safe_winter_snowman'
  | 'safe_winter_snow_shovel';

export interface ReportOption {
  id: string;
  label: string;
  required: boolean;
}

export interface ActionOption {
  id: string;
  label: string;
  verdict: 'safe' | 'danger';
  feedback: string;
}

export interface Scenario {
  id: string;
  category: CategoryId;
  difficulty: Difficulty;
  locationId: LandmarkId;
  locationName: string;
  visualType: IncidentVisualType;
  title: string;
  sceneDesc: string;
  correctNumber: EmergencyNumber;
  numberHint: string;
  reportOptions: ReportOption[];
  actionOptions: ActionOption[];
  explanation: string;
  dispatchUnit: 'fire' | 'ambulance' | 'police' | 'none';
  /** Subtle visual cue that requires closer observation/zooming */
  subtle?: boolean;
  /** Only spawn during these seasons */
  onlySeasons?: Season[];
  /** Weighted boost when these seasons are active */
  preferredSeasons?: Season[];
  /** Only spawn during these times of day */
  onlyTimes?: TimeOfDay[];
  /** Only spawn during these weather conditions */
  onlyWeathers?: Weather[];
  /** Weighted boost when these times of day are active */
  preferredTimes?: TimeOfDay[];
  /** Weighted boost when these weather conditions are active */
  preferredWeathers?: Weather[];
}

export interface EverydayScene {
  id: string;
  locationId: LandmarkId;
  locationName: string;
  visualType: IncidentVisualType;
  title: string;
  sceneDesc: string;
  safeFeedback: string;
  wrongCallHint: string;
  explanation: string;
  onlySeasons?: Season[];
  onlyTimes?: TimeOfDay[];
  onlyWeathers?: Weather[];
}

export interface ActiveDecoy {
  scene: EverydayScene;
  x: number;
  y: number;
  checked: boolean;
}

export interface Landmark {
  id: LandmarkId;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  labelX: number;
  labelY: number;
  /** Candidate incident anchor points within this landmark */
  spots: Array<{ x: number; y: number }>;
  /** Nearest road waypoint node id for emergency vehicle arrival */
  roadNode: string;
}

export interface ActiveIncident {
  scenario: Scenario;
  x: number;
  y: number;
  status: 'active' | 'investigating' | 'dispatching' | 'resolved';
  hadNumberMistake: boolean;
  hadReportMistake: boolean;
  hadActionMistake: boolean;
  resolvedAt: number;
}

export interface DispatchVehicle {
  unit: 'fire' | 'ambulance' | 'police';
  path: Array<{ x: number; y: number }>;
  segmentIndex: number;
  t: number;
  x: number;
  y: number;
  angle: number;
  arrived: boolean;
  incidentIndex: number;
  /** World coordinates of the incident scene for directed arrival effects (e.g. fire water spray) */
  targetX?: number;
  targetY?: number;
  /** Elapsed seconds since arrival at the scene */
  arrivedElapsed?: number;
  /** Accumulators for dust puffs and siren wave rings */
  dustAccum?: number;
  sirenAccum?: number;
}

export interface CategoryStat {
  attempts: number;
  clears: number;
  mistakes: number;
}

export type WatcherRank = '見習い監視員' | '一人前の監視員' | '街の安全マスター';

export interface SaveData {
  schemaVersion: number;
  missionsCleared: number;
  incidentsFound: number;
  correctReports: number;
  safeActions: number;
  categoryStats: Record<CategoryId, CategoryStat>;
  wrongScenarioIds: string[];
  completedScenarioIds: string[];
  muted: boolean;
}

export type ScreenState = 'title' | 'playing' | 'mission_complete';

export type InvestigationStep =
  | 'none'
  | 'choose_number'
  | 'report_info'
  | 'choose_action'
  | 'dispatching'
  | 'resolved'
  | 'decoy_check'
  | 'decoy_resolved';

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    player: { x: number; y: number };
    missionCount: number;
    incidentsRemaining: number;
    totalIncidents: number;
    decoyCount: number;
    investigationStep: InvestigationStep;
    rank: WatcherRank;
    zoom: number;
    season: Season;
    timeOfDay: TimeOfDay;
    weather: Weather;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  inspectIncident?(index: number): void;
  inspectDecoy?(index: number): void;
  setEnvironment?(timeOfDay: TimeOfDay, weather: Weather, season?: Season): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  fire: '火災',
  medical: '救急',
  traffic: '交通事故',
  crime: '犯罪・防犯',
  water_disaster: '水・自然災害',
  comprehensive: '総合判断',
};

export const ALL_CATEGORIES: CategoryId[] = [
  'fire',
  'medical',
  'traffic',
  'crime',
  'water_disaster',
  'comprehensive',
];
