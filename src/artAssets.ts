import { CategoryId, IncidentVisualType } from './types';

export const SCENE_ART = {
  titleHero: 'assets/scenes/title_hero.webp',
  fire: 'assets/scenes/scene_fire.webp',
  smokeSubtle: 'assets/scenes/scene_smoke_subtle.webp',
  medical: 'assets/scenes/scene_medical.webp',
  trafficCrash: 'assets/scenes/scene_traffic_crash.webp',
  trafficHazard: 'assets/scenes/scene_traffic_hazard.webp',
  crime: 'assets/scenes/scene_crime.webp',
  water: 'assets/scenes/scene_water.webp',
  disaster: 'assets/scenes/scene_disaster.webp',
  safeSmoke: 'assets/scenes/scene_safe_smoke.webp',
  safeEveryday: 'assets/scenes/scene_safe_everyday.webp',
  summerFestival: 'assets/scenes/scene_summer_festival.webp',
  winterSnow: 'assets/scenes/scene_winter_snow.webp',
} as const;

export const SPRITE_ART = {
  townMap: 'assets/backgrounds/town_map.webp',
  unitPolice: 'assets/sprites/unit_police.webp',
  unitFire: 'assets/sprites/unit_fire.webp',
  unitAmbulance: 'assets/sprites/unit_ambulance.webp',
  iconSafeCheck: 'assets/sprites/icon_safe_check.webp',
  landmarkSchool: 'assets/sprites/landmark_school.webp',
  landmarkStation: 'assets/sprites/landmark_station.webp',
  landmarkPolice: 'assets/sprites/landmark_police.webp',
  landmarkFire: 'assets/sprites/landmark_fire.webp',
  landmarkHouse: 'assets/sprites/landmark_house.webp',
  landmarkShop: 'assets/sprites/landmark_shop.webp',
} as const;

export type SpriteKey = keyof typeof SPRITE_ART;

/**
 * Pick the best matching picture-book illustration for an incident or everyday scene.
 */
export function getSceneIllustration(
  visualType: IncidentVisualType,
  category?: CategoryId,
): string {
  switch (visualType) {
    // Seasonal festival & winter illustrations
    case 'safe_summer_bon_odori':
    case 'safe_summer_stalls':
    case 'summer_festival_lost_child':
      return SCENE_ART.summerFestival;
    case 'safe_winter_snowman':
    case 'safe_winter_snow_shovel':
    case 'winter_roof_snow_hazard':
    case 'winter_frozen_pond_child':
      return SCENE_ART.winterSnow;

    // Safe / everyday scenes
    case 'safe_chimney_smoke':
    case 'safe_shop_steam':
    case 'safe_bbq_smoke':
      return SCENE_ART.safeSmoke;
    case 'safe_roadwork':
    case 'safe_tag_play':
    case 'safe_delivery':
    case 'safe_cleaning':
    case 'safe_bench_rest':
    case 'safe_station_staff':
    case 'safe_elderly_walk':
    case 'safe_parent_child':
    case 'safe_street_performer':
    case 'safe_rain_umbrella':
    case 'safe_night_patrol':
    case 'safe_morning_walk':
    case 'safe_evening_home':
    case 'safe_spring_hanami':
    case 'safe_spring_planting':
    case 'safe_autumn_leaves_play':
    case 'safe_autumn_harvest':
      return SCENE_ART.safeEveryday;

    // Fire & subtle smoke/electrical
    case 'fire_house':
    case 'forest_fire':
    case 'trash_fire':
    case 'grass_fire':
    case 'kitchen_oil_fire':
    case 'bbq_wildfire':
    case 'spring_hanami_fire':
    case 'summer_stall_oil_fire':
    case 'summer_fireworks_hazard':
    case 'autumn_bonfire_hazard':
    case 'winter_heater_fire':
      return SCENE_ART.fire;
    case 'smoke_house':
    case 'smoke_shop':
    case 'smoke_school':
    case 'spark_pole':
    case 'exhaust_smoke':
    case 'lab_smoke':
    case 'smoldering_leaves':
    case 'gas_leak':
      return SCENE_ART.smokeSubtle;

    // Medical & injury
    case 'collapsed_person':
    case 'playground_fall':
    case 'choking_person':
    case 'mountain_injury':
    case 'bench_slump':
    case 'allergy_reaction':
    case 'ladder_fall':
    case 'bleeding_glass':
    case 'rain_slip_bike':
    case 'spring_bee_sting':
    case 'summer_heatstroke_park':
    case 'autumn_mountain_slip':
    case 'winter_ice_slip':
      return SCENE_ART.medical;

    // Traffic crash vs road hazard
    case 'car_crash':
    case 'car_bike_crash':
    case 'car_wall_crash':
    case 'bike_crash':
    case 'reckless_car':
      return SCENE_ART.trafficCrash;
    case 'cargo_spill':
    case 'crossing_stuck':
    case 'mirror_broken':
    case 'oil_slick':
    case 'signal_out':
    case 'dangerous_jaywalk':
    case 'unlit_bike':
    case 'night_streetlamp_out':
    case 'autumn_dusk_bike':
      return SCENE_ART.trafficHazard;

    // Crime & suspicious behavior
    case 'intruder':
    case 'car_peering':
    case 'shoplifting':
    case 'bike_theft':
    case 'bag_theft':
    case 'vandalism':
    case 'stranger_lure':
    case 'fence_peering':
    case 'store_argument':
    case 'porch_theft':
    case 'lost_child':
    case 'lost_child_station':
    case 'wandering_elderly':
    case 'suspicious_follow':
    case 'suspicious_box':
    case 'dark_prowler':
    case 'evening_lost_child':
    case 'spring_new_student_lost':
      return SCENE_ART.crime;

    // Water & flood
    case 'drowning':
    case 'river_stranded':
    case 'river_flood':
    case 'road_flood':
    case 'manhole_open':
    case 'rain_river_swell':
      return SCENE_ART.water;

    // Natural disaster & infrastructure
    case 'landslide':
    case 'fallen_tree':
    case 'fallen_wire':
    case 'leaning_wall':
    case 'sinkhole_road':
    case 'loose_sign':
    case 'broken_railing':
      return SCENE_ART.disaster;
  }

  // Fallback by category
  switch (category) {
    case 'fire':
      return SCENE_ART.fire;
    case 'medical':
      return SCENE_ART.medical;
    case 'traffic':
      return SCENE_ART.trafficCrash;
    case 'crime':
      return SCENE_ART.crime;
    case 'water_disaster':
      return SCENE_ART.water;
    default:
      return SCENE_ART.titleHero;
  }
}

export function getUnitSpritePath(
  unit: 'fire' | 'ambulance' | 'police' | 'none',
): string {
  switch (unit) {
    case 'fire':
      return SPRITE_ART.unitFire;
    case 'ambulance':
      return SPRITE_ART.unitAmbulance;
    case 'police':
      return SPRITE_ART.unitPolice;
    case 'none':
      return SPRITE_ART.iconSafeCheck;
  }
}

export function loadTownSprites(
  onUpdate: () => void,
): Partial<Record<SpriteKey, HTMLImageElement>> {
  const images: Partial<Record<SpriteKey, HTMLImageElement>> = {};
  (Object.keys(SPRITE_ART) as SpriteKey[]).forEach((key) => {
    const img = new Image();
    img.onload = () => {
      images[key] = img;
      onUpdate();
    };
    img.src = SPRITE_ART[key];
  });
  return images;
}
