(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/artAssets.ts
  var SCENE_ART = {
    titleHero: "assets/scenes/title_hero.webp",
    fire: "assets/scenes/scene_fire.webp",
    smokeSubtle: "assets/scenes/scene_smoke_subtle.webp",
    medical: "assets/scenes/scene_medical.webp",
    trafficCrash: "assets/scenes/scene_traffic_crash.webp",
    trafficHazard: "assets/scenes/scene_traffic_hazard.webp",
    crime: "assets/scenes/scene_crime.webp",
    water: "assets/scenes/scene_water.webp",
    disaster: "assets/scenes/scene_disaster.webp",
    safeSmoke: "assets/scenes/scene_safe_smoke.webp",
    safeEveryday: "assets/scenes/scene_safe_everyday.webp",
    summerFestival: "assets/scenes/scene_summer_festival.webp",
    winterSnow: "assets/scenes/scene_winter_snow.webp"
  };
  var SPRITE_ART = {
    townMap: "assets/backgrounds/town_map.webp",
    unitPolice: "assets/sprites/unit_police.webp",
    unitFire: "assets/sprites/unit_fire.webp",
    unitAmbulance: "assets/sprites/unit_ambulance.webp",
    iconSafeCheck: "assets/sprites/icon_safe_check.webp",
    landmarkSchool: "assets/sprites/landmark_school.webp",
    landmarkStation: "assets/sprites/landmark_station.webp",
    landmarkPolice: "assets/sprites/landmark_police.webp",
    landmarkFire: "assets/sprites/landmark_fire.webp",
    landmarkHouse: "assets/sprites/landmark_house.webp",
    landmarkShop: "assets/sprites/landmark_shop.webp"
  };
  function getSceneIllustration(visualType, category) {
    switch (visualType) {
      // Seasonal festival & winter illustrations
      case "safe_summer_bon_odori":
      case "safe_summer_stalls":
      case "summer_festival_lost_child":
        return SCENE_ART.summerFestival;
      case "safe_winter_snowman":
      case "safe_winter_snow_shovel":
      case "winter_roof_snow_hazard":
      case "winter_frozen_pond_child":
        return SCENE_ART.winterSnow;
      // Safe / everyday scenes
      case "safe_chimney_smoke":
      case "safe_shop_steam":
      case "safe_bbq_smoke":
        return SCENE_ART.safeSmoke;
      case "safe_roadwork":
      case "safe_tag_play":
      case "safe_delivery":
      case "safe_cleaning":
      case "safe_bench_rest":
      case "safe_station_staff":
      case "safe_elderly_walk":
      case "safe_parent_child":
      case "safe_street_performer":
      case "safe_rain_umbrella":
      case "safe_night_patrol":
      case "safe_morning_walk":
      case "safe_evening_home":
      case "safe_spring_hanami":
      case "safe_spring_planting":
      case "safe_autumn_leaves_play":
      case "safe_autumn_harvest":
        return SCENE_ART.safeEveryday;
      // Fire & subtle smoke/electrical
      case "fire_house":
      case "forest_fire":
      case "trash_fire":
      case "grass_fire":
      case "kitchen_oil_fire":
      case "bbq_wildfire":
      case "spring_hanami_fire":
      case "summer_stall_oil_fire":
      case "summer_fireworks_hazard":
      case "autumn_bonfire_hazard":
      case "winter_heater_fire":
        return SCENE_ART.fire;
      case "smoke_house":
      case "smoke_shop":
      case "smoke_school":
      case "spark_pole":
      case "exhaust_smoke":
      case "lab_smoke":
      case "smoldering_leaves":
      case "gas_leak":
        return SCENE_ART.smokeSubtle;
      // Medical & injury
      case "collapsed_person":
      case "playground_fall":
      case "choking_person":
      case "mountain_injury":
      case "bench_slump":
      case "allergy_reaction":
      case "ladder_fall":
      case "bleeding_glass":
      case "rain_slip_bike":
      case "spring_bee_sting":
      case "summer_heatstroke_park":
      case "autumn_mountain_slip":
      case "winter_ice_slip":
        return SCENE_ART.medical;
      // Traffic crash vs road hazard
      case "car_crash":
      case "car_bike_crash":
      case "car_wall_crash":
      case "bike_crash":
      case "reckless_car":
        return SCENE_ART.trafficCrash;
      case "cargo_spill":
      case "crossing_stuck":
      case "mirror_broken":
      case "oil_slick":
      case "signal_out":
      case "dangerous_jaywalk":
      case "unlit_bike":
      case "night_streetlamp_out":
      case "autumn_dusk_bike":
        return SCENE_ART.trafficHazard;
      // Crime & suspicious behavior
      case "intruder":
      case "car_peering":
      case "shoplifting":
      case "bike_theft":
      case "bag_theft":
      case "vandalism":
      case "stranger_lure":
      case "fence_peering":
      case "store_argument":
      case "porch_theft":
      case "lost_child":
      case "lost_child_station":
      case "wandering_elderly":
      case "suspicious_follow":
      case "suspicious_box":
      case "dark_prowler":
      case "evening_lost_child":
      case "spring_new_student_lost":
        return SCENE_ART.crime;
      // Water & flood
      case "drowning":
      case "river_stranded":
      case "river_flood":
      case "road_flood":
      case "manhole_open":
      case "rain_river_swell":
        return SCENE_ART.water;
      // Natural disaster & infrastructure
      case "landslide":
      case "fallen_tree":
      case "fallen_wire":
      case "leaning_wall":
      case "sinkhole_road":
      case "loose_sign":
      case "broken_railing":
        return SCENE_ART.disaster;
    }
    switch (category) {
      case "fire":
        return SCENE_ART.fire;
      case "medical":
        return SCENE_ART.medical;
      case "traffic":
        return SCENE_ART.trafficCrash;
      case "crime":
        return SCENE_ART.crime;
      case "water_disaster":
        return SCENE_ART.water;
      default:
        return SCENE_ART.titleHero;
    }
  }
  function getUnitSpritePath(unit) {
    switch (unit) {
      case "fire":
        return SPRITE_ART.unitFire;
      case "ambulance":
        return SPRITE_ART.unitAmbulance;
      case "police":
        return SPRITE_ART.unitPolice;
      case "none":
        return SPRITE_ART.iconSafeCheck;
    }
  }
  function loadTownSprites(onUpdate) {
    const images = {};
    Object.keys(SPRITE_ART).forEach((key) => {
      const img = new Image();
      img.onload = () => {
        images[key] = img;
        onUpdate();
      };
      img.src = SPRITE_ART[key];
    });
    return images;
  }

  // src/data/everydayScenes.ts
  var EVERYDAY_SCENES = [
    {
      id: "decoy_shop_steam",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "safe_shop_steam",
      title: "\u304A\u5E97\u306E\u524D\u304B\u3089\u767D\u3044\u6E6F\u6C17\u304C\u51FA\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5546\u5E97\u8857\u306E\u8089\u307E\u3093\u5C4B\u3055\u3093\u30FB\u713C\u304D\u9CE5\u5C4B\u3055\u3093\u306E\u8ED2\u5148\u304B\u3089\u767D\u3044\u6E6F\u6C17\u304C\u3075\u308F\u3075\u308F\u51FA\u3066\u3044\u307E\u3059\u3002\u7126\u3052\u305F\u306B\u304A\u3044\u3084\u708E\u306F\u306A\u304F\u3001\u304A\u5BA2\u3055\u3093\u304C\u7B11\u9854\u3067\u8CB7\u3063\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3088\u304F\u89B3\u5BDF\u3067\u304D\u305F\u306D\uFF01\u3053\u308C\u306F\u304A\u5E97\u306E\u304A\u3044\u3057\u3044\u6599\u7406\u306E\u6E6F\u6C17\u3060\u304B\u3089\u3001\u706B\u4E8B\u3067\u306F\u306A\u3044\u3088\u3002",
      wrongCallHint: "\u3061\u3087\u3063\u3068\u5F85\u3063\u3066\uFF01\u3088\u304F\u898B\u308B\u3068\u708E\u3082\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u3082\u306A\u304F\u3001\u304A\u5E97\u3067\u3075\u3064\u3046\u306B\u6599\u7406\u3092\u3057\u3066\u3044\u308B\u6E6F\u6C17\u3060\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u7159\u306E\u3088\u3046\u306B\u898B\u3048\u3066\u3082\u3001\u304A\u5E97\u304B\u3089\u51FA\u308B\u767D\u3044\u6E6F\u6C17\u3084\u3044\u3044\u306B\u304A\u3044\u306F\u65E5\u5E38\u306E\u98A8\u666F\u3067\u3059\u3002\u708E\u3084\u9ED2\u7159\u3001\u9A12\u304E\u304C\u306A\u3044\u304B\u843D\u3061\u7740\u3044\u3066\u898B\u6975\u3081\u3088\u3046\uFF01"
    },
    {
      id: "decoy_roadwork",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "safe_roadwork",
      title: "\u9053\u8DEF\u306B\u30AB\u30E9\u30FC\u30B3\u30FC\u30F3\u3068\u4F5C\u696D\u54E1\u304C\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u30D8\u30EB\u30E1\u30C3\u30C8\u3092\u304B\u3076\u3063\u305F\u4F5C\u696D\u54E1\u3055\u3093\u304C\u300C\u5DE5\u4E8B\u4E2D\u300D\u306E\u770B\u677F\u3068\u8D64\u3044\u30B3\u30FC\u30F3\u3092\u7ACB\u3066\u3066\u3001\u5B89\u5168\u306B\u9053\u8DEF\u3092\u76F4\u3057\u3066\u3044\u307E\u3059\u3002\u8A98\u5C0E\u54E1\u3055\u3093\u3082\u3044\u307E\u3059\u3002",
      safeFeedback: "\u30D0\u30C3\u30C1\u30EA\u898B\u6975\u3081\u305F\u306D\uFF01\u770B\u677F\u3084\u8A98\u5C0E\u54E1\u3055\u3093\u304C\u3044\u308B\u5B89\u5168\u306A\u9053\u8DEF\u5DE5\u4E8B\u3060\u304B\u3089\u3001\u901A\u5831\u306F\u4E0D\u8981\u3060\u3088\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u4E8B\u6545\u3084\u843D\u3057\u7269\u3067\u306F\u306A\u304F\u3001\u770B\u677F\u3068\u30AB\u30E9\u30FC\u30B3\u30FC\u30F3\u3067\u5B89\u5168\u306B\u533A\u5207\u3089\u308C\u305F\u3075\u3064\u3046\u306E\u9053\u8DEF\u5DE5\u4E8B\u3060\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u30AB\u30E9\u30FC\u30B3\u30FC\u30F3\u3084\u770B\u677F\u3001\u8A98\u5C0E\u54E1\u304C\u3044\u308B\u5DE5\u4E8B\u306F\u5B89\u5168\u306A\u4F5C\u696D\u3067\u3059\u3002\u5DE5\u4E8B\u73FE\u5834\u306B\u306F\u8FD1\u3065\u304D\u3059\u304E\u305A\u3001\u6848\u5185\u306B\u3057\u305F\u304C\u3063\u3066\u901A\u308D\u3046\u3002"
    },
    {
      id: "decoy_bbq",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "safe_bbq_smoke",
      title: "\u6CB3\u5DDD\u6577\u304B\u3089\u767D\u3044\u7159\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u6CB3\u5DDD\u6577\u306E\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u5E83\u5834\u3067\u5BB6\u65CF\u304C\u30B3\u30F3\u30ED\u3092\u4F7F\u3063\u3066\u6599\u7406\u3057\u3066\u3044\u307E\u3059\u3002\u305D\u3070\u306B\u6C34\u306E\u5165\u3063\u305F\u30D0\u30B1\u30C4\u3082\u3042\u308A\u3001\u5927\u4EBA\u306E\u4EBA\u304C\u3057\u3063\u304B\u308A\u898B\u5B88\u3063\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3059\u3070\u3089\u3057\u3044\u89B3\u5BDF\u529B\uFF01\u6C34\u30D0\u30B1\u30C4\u3082\u3042\u3063\u3066\u5B89\u5168\u306B\u7BA1\u7406\u3055\u308C\u305F\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u3060\u304B\u3089\u5927\u4E08\u592B\u3060\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u8349\u306B\u71C3\u3048\u79FB\u3063\u3066\u306F\u304A\u3089\u305A\u3001\u30B3\u30F3\u30ED\u306E\u4E2D\u3067\u5927\u4EBA\u304C\u898B\u5B88\u308A\u306A\u304C\u3089\u5B89\u5168\u306B\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u3092\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u8A31\u53EF\u3055\u308C\u305F\u5834\u6240\u3067\u5927\u4EBA\u304C\u898B\u5B88\u308A\u3001\u6D88\u706B\u7528\u306E\u6C34\u3082\u7528\u610F\u3057\u3066\u3044\u308B\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u306F\u5B89\u5168\u3067\u3059\u3002\u8349\u306B\u71C3\u3048\u79FB\u308B\u306A\u3069\u5371\u967A\u306A\u5E83\u304C\u308A\u304C\u306A\u3044\u304B\u78BA\u8A8D\u3057\u3088\u3046\u3002"
    },
    {
      id: "decoy_tag_play",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_tag_play",
      title: "\u516C\u5712\u3067\u5927\u58F0\u3092\u51FA\u3057\u3066\u8D70\u308A\u56DE\u3063\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5B50\u3069\u3082\u305F\u3061\u304C\u306B\u3053\u306B\u3053\u7B11\u3044\u306A\u304C\u3089\u9B3C\u3054\u3063\u3053\u3092\u3057\u3066\u5143\u6C17\u306B\u8D70\u308A\u56DE\u3063\u3066\u3044\u307E\u3059\u3002\u3051\u304C\u3092\u3057\u3066\u3044\u308B\u5B50\u3084\u56F0\u3063\u3066\u3044\u308B\u4EBA\u306F\u3044\u307E\u305B\u3093\u3002",
      safeFeedback: "\u3088\u304F\u898B\u6975\u3081\u305F\u306D\uFF01\u30B1\u30F3\u30AB\u3084\u4E8B\u4EF6\u3067\u306F\u306A\u304F\u3001\u5143\u6C17\u306B\u904A\u3093\u3067\u3044\u308B\u3060\u3051\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u307F\u3093\u306A\u7B11\u9854\u3067\u9B3C\u3054\u3063\u3053\u3092\u3057\u3066\u3044\u3066\u3001\u3051\u304C\u4EBA\u3082\u30B1\u30F3\u30AB\u3082\u8D77\u304D\u3066\u3044\u306A\u3044\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u5927\u304D\u306A\u58F0\u3084\u8D70\u308B\u59FF\u3092\u898B\u3066\u3082\u3001\u614C\u3066\u3066\u901A\u5831\u3059\u308B\u524D\u306B\u300C\u672C\u5F53\u306B\u56F0\u3063\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B\u304B\u30FB\u5371\u967A\u304C\u3042\u308B\u304B\u300D\u3092\u843D\u3061\u7740\u3044\u3066\u89B3\u5BDF\u3057\u3088\u3046\u3002"
    },
    {
      id: "decoy_delivery",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "safe_delivery",
      title: "\u5BB6\u306E\u7384\u95A2\u524D\u3067\u8377\u7269\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5236\u670D\u3092\u7740\u305F\u5B85\u914D\u4FBF\u306E\u914D\u9054\u54E1\u3055\u3093\u304C\u3001\u30C8\u30E9\u30C3\u30AF\u3092\u6B62\u3081\u3066\u30A4\u30F3\u30BF\u30FC\u30DB\u30F3\u3092\u62BC\u3057\u3001\u5BB6\u306E\u4EBA\u306B\u8377\u7269\u3092\u6E21\u3057\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3057\u3063\u304B\u308A\u89B3\u5BDF\u3067\u304D\u305F\u306D\uFF01\u5236\u670D\u3092\u7740\u305F\u914D\u9054\u54E1\u3055\u3093\u306E\u304A\u4ED5\u4E8B\u4E2D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u3053\u3063\u305D\u308A\u76D7\u3093\u3067\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u5236\u670D\u3092\u7740\u305F\u914D\u9054\u54E1\u3055\u3093\u304C\u30A4\u30F3\u30BF\u30FC\u30DB\u30F3\u3092\u62BC\u3057\u3066\u8377\u7269\u3092\u5C4A\u3051\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u898B\u305F\u76EE\u3060\u3051\u3067\u6C7A\u3081\u3064\u3051\u305A\u3001\u3069\u3093\u306A\u884C\u52D5\u3092\u3057\u3066\u3044\u308B\u304B\uFF08\u30A4\u30F3\u30BF\u30FC\u30DB\u30F3\u3092\u62BC\u3057\u3066\u3044\u308B\u3001\u5236\u670D\u3092\u7740\u3066\u3044\u308B\u306A\u3069\uFF09\u3092\u3088\u304F\u89B3\u5BDF\u3059\u308B\u3053\u3068\u304C\u5927\u5207\u3067\u3059\u3002"
    },
    {
      id: "decoy_cleaning",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "safe_cleaning",
      title: "\u5B66\u6821\u306E\u6821\u9580\u306E\u3042\u305F\u308A\u306B\u5927\u52E2\u96C6\u307E\u3063\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5148\u751F\u3068\u5B50\u3069\u3082\u305F\u3061\u304C\u307B\u3046\u304D\u3068\u3061\u308A\u3068\u308A\u3092\u6301\u3063\u3066\u3001\u4EF2\u826F\u304F\u843D\u3061\u8449\u305D\u3046\u3058\u3092\u3057\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u5B89\u5FC3\u3057\u305F\u306D\uFF01\u307F\u3093\u306A\u3067\u5B66\u6821\u306E\u305D\u3046\u3058\u3092\u3057\u3066\u3044\u308B\u3068\u3053\u308D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u30C8\u30E9\u30D6\u30EB\u3067\u306F\u306A\u304F\u3001\u5148\u751F\u3068\u5B50\u3069\u3082\u305F\u3061\u304C\u307B\u3046\u304D\u3067\u843D\u3061\u8449\u3092\u6383\u3044\u3066\u3044\u308B\u3060\u3051\u3060\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u4EBA\u304C\u96C6\u307E\u3063\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u3051\u304C\u4EBA\u3084\u30C8\u30E9\u30D6\u30EB\u304C\u306A\u3044\u304B\u62E1\u5927\u3057\u3066\u78BA\u8A8D\u3057\u3066\u307F\u3088\u3046\u3002\u65E5\u5E38\u306E\u6D3B\u52D5\u306A\u3089\u5B89\u5FC3\u3057\u3066\u898B\u5B88\u308D\u3046\u3002"
    },
    {
      id: "decoy_bench_rest",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_bench_rest",
      title: "\u516C\u5712\u306E\u30D9\u30F3\u30C1\u3067\u52D5\u304B\u306A\u3044\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u30D9\u30F3\u30C1\u306B\u5EA7\u3063\u3066\u6C17\u6301\u3061\u3088\u3055\u305D\u3046\u306B\u672C\u3092\u8AAD\u307F\u306A\u304C\u3089\u3072\u3068\u4F11\u307F\u3057\u3066\u3044\u308B\u4EBA\u3067\u3059\u3002\u9854\u8272\u3082\u3088\u304F\u3001\u30DA\u30FC\u30B8\u3092\u3081\u304F\u3063\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3088\u304F\u6C17\u3065\u3044\u305F\u306D\uFF01\u5177\u5408\u304C\u60AA\u3044\u306E\u3067\u306F\u306A\u304F\u3001\u306E\u3093\u3073\u308A\u8AAD\u66F8\u3092\u3057\u3066\u3044\u308B\u3068\u3053\u308D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u5012\u308C\u305F\u308A\u82E6\u3057\u3093\u3060\u308A\u3057\u3066\u306F\u304A\u3089\u305A\u3001\u30D9\u30F3\u30C1\u3067\u5143\u6C17\u306B\u672C\u3092\u8AAD\u3093\u3067\u4F11\u3093\u3067\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u30D9\u30F3\u30C1\u3067\u4F11\u3093\u3067\u3044\u308B\u4EBA\u3068\u3001\u3050\u3063\u305F\u308A\u5012\u308C\u3066\u3044\u308B\u4EBA\u3067\u306F\u69D8\u5B50\u304C\u5927\u304D\u304F\u3061\u304C\u3044\u307E\u3059\u3002\u9854\u8272\u3084\u52D5\u304D\u3092\u3088\u304F\u89B3\u5BDF\u3057\u3066\u898B\u5206\u3051\u3088\u3046\u3002"
    },
    {
      id: "decoy_station_staff",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "safe_station_staff",
      title: "\u99C5\u306E\u8A2D\u5099\u3092\u306E\u305E\u304D\u8FBC\u3093\u3067\u3044\u308B\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u99C5\u306E\u5236\u670D\u3068\u5E3D\u5B50\u3092\u304B\u3076\u3063\u305F\u99C5\u54E1\u3055\u3093\u304C\u3001\u30E1\u30E2\u3092\u898B\u306A\u304C\u3089\u5238\u58F2\u6A5F\u3084\u6848\u5185\u677F\u306E\u5B89\u5168\u70B9\u691C\u3092\u3057\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u30CA\u30A4\u30B9\u89B3\u5BDF\uFF01\u99C5\u54E1\u3055\u3093\u306E\u5927\u5207\u306A\u5B89\u5168\u70B9\u691C\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u58CA\u305D\u3046\u3068\u3057\u3066\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u5236\u670D\u3092\u7740\u305F\u99C5\u54E1\u3055\u3093\u304C\u5B89\u5168\u70B9\u691C\u3092\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u5236\u670D\u3092\u7740\u3066\u70B9\u691C\u3084\u4F5C\u696D\u3092\u3057\u3066\u3044\u308B\u30B9\u30BF\u30C3\u30D5\u3092\u898B\u5206\u3051\u308B\u306E\u3082\u3001\u7ACB\u6D3E\u306A\u8857\u306E\u89B3\u5BDF\u529B\u3067\u3059\u3002"
    },
    {
      id: "decoy_parent_child",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "safe_parent_child",
      title: "\u99C5\u524D\u3067\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u30AD\u30E7\u30ED\u30AD\u30E7\u30ED\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u3059\u3050\u96A3\u306B\u3044\u308B\u304A\u6BCD\u3055\u3093\u3068\u3057\u3063\u304B\u308A\u624B\u3092\u3064\u306A\u3044\u3067\u3001\u7B11\u9854\u3067\u6539\u672D\u306E\u65B9\u3092\u898B\u306A\u304C\u3089\u5BB6\u65CF\u306E\u5230\u7740\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3088\u304F\u89B3\u5BDF\u3067\u304D\u305F\u306D\uFF01\u4FDD\u8B77\u8005\u3068\u4E00\u7DD2\u3067\u697D\u3057\u305D\u3046\u306B\u5F85\u3061\u5408\u308F\u305B\u3092\u3057\u3066\u3044\u305F\u3093\u3060\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u4E00\u4EBA\u307C\u3063\u3061\u3067\u306F\u306A\u304F\u3001\u3059\u3050\u96A3\u306E\u304A\u6BCD\u3055\u3093\u3068\u624B\u3092\u3064\u306A\u3044\u3067\u7B11\u9854\u3067\u5F85\u3063\u3066\u3044\u308B\u3088\u3002\u8FF7\u5B50\u3067\u306F\u306A\u3044\u304B\u3089\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u30AD\u30E7\u30ED\u30AD\u30E7\u30ED\u3057\u3066\u3044\u3066\u3082\u3001\u3059\u3050\u305D\u3070\u306B\u4FDD\u8B77\u8005\u304C\u3044\u3066\u697D\u3057\u305D\u3046\u306A\u3089\u5B89\u5FC3\u3067\u3059\u3002\u307E\u308F\u308A\u306E\u4EBA\u3082\u4E00\u7DD2\u306B\u89B3\u5BDF\u3057\u3088\u3046\uFF01"
    },
    {
      id: "decoy_elderly_walk",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_elderly_walk",
      title: "\u516C\u5712\u306E\u6B69\u9053\u3092\u3086\u3063\u304F\u308A\u6B69\u304F\u304A\u5E74\u5BC4\u308A\u304C\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5E3D\u5B50\u3068\u904B\u52D5\u9774\u3092\u8EAB\u306B\u3064\u3051\u305F\u304A\u5E74\u5BC4\u308A\u304C\u3001\u3057\u3063\u304B\u308A\u3057\u305F\u8DB3\u53D6\u308A\u3067\u7B11\u9854\u3067\u516C\u5712\u306E\u30A6\u30A9\u30FC\u30AD\u30F3\u30B0\u3092\u697D\u3057\u3093\u3067\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3070\u3063\u3061\u308A\u898B\u6975\u3081\u305F\u306D\uFF01\u9053\u306B\u8FF7\u3063\u3066\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u5143\u6C17\u306B\u304A\u6563\u6B69\u3092\u3057\u3066\u3044\u305F\u3093\u3060\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u3075\u3089\u3064\u3044\u305F\u308A\u56F0\u3063\u305F\u308A\u3057\u3066\u306F\u304A\u3089\u305A\u3001\u5E3D\u5B50\u3068\u904B\u52D5\u9774\u3067\u5143\u6C17\u306B\u304A\u6563\u6B69\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u3086\u3063\u304F\u308A\u6B69\u3044\u3066\u3044\u3066\u3082\u3001\u5B89\u5168\u306A\u670D\u88C5\u3067\u843D\u3061\u7740\u3044\u3066\u304A\u6563\u6B69\u3057\u3066\u3044\u308B\u306A\u3089\u5927\u4E08\u592B\u3002\u56F0\u3063\u3066\u3044\u308B\u69D8\u5B50\u3084\u5371\u967A\u304C\u306A\u3044\u304B\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\u3002"
    },
    {
      id: "decoy_street_performer",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "safe_street_performer",
      title: "\u5546\u5E97\u8857\u3067\u4EBA\u3060\u304B\u308A\u304C\u3067\u304D\u3066\u5927\u304D\u306A\u58F0\u304C\u3059\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u30AB\u30E9\u30D5\u30EB\u306A\u8863\u88C5\u306E\u5927\u9053\u82B8\u4EBA\u3055\u3093\u304C\u98A8\u8239\u3067\u52D5\u7269\u3092\u4F5C\u3063\u3066\u898B\u305B\u3066\u304A\u308A\u3001\u307E\u308F\u308A\u306E\u5B50\u3069\u3082\u305F\u3061\u3084\u5927\u4EBA\u304C\u62CD\u624B\u3057\u3066\u7B11\u3063\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3088\u304F\u6C17\u3065\u3044\u305F\u306D\uFF01\u30B1\u30F3\u30AB\u3084\u4E8B\u6545\u3067\u306F\u306A\u304F\u3001\u697D\u3057\u3044\u8857\u306E\u30A4\u30D9\u30F3\u30C8\u3060\u3063\u305F\u3093\u3060\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u307F\u3093\u306A\u7B11\u9854\u3067\u62CD\u624B\u3092\u3057\u3066\u98A8\u8239\u3092\u898B\u3066\u3044\u308B\u3088\u3002\u30C8\u30E9\u30D6\u30EB\u3067\u306F\u306A\u3044\u304B\u3089\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u4EBA\u3060\u304B\u308A\u3084\u5927\u304D\u306A\u58F0\u3092\u898B\u3066\u3082\u3001\u307E\u305A\u306F\u300C\u307F\u3093\u306A\u7B11\u3063\u3066\u3044\u308B\u304B\u3001\u56F0\u3063\u3066\u3044\u308B\u4EBA\u304C\u3044\u306A\u3044\u304B\u300D\u3092\u62E1\u5927\u3057\u3066\u78BA\u304B\u3081\u3088\u3046\u3002"
    },
    {
      id: "decoy_rain_umbrella",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "safe_rain_umbrella",
      onlyWeathers: ["rainy"],
      title: "\u96E8\u306E\u65E5\u306B\u8272\u3068\u308A\u3069\u308A\u306E\u5098\u3092\u3055\u3057\u3066\u6B69\u304F\u4EBA\u305F\u3061",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u96E8\u306E\u5546\u5E97\u8857\u3067\u89AA\u5B50\u304C\u30AB\u30E9\u30D5\u30EB\u306A\u5098\u3092\u3055\u3057\u3001\u6C34\u305F\u307E\u308A\u3092\u3088\u3051\u306A\u304C\u3089\u7B11\u9854\u3067\u4EF2\u826F\u304F\u6B69\u3044\u3066\u3044\u307E\u3059\u3002\u8EE2\u3093\u3060\u308A\u56F0\u3063\u305F\u308A\u3057\u3066\u3044\u308B\u4EBA\u306F\u3044\u307E\u305B\u3093\u3002",
      safeFeedback: "\u3088\u304F\u89B3\u5BDF\u3067\u304D\u305F\u306D\uFF01\u96E8\u306E\u65E5\u3092\u5B89\u5168\u306B\u6C17\u3092\u3064\u3051\u3066\u6B69\u3044\u3066\u3044\u308B\u4EF2\u826F\u3057\u89AA\u5B50\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u3051\u304C\u4EBA\u3084\u30C8\u30E9\u30D6\u30EB\u3067\u306F\u306A\u304F\u3001\u89AA\u5B50\u304C\u5098\u3092\u3055\u3057\u3066\u5B89\u5168\u306B\u304A\u8CB7\u3044\u7269\u3078\u6B69\u3044\u3066\u3044\u308B\u3068\u3053\u308D\u3060\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u96E8\u306E\u65E5\u306F\u5098\u3067\u5468\u308A\u304C\u5C11\u3057\u898B\u3048\u306B\u304F\u304F\u306A\u308A\u307E\u3059\u304C\u3001\u843D\u3061\u7740\u3044\u3066\u6B69\u3044\u3066\u3044\u308B\u65E5\u5E38\u306E\u98A8\u666F\u306A\u3089\u5B89\u5FC3\u3067\u3059\u3002\u3059\u3079\u308A\u3084\u3059\u3044\u5834\u6240\u304C\u306A\u3044\u304B\u898B\u5B88\u308D\u3046\u3002"
    },
    {
      id: "decoy_night_patrol",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "safe_night_patrol",
      onlyTimes: ["night", "evening"],
      title: "\u6697\u3044\u4F4F\u5B85\u8857\u3092\u61D0\u4E2D\u96FB\u706F\u3067\u7167\u3089\u3057\u3066\u6B69\u304F\u4EBA\u305F\u3061",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5149\u308B\u300C\u9632\u72AF\u30D1\u30C8\u30ED\u30FC\u30EB\u300D\u30D9\u30B9\u30C8\u3068\u5E3D\u5B50\u3092\u8EAB\u306B\u3064\u3051\u305F\u5730\u57DF\u306E\u5927\u4EBA\u304C2\u4EBA\u3067\u3001\u61D0\u4E2D\u96FB\u706F\u3092\u6301\u3061\u306A\u304C\u3089\u9053\u8DEF\u3084\u8857\u706F\u306E\u5B89\u5168\u3092\u898B\u56DE\u3063\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3059\u3054\u3044\u89B3\u5BDF\u529B\uFF01\u4E0D\u5BE9\u8005\u3067\u306F\u306A\u304F\u3001\u8857\u3092\u5B88\u3063\u3066\u304F\u308C\u3066\u3044\u308B\u5730\u57DF\u306E\u9632\u72AF\u30D1\u30C8\u30ED\u30FC\u30EB\u968A\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u5BB6\u306E\u7A93\u3092\u306E\u305E\u304F\u4E0D\u5BE9\u8005\u3067\u306F\u306A\u304F\u3001\u300C\u9632\u72AF\u30D1\u30C8\u30ED\u30FC\u30EB\u300D\u306E\u30D9\u30B9\u30C8\u3092\u7740\u3066\u8857\u3092\u898B\u56DE\u3063\u3066\u3044\u308B\u5730\u57DF\u306E\u4EBA\u305F\u3061\u3060\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u591C\u306B\u61D0\u4E2D\u96FB\u706F\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA\u3092\u898B\u3066\u3082\u3001\u9632\u72AF\u30D9\u30B9\u30C8\u3092\u7740\u3066\u9053\u8DEF\u3092\u5802\u3005\u3068\u898B\u56DE\u3063\u3066\u3044\u308B\u5730\u57DF\u30D1\u30C8\u30ED\u30FC\u30EB\u968A\u306A\u3089\u5B89\u5FC3\u3067\u3059\u3002\u670D\u88C5\u3084\u884C\u52D5\u3092\u3088\u304F\u898B\u5206\u3051\u3088\u3046\u3002"
    },
    {
      id: "decoy_morning_walk",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_morning_walk",
      onlyTimes: ["morning"],
      title: "\u671D\u306E\u516C\u5712\u306B\u96C6\u307E\u3063\u3066\u8155\u3092\u5927\u304D\u304F\u52D5\u304B\u3057\u3066\u3044\u308B\u4EBA\u305F\u3061",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u3055\u308F\u3084\u304B\u306A\u671D\u306E\u516C\u5712\u3067\u8FD1\u6240\u306E\u4EBA\u305F\u3061\u304C\u8F2A\u306B\u306A\u3063\u3066\u3001\u306B\u3053\u306B\u3053\u3057\u306A\u304C\u3089\u5143\u6C17\u306B\u671D\u306E\u30E9\u30B8\u30AA\u4F53\u64CD\u3092\u3057\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3088\u304F\u6C17\u3065\u3044\u305F\u306D\uFF01\u52A9\u3051\u3092\u547C\u3093\u3067\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u5143\u6C17\u306A\u671D\u306E\u4F53\u64CD\u3060\u3063\u305F\u3093\u3060\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u307F\u3093\u306A\u7B11\u9854\u3067\u305D\u308D\u3063\u3066\u8155\u3092\u4F38\u3070\u3057\u3066\u3001\u671D\u306E\u30E9\u30B8\u30AA\u4F53\u64CD\u3092\u3057\u3066\u3044\u308B\u3060\u3051\u3060\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u671D\u306E\u516C\u5712\u3067\u4EBA\u304C\u96C6\u307E\u3063\u3066\u8155\u3092\u52D5\u304B\u3057\u3066\u3044\u3066\u3082\u3001\u307F\u3093\u306A\u697D\u3057\u305D\u3046\u306B\u4F53\u64CD\u3057\u3066\u3044\u308B\u306A\u3089\u5B89\u5168\u306A\u65E5\u5E38\u306E\u98A8\u666F\u3067\u3059\u3002\u69D8\u5B50\u3092\u3088\u304F\u898B\u3066\u898B\u6975\u3081\u3088\u3046\u3002"
    },
    {
      id: "decoy_evening_home",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "safe_evening_home",
      onlyTimes: ["evening"],
      title: "\u5915\u65B9\u306E\u901A\u5B66\u8DEF\u3092\u305E\u308D\u305E\u308D\u6B69\u304F\u5B50\u3069\u3082\u305F\u3061\u3068\u5927\u4EBA",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5915\u65B9\u306B\u65D7\u3092\u6301\u3063\u305F\u898B\u5B88\u308A\u30DC\u30E9\u30F3\u30C6\u30A3\u30A2\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u3001\u5B50\u3069\u3082\u305F\u3061\u304C\u4E00\u5217\u306B\u306A\u3063\u3066\u5B89\u5168\u306B\u4E0B\u6821\u3057\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3070\u3063\u3061\u308A\u898B\u6975\u3081\u305F\u306D\uFF01\u898B\u5B88\u308A\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306B\u5E30\u3063\u3066\u3044\u308B\u3068\u3053\u308D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u8FF7\u5B50\u3084\u30C8\u30E9\u30D6\u30EB\u3067\u306F\u306A\u304F\u3001\u898B\u5B88\u308A\u306E\u5927\u4EBA\u3068\u5B50\u3069\u3082\u305F\u3061\u304C\u4EF2\u826F\u304F\u5B89\u5168\u306B\u4E0B\u6821\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u5915\u65B9\u306F\u6697\u304F\u306A\u308B\u524D\u306B\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5E30\u308B\u306E\u304C\u5B89\u5168\u3067\u3059\u3002\u898B\u5B88\u308A\u968A\u306E\u4EBA\u3068\u6B69\u3044\u3066\u3044\u308B\u69D8\u5B50\u3092\u78BA\u8A8D\u3067\u304D\u305F\u3089\u5B89\u5FC3\u3057\u3066\u898B\u5B88\u308D\u3046\u3002"
    },
    // ===================== 季節の安全な日常シーン =====================
    {
      id: "decoy_spring_hanami",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_spring_hanami",
      onlySeasons: ["spring"],
      title: "\u685C\u306E\u6728\u306E\u4E0B\u306B\u30B7\u30FC\u30C8\u3092\u5E83\u3052\u3066\u96C6\u307E\u3063\u3066\u3044\u308B\u4EBA\u305F\u3061",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u685C\u306E\u6728\u306E\u4E0B\u306B\u30EC\u30B8\u30E3\u30FC\u30B7\u30FC\u30C8\u3092\u5E83\u3052\u3066\u3001\u5BB6\u65CF\u304C\u7B11\u9854\u3067\u304A\u5F01\u5F53\u3092\u98DF\u3079\u306A\u304C\u3089\u304A\u82B1\u898B\u30D4\u30AF\u30CB\u30C3\u30AF\u3092\u697D\u3057\u3093\u3067\u3044\u307E\u3059\u3002\u706B\u3084\u7159\u3082\u306A\u304F\u5B89\u5168\u3067\u3059\u3002",
      safeFeedback: "\u3088\u304F\u89B3\u5BDF\u3067\u304D\u305F\u306D\uFF01\u307F\u3093\u306A\u3067\u697D\u3057\u304F\u304A\u82B1\u898B\u30D4\u30AF\u30CB\u30C3\u30AF\u3092\u3057\u3066\u3044\u308B\u5B89\u5168\u306A\u98A8\u666F\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u706B\u4E8B\u3084\u30C8\u30E9\u30D6\u30EB\u3067\u306F\u306A\u304F\u3001\u5BB6\u65CF\u304C\u685C\u306E\u4E0B\u3067\u304A\u5F01\u5F53\u3092\u98DF\u3079\u3066\u697D\u3057\u304F\u304A\u82B1\u898B\u3092\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u6625\u306E\u516C\u5712\u306F\u4EBA\u304C\u591A\u304F\u96C6\u307E\u308A\u307E\u3059\u3002\u706B\u306E\u6C17\u3084\u56F0\u3063\u3066\u3044\u308B\u4EBA\u304C\u3044\u306A\u3044\u304B\u62E1\u5927\u3057\u3066\u78BA\u304B\u3081\u3001\u697D\u3057\u3044\u304A\u82B1\u898B\u306A\u3089\u5B89\u5FC3\u3057\u3066\u898B\u5B88\u308D\u3046\u3002"
    },
    {
      id: "decoy_spring_planting",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "safe_spring_planting",
      onlySeasons: ["spring"],
      title: "\u5546\u5E97\u8857\u306E\u6B69\u9053\u308F\u304D\u3067\u3057\u3083\u304C\u307F\u8FBC\u3093\u3067\u3044\u308B\u4EBA\u305F\u3061",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5546\u5E97\u8857\u306E\u4EBA\u3068\u5B50\u3069\u3082\u305F\u3061\u304C\u30B9\u30B3\u30C3\u30D7\u3068\u3058\u3087\u3046\u308D\u3092\u6301\u3063\u3066\u3001\u82B1\u58C7\u306B\u8272\u3068\u308A\u3069\u308A\u306E\u6625\u306E\u82B1\u3092\u4EF2\u826F\u304F\u690D\u3048\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u30CA\u30A4\u30B9\u89B3\u5BDF\uFF01\u5177\u5408\u304C\u60AA\u3044\u306E\u3067\u306F\u306A\u304F\u3001\u307F\u3093\u306A\u3067\u304A\u82B1\u3092\u690D\u3048\u3066\u3044\u308B\u3068\u3053\u308D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u5012\u308C\u3066\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u30B9\u30B3\u30C3\u30D7\u3068\u3058\u3087\u3046\u308D\u3067\u82B1\u58C7\u306B\u304A\u82B1\u3092\u690D\u3048\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u3057\u3083\u304C\u307F\u8FBC\u3093\u3067\u3044\u308B\u4EBA\u3092\u898B\u3066\u3082\u3001\u9053\u5177\u3084\u8868\u60C5\u3092\u3088\u304F\u89B3\u5BDF\u3059\u308C\u3070\u5B89\u5168\u306A\u4F5C\u696D\u304B\u3069\u3046\u304B\u898B\u5206\u3051\u308B\u3053\u3068\u304C\u3067\u304D\u307E\u3059\u3002"
    },
    {
      id: "decoy_summer_bon_odori",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_summer_bon_odori",
      onlySeasons: ["summer"],
      title: "\u590F\u796D\u308A\u306E\u3084\u3050\u3089\u306E\u5468\u308A\u3067\u5927\u52E2\u304C\u624B\u3092\u4E0A\u3052\u3066\u8F2A\u306B\u306A\u3063\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u6D74\u8863\u3092\u7740\u305F\u8857\u306E\u307F\u3093\u306A\u304C\u592A\u9F13\u306E\u97F3\u306B\u5408\u308F\u305B\u3066\u7B11\u9854\u3067\u624B\u3092\u632F\u308A\u3001\u697D\u3057\u304F\u76C6\u8E0A\u308A\u3092\u8E0A\u3063\u3066\u3044\u307E\u3059\u3002\u3051\u304C\u4EBA\u3084\u30C8\u30E9\u30D6\u30EB\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      safeFeedback: "\u30D0\u30C3\u30C1\u30EA\u898B\u6975\u3081\u305F\u306D\uFF01\u307F\u3093\u306A\u7B11\u9854\u3067\u590F\u796D\u308A\u306E\u76C6\u8E0A\u308A\u3092\u697D\u3057\u3093\u3067\u3044\u308B\u3068\u3053\u308D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u52A9\u3051\u3092\u547C\u3093\u3060\u308A\u30B1\u30F3\u30AB\u3092\u3057\u3066\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u3084\u3050\u3089\u306E\u5468\u308A\u3067\u697D\u3057\u304F\u76C6\u8E0A\u308A\u3092\u8E0A\u3063\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u304A\u796D\u308A\u306E\u4F1A\u5834\u306F\u306B\u304E\u3084\u304B\u3067\u4EBA\u306E\u52D5\u304D\u3082\u5927\u304D\u304F\u306A\u308A\u307E\u3059\u3002\u7B11\u9854\u3067\u697D\u3057\u3093\u3067\u3044\u308B\u304B\u3001\u672C\u5F53\u306B\u56F0\u3063\u3066\u3044\u308B\u4EBA\u304C\u3044\u306A\u3044\u304B\u843D\u3061\u7740\u3044\u3066\u898B\u6975\u3081\u3088\u3046\u3002"
    },
    {
      id: "decoy_summer_stalls",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "safe_summer_stalls",
      onlySeasons: ["summer"],
      title: "\u590F\u796D\u308A\u306E\u5C4B\u53F0\u306E\u524D\u304B\u3089\u767D\u3044\u6E6F\u6C17\u3068\u5927\u304D\u306A\u58F0\u304C\u3059\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u7DBF\u3042\u3081\u5C4B\u3055\u3093\u3084\u713C\u304D\u3068\u3046\u3082\u308D\u3053\u3057\u5C4B\u3055\u3093\u306E\u524D\u3067\u304A\u5BA2\u3055\u3093\u304C\u7B11\u9854\u3067\u4E26\u3093\u3067\u3044\u3066\u3001\u304A\u3044\u3057\u3044\u6E6F\u6C17\u304C\u51FA\u3066\u3044\u308B\u3060\u3051\u3067\u3059\u3002\u708E\u3084\u7126\u3052\u305F\u7159\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      safeFeedback: "\u3088\u304F\u6C17\u3065\u3044\u305F\u306D\uFF01\u706B\u4E8B\u3067\u306F\u306A\u304F\u3001\u304A\u3044\u3057\u3044\u5C4B\u53F0\u306E\u6E6F\u6C17\u3068\u306B\u304E\u3084\u304B\u306A\u547C\u3073\u8FBC\u307F\u306E\u58F0\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u708E\u3084\u9ED2\u3044\u7159\u306F\u51FA\u3066\u304A\u3089\u305A\u3001\u89AA\u5B50\u304C\u697D\u3057\u305D\u3046\u306B\u590F\u796D\u308A\u306E\u5C4B\u53F0\u3067\u304A\u8CB7\u3044\u7269\u3092\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u5C4B\u53F0\u306E\u767D\u3044\u6E6F\u6C17\u3068\u3001\u706B\u4E8B\u306E\u708E\u3084\u9ED2\u3044\u7159\u306F\u5927\u304D\u304F\u3061\u304C\u3044\u307E\u3059\u3002\u3088\u304F\u62E1\u5927\u3057\u3066\u5371\u967A\u304C\u306A\u3044\u304B\u78BA\u8A8D\u3059\u308B\u76EE\u304C\u5927\u5207\u3060\u3088\u3002"
    },
    {
      id: "decoy_autumn_leaves_play",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_autumn_leaves_play",
      onlySeasons: ["autumn"],
      title: "\u516C\u5712\u3067\u8D64\u3084\u9EC4\u8272\u306E\u843D\u3061\u8449\u306E\u5C71\u306B\u4EBA\u304C\u96C6\u307E\u3063\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5B50\u3069\u3082\u305F\u3061\u304C\u8D64\u3084\u9EC4\u8272\u306E\u304D\u308C\u3044\u306A\u843D\u3061\u8449\u3092\u96C6\u3081\u3066\u3001\u306B\u3053\u306B\u3053\u7B11\u3044\u306A\u304C\u3089\u843D\u3061\u8449\u30A2\u30FC\u30C8\u3092\u4F5C\u3063\u3066\u904A\u3093\u3067\u3044\u307E\u3059\u3002\u706B\u306F\u4F7F\u3063\u3066\u3044\u307E\u305B\u3093\u3002",
      safeFeedback: "\u3088\u304F\u89B3\u5BDF\u3067\u304D\u305F\u306D\uFF01\u305F\u304D\u706B\u3067\u306F\u306A\u304F\u3001\u304D\u308C\u3044\u306A\u843D\u3061\u8449\u3067\u697D\u3057\u304F\u904A\u3093\u3067\u3044\u308B\u3068\u3053\u308D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u7159\u3082\u706B\u3082\u51FA\u3066\u304A\u3089\u305A\u3001\u5B50\u3069\u3082\u305F\u3061\u304C\u843D\u3061\u8449\u3092\u96C6\u3081\u3066\u7B11\u9854\u3067\u904A\u3093\u3067\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u843D\u3061\u8449\u304C\u96C6\u307E\u3063\u3066\u3044\u3066\u3082\u3001\u7159\u3084\u706B\u304C\u306A\u304F\u5B50\u3069\u3082\u305F\u3061\u304C\u5B89\u5168\u306B\u904A\u3093\u3067\u3044\u308B\u306A\u3089\u5B89\u5FC3\u3067\u3059\u3002\u706B\u306E\u6C17\u304C\u306A\u3044\u304B\u78BA\u8A8D\u3067\u304D\u305F\u3089\u898B\u5B88\u308D\u3046\u3002"
    },
    {
      id: "decoy_autumn_harvest",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "safe_autumn_harvest",
      onlySeasons: ["autumn"],
      title: "\u5BB6\u306E\u5EAD\u5148\u3067\u9577\u3044\u68D2\u3092\u6301\u3063\u3066\u4E0A\u3092\u898B\u4E0A\u3052\u3066\u3044\u308B\u4EBA\u305F\u3061",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u305D\u306E\u304A\u3046\u3061\u306E\u5BB6\u65CF\u304C\u5EAD\u306E\u67FF\u306E\u6728\u304B\u3089\u5B9F\u3092\u53CE\u7A6B\u3057\u3066\u3001\u304B\u3054\u306B\u4EF2\u826F\u304F\u5165\u308C\u3066\u3044\u307E\u3059\u3002\u307F\u3093\u306A\u7B11\u9854\u3067\u5B89\u5168\u306B\u4F5C\u696D\u3057\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u3059\u3054\u3044\u89B3\u5BDF\u529B\uFF01\u4E0D\u5BE9\u8005\u3067\u306F\u306A\u304F\u3001\u304A\u3046\u3061\u306E\u5EAD\u3067\u79CB\u306E\u67FF\u3092\u53CE\u7A6B\u3057\u3066\u3044\u308B\u5BB6\u65CF\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u4E0D\u5BE9\u306A\u884C\u52D5\u3067\u306F\u306A\u304F\u3001\u304A\u3046\u3061\u306E\u5BB6\u65CF\u304C\u5EAD\u306E\u6728\u304B\u3089\u67FF\u3092\u3068\u3063\u3066\u304B\u3054\u306B\u5165\u308C\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u4E00\u898B\u3075\u3057\u304E\u306A\u52D5\u304D\u306B\u898B\u3048\u3066\u3082\u3001\u5BB6\u306E\u4EBA\u3068\u4E00\u7DD2\u306B\u884C\u3063\u3066\u3044\u308B\u65E5\u5E38\u306E\u4F5C\u696D\u306A\u3089\u5B89\u5168\u3067\u3059\u3002\u8868\u60C5\u3084\u6301\u3061\u7269\u3092\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\u3002"
    },
    {
      id: "decoy_winter_snowman",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_winter_snowman",
      onlySeasons: ["winter"],
      title: "\u96EA\u306E\u516C\u5712\u3067\u5B50\u3069\u3082\u305F\u3061\u304C\u5927\u304D\u306A\u4E38\u3044\u304B\u305F\u307E\u308A\u3092\u8EE2\u304C\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u6696\u304B\u3044\u624B\u888B\u3068\u30DE\u30D5\u30E9\u30FC\u3092\u3057\u305F\u5B50\u3069\u3082\u305F\u3061\u304C\u3001\u5B89\u5168\u306A\u5E83\u5834\u3067\u697D\u3057\u305D\u3046\u306B\u96EA\u3060\u308B\u307E\u3092\u4F5C\u3063\u3066\u3044\u307E\u3059\u3002\u6C60\u306E\u6C37\u306B\u306F\u8FD1\u3065\u3044\u3066\u3044\u307E\u305B\u3093\u3002",
      safeFeedback: "\u3088\u304F\u898B\u6975\u3081\u305F\u306D\uFF01\u5B89\u5168\u306A\u5E83\u5834\u3067\u697D\u3057\u304F\u96EA\u3060\u308B\u307E\u3092\u4F5C\u3063\u3066\u3044\u308B\u3068\u3053\u308D\u3060\u3063\u305F\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u3051\u304C\u4EBA\u3084\u5371\u967A\u306A\u5834\u6240\u3067\u306F\u306A\u304F\u3001\u5B50\u3069\u3082\u305F\u3061\u304C\u516C\u5712\u306E\u5E83\u5834\u3067\u697D\u3057\u304F\u96EA\u3060\u308B\u307E\u3092\u4F5C\u3063\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u51AC\u306F\u6C60\u306E\u6C37\u3084\u9053\u8DEF\u304B\u3089\u96E2\u308C\u305F\u5B89\u5168\u306A\u5E83\u5834\u3067\u96EA\u904A\u3073\u3092\u3059\u308B\u306E\u304C\u30EB\u30FC\u30EB\u3067\u3059\u3002\u5B89\u5168\u306B\u904A\u3093\u3067\u3044\u308B\u69D8\u5B50\u3092\u78BA\u8A8D\u3067\u304D\u305F\u3089\u898B\u5B88\u308D\u3046\u3002"
    },
    {
      id: "decoy_winter_snow_shovel",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "safe_winter_snow_shovel",
      onlySeasons: ["winter"],
      title: "\u96EA\u306E\u4F4F\u5B85\u8857\u3067\u30B9\u30B3\u30C3\u30D7\u3092\u6301\u3063\u3066\u9053\u8DEF\u308F\u304D\u306B\u96C6\u307E\u308B\u5927\u4EBA\u305F\u3061",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u8FD1\u6240\u306E\u5927\u4EBA\u304C\u6570\u4EBA\u3067\u5354\u529B\u3057\u3066\u3001\u307F\u3093\u306A\u304C\u3059\u3079\u3089\u306A\u3044\u3088\u3046\u306B\u6B69\u9053\u306E\u96EA\u304B\u304D\u3092\u3057\u3066\u3044\u307E\u3059\u3002\u5C4B\u6839\u306E\u96EA\u304C\u843D\u3061\u306A\u3044\u5834\u6240\u3092\u9078\u3093\u3067\u5B89\u5168\u306B\u4F5C\u696D\u3057\u3066\u3044\u307E\u3059\u3002",
      safeFeedback: "\u30CA\u30A4\u30B9\u89B3\u5BDF\uFF01\u307F\u3093\u306A\u304C\u5B89\u5168\u306B\u6B69\u3051\u308B\u3088\u3046\u306B\u96EA\u304B\u304D\u3092\u3057\u3066\u304F\u308C\u3066\u3044\u305F\u3093\u3060\u306D\u3002",
      wrongCallHint: "\u3088\u304F\u898B\u3066\u307F\u3088\u3046\uFF01\u4E8B\u6545\u3084\u30C8\u30E9\u30D6\u30EB\u3067\u306F\u306A\u304F\u3001\u5730\u57DF\u306E\u5927\u4EBA\u304C\u6B69\u9053\u306E\u96EA\u304B\u304D\u3092\u3057\u3066\u5B89\u5168\u306B\u3057\u3066\u304F\u308C\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u3044\u3089\u306A\u3044\u306D\uFF01",
      explanation: "\u96EA\u306E\u65E5\u306F\u5730\u57DF\u306E\u4EBA\u304C\u5354\u529B\u3057\u3066\u6B69\u9053\u3092\u304D\u308C\u3044\u306B\u3057\u307E\u3059\u3002\u4F5C\u696D\u306E\u90AA\u9B54\u306B\u306A\u3089\u306A\u3044\u3088\u3046\u6C17\u3092\u3064\u3051\u3066\u611F\u8B1D\u3057\u3088\u3046\u3002"
    }
  ];

  // src/data/scenariosFireMedical.ts
  var FIRE_SCENARIOS = [
    {
      id: "fire_01",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "smoke_house",
      title: "\u5BB6\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u5BB6\u306E\u7A93\u304B\u3089\u3001\u3082\u304F\u3082\u304F\u3068\u7159\u304C\u4E0A\u304C\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u706B\u4E8B\u3084\u7159\u3092\u898B\u3064\u3051\u305F\u3068\u304D\u306F\u3001\u6D88\u9632\u7F72\u306B\u3064\u306A\u304C\u308B\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5BB6\u304B\u3089\u7159\u304C\u51FA\u3066\u706B\u4E8B\u304B\u3082\u3057\u308C\u306A\u3044", required: true },
        { id: "r2", label: "\u5834\u6240\u306F\u4F4F\u5B85\u8857\u306E\u897F\u5074\u306E\u5BB6", required: true },
        { id: "r3", label: "\u4E2D\u306B\u4EBA\u304C\u3044\u308B\u304B\u5206\u304B\u3089\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5834\u6240\u304C\u307E\u3063\u305F\u304F\u5206\u304B\u3089\u306A\u3044", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u306B\u907F\u96E3\u3057\u3066\u5927\u4EBA\u306E\u4EBA\u306B\u3082\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u7159\u3084\u706B\u306F\u6025\u306B\u5E83\u304C\u308B\u304B\u3089\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u30D0\u30B1\u30C4\u306B\u6C34\u3092\u304F\u3093\u3067\u4E00\u4EBA\u3067\u6D88\u3057\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B50\u3069\u3082\u3060\u3051\u3067\u706B\u306B\u8FD1\u3065\u304F\u3068\u3001\u7159\u3092\u5438\u3063\u305F\u308A\u3084\u3051\u3069\u3092\u3059\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5BB6\u306E\u4E2D\u306B\u5165\u3063\u3066\u3060\u308C\u304B\u3044\u306A\u3044\u304B\u78BA\u304B\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7159\u304C\u3053\u3082\u3063\u305F\u5EFA\u7269\u306E\u4E2D\u306B\u5165\u308B\u306E\u306F\u3068\u3066\u3082\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u7159\u3092\u898B\u305F\u3089\u3059\u3050119\u756A\uFF01\u5834\u6240\u30FB\u72B6\u6CC1\u30FB\u4EBA\u306E\u6709\u7121\u30FB\u805E\u304B\u308C\u305F\u9023\u7D61\u5148\u3092\u4F1D\u3048\u3001\u81EA\u5206\u306F\u8FD1\u3065\u304B\u305A\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3088\u3046\u3002"
    },
    {
      id: "fire_02",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "fire_house",
      title: "\u4F4F\u5B85\u304B\u3089\u708E\u304C\u898B\u3048\u3066\u3044\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E2\u968E\u5EFA\u3066\u306E\u5BB6\u304B\u3089\u8D64\u3044\u708E\u3068\u9ED2\u3044\u7159\u304C\u4E0A\u304C\u3063\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u706B\u4E8B\u306E\u3068\u304D\u306F\u3001\u3059\u3050\u306B\u6D88\u9632\u8ECA\u3092\u547C\u3079\u308B\u300C119\u756A\u300D\u306B\u304B\u3051\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u4F4F\u5B85\u304B\u3089\u708E\u3068\u9ED2\u3044\u7159\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u5357\u5074\u306E\u5BB6", required: true },
        { id: "r3", label: "\u9003\u3052\u9045\u308C\u305F\u4EBA\u304C\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u805E\u304B\u308C\u305F\u81EA\u5206\u306E\u540D\u524D\u30FB\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6628\u65E5\u306E\u5929\u6C17\u306B\u3064\u3044\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u98A8\u4E0A\uFF08\u7159\u304C\u6765\u306A\u3044\u65B9\uFF09\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u5468\u56F2\u306B\u300C\u706B\u4E8B\u3060\uFF01\u300D\u3068\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u7159\u3092\u907F\u3051\u306A\u304C\u3089\u5468\u308A\u306E\u4EBA\u306B\u3082\u77E5\u3089\u305B\u308B\u306E\u304C\u5B89\u5168\u3060\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u30B9\u30DE\u30DB\u3067\u8FD1\u304F\u304B\u3089\u5199\u771F\u3092\u64AE\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u706B\u306E\u7C89\u3084\u7206\u767A\u3001\u6D88\u9632\u8ECA\u306E\u3058\u3083\u307E\u306B\u306A\u308B\u3053\u3068\u3082\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5FD8\u308C\u7269\u3092\u53D6\u308A\u306B\u5EFA\u7269\u3078\u623B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u547D\u304C\u3044\u3061\u3070\u3093\u5927\u5207\u3002\u7D76\u5BFE\u306B\u71C3\u3048\u3066\u3044\u308B\u5EFA\u7269\u3078\u623B\u3089\u306A\u3044\u3067\uFF01"
        }
      ],
      explanation: "\u708E\u304C\u898B\u3048\u308B\u5927\u304D\u306A\u706B\u4E8B\u306F\u4E00\u523B\u3092\u4E89\u3044\u307E\u3059\u3002119\u756A\u306B\u901A\u5831\u3057\u3001\u7159\u3092\u5438\u308F\u306A\u3044\u98A8\u4E0A\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_03",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "smoke_shop",
      title: "\u5546\u5E97\u8857\u306E\u304A\u5E97\u304B\u3089\u7159",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u98F2\u98DF\u5E97\u306E\u63DB\u6C17\u53E3\u304B\u3089\u6FC3\u3044\u7159\u3068\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u304C\u51FA\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u304A\u5E97\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u308B\u3068\u304D\u306F\u6D88\u9632\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u304A\u5E97\u304B\u3089\u6FC3\u3044\u7159\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u4E2D\u307B\u3069\u306E\u304A\u5E97", required: true },
        { id: "r3", label: "\u304A\u5BA2\u3055\u3093\u304C\u5916\u3078\u907F\u96E3\u3057\u3066\u3044\u308B\u69D8\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u7B54\u3048\u308B", required: true },
        { id: "r5", label: "\u304A\u5E97\u306E\u30E1\u30CB\u30E5\u30FC\u3092\u8AAC\u660E\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u304A\u5E97\u304B\u3089\u96E2\u308C\u3066\u5B89\u5168\u306A\u5E83\u5834\u3078\u79FB\u52D5\u3057\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5546\u5E97\u8857\u306F\u304A\u5E97\u304C\u4E26\u3093\u3067\u3044\u308B\u304B\u3089\u3001\u65E9\u304F\u96E2\u308C\u3066\u77E5\u3089\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u5E97\u306E\u4E2D\u3092\u306E\u305E\u304D\u8FBC\u3093\u3067\u706B\u5143\u3092\u3055\u304C\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u708E\u304C\u5674\u304D\u51FA\u3057\u305F\u308A\u7159\u3092\u5438\u3063\u3066\u3057\u307E\u3046\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5546\u5E97\u8857\u306E\u5165\u308A\u53E3\u306B\u7ACB\u3063\u3066\u898B\u7269\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6D88\u9632\u8ECA\u306E\u901A\u308A\u9053\u3092\u3075\u3055\u3044\u3067\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u5546\u5E97\u8857\u306F\u5EFA\u7269\u304C\u8FD1\u3044\u306E\u3067\u71C3\u3048\u5E83\u304C\u308A\u3084\u3059\u3044\u3067\u3059\u3002\u3059\u3050119\u756A\u3057\u3001\u6D88\u9632\u8ECA\u304C\u901A\u308C\u308B\u3088\u3046\u306B\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_04",
      category: "fire",
      difficulty: "\u6A19\u6E96",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "smoke_school",
      title: "\u5B66\u6821\u306E\u6821\u820E\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u308B",
      sceneDesc: "\u653E\u8AB2\u5F8C\u306E\u5B66\u6821\u306E\u6821\u820E\u306E\u7A93\u304B\u3089\u767D\u3044\u7159\u304C\u6D41\u308C\u51FA\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u5EFA\u7269\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u308B\u3068\u304D\u306F\u300C119\u756A\u300D\u3067\u6D88\u9632\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5B66\u6821\u306E\u6821\u820E\u306E\u7A93\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5834\u6240\u306F\u5C0F\u5B66\u6821\u306E\u6821\u820E", required: true },
        { id: "r3", label: "\u6821\u5EAD\u306B\u6570\u4EBA\u306E\u4EBA\u304C\u3044\u308B\u304C\u6821\u820E\u5185\u306F\u4E0D\u660E", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3084\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5B66\u6821\u306E\u6642\u9593\u5272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6821\u820E\u304B\u3089\u96E2\u308C\u305F\u6821\u5EAD\u306E\u7AEF\u3078\u907F\u96E3\u3057\u3001\u5148\u751F\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5E83\u3044\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3066\u3001\u3059\u3050\u5927\u4EBA\u306B\u4F1D\u3048\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6559\u5BA4\u306B\u30E9\u30F3\u30C9\u30BB\u30EB\u3092\u53D6\u308A\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8377\u7269\u3088\u308A\u3082\u547D\u304C\u5927\u5207\u3002\u6821\u820E\u306E\u4E2D\u306B\u306F\u623B\u3089\u306A\u3044\u3067\uFF01"
        },
        {
          id: "a3",
          label: "\u7159\u304C\u51FA\u3066\u3044\u308B\u7A93\u306E\u4E0B\u306B\u96C6\u307E\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5272\u308C\u305F\u30AC\u30E9\u30B9\u304C\u843D\u3061\u3066\u304D\u305F\u308A\u7159\u3092\u5438\u3046\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u5B66\u6821\u3067\u7159\u3092\u898B\u305F\u3089\u3001\u5148\u751F\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066119\u756A\uFF01\u8377\u7269\u3092\u53D6\u308A\u306B\u623B\u3089\u305A\u3001\u6821\u820E\u304B\u3089\u96E2\u308C\u305F\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3088\u3046\u3002"
    },
    {
      id: "fire_05",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "trash_fire",
      title: "\u516C\u5712\u306E\u30B4\u30DF\u7BB1\u304B\u3089\u706B\u304C\u51FA\u3066\u3044\u308B",
      sceneDesc: "\u516C\u5712\u306E\u30D9\u30F3\u30C1\u6A2A\u306E\u30B4\u30DF\u7BB1\u304B\u3089\u706B\u3068\u7159\u304C\u7ACB\u3061\u4E0A\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u5C0F\u3055\u306A\u706B\u3067\u3082\u71C3\u3048\u5E83\u304C\u308B\u524D\u306B\u6D88\u9632\u306E\u300C119\u756A\u300D\u3078\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u516C\u5712\u306E\u30B4\u30DF\u7BB1\u304C\u71C3\u3048\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u30D9\u30F3\u30C1\u306E\u8FD1\u304F", required: true },
        { id: "r3", label: "\u8FD1\u304F\u306B\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u901A\u5831\u3057\u3066\u3044\u308B\u81EA\u5206\u306E\u540D\u524D\u30FB\u9023\u7D61\u5148", required: true },
        { id: "r5", label: "\u516C\u5712\u306E\u30D6\u30E9\u30F3\u30B3\u306E\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u706B\u304B\u3089\u96E2\u308C\u3066\u5B89\u5168\u306A\u5834\u6240\u3078\u884C\u304D\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u30B4\u30DF\u7BB1\u306E\u4E2D\u306B\u306F\u30B9\u30D7\u30EC\u30FC\u7F36\u306A\u3069\u7834\u88C2\u3059\u308B\u3082\u306E\u304C\u3042\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u8DB3\u3067\u8E0F\u307F\u6D88\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9774\u3084\u670D\u306B\u706B\u304C\u79FB\u3063\u305F\u308A\u3001\u4E2D\u8EAB\u304C\u7834\u88C2\u3057\u3066\u3051\u304C\u3092\u3059\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u305D\u306E\u3046\u3061\u6D88\u3048\u308B\u3068\u601D\u3063\u3066\u653E\u3063\u3066\u304A\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u98A8\u3067\u843D\u3061\u8449\u3084\u6728\u306B\u71C3\u3048\u5E83\u304C\u308B\u3068\u5927\u304D\u306A\u706B\u4E8B\u306B\u306A\u308B\u3088\u3002"
        }
      ],
      explanation: "\u30B4\u30DF\u7BB1\u306E\u706B\u306F\u4E2D\u306E\u30B9\u30D7\u30EC\u30FC\u7F36\u306A\u3069\u304C\u7834\u88C2\u3059\u308B\u5371\u967A\u3082\u3042\u308A\u307E\u3059\u3002\u8FD1\u3065\u304B\u305A119\u756A\u3057\u3001\u5468\u56F2\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_06",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "mountain",
      locationName: "\u88CF\u5C71\u30FB\u6797",
      visualType: "forest_fire",
      title: "\u88CF\u5C71\u304B\u3089\u7159\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B",
      sceneDesc: "\u8857\u306E\u5317\u897F\u306B\u3042\u308B\u88CF\u5C71\u306E\u6728\u3005\u304B\u3089\u3001\u5927\u304D\u306A\u7159\u304C\u7ACB\u3061\u4E0A\u3063\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u5C71\u3084\u6797\u306E\u706B\u4E8B\u3082\u3001\u6D88\u9632\u306E\u300C119\u756A\u300D\u306B\u901A\u5831\u3059\u308B\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u88CF\u5C71\u306E\u6797\u304B\u3089\u7159\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5317\u897F\u306B\u3042\u308B\u88CF\u5C71", required: true },
        { id: "r3", label: "\u5C71\u306E\u4E2D\u306B\u4EBA\u304C\u3044\u308B\u304B\u5206\u304B\u3089\u306A\u3044", required: true },
        { id: "r4", label: "\u805E\u304B\u308C\u305F\u81EA\u5206\u306E\u540D\u524D\u30FB\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u8ECA\u306E\u53F0\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5C71\u306B\u306F\u8FD1\u3065\u304B\u305A\u3001\u8857\u306E\u5B89\u5168\u306A\u5834\u6240\u306B\u3044\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5C71\u6797\u706B\u707D\u306F\u98A8\u3067\u6025\u306B\u5E83\u304C\u308B\u304B\u3089\u3001\u7D76\u5BFE\u306B\u5C71\u3078\u8FD1\u3065\u304B\u306A\u3044\u3067\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u3069\u3053\u304C\u71C3\u3048\u3066\u3044\u308B\u304B\u5C71\u9053\u3092\u767B\u3063\u3066\u898B\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7159\u306B\u5DFB\u304B\u308C\u305F\u308A\u3001\u706B\u306B\u56F2\u307E\u308C\u3066\u9003\u3052\u3089\u308C\u306A\u304F\u306A\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u843D\u3061\u8449\u3092\u96C6\u3081\u3066\u706B\u3092\u6B62\u3081\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B50\u3069\u3082\u3060\u3051\u3067\u5C71\u706B\u4E8B\u306B\u8FD1\u3065\u304F\u306E\u306F\u7D76\u5BFE\u306B\u3060\u3081\u3060\u3088\u3002"
        }
      ],
      explanation: "\u5C71\u6797\u706B\u707D\u306F\u4E7E\u71E5\u3084\u98A8\u3067\u4E00\u6C17\u306B\u5E83\u304C\u308A\u307E\u3059\u3002\u9060\u304F\u304B\u3089\u3067\u3082\u7159\u3092\u898B\u3064\u3051\u305F\u3089\u3059\u3050119\u756A\u3057\u3001\u5C71\u306B\u306F\u8FD1\u3065\u304B\u306A\u3044\u3088\u3046\u306B\u3057\u3088\u3046\u3002"
    },
    {
      id: "fire_07",
      category: "fire",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "grass_fire",
      title: "\u99C5\u8FD1\u304F\u306E\u7A7A\u304D\u5730\u3067\u67AF\u308C\u8349\u304C\u71C3\u3048\u3066\u3044\u308B",
      sceneDesc: "\u99C5\u524D\u306E\u7A7A\u304D\u5730\u3067\u67AF\u308C\u8349\u304B\u3089\u706B\u304C\u51FA\u3066\u3001\u98A8\u3067\u5C11\u3057\u305A\u3064\u5E83\u304C\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u67AF\u308C\u8349\u304C\u71C3\u3048\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u65E9\u304F\u300C119\u756A\u300D\u3067\u6D88\u9632\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u7A7A\u304D\u5730\u306E\u67AF\u308C\u8349\u304C\u71C3\u3048\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u3059\u3050\u8FD1\u304F\u306E\u7A7A\u304D\u5730", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u898B\u3048\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u96FB\u8ECA\u306E\u51FA\u767A\u6642\u523B\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u98A8\u4E0A\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u99C5\u54E1\u3055\u3093\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u99C5\u54E1\u3055\u3093\u306A\u3069\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u3082\u4F1D\u3048\u308B\u3068\u5B89\u5168\u306B\u8A98\u5C0E\u3057\u3066\u3082\u3089\u3048\u308B\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u6728\u306E\u679D\u3067\u706B\u3092\u305F\u305F\u3044\u3066\u6D88\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u706B\u306E\u7C89\u304C\u98DB\u3093\u3067\u670D\u306B\u71C3\u3048\u79FB\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u7A7A\u304D\u5730\u306E\u3059\u3050\u305D\u3070\u3067\u7ACB\u3061\u6B62\u307E\u3063\u3066\u898B\u3066\u3044\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u98A8\u5411\u304D\u304C\u5909\u308F\u308B\u3068\u6025\u306B\u7159\u3084\u708E\u304C\u3053\u3061\u3089\u306B\u6765\u308B\u3088\u3002"
        }
      ],
      explanation: "\u67AF\u308C\u8349\u706B\u707D\u306F\u98A8\u306B\u3042\u304A\u3089\u308C\u308B\u3068\u4EBA\u306E\u8D70\u308B\u901F\u3055\u3088\u308A\u65E9\u304F\u5E83\u304C\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u3059\u3050119\u756A\u3057\u3001\u98A8\u4E0A\u3078\u907F\u96E3\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_08",
      category: "fire",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "smoke_house",
      title: "\u7269\u7F6E\u304B\u3089\u7159\u3068\u30D1\u30C1\u30D1\u30C1\u97F3",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u5BB6\u306E\u5EAD\u306B\u3042\u308B\u7269\u7F6E\u304B\u3089\u7159\u304C\u51FA\u3066\u3001\u30D1\u30C1\u30D1\u30C1\u3068\u97F3\u304C\u3057\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u7159\u3068\u30D1\u30C1\u30D1\u30C1\u97F3\u304C\u3059\u308B\u3068\u304D\u306F\u706B\u4E8B\u306E\u30B5\u30A4\u30F3\uFF01\u3059\u3050\u300C119\u756A\u300D\u3060\u3088\u3002",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5EAD\u306E\u7269\u7F6E\u304B\u3089\u7159\u3068\u71C3\u3048\u308B\u97F3\u304C\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u5BB6\u306E\u5EAD", required: true },
        { id: "r3", label: "\u5BB6\u306E\u4EBA\u304C\u307E\u3060\u6C17\u3065\u3044\u3066\u3044\u306A\u3044\u304B\u3082\u3057\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5BB6\u306E\u5C4B\u6839\u306E\u8272\u306F\u5206\u304B\u3089\u306A\u3044\u3068\u7B54\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u8DDD\u96E2\u3092\u4FDD\u3063\u3066\u5927\u304D\u306A\u58F0\u3067\u5468\u56F2\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u8FD1\u3065\u304D\u3059\u304E\u305A\u3001\u5927\u304D\u306A\u58F0\u3067\u5927\u4EBA\u3084\u8FD1\u6240\u306E\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u7269\u7F6E\u306E\u30C9\u30A2\u3092\u958B\u3051\u3066\u4E2D\u3092\u78BA\u8A8D\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u7A7A\u6C17\u304C\u5165\u308B\u3068\u708E\u304C\u4E00\u6C17\u306B\u5674\u304D\u51FA\u3059\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5EAD\u306E\u30DB\u30FC\u30B9\u3067\u6C34\u3092\u304B\u3051\u306B\u8FD1\u3065\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7269\u7F6E\u306E\u4E2D\u306B\u706F\u6CB9\u3084\u5857\u6599\u304C\u3042\u308B\u3068\u5371\u967A\u3002\u5B50\u3069\u3082\u3060\u3051\u3067\u8FD1\u3065\u304B\u306A\u3044\u3067\uFF01"
        }
      ],
      explanation: "\u9589\u3058\u3089\u308C\u305F\u7269\u7F6E\u306E\u30C9\u30A2\u3092\u958B\u3051\u308B\u3068\u3001\u7A7A\u6C17\u304C\u5165\u3063\u3066\u6025\u306B\u71C3\u3048\u4E0A\u304C\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002119\u756A\u3057\u3066\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "fire_09",
      category: "fire",
      difficulty: "\u5FDC\u7528",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "spark_pole",
      title: "\u304A\u5E97\u306E\u770B\u677F\u4ED8\u8FD1\u304B\u3089\u706B\u82B1\u3068\u7159",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u304A\u5E97\u306E\u770B\u677F\u306E\u914D\u7DDA\u304B\u3089\u30D0\u30C1\u30D0\u30C1\u3068\u706B\u82B1\u304C\u98DB\u3073\u3001\u7159\u304C\u51FA\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u706B\u82B1\u3068\u7159\u304C\u51FA\u3066\u3044\u308B\u3068\u304D\u306F\u96FB\u6C17\u706B\u707D\u306E\u5371\u967A\uFF01\u307E\u305A\u300C119\u756A\u300D\u3060\u3088\u3002",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u770B\u677F\u306E\u914D\u7DDA\u304B\u3089\u706B\u82B1\u3068\u7159\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u6771\u5074\u306E\u304A\u5E97", required: true },
        { id: "r3", label: "\u901A\u884C\u4EBA\u306F\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u306A\u3057", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u7B54\u3048\u308B", required: true },
        { id: "r5", label: "\u304A\u5E97\u306E\u55B6\u696D\u6642\u9593\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u770B\u677F\u306E\u4E0B\u304B\u3089\u96E2\u308C\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u8FD1\u3065\u304B\u306A\u3044\u3088\u3046\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u611F\u96FB\u3084\u843D\u4E0B\u7269\u306E\u5371\u967A\u3082\u3042\u308B\u304B\u3089\u3001\u3057\u3063\u304B\u308A\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6C34\u3092\u304B\u3051\u3066\u706B\u82B1\u3092\u6B62\u3081\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u96FB\u6C17\u306E\u706B\u4E8B\u306B\u6C34\u3092\u304B\u3051\u308B\u3068\u611F\u96FB\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u914D\u7DDA\u3092\u68D2\u3067\u3064\u3064\u3044\u3066\u307F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7D76\u5BFE\u306B\u96FB\u6C17\u306E\u7DDA\u3084\u770B\u677F\u306B\u89E6\u308C\u3066\u306F\u3044\u3051\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u96FB\u6C17\u306E\u706B\u82B1\u3084\u7159\u306B\u306F\u7D76\u5BFE\u306B\u6C34\u3092\u304B\u3051\u305F\u308A\u89E6\u3063\u305F\u308A\u3057\u3066\u306F\u3044\u3051\u307E\u305B\u3093\u3002\u3059\u3050119\u756A\u3057\u3001\u5468\u56F2\u306E\u4EBA\u3068\u4E00\u7DD2\u306B\u96E2\u308C\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_10",
      category: "fire",
      difficulty: "\u5FDC\u7528",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "fire_house",
      title: "\u30D9\u30E9\u30F3\u30C0\u304B\u3089\u9ED2\u3044\u7159\u304C\u51FA\u3066\u3044\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E2\u968E\u30D9\u30E9\u30F3\u30C0\u304B\u3089\u9ED2\u3044\u7159\u304C\u4E0A\u304C\u308A\u3001\u6D17\u6FEF\u7269\u304C\u71C3\u3048\u59CB\u3081\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u706B\u3068\u9ED2\u3044\u7159\u304C\u898B\u3048\u305F\u3089\u8FF7\u308F\u305A\u6D88\u9632\u306E\u300C119\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "2\u968E\u30D9\u30E9\u30F3\u30C0\u304B\u3089\u9ED2\u3044\u7159\u3068\u706B\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u89D2\u306E\u5BB6\u306E2\u968E", required: true },
        { id: "r3", label: "\u5BB6\u306E\u4E2D\u306B\u4EBA\u304C\u3044\u308B\u304B\u5206\u304B\u3089\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6D17\u6FEF\u7269\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u9053\u8DEF\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u71C3\u3048\u305F\u7269\u304C\u843D\u3061\u3066\u304F\u308B\u3053\u3068\u3082\u3042\u308B\u304B\u3089\u3001\u5EFA\u7269\u304B\u3089\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u30D9\u30E9\u30F3\u30C0\u306E\u4E0B\u306B\u7ACB\u3063\u3066\u5927\u58F0\u3067\u547C\u3073\u7D9A\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u71C3\u3048\u3066\u3044\u308B\u7269\u304C\u771F\u4E0B\u306B\u843D\u3061\u3066\u304F\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u7384\u95A2\u304B\u3089\u4E2D\u306B\u5165\u3063\u3066\u69D8\u5B50\u3092\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7159\u304C\u5145\u6E80\u3057\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u4E2D\u306B\u5165\u3089\u306A\u3044\u3067\uFF01"
        }
      ],
      explanation: "2\u968E\u304B\u3089\u306E\u706B\u4E8B\u3067\u306F\u71C3\u3048\u305F\u7269\u304C\u843D\u3061\u3066\u304F\u308B\u5371\u967A\u3082\u3042\u308A\u307E\u3059\u3002\u5EFA\u7269\u304B\u3089\u96E2\u308C\u305F\u5B89\u5168\u306A\u5834\u6240\u3067119\u756A\u3057\u3001\u5927\u4EBA\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_11",
      category: "fire",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "exhaust_smoke",
      subtle: true,
      title: "\u5BB6\u306E\u63DB\u6C17\u6247\u304B\u3089\u9ED2\u3044\u6CB9\u7159\u3068\u30D1\u30C1\u30D1\u30C1\u97F3",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u4F4F\u5B85\u8857\u306E\u5BB6\u306E\u63DB\u6C17\u6247\u304B\u3089\u666E\u901A\u306E\u6599\u7406\u306E\u6E6F\u6C17\u3068\u306F\u3061\u304C\u3046\u9ED2\u3044\u7159\u304C\u51FA\u3066\u3044\u3066\u3001\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u3068\u30D1\u30C1\u30D1\u30C1\u97F3\u304C\u3057\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u6599\u7406\u306E\u767D\u3044\u6E6F\u6C17\u3067\u306F\u306A\u304F\u3001\u9ED2\u3044\u7159\u3084\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u304C\u3059\u308B\u3068\u304D\u306F\u706B\u4E8B\u306E\u30B5\u30A4\u30F3\uFF01\u3059\u3050\u300C119\u756A\u300D\u3060\u3088\u3002",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5BB6\u306E\u63DB\u6C17\u6247\u304B\u3089\u9ED2\u3044\u7159\u3068\u7126\u3052\u305F\u306B\u304A\u3044\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u5317\u5074\u306E\u5BB6", required: true },
        { id: "r3", label: "\u5BB6\u306E\u4E2D\u306B\u4EBA\u304C\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6599\u7406\u306E\u30EC\u30B7\u30D4\u3092\u4E88\u60F3\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u3065\u304B\u305A\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u300C\u706B\u4E8B\u304B\u3082\u3057\u308C\u306A\u3044\uFF01\u300D\u3068\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u53F0\u6240\u306E\u6CB9\u706B\u707D\u306F\u6025\u306B\u5927\u304D\u304F\u306A\u308B\u304B\u3089\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u3068\u6D88\u9632\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u5BB6\u306E\u30C9\u30A2\u3092\u958B\u3051\u3066\u53F0\u6240\u3092\u306E\u305E\u304D\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u708E\u3084\u6FC3\u3044\u7159\u304C\u5674\u304D\u51FA\u3059\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6599\u7406\u306E\u7159\u3060\u3068\u601D\u3044\u8FBC\u3093\u3067\u305D\u306E\u307E\u307E\u5E30\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9ED2\u3044\u7159\u3084\u7126\u3052\u305F\u306B\u304A\u3044\u306F\u706B\u4E8B\u306E\u5927\u4E8B\u306A\u30B5\u30A4\u30F3\u3060\u3088\u3002"
        }
      ],
      explanation: "\u767D\u3044\u6E6F\u6C17\u3068\u3061\u304C\u3044\u3001\u9ED2\u304F\u6FC3\u3044\u7159\u3084\u30D1\u30C1\u30D1\u30C1\u97F3\u30FB\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u306F\u706B\u4E8B\u306E\u30B5\u30A4\u30F3\u3002\u898B\u3064\u3051\u305F\u3089\u3059\u3050119\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_12",
      category: "fire",
      difficulty: "\u5FDC\u7528",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "lab_smoke",
      subtle: true,
      title: "\u5B66\u6821\u306E\u7406\u79D1\u5BA4\u306E\u7A93\u304B\u3089\u304D\u3044\u308D\u3063\u307D\u3044\u7159",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5B66\u6821\u306E\u6821\u820E\u306E\u7406\u79D1\u5BA4\u3089\u3057\u3044\u7A93\u304B\u3089\u3001\u3075\u3060\u3093\u306F\u898B\u306A\u3044\u304D\u3044\u308D\u3063\u307D\u3044\u7159\u304C\u6D41\u308C\u51FA\u3066\u3001\u4E2D\u3067\u8B66\u5831\u97F3\u304C\u9CF4\u3063\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u5EFA\u7269\u304B\u3089\u7570\u5E38\u306A\u7159\u3068\u8B66\u5831\u97F3\u304C\u51FA\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u6D88\u9632\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5B66\u6821\u306E\u7406\u79D1\u5BA4\u306E\u7A93\u304B\u3089\u304D\u3044\u308D\u3063\u307D\u3044\u7159\u304C\u51FA\u3066\u8B66\u5831\u304C\u9CF4\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u6821\u820E\u306E2\u968E\u3042\u305F\u308A", required: true },
        { id: "r3", label: "\u4E2D\u306B\u4EBA\u304C\u6B8B\u3063\u3066\u3044\u308B\u304B\u5206\u304B\u3089\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u7406\u79D1\u306E\u30C6\u30B9\u30C8\u306E\u70B9\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7159\u3092\u5438\u308F\u306A\u3044\u3088\u3046\u98A8\u4E0A\u306E\u6821\u5EAD\u3078\u96E2\u308C\u3001\u3059\u3050\u5148\u751F\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u85AC\u54C1\u306E\u7159\u306F\u4F53\u306B\u60AA\u3044\u3053\u3068\u3082\u3042\u308B\u304B\u3089\u3001\u7D76\u5BFE\u306B\u5438\u3044\u8FBC\u307E\u306A\u3044\u3088\u3046\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u3069\u3093\u306A\u5B9F\u9A13\u304B\u898B\u306B\u7406\u79D1\u5BA4\u307E\u3067\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u85AC\u54C1\u306E\u7159\u3084\u706B\u3067\u4F53\u3092\u50B7\u3081\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u7A93\u306E\u771F\u4E0B\u306B\u7ACB\u3063\u3066\u306B\u304A\u3044\u3092\u304B\u3044\u3067\u307F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6709\u6BD2\u306A\u7159\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u7D76\u5BFE\u306B\u306B\u304A\u3044\u3092\u304B\u3044\u3067\u306F\u3060\u3081\u3060\u3088\u3002"
        }
      ],
      explanation: "\u7406\u79D1\u5BA4\u306A\u3069\u304B\u3089\u306E\u7570\u5E38\u306A\u7159\u3084\u8B66\u5831\u97F3\u3092\u898B\u805E\u304D\u3057\u305F\u3089\u3001\u7159\u3092\u5438\u308F\u306A\u3044\u98A8\u4E0A\u3078\u96E2\u308C\u3066\u5148\u751F\u3068119\u756A\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_13",
      category: "fire",
      difficulty: "\u6A19\u6E96",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "kitchen_oil_fire",
      title: "\u304A\u5F01\u5F53\u5C4B\u3055\u3093\u306E\u53A8\u623F\u3067\u934B\u304B\u3089\u708E",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u304A\u5F01\u5F53\u5C4B\u3055\u3093\u306E\u5965\u3067\u3001\u63DA\u3052\u7269\u306E\u934B\u304B\u3089\u5927\u304D\u306A\u708E\u304C\u4E0A\u304C\u3063\u3066\u5E97\u54E1\u3055\u3093\u304C\u614C\u3066\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u304A\u5E97\u306E\u934B\u304B\u3089\u708E\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B\u706B\u4E8B\u306F\u3001\u3059\u3050\u6D88\u9632\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u304A\u5F01\u5F53\u5C4B\u3055\u3093\u306E\u53A8\u623F\u3067\u6CB9\u306E\u934B\u304B\u3089\u708E\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u4E2D\u307B\u3069\u306E\u304A\u5F01\u5F53\u5C4B\u3055\u3093", required: true },
        { id: "r3", label: "\u304A\u5E97\u306E\u4EBA\u304C\u5916\u3078\u51FA\u3088\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u304B\u3089\u3042\u3052\u306E\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u304A\u5E97\u304B\u3089\u96E2\u308C\u3066\u5B89\u5168\u306A\u5E83\u5834\u3078\u79FB\u52D5\u3057\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u6CB9\u306E\u706B\u4E8B\u306F\u4E00\u6C17\u306B\u71C3\u3048\u4E0A\u304C\u308B\u304B\u3089\u3001\u5B50\u3069\u3082\u306F\u3059\u3050\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u30B3\u30C3\u30D7\u3084\u30D0\u30B1\u30C4\u306E\u6C34\u3092\u6CB9\u306E\u934B\u306B\u304B\u3051\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u71C3\u3048\u3066\u3044\u308B\u6CB9\u306B\u6C34\u3092\u304B\u3051\u308B\u3068\u708E\u304C\u7206\u767A\u7684\u306B\u5E83\u304C\u3063\u3066\u5927\u3084\u3051\u3069\u3059\u308B\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u304A\u5E97\u306E\u5165\u308A\u53E3\u3067\u7ACB\u3061\u6B62\u307E\u3063\u3066\u306E\u305E\u304D\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u907F\u96E3\u3059\u308B\u4EBA\u3084\u6D88\u9632\u968A\u306E\u3058\u3083\u307E\u306B\u306A\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u71C3\u3048\u3066\u3044\u308B\u6CB9\u306B\u6C34\u3092\u304B\u3051\u308B\u3068\u708E\u304C\u4E00\u6C17\u306B\u5927\u304D\u304F\u306A\u308B\u306E\u3067\u7D76\u5BFE\u306B\u30C0\u30E1\uFF01\u3059\u3050119\u756A\u3057\u3001\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "fire_14",
      category: "fire",
      difficulty: "\u5FDC\u7528",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "bbq_wildfire",
      title: "\u6CB3\u5DDD\u6577\u306E\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u306E\u706B\u304C\u8349\u306B\u71C3\u3048\u79FB\u3063\u305F",
      sceneDesc: "\u6CB3\u5DDD\u6577\u306E\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u306E\u706B\u306E\u7C89\u304C\u98A8\u3067\u98DB\u3073\u3001\u307E\u308F\u308A\u306E\u4E7E\u3044\u305F\u8349\u3080\u3089\u306B\u71C3\u3048\u79FB\u3063\u3066\u708E\u304C\u5E83\u304C\u308A\u59CB\u3081\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u3067\u3082\u8349\u3080\u3089\u306B\u71C3\u3048\u79FB\u3063\u3066\u5E83\u304C\u3063\u3066\u3044\u308B\u3068\u304D\u306F\u706B\u4E8B\uFF01\u3059\u3050\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u306E\u706B\u304C\u6CB3\u5DDD\u6577\u306E\u8349\u306B\u71C3\u3048\u79FB\u3063\u3066\u5E83\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5DDD\u306E\u6A4B\u306E\u8FD1\u304F\u306E\u6CB3\u5DDD\u6577", required: true },
        { id: "r3", label: "\u98A8\u304C\u3042\u3063\u3066\u3069\u3093\u3069\u3093\u5E83\u304C\u308A\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u713C\u3044\u3066\u3044\u305F\u304A\u8089\u306E\u7A2E\u985E\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5824\u9632\u306E\u4E0A\u306E\u98A8\u4E0A\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u6CB3\u5DDD\u6577\u306F\u98A8\u304C\u5F37\u304F\u706B\u304C\u5E83\u304C\u308A\u3084\u3059\u3044\u304B\u3089\u3001\u3059\u3050\u5824\u9632\u306E\u4E0A\u3078\u9003\u3052\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u5DDD\u307E\u3067\u6C34\u3092\u304F\u307F\u306B\u884C\u3063\u3066\u4E00\u4EBA\u3067\u6D88\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u706B\u306B\u8FD1\u3065\u3044\u305F\u308A\u5DDD\u306B\u843D\u3061\u305F\u308A\u3057\u3066\u4E8C\u91CD\u306B\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u3060\u304B\u3089\u5927\u4E08\u592B\u3068\u601D\u3063\u3066\u898B\u3066\u3044\u308B\u3060\u3051",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8349\u3080\u3089\u306B\u71C3\u3048\u79FB\u3063\u305F\u3089\u3082\u3046\u7ACB\u6D3E\u306A\u706B\u4E8B\u3002\u3059\u3050119\u756A\u3057\u3088\u3046\uFF01"
        }
      ],
      explanation: "\u5B89\u5168\u306A\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u3068\u3061\u304C\u3044\u3001\u8349\u3080\u3089\u306B\u706B\u304C\u79FB\u3063\u305F\u3089\u3059\u3050119\u756A\uFF01\u6CB3\u5DDD\u6577\u306F\u98A8\u304C\u901A\u308A\u3084\u3059\u3044\u306E\u3067\u65E9\u304F\u98A8\u4E0A\u3078\u907F\u96E3\u3057\u3088\u3046\u3002"
    },
    {
      id: "fire_15",
      category: "fire",
      difficulty: "\u6A19\u6E96",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "smoldering_leaves",
      subtle: true,
      title: "\u516C\u5712\u306E\u843D\u3061\u8449\u306E\u5C71\u304B\u3089\u3046\u3059\u3044\u7159\u3068\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u516C\u5712\u306E\u3059\u307F\u306E\u843D\u3061\u8449\u306E\u5C71\u304B\u3089\u7D30\u3044\u7159\u304C\u305A\u3063\u3068\u51FA\u3066\u3044\u3066\u3001\u4E0B\u306E\u65B9\u304C\u8D64\u304F\u304F\u3059\u3076\u3063\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u307E\u3060\u5927\u304D\u306A\u708E\u304C\u306A\u304F\u3066\u3082\u3001\u304F\u3059\u3076\u3063\u3066\u7159\u304C\u51FA\u3066\u3044\u308B\u843D\u3061\u8449\u306F\u706B\u4E8B\u306E\u3082\u3068\uFF01\u3059\u3050\u300C119\u756A\u300D\u3057\u3088\u3046\u3002",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u516C\u5712\u306E\u843D\u3061\u8449\u306E\u5C71\u304C\u304F\u3059\u3076\u3063\u3066\u7159\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u6728\u306E\u305D\u3070\u306E\u843D\u3061\u8449\u7F6E\u304D\u5834", required: true },
        { id: "r3", label: "\u8FD1\u304F\u306B\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u6728\u306B\u71C3\u3048\u79FB\u308A\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u843D\u3061\u8449\u306E\u679A\u6570\u3092\u6570\u3048\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u3065\u304B\u305A\u306B\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5C0F\u3055\u306A\u7159\u3067\u3082\u98A8\u3067\u4E00\u6C17\u306B\u71C3\u3048\u4E0A\u304C\u308B\u304B\u3089\u3001\u65E9\u3081\u306E\u9023\u7D61\u304C\u8857\u3092\u5B88\u308B\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u843D\u3061\u8449\u3092\u624B\u3067\u304B\u304D\u5206\u3051\u3066\u706B\u7A2E\u3092\u3055\u304C\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3084\u3051\u3069\u3092\u3057\u305F\u308A\u3001\u7A7A\u6C17\u304C\u5165\u3063\u3066\u6025\u306B\u708E\u304C\u51FA\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u708E\u304C\u898B\u3048\u306A\u3044\u304B\u3089\u305D\u306E\u307E\u307E\u653E\u3063\u3066\u304A\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u304F\u3059\u3076\u3063\u305F\u706B\u306F\u3042\u3068\u304B\u3089\u5927\u304D\u306A\u706B\u4E8B\u306B\u306A\u308B\u3053\u3068\u304C\u591A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u708E\u304C\u307E\u3060\u898B\u3048\u306A\u304F\u3066\u3082\u3001\u843D\u3061\u8449\u3084\u30B4\u30DF\u304B\u3089\u7159\u3068\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u304C\u3057\u305F\u3089\u706B\u4E8B\u306E\u524D\u3076\u308C\u3002\u65E9\u3081\u306B119\u756A\u3057\u3066\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    }
  ];
  var MEDICAL_SCENARIOS = [
    {
      id: "med_01",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "collapsed_person",
      title: "\u516C\u5712\u3067\u4EBA\u304C\u5012\u308C\u3066\u3044\u308B",
      sceneDesc: "\u516C\u5712\u306E\u6B69\u9053\u3067\u3001\u5927\u4EBA\u304C\u3050\u3063\u305F\u308A\u3057\u3066\u5012\u308C\u305F\u307E\u307E\u52D5\u3051\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u6025\u75C5\u4EBA\u3084\u5012\u308C\u3066\u3044\u308B\u4EBA\u3092\u898B\u305F\u3089\u3001\u6551\u6025\u8ECA\u3092\u547C\u3076\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u4EBA\u304C\u5012\u308C\u3066\u52D5\u3051\u306A\u3044\u72B6\u614B", required: true },
        { id: "r2", label: "\u5834\u6240\u306F\u516C\u5712\u306E\u6B69\u9053", required: true },
        { id: "r3", label: "\u547C\u3073\u304B\u3051\u3066\u3082\u8FD4\u4E8B\u304C\u5F31\u304F\u5177\u5408\u304C\u60AA\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u516C\u5712\u306E\u6728\u306E\u6570\u3092\u6570\u3048\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5468\u56F2\u306E\u5B89\u5168\u3092\u78BA\u304B\u3081\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3093\u3067\u4E00\u7DD2\u306B\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5B89\u5168\u3092\u78BA\u304B\u3081\u3066\u5927\u4EBA\u306B\u52A9\u3051\u3092\u6C42\u3081\u3001\u6551\u6025\u8ECA\u306E\u5230\u7740\u3092\u5F85\u3068\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u4E00\u4EBA\u3067\u7121\u7406\u3084\u308A\u62B1\u304D\u4E0A\u3052\u3066\u904B\u307C\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7121\u7406\u306B\u52D5\u304B\u3059\u3068\u3051\u304C\u3084\u75C5\u6C17\u304C\u60AA\u5316\u3059\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u7720\u3063\u3066\u3044\u308B\u3060\u3051\u3060\u3068\u601D\u3063\u3066\u901A\u308A\u904E\u304E\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u547D\u306B\u95A2\u308F\u308B\u6025\u75C5\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u78BA\u8A8D\u3057\u3088\u3046\u3002"
        }
      ],
      explanation: "\u4EBA\u304C\u5012\u308C\u3066\u3044\u305F\u3089\u3059\u3050119\u756A\uFF01\u7121\u7406\u306B\u52D5\u304B\u3055\u305A\u3001\u5468\u308A\u306E\u5927\u4EBA\u3092\u547C\u3093\u3067\u6551\u6025\u8ECA\u3092\u8A98\u5C0E\u3067\u304D\u308B\u3088\u3046\u306B\u898B\u5B88\u308A\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_02",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "collapsed_person",
      title: "\u5546\u5E97\u8857\u3067\u80F8\u3092\u62BC\u3055\u3048\u3066\u5EA7\u308A\u8FBC\u3080\u4EBA",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u30D9\u30F3\u30C1\u3067\u3001\u304A\u5E74\u5BC4\u308A\u304C\u80F8\u3092\u62BC\u3055\u3048\u3066\u3068\u3066\u3082\u82E6\u3057\u305D\u3046\u306B\u3057\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u80F8\u304C\u82E6\u3057\u305D\u3046\u306A\u6025\u75C5\u4EBA\u306F\u3001\u3059\u3050\u6551\u6025\u8ECA\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u304A\u5E74\u5BC4\u308A\u304C\u80F8\u3092\u62BC\u3055\u3048\u3066\u82E6\u3057\u305D\u3046", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u771F\u3093\u4E2D\u306B\u3042\u308B\u30D9\u30F3\u30C1", required: true },
        { id: "r3", label: "\u610F\u8B58\u306F\u3042\u308B\u304C\u7ACB\u3061\u4E0A\u304C\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5546\u5E97\u8857\u306E\u30BB\u30FC\u30EB\u306E\u5185\u5BB9\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u304F\u306E\u5E97\u54E1\u3055\u3093\u3084\u5927\u4EBA\u3092\u547C\u3073\u3001\u697D\u306A\u59FF\u52E2\u3067\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5927\u4EBA\u306B\u52A9\u3051\u3092\u6C42\u3081\u3066\u3001\u6551\u6025\u968A\u54E1\u304C\u6765\u308B\u307E\u3067\u5B89\u5FC3\u3055\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u7121\u7406\u306B\u7ACB\u305F\u305B\u3066\u6B69\u304B\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5FC3\u81D3\u306A\u3069\u306E\u75C5\u6C17\u306E\u5834\u5408\u3001\u52D5\u304B\u3059\u3068\u3068\u3066\u3082\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u51B7\u305F\u3044\u30B8\u30E5\u30FC\u30B9\u3092\u7121\u7406\u3084\u308A\u98F2\u307E\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u82E6\u3057\u305D\u3046\u306A\u3068\u304D\u306B\u98F2\u307E\u305B\u308B\u3068\u3001\u306E\u3069\u306B\u8A70\u307E\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u80F8\u306E\u75DB\u307F\u3084\u5F37\u3044\u82E6\u3057\u3055\u306F\u6025\u3044\u3067\u75C5\u9662\u306B\u884C\u304F\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002119\u756A\u3057\u3066\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u6551\u6025\u8ECA\u306E\u5230\u7740\u3092\u5F85\u3061\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_03",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "collapsed_person",
      title: "\u6821\u5EAD\u3067\u71B1\u4E2D\u75C7\u306E\u3088\u3046\u306B\u5012\u308C\u305F",
      sceneDesc: "\u6691\u3044\u65E5\u3001\u5B66\u6821\u306E\u6821\u5EAD\u3067\u8D70\u3063\u3066\u3044\u305F\u4EBA\u304C\u3075\u3089\u3075\u3089\u3057\u3066\u5012\u308C\u8FBC\u3093\u3067\u3057\u307E\u3044\u307E\u3057\u305F\u3002",
      correctNumber: "119",
      numberHint: "\u71B1\u4E2D\u75C7\u3067\u5012\u308C\u3066\u52D5\u3051\u306A\u3044\u3068\u304D\u306F\u3001\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u6691\u3055\u3067\u5012\u308C\u3066\u3075\u3089\u3064\u3044\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u6821\u5EAD", required: true },
        { id: "r3", label: "\u9854\u304C\u8D64\u304F\u3001\u547C\u3073\u304B\u3051\u3078\u306E\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u4ECA\u65E5\u306E\u7D66\u98DF\u306E\u732E\u7ACB\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5148\u751F\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u65E5\u9670\u3084\u6DBC\u3057\u3044\u5834\u6240\u3078\u904B\u3076\u306E\u3092\u624B\u4F1D\u3063\u3066\u3082\u3089\u3046",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5927\u4EBA\u3092\u547C\u3093\u3067\u4F53\u3092\u51B7\u3084\u3057\u3001\u6551\u6025\u8ECA\u3092\u5F85\u3068\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u65E5\u5F53\u305F\u308A\u306E\u3088\u3044\u6821\u5EAD\u306B\u305D\u306E\u307E\u307E\u5BDD\u304B\u305B\u3066\u304A\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F4\u5C04\u65E5\u5149\u3092\u6D74\u3073\u7D9A\u3051\u308B\u3068\u4F53\u6E29\u304C\u3069\u3093\u3069\u3093\u4E0A\u304C\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u610F\u8B58\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u306E\u306B\u6C34\u3092\u3050\u3044\u3050\u3044\u98F2\u307E\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u610F\u8B58\u304C\u306F\u3063\u304D\u308A\u3057\u306A\u3044\u3068\u304D\u306B\u6C34\u3092\u98F2\u307E\u305B\u308B\u3068\u6C17\u7BA1\u306B\u5165\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u71B1\u4E2D\u75C7\u3067\u610F\u8B58\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u3068\u304D\u306F\u3059\u3050119\u756A\uFF01\u5148\u751F\u3084\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u65E5\u9670\u3078\u79FB\u3057\u3001\u9996\u3084\u308F\u304D\u3092\u51B7\u3084\u3057\u306A\u304C\u3089\u5F85\u3068\u3046\u3002"
    },
    {
      id: "med_04",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "bike_crash",
      title: "\u81EA\u8EE2\u8ECA\u3067\u8EE2\u5012\u3057\u3066\u982D\u3092\u6253\u3063\u305F",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u9053\u3067\u81EA\u8EE2\u8ECA\u304C\u8EE2\u5012\u3057\u3001\u4E57\u3063\u3066\u3044\u305F\u4EBA\u304C\u982D\u3092\u62BC\u3055\u3048\u3066\u8D77\u304D\u4E0A\u304C\u308C\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u982D\u3092\u5F37\u304F\u6253\u3063\u3066\u52D5\u3051\u306A\u3044\u3051\u304C\u4EBA\u306F\u3001\u6551\u6025\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u81EA\u8EE2\u8ECA\u3067\u8EE2\u3093\u3067\u982D\u3092\u6253\u3063\u305F\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u9053\u8DEF\u308F\u304D", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F1\u4EBA\u3067\u8D77\u304D\u4E0A\u304C\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u81EA\u8EE2\u8ECA\u306E\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8ECA\u304C\u6765\u306A\u3044\u304B\u5B89\u5168\u3092\u78BA\u304B\u3081\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u52A9\u3051\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u9053\u8DEF\u3067\u306F\u8ECA\u306B\u6C17\u3092\u3064\u3051\u3066\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u898B\u5B88\u308D\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u3051\u304C\u4EBA\u306E\u982D\u3092\u5F37\u304F\u3086\u3059\u3063\u3066\u8D77\u3053\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u982D\u3084\u9996\u3092\u6253\u3063\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u52D5\u304B\u3059\u3068\u60AA\u5316\u3059\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u8ECA\u9053\u306E\u771F\u3093\u4E2D\u306B\u7ACB\u3063\u3066\u624B\u3092\u632F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u304C\u8ECA\u306B\u3072\u304B\u308C\u3066\u3057\u307E\u3046\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u81EA\u8EE2\u8ECA\u306E\u8EE2\u5012\u3067\u982D\u3092\u6253\u3063\u305F\u3068\u304D\u306F119\u756A\uFF01\u81EA\u5206\u3082\u8ECA\u306B\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u3001\u7121\u7406\u306B\u52D5\u304B\u3055\u305A\u5927\u4EBA\u306E\u4EBA\u3068\u4E00\u7DD2\u306B\u898B\u5B88\u308A\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_05",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "playground_fall",
      title: "\u516C\u5712\u306E\u904A\u5177\u304B\u3089\u843D\u3061\u3066\u8155\u304C\u52D5\u304B\u306A\u3044",
      sceneDesc: "\u516C\u5712\u306E\u3059\u3079\u308A\u53F0\u306E\u4E0B\u3067\u5B50\u3069\u3082\u304C\u8EE2\u843D\u3057\u3001\u8155\u3092\u62BC\u3055\u3048\u3066\u6CE3\u3044\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u9AD8\u3044\u5834\u6240\u304B\u3089\u843D\u3061\u3066\u5F37\u3044\u75DB\u307F\u304C\u3042\u308B\u3051\u304C\u4EBA\u306F\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u904A\u5177\u304B\u3089\u843D\u3061\u3066\u8155\u3092\u3051\u304C\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u3059\u3079\u308A\u53F0\u306E\u305D\u3070", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u5B50\u3069\u30821\u4EBA\u3001\u610F\u8B58\u306F\u3042\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u3059\u3079\u308A\u53F0\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8155\u3092\u7121\u7406\u306B\u5F15\u3063\u5F35\u3089\u305A\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3093\u3067\u58F0\u3092\u304B\u3051\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u9AA8\u304C\u6298\u308C\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u3001\u52D5\u304B\u3055\u305A\u5927\u4EBA\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u75DB\u3044\u8155\u3092\u3050\u3044\u3063\u3068\u5F15\u3063\u5F35\u3063\u3066\u6CBB\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9AA8\u6298\u3057\u3066\u3044\u305F\u3089\u3055\u3089\u306B\u3072\u3069\u304F\u306A\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u80CC\u4E2D\u306B\u80CC\u8CA0\u3063\u3066\u5BB6\u307E\u3067\u904B\u3076",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u843D\u3061\u3066\u8EE2\u3076\u3068\u4E8C\u4EBA\u3068\u3082\u3051\u304C\u3092\u3057\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u904A\u5177\u304B\u3089\u306E\u8EE2\u843D\u3067\u8155\u3084\u8DB3\u304C\u52D5\u304B\u306A\u3044\u3068\u304D\u306F\u9AA8\u6298\u306E\u304A\u305D\u308C\u304C\u3042\u308A\u307E\u3059\u3002\u7121\u7406\u306B\u52D5\u304B\u3055\u305A\u5927\u4EBA\u3092\u547C\u3073\u3001119\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_06",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "collapsed_person",
      title: "\u99C5\u524D\u3067\u6025\u306B\u5012\u308C\u305F\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u99C5\u306E\u6539\u672D\u306E\u5916\u3067\u3001\u6B69\u3044\u3066\u3044\u305F\u4EBA\u304C\u6025\u306B\u5012\u308C\u3066\u8FD4\u4E8B\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u610F\u8B58\u304C\u306A\u3044\u30FB\u8FD4\u4E8B\u304C\u306A\u3044\u6025\u75C5\u4EBA\u306F\u4E00\u523B\u3082\u65E9\u304F\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u4EBA\u304C\u6025\u306B\u5012\u308C\u3066\u8FD4\u4E8B\u304C\u306A\u3044", required: true },
        { id: "r2", label: "\u99C5\u306E\u5165\u308A\u53E3\u306E\u5E83\u5834", required: true },
        { id: "r3", label: "\u5012\u308C\u3066\u3044\u308B\u306E\u306F1\u4EBA\u3001\u610F\u8B58\u304C\u306A\u3055\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5207\u7B26\u306E\u8CB7\u3044\u65B9\u3092\u805E\u304F", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u99C5\u54E1\u3055\u3093\u3084\u5468\u308A\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3001AED\u3092\u6301\u3063\u3066\u304D\u3066\u3082\u3089\u3046\u3088\u3046\u983C\u3080",
          verdict: "safe",
          feedback: "\u3059\u3070\u3089\u3057\u3044\uFF01\u99C5\u306B\u306FAED\u304C\u3042\u308B\u3053\u3068\u304C\u591A\u3044\u304B\u3089\u3001\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u3060\u308C\u3082\u547C\u3070\u305A\u306B\u4E00\u4EBA\u3067\u3058\u3063\u3068\u898B\u3066\u3044\u308B\u3060\u3051",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u610F\u8B58\u304C\u306A\u3044\u3068\u304D\u306F1\u52061\u79D2\u304C\u5927\u5207\u3002\u3059\u3050\u5927\u4EBA\u3068119\u756A\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a3",
          label: "\u4EBA\u306E\u8F2A\u306E\u4E2D\u306B\u5165\u3063\u3066\u62BC\u3057\u304F\u3089\u307E\u3093\u3058\u3085\u3046\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u52A9\u3051\u306B\u6765\u308B\u4EBA\u306E\u3058\u3083\u307E\u306B\u306A\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u8FD4\u4E8B\u304C\u306A\u3044\u3068\u304D\u306F\u3059\u3050119\u756A\u3068AED\uFF01\u99C5\u54E1\u3055\u3093\u3084\u5468\u308A\u306E\u5927\u4EBA\u306B\u5927\u304D\u306A\u58F0\u3067\u52A9\u3051\u3092\u6C42\u3081\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_07",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "collapsed_person",
      title: "\u5DDD\u6CBF\u3044\u306E\u968E\u6BB5\u3067\u8EE2\u3093\u3067\u8DB3\u304C\u52D5\u304B\u306A\u3044",
      sceneDesc: "\u5DDD\u8FBA\u306E\u968E\u6BB5\u3067\u8DB3\u3092\u6ED1\u3089\u305B\u305F\u4EBA\u304C\u5EA7\u308A\u8FBC\u307F\u3001\u8DB3\u9996\u304B\u3089\u8840\u304C\u51FA\u3066\u52D5\u3051\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u3051\u304C\u3092\u3057\u3066\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B\u3068\u304D\u306F\u3001\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u968E\u6BB5\u3067\u8EE2\u3093\u3067\u8DB3\u3092\u3051\u304C\u3057\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5DDD\u6CBF\u3044\u306E\u6A4B\u306E\u8FD1\u304F\u306E\u968E\u6BB5", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F1\u4EBA\u3001\u610F\u8B58\u306F\u306F\u3063\u304D\u308A\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5DDD\u306E\u9B5A\u306E\u540D\u524D\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u81EA\u5206\u306F\u5DDD\u306B\u843D\u3061\u306A\u3044\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5DDD\u8FBA\u306E\u968E\u6BB5\u306F\u6ED1\u308A\u3084\u3059\u3044\u304B\u3089\u3001\u81EA\u5206\u3082\u5B89\u5168\u7B2C\u4E00\u3067\u884C\u52D5\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6025\u3044\u3067\u968E\u6BB5\u3092\u99C6\u3051\u4E0B\u308A\u3066\u5F15\u3063\u5F35\u308A\u4E0A\u3052\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u3082\u6ED1\u3063\u3066\u5DDD\u306B\u843D\u3061\u305F\u308A\u3051\u304C\u3092\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5DDD\u306E\u6C34\u3067\u50B7\u53E3\u3092\u6D17\u304A\u3046\u3068\u6C34\u8FBA\u306B\u5F15\u304D\u305A\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5DDD\u306E\u6C34\u306F\u3070\u3044\u83CC\u304C\u3042\u308A\u3001\u6C34\u8FBA\u306F\u8EE2\u843D\u306E\u5371\u967A\u3082\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u5DDD\u6CBF\u3044\u3067\u306E\u3051\u304C\u306F\u4E8C\u6B21\u4E8B\u6545\u306B\u6CE8\u610F\u3002\u81EA\u5206\u304C\u5B89\u5168\u306A\u4F4D\u7F6E\u306B\u3044\u308B\u3053\u3068\u3092\u78BA\u8A8D\u3057\u3066119\u756A\u3057\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u52A9\u3051\u3092\u6C42\u3081\u3088\u3046\u3002"
    },
    {
      id: "med_08",
      category: "medical",
      difficulty: "\u5FDC\u7528",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "choking_person",
      title: "\u306E\u3069\u3092\u8A70\u307E\u3089\u305B\u3066\u82E6\u3057\u305D\u3046\u306A\u4EBA",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u30D9\u30F3\u30C1\u3067\u98DF\u3079\u7269\u3092\u98DF\u3079\u3066\u3044\u305F\u4EBA\u304C\u3001\u306E\u3069\u3092\u62BC\u3055\u3048\u3066\u58F0\u304C\u51FA\u306A\u304F\u306A\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u306E\u3069\u306B\u7269\u304C\u8A70\u307E\u3063\u3066\u606F\u304C\u3067\u304D\u306A\u3044\u306E\u306F\u7DCA\u6025\u4E8B\u614B\uFF01\u3059\u3050\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u306E\u3069\u306B\u98DF\u3079\u7269\u304C\u8A70\u307E\u3063\u3066\u82E6\u3057\u305D\u3046\u306B\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u30D1\u30F3\u5C4B\u3055\u3093\u306E\u524D", required: true },
        { id: "r3", label: "\u58F0\u304C\u51FA\u305A\u3001\u3068\u3066\u3082\u82E6\u3057\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30D1\u30F3\u306E\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u8FD1\u304F\u306E\u5927\u4EBA\u3084\u5E97\u54E1\u3055\u3093\u306B\u300C\u306E\u3069\u304C\u8A70\u307E\u3063\u3066\u3044\u307E\u3059\uFF01\u300D\u3068\u52A9\u3051\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u4E00\u523B\u3092\u4E89\u3046\u304B\u3089\u3001\u3059\u3050\u5927\u4EBA\u306B\u5FDC\u6025\u624B\u5F53\u3068119\u756A\u3092\u983C\u3082\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u69D8\u5B50\u3092\u898B\u3066\u3057\u3070\u3089\u304F\u5F85\u3064",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u606F\u304C\u3067\u304D\u306A\u3044\u72B6\u614B\u306F\u3068\u3066\u3082\u5371\u967A\u3002\u3059\u3050\u306B\u52A9\u3051\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a3",
          label: "\u53E3\u306E\u4E2D\u306B\u6307\u3092\u7121\u7406\u3084\u308A\u5165\u308C\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5965\u306B\u62BC\u3057\u8FBC\u3093\u3067\u3057\u307E\u3063\u305F\u308A\u3001\u6307\u3092\u304B\u307E\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u306E\u3069\u3092\u4E21\u624B\u3067\u62BC\u3055\u3048\u308B\u306E\u306F\u7A92\u606F\u306E\u30B5\u30A4\u30F3\u3002\u3059\u3050119\u756A\u3057\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u80CC\u4E2D\u3092\u305F\u305F\u304F\u306A\u3069\u306E\u5FDC\u6025\u51E6\u7F6E\u3092\u983C\u307F\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_09",
      category: "medical",
      difficulty: "\u5FDC\u7528",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "collapsed_person",
      title: "\u5EAD\u5148\u3067\u30CF\u30C1\u306B\u523A\u3055\u308C\u3066\u3050\u3063\u305F\u308A",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u5EAD\u5148\u3067\u3001\u30CF\u30C1\u306B\u523A\u3055\u308C\u305F\u4EBA\u304C\u9854\u8272\u304C\u60AA\u304F\u306A\u308A\u3050\u3063\u305F\u308A\u5EA7\u308A\u8FBC\u3093\u3067\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u30CF\u30C1\u306B\u523A\u3055\u308C\u3066\u3050\u3063\u305F\u308A\u30FB\u9854\u8272\u304C\u60AA\u3044\u3068\u304D\u306F\u91CD\u3044\u30A2\u30EC\u30EB\u30AE\u30FC\u306E\u5371\u967A\uFF01\u3059\u3050\u300C119\u756A\u300D\u3060\u3088\u3002",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u30CF\u30C1\u306B\u523A\u3055\u308C\u3066\u9854\u8272\u304C\u60AA\u304F\u3050\u3063\u305F\u308A\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u6771\u5074\u306E\u5BB6\u306E\u524D", required: true },
        { id: "r3", label: "\u610F\u8B58\u304C\u5F31\u304F\u306A\u308A\u304B\u3051\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5EAD\u306E\u82B1\u306E\u540D\u524D\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u30CF\u30C1\u304C\u8FD1\u304F\u306B\u3044\u306A\u3044\u304B\u6C17\u3092\u3064\u3051\u3001\u5B89\u5168\u306A\u8DDD\u96E2\u304B\u3089\u5927\u4EBA\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u81EA\u5206\u3082\u523A\u3055\u308C\u306A\u3044\u3088\u3046\u306B\u6C17\u3092\u3064\u3051\u3066\u3001\u3059\u3050\u5927\u4EBA\u3068\u6551\u6025\u8ECA\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u30CF\u30C1\u3092\u624B\u3067\u8FFD\u3044\u6255\u304A\u3046\u3068\u66B4\u308C\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30CF\u30C1\u3092\u523A\u6FC0\u3059\u308B\u3068\u81EA\u5206\u3082\u523A\u3055\u308C\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5C11\u3057\u4F11\u3081\u3070\u6CBB\u308B\u3068\u601D\u3063\u3066\u5E30\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30CF\u30C1\u6BD2\u306E\u30A2\u30EC\u30EB\u30AE\u30FC\u306F\u6025\u306B\u91CD\u304F\u306A\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u30CF\u30C1\u306B\u523A\u3055\u308C\u3066\u9854\u8272\u304C\u60AA\u3044\u30FB\u606F\u82E6\u3057\u3044\u30FB\u3050\u3063\u305F\u308A\u3057\u3066\u3044\u308B\u3068\u304D\u306F\u3059\u3050119\u756A\uFF01\u30CF\u30C1\u3092\u523A\u6FC0\u305B\u305A\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\u3002"
    },
    {
      id: "med_10",
      category: "medical",
      difficulty: "\u5FDC\u7528",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "collapsed_person",
      title: "\u99C5\u524D\u3067\u3051\u3044\u308C\u3093\u3092\u8D77\u3053\u3057\u3066\u5012\u308C\u305F",
      sceneDesc: "\u99C5\u306E\u30ED\u30FC\u30BF\u30EA\u30FC\u308F\u304D\u3067\u3001\u4EBA\u304C\u5012\u308C\u3066\u4F53\u304C\u30AC\u30BF\u30AC\u30BF\u9707\u3048\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u6025\u306B\u5012\u308C\u3066\u3051\u3044\u308C\u3093\u3057\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u6551\u6025\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u4EBA\u304C\u5012\u308C\u3066\u3051\u3044\u308C\u3093\u3092\u8D77\u3053\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u30ED\u30FC\u30BF\u30EA\u30FC\u306E\u6B69\u9053", required: true },
        { id: "r3", label: "\u5012\u308C\u3066\u3044\u308B\u306E\u306F1\u4EBA\u3001\u8FD4\u4E8B\u304C\u3067\u304D\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30D0\u30B9\u306E\u884C\u304D\u5148\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5468\u308A\u306E\u5371\u306A\u3044\u7269\u304B\u3089\u96E2\u3057\u3001\u3059\u3050\u99C5\u54E1\u3055\u3093\u3084\u5927\u4EBA\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u982D\u3092\u3076\u3064\u3051\u306A\u3044\u3088\u3046\u306B\u5468\u308A\u3092\u78BA\u8A8D\u3057\u3066\u3001\u3059\u3050\u5927\u4EBA\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u4F53\u3092\u529B\u3044\u3063\u3071\u3044\u62BC\u3055\u3048\u3064\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7121\u7406\u306B\u62BC\u3055\u3048\u3064\u3051\u308B\u3068\u304B\u3048\u3063\u3066\u3051\u304C\u3092\u3055\u305B\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u53E3\u306E\u4E2D\u306B\u30BF\u30AA\u30EB\u3084\u6307\u3092\u5165\u308C\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u606F\u304C\u3067\u304D\u306A\u304F\u306A\u3063\u305F\u308A\u6307\u3092\u304B\u307E\u308C\u308B\u306E\u3067\u7D76\u5BFE\u306B\u3060\u3081\u3060\u3088\u3002"
        }
      ],
      explanation: "\u3051\u3044\u308C\u3093\u3057\u3066\u3044\u308B\u4EBA\u3092\u898B\u305F\u3089\u3001\u62BC\u3055\u3048\u3064\u3051\u305F\u308A\u53E3\u306B\u7269\u3092\u5165\u308C\u305A\u3001\u5468\u308A\u306E\u5B89\u5168\u3092\u78BA\u304B\u3081\u3066\u5927\u4EBA\u3092\u547C\u3073119\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_11",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "bench_slump",
      subtle: true,
      title: "\u99C5\u306E\u30D9\u30F3\u30C1\u3067\u9854\u8272\u304C\u771F\u3063\u767D\u306B\u306A\u308A\u3046\u305A\u304F\u307E\u308B\u4EBA",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u99C5\u306E\u30D9\u30F3\u30C1\u3067\u5EA7\u3063\u3066\u3044\u308B\u4EBA\u304C\u9854\u9762\u84BC\u767D\u3067\u51B7\u3084\u6C57\u3092\u304B\u304D\u3001\u304A\u8179\u3092\u62BC\u3055\u3048\u3066\u5C0F\u3055\u304F\u3046\u3081\u3044\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u305F\u3060\u4F11\u3093\u3067\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u9854\u8272\u304C\u771F\u3063\u767D\u3067\u3068\u3066\u3082\u82E6\u3057\u305D\u3046\u306A\u6025\u75C5\u4EBA\uFF01\u3059\u3050\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\u3002",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u30D9\u30F3\u30C1\u3067\u9854\u8272\u304C\u771F\u3063\u767D\u306B\u306A\u308A\u3046\u305A\u304F\u307E\u3063\u3066\u82E6\u3057\u305D\u3046\u306A\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u6539\u672D\u306E\u8FD1\u304F\u306E\u30D9\u30F3\u30C1", required: true },
        { id: "r3", label: "1\u4EBA\u3067\u52D5\u3051\u305A\u51B7\u3084\u6C57\u3092\u304B\u3044\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u99C5\u306E\u6642\u8A08\u306E\u91DD\u306E\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u99C5\u54E1\u3055\u3093\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u305D\u3070\u3067\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u9854\u8272\u304C\u60AA\u304F\u52D5\u3051\u306A\u3044\u6025\u75C5\u4EBA\u306F\u3001\u3059\u3050\u99C5\u54E1\u3055\u3093\u3068\u6551\u6025\u8ECA\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u4F11\u3093\u3067\u3044\u308B\u3060\u3051\u3060\u3068\u601D\u3063\u3066\u58F0\u3092\u304B\u3051\u305A\u5E30\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9854\u8272\u304C\u771F\u3063\u767D\u3067\u3046\u305A\u304F\u307E\u3063\u3066\u3044\u308B\u306E\u306F\u91CD\u3044\u6025\u75C5\u306E\u30B5\u30A4\u30F3\u304B\u3082\u3057\u308C\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u80CC\u4E2D\u3092\u5F37\u304F\u305F\u305F\u3044\u3066\u5143\u6C17\u3092\u51FA\u3055\u305B\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5177\u5408\u306E\u60AA\u3044\u4EBA\u306E\u4F53\u3092\u5F37\u304F\u305F\u305F\u304F\u3068\u60AA\u5316\u3059\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u30D9\u30F3\u30C1\u306B\u5EA7\u3063\u3066\u3044\u3066\u3082\u3001\u9854\u8272\u304C\u771F\u3063\u767D\u30FB\u51B7\u3084\u6C57\u30FB\u3046\u3081\u304D\u58F0\u304C\u3042\u308C\u3070\u6025\u75C5\u306E\u30B5\u30A4\u30F3\u3002\u3059\u3050\u99C5\u54E1\u3055\u3093\u3084\u5927\u4EBA\u3092\u547C\u3093\u3067119\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_12",
      category: "medical",
      difficulty: "\u5FDC\u7528",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "allergy_reaction",
      title: "\u5B66\u6821\u306E\u6607\u964D\u53E3\u3067\u6025\u306B\u606F\u82E6\u3057\u3055\u3068\u3058\u3093\u307E\u3057\u3093\u304C\u51FA\u305F",
      sceneDesc: "\u5B66\u6821\u306E\u6607\u964D\u53E3\u3067\u304A\u3084\u3064\u3092\u98DF\u3079\u305F\u3070\u304B\u308A\u306E\u5B50\u3069\u3082\u304C\u3001\u6025\u306B\u9854\u304C\u8D64\u304F\u306A\u3063\u3066\u606F\u304C\u82E6\u3057\u305D\u3046\u306B\u3057\u3083\u304C\u307F\u8FBC\u3093\u3067\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u6025\u306A\u606F\u82E6\u3057\u3055\u3084\u91CD\u3044\u30A2\u30EC\u30EB\u30AE\u30FC\u75C7\u72B6\u306F\u547D\u306B\u95A2\u308F\u308B\u6551\u6025\uFF01\u3059\u3050\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u6025\u306B\u9854\u304C\u8D64\u304F\u306A\u308A\u606F\u304C\u82E6\u3057\u305D\u3046\u306B\u3057\u3083\u304C\u307F\u8FBC\u3093\u3067\u3044\u308B\u5B50\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u6607\u964D\u53E3", required: true },
        { id: "r3", label: "\u30A2\u30EC\u30EB\u30AE\u30FC\u53CD\u5FDC\u304B\u3082\u3057\u308C\u306A\u3044\u3001\u606F\u304C\u82E6\u3057\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30AF\u30E9\u30B9\u306E\u4EBA\u6570\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u4FDD\u5065\u5BA4\u306E\u5148\u751F\u3084\u8077\u54E1\u5BA4\u306E\u5927\u4EBA\u3092\u5927\u58F0\u3067\u547C\u3073\u3001\u305D\u306E\u5B50\u304B\u3089\u96E2\u308C\u306A\u3044\u5927\u4EBA\u306B\u8A17\u3059",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u91CD\u3044\u30A2\u30EC\u30EB\u30AE\u30FC\u306F\u6642\u9593\u304C\u5927\u5207\u3002\u3059\u3050\u5148\u751F\u306B\u77E5\u3089\u305B\u3066119\u756A\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u5C11\u3057\u4F11\u3081\u3070\u6CBB\u308B\u304B\u3089\u3068\u6559\u5BA4\u307E\u3067\u4E00\u4EBA\u3067\u6B69\u304B\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u6B69\u304B\u305B\u305F\u308A\u76EE\u3092\u96E2\u3059\u3068\u5012\u308C\u3066\u3057\u307E\u3046\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u81EA\u5206\u306E\u304A\u3084\u3064\u3084\u98F2\u307F\u7269\u3092\u4EE3\u308F\u308A\u306B\u98DF\u3079\u3055\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u606F\u304C\u82E6\u3057\u3044\u3068\u304D\u306B\u98F2\u98DF\u3055\u305B\u308B\u3068\u3055\u3089\u306B\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u98DF\u3079\u7269\u306E\u3042\u3068\u306A\u3069\u306B\u6025\u306B\u606F\u82E6\u3057\u304F\u306A\u308B\u306E\u306F\u91CD\u3044\u30A2\u30EC\u30EB\u30AE\u30FC\uFF08\u30A2\u30CA\u30D5\u30A3\u30E9\u30AD\u30B7\u30FC\uFF09\u306E\u5371\u967A\u304C\u3042\u308A\u307E\u3059\u3002\u3059\u3050\u5148\u751F\u3068119\u756A\u3078\uFF01"
    },
    {
      id: "med_13",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "ladder_fall",
      title: "\u5EAD\u306E\u811A\u7ACB\u304B\u3089\u843D\u3061\u3066\u8170\u3092\u62BC\u3055\u3048\u3066\u52D5\u3051\u306A\u3044",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u5EAD\u5148\u3067\u3001\u6728\u306E\u679D\u3092\u5207\u3063\u3066\u3044\u305F\u4EBA\u304C\u9AD8\u3044\u811A\u7ACB\u304B\u3089\u843D\u3061\u3066\u3057\u307E\u3044\u3001\u8170\u3092\u62BC\u3055\u3048\u3066\u8D77\u304D\u4E0A\u304C\u308C\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u9AD8\u3044\u3068\u3053\u308D\u304B\u3089\u843D\u3061\u3066\u8170\u3084\u80CC\u4E2D\u304C\u75DB\u304F\u3066\u52D5\u3051\u306A\u3044\u3068\u304D\u306F\u3001\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u811A\u7ACB\u304B\u3089\u843D\u3061\u3066\u8170\u3092\u62BC\u3055\u3048\u3066\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u5357\u897F\u306E\u5BB6\u306E\u5EAD\u5148", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F1\u4EBA\u3001\u610F\u8B58\u306F\u3042\u308B\u304C\u52D5\u3051\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5EAD\u306E\u6728\u306E\u9AD8\u3055\u3092\u5F53\u3066\u305A\u3063\u307D\u3046\u3067\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7121\u7406\u306B\u8D77\u3053\u3055\u305A\u3001\u8FD1\u304F\u306E\u5BB6\u306E\u5927\u4EBA\u3092\u547C\u3093\u3067\u6551\u6025\u8ECA\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u8170\u3084\u80CC\u4E2D\u3092\u6253\u3063\u305F\u3068\u304D\u306F\u52D5\u304B\u3055\u305A\u306B\u6551\u6025\u968A\u3092\u5F85\u3064\u306E\u304C\u3044\u3061\u3070\u3093\u5B89\u5168\u3060\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u4E21\u8155\u3092\u5F15\u3063\u5F35\u3063\u3066\u5BB6\u306E\u4E2D\u307E\u3067\u904B\u307C\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u80CC\u9AA8\u3084\u8170\u3092\u3051\u304C\u3057\u3066\u3044\u308B\u3068\u304D\u306B\u52D5\u304B\u3059\u3068\u75C7\u72B6\u304C\u91CD\u304F\u306A\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5012\u308C\u305F\u811A\u7ACB\u306B\u767B\u3063\u3066\u679D\u5207\u308A\u3092\u4EE3\u308F\u308A\u306B\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u3082\u843D\u3061\u3066\u3051\u304C\u3092\u3057\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u9AD8\u3044\u5834\u6240\u304B\u3089\u306E\u8EE2\u843D\u3067\u8170\u3084\u80CC\u4E2D\u304C\u75DB\u3044\u3068\u304D\u306F\u3001\u52D5\u304B\u3055\u305A\u306B\u3059\u3050119\u756A\uFF01\u8FD1\u304F\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u6551\u6025\u968A\u3092\u5F85\u3061\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "med_14",
      category: "medical",
      difficulty: "\u5FDC\u7528",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "collapsed_person",
      subtle: true,
      title: "\u6691\u3044\u65E5\u306E\u7802\u5834\u308F\u304D\u3067\u3050\u3063\u305F\u308A\u3057\u3066\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u65E5\u5F53\u305F\u308A\u306E\u5F37\u3044\u516C\u5712\u306E\u7802\u5834\u308F\u304D\u3067\u3001\u5B50\u3069\u3082\u304C\u3050\u3063\u305F\u308A\u5EA7\u308A\u8FBC\u3093\u3067\u9854\u304C\u771F\u3063\u8D64\u306B\u306A\u308A\u3001\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u6691\u3044\u65E5\u306B\u3050\u3063\u305F\u308A\u3057\u3066\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u306E\u306F\u91CD\u3044\u71B1\u4E2D\u75C7\uFF01\u3059\u3050\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u6691\u3055\u3067\u3050\u3063\u305F\u308A\u3057\u3066\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u5B50\u3069\u3082\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u7802\u5834\u306E\u305D\u3070", required: true },
        { id: "r3", label: "\u9854\u304C\u771F\u3063\u8D64\u3067\u81EA\u5206\u3067\u6C34\u5206\u3092\u3068\u308C\u306A\u3055\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u7802\u5834\u306E\u30B9\u30B3\u30C3\u30D7\u306E\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u65E5\u9670\u3078\u79FB\u3057\u3066\u4F53\u3092\u51B7\u3084\u3059\u306E\u3092\u624B\u4F1D\u3063\u3066\u3082\u3089\u3046",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u71B1\u4E2D\u75C7\u306F\u65E9\u304F\u4F53\u3092\u51B7\u3084\u3059\u3053\u3068\u3068119\u756A\u304C\u547D\u3092\u6551\u3046\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u65E5\u5411\u306B\u305D\u306E\u307E\u307E\u5EA7\u3089\u305B\u3066\u69D8\u5B50\u3092\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u65E5\u5DEE\u3057\u3092\u6D74\u3073\u7D9A\u3051\u308B\u3068\u3069\u3093\u3069\u3093\u5371\u967A\u306A\u72B6\u614B\u306B\u306A\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u5B50\u306E\u53E3\u306B\u7121\u7406\u3084\u308A\u6C34\u3092\u6D41\u3057\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u610F\u8B58\u304C\u306F\u3063\u304D\u308A\u3057\u306A\u3044\u3068\u304D\u306B\u7121\u7406\u306B\u98F2\u307E\u305B\u308B\u3068\u3080\u305B\u3066\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u6691\u3044\u65E5\u306B\u300C\u3050\u3063\u305F\u308A\u30FB\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A\u30FB\u81EA\u5206\u3067\u6C34\u3092\u98F2\u3081\u306A\u3044\u300D\u306F\u91CD\u3044\u71B1\u4E2D\u75C7\u306E\u30B5\u30A4\u30F3\u3002\u3059\u3050119\u756A\u3057\u3066\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u65E5\u9670\u3067\u51B7\u3084\u305D\u3046\u3002"
    },
    {
      id: "med_15",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "bleeding_glass",
      title: "\u5272\u308C\u305F\u30D3\u30F3\u3067\u8DB3\u3092\u6DF1\u304F\u5207\u3063\u3066\u8840\u304C\u6B62\u307E\u3089\u306A\u3044",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u901A\u8DEF\u3067\u843D\u3068\u3057\u305F\u30D3\u30F3\u304C\u5272\u308C\u3001\u8EE2\u3093\u3060\u4EBA\u304C\u8DB3\u3092\u6DF1\u304F\u5207\u3063\u3066\u305F\u304F\u3055\u3093\u306E\u8840\u304C\u51FA\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u6DF1\u3044\u5207\u308A\u50B7\u3067\u8840\u304C\u305F\u304F\u3055\u3093\u51FA\u3066\u6B62\u307E\u3089\u306A\u3044\u3068\u304D\u306F\u3001\u3059\u3050\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u5272\u308C\u305F\u30AC\u30E9\u30B9\u3067\u8DB3\u3092\u6DF1\u304F\u5207\u3063\u3066\u8840\u304C\u6B62\u307E\u3089\u306A\u3044\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u901A\u8DEF\u306E\u771F\u3093\u4E2D\u3042\u305F\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F1\u4EBA\u3001\u610F\u8B58\u306F\u3042\u308B\u304C\u51FA\u8840\u304C\u591A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5272\u308C\u305F\u30D3\u30F3\u306E\u98F2\u307F\u7269\u306E\u5473\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5272\u308C\u305F\u30AC\u30E9\u30B9\u3092\u8E0F\u307E\u306A\u3044\u3088\u3046\u306B\u6C17\u3092\u3064\u3051\u3001\u304A\u5E97\u306E\u4EBA\u3084\u5927\u4EBA\u3092\u3059\u3050\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u30AC\u30E9\u30B9\u7247\u3067\u81EA\u5206\u3082\u3051\u304C\u3092\u3057\u306A\u3044\u3088\u3046\u306B\u3057\u3066\u3001\u5927\u4EBA\u306B\u6B62\u8840\u3068119\u756A\u3092\u983C\u3082\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u7D20\u624B\u3067\u5272\u308C\u305F\u30AC\u30E9\u30B9\u3092\u62FE\u3044\u96C6\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u306E\u624B\u3082\u6DF1\u304F\u5207\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3051\u304C\u4EBA\u306E\u8840\u3092\u7D20\u624B\u3067\u76F4\u63A5\u3055\u308F\u3063\u3066\u62ED\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6E05\u6F54\u306A\u30AC\u30FC\u30BC\u3084\u30D3\u30CB\u30FC\u30EB\u888B\u3092\u4F7F\u3063\u3066\u5927\u4EBA\u304C\u624B\u5F53\u3066\u3059\u308B\u306E\u304C\u5B89\u5168\u3060\u3088\u3002"
        }
      ],
      explanation: "\u51FA\u8840\u304C\u591A\u3044\u6DF1\u3044\u50B7\u306F\u3059\u3050119\u756A\uFF01\u5272\u308C\u305F\u30AC\u30E9\u30B9\u306B\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3093\u3067\u6E05\u6F54\u306A\u5E03\u3067\u62BC\u3055\u3048\u3066\u3082\u3089\u3044\u307E\u3057\u3087\u3046\u3002"
    }
  ];

  // src/data/scenariosTrafficCrime.ts
  var TRAFFIC_SCENARIOS = [
    {
      id: "traf_01",
      category: "traffic",
      difficulty: "\u57FA\u672C",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "car_crash",
      title: "\u4EA4\u5DEE\u70B9\u3067\u8ECA\u540C\u58EB\u304C\u3076\u3064\u304B\u3063\u305F",
      sceneDesc: "\u4EA4\u5DEE\u70B9\u306E\u771F\u3093\u4E2D\u3067\u8ECA\u540C\u58EB\u304C\u885D\u7A81\u3057\u3001\u904B\u8EE2\u624B\u304C\u75DB\u305D\u3046\u306B\u3057\u3066\u52D5\u3051\u307E\u305B\u3093\uFF01",
      correctNumber: "119",
      numberHint: "\u4EA4\u901A\u4E8B\u6545\u3067\u3082\u300C\u3051\u304C\u4EBA\u304C\u3044\u308B\u300D\u3068\u304D\u306F\u3001\u547D\u3092\u52A9\u3051\u308B\u6551\u6025\u306E\u300C119\u756A\u300D\u3092\u6700\u512A\u5148\u3057\u3088\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u540C\u58EB\u304C\u3076\u3064\u304B\u308B\u4EA4\u901A\u4E8B\u6545\u304C\u8D77\u304D\u305F", required: true },
        { id: "r2", label: "\u8857\u306E\u771F\u3093\u4E2D\u306E\u5927\u304D\u306A\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u904B\u8EE2\u624B\u304C\u3051\u304C\u3092\u3057\u3066\u52D5\u3051\u306A\u3055\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u8ECA\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u3066\u96FB\u8A71\u3092\u5207\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6B69\u9053\u306E\u5B89\u5168\u306A\u5834\u6240\u306B\u3068\u3069\u307E\u308A\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u8ECA\u9053\u306B\u51FA\u308B\u3068\u307B\u304B\u306E\u8ECA\u306B\u3072\u304B\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u304B\u3089\u6B69\u9053\u306B\u3044\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u98DB\u3073\u51FA\u3057\u3066\u8ECA\u306E\u30C9\u30A2\u3092\u958B\u3051\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u307B\u304B\u306E\u8ECA\u304C\u8D70\u3063\u3066\u304F\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u8ECA\u9053\u306B\u51FA\u306A\u3044\u3067\uFF01"
        },
        {
          id: "a3",
          label: "\u6A2A\u65AD\u6B69\u9053\u306E\u771F\u3093\u4E2D\u3067\u7ACB\u3061\u6B62\u307E\u3063\u3066\u898B\u7269\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4E8C\u6B21\u4E8B\u6545\u306B\u5DFB\u304D\u8FBC\u307E\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u3051\u304C\u4EBA\u304C\u3044\u308B\u4EA4\u901A\u4E8B\u6545\u306F\u307E\u305A119\u756A\uFF08\u8B66\u5BDF\u306E110\u756A\u3082\u5FC5\u8981\u3067\u3059\u304C\u4EBA\u547D\u304C\u6700\u512A\u5148\uFF09\u3002\u8ECA\u9053\u306B\u51FA\u305A\u3001\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_02",
      category: "traffic",
      difficulty: "\u57FA\u672C",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "car_bike_crash",
      title: "\u6A2A\u65AD\u6B69\u9053\u3067\u8ECA\u3068\u81EA\u8EE2\u8ECA\u304C\u63A5\u89E6",
      sceneDesc: "\u4EA4\u5DEE\u70B9\u306E\u6A2A\u65AD\u6B69\u9053\u3067\u8ECA\u3068\u81EA\u8EE2\u8ECA\u304C\u3076\u3064\u304B\u308A\u3001\u81EA\u8EE2\u8ECA\u306E\u4EBA\u304C\u5012\u308C\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u4EBA\u304C\u5012\u308C\u3066\u3051\u304C\u3092\u3057\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u3059\u3050\u6551\u6025\u8ECA\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u3068\u81EA\u8EE2\u8ECA\u304C\u3076\u3064\u304B\u3063\u305F", required: true },
        { id: "r2", label: "\u5927\u304D\u306A\u4EA4\u5DEE\u70B9\u306E\u6A2A\u65AD\u6B69\u9053", required: true },
        { id: "r3", label: "\u81EA\u8EE2\u8ECA\u306E\u4EBA\u304C\u5012\u308C\u3066\u52D5\u3051\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5834\u6240\u304C\u3088\u304F\u5206\u304B\u3089\u306A\u3044\u3068\u7B54\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u52A9\u3051\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u81EA\u5206\u304C\u4E8B\u6545\u306B\u5DFB\u304D\u8FBC\u307E\u308C\u306A\u3044\u3088\u3046\u306B\u6B69\u9053\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u4E00\u4EBA\u3067\u5012\u308C\u305F\u81EA\u8EE2\u8ECA\u3092\u8ECA\u9053\u304B\u3089\u5F15\u304D\u305A\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8D70\u3063\u3066\u304F\u308B\u8ECA\u304B\u3089\u898B\u3048\u306B\u304F\u304F\u3066\u3068\u3066\u3082\u5371\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u4E8B\u6545\u306E\u3059\u3050\u6A2A\u3092\u3059\u308A\u629C\u3051\u3066\u6A2A\u65AD\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6DF7\u4E71\u3057\u305F\u8ECA\u304C\u6025\u306B\u52D5\u304F\u3053\u3068\u3082\u3042\u308B\u304B\u3089\u8FD1\u3065\u304B\u306A\u3044\u3067\u3002"
        }
      ],
      explanation: "\u6A2A\u65AD\u6B69\u9053\u3067\u306E\u4E8B\u6545\u3067\u4EBA\u304C\u5012\u308C\u3066\u3044\u305F\u3089\u3059\u3050119\u756A\uFF01\u8ECA\u9053\u306B\u306F\u51FA\u305A\u3001\u6B69\u9053\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_03",
      category: "traffic",
      difficulty: "\u57FA\u672C",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "bike_crash",
      title: "\u5546\u5E97\u8857\u306E\u89D2\u3067\u30D0\u30A4\u30AF\u304C\u8EE2\u5012",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u5165\u308A\u53E3\u306E\u89D2\u3067\u30D0\u30A4\u30AF\u304C\u8EE2\u5012\u3057\u3001\u904B\u8EE2\u624B\u304C\u8DB3\u3092\u62BC\u3055\u3048\u3066\u52D5\u3051\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u3051\u304C\u3092\u3057\u3066\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B\u4E8B\u6545\u306F\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u30D0\u30A4\u30AF\u304C\u8EE2\u5012\u3057\u3066\u3051\u304C\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u5165\u308A\u53E3\u306E\u89D2", required: true },
        { id: "r3", label: "\u904B\u8EE2\u624B1\u4EBA\u304C\u8DB3\u3092\u62BC\u3055\u3048\u3066\u52D5\u3051\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u304A\u5E97\u306E\u770B\u677F\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u6B69\u9053\u306B\u4E0B\u304C\u308A\u3001\u304A\u5E97\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u30AC\u30BD\u30EA\u30F3\u304C\u6F0F\u308C\u308B\u3053\u3068\u3082\u3042\u308B\u304B\u3089\u8FD1\u3065\u304D\u3059\u304E\u305A\u5927\u4EBA\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u91CD\u3044\u30D0\u30A4\u30AF\u3092\u4E00\u4EBA\u3067\u8D77\u3053\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30D0\u30A4\u30AF\u306F\u91CD\u304F\u30DE\u30D5\u30E9\u30FC\u3082\u71B1\u3044\u306E\u3067\u3084\u3051\u3069\u3084\u3051\u304C\u3092\u3059\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u904B\u8EE2\u624B\u306E\u30D8\u30EB\u30E1\u30C3\u30C8\u3092\u7121\u7406\u3084\u308A\u8131\u304C\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9996\u3092\u3051\u304C\u3057\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u7121\u7406\u306B\u5916\u3055\u306A\u3044\u3067\uFF01"
        }
      ],
      explanation: "\u8EE2\u5012\u3057\u305F\u30D0\u30A4\u30AF\u306F\u30DE\u30D5\u30E9\u30FC\u304C\u71B1\u304F\u3001\u71C3\u6599\u304C\u6F0F\u308C\u308B\u5371\u967A\u3082\u3042\u308A\u307E\u3059\u3002\u89E6\u308C\u305A\u306B119\u756A\u3057\u3001\u5468\u308A\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_04",
      category: "traffic",
      difficulty: "\u6A19\u6E96",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "car_wall_crash",
      title: "\u6A4B\u306E\u4E0A\u3067\u8ECA\u304C\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u306B\u885D\u7A81",
      sceneDesc: "\u5DDD\u306B\u304B\u304B\u308B\u6A4B\u306E\u4E0A\u3067\u8ECA\u304C\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u306B\u3076\u3064\u304B\u308A\u3001\u30DC\u30F3\u30CD\u30C3\u30C8\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u8ECA\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u3066\u3051\u304C\u4EBA\u3084\u706B\u707D\u306E\u304A\u305D\u308C\u304C\u3042\u308B\u3068\u304D\u306F\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u304C\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u306B\u3076\u3064\u304B\u308A\u7159\u304C\u51FA\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5DDD\u306B\u304B\u304B\u308B\u6A4B\u306E\u4E0A", required: true },
        { id: "r3", label: "\u904B\u8EE2\u624B\u304C\u8ECA\u5185\u306B\u6B8B\u3063\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5DDD\u306E\u6DF1\u3055\u3092\u4E88\u60F3\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6A4B\u306E\u305F\u3082\u3068\u306E\u5B89\u5168\u306A\u6B69\u9053\u3078\u96E2\u308C\u3001\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u8ECA\u304C\u71C3\u3048\u51FA\u3059\u5371\u967A\u3082\u3042\u308B\u304B\u3089\u3001\u3057\u3063\u304B\u308A\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u7159\u304C\u51FA\u3066\u3044\u308B\u8ECA\u306E\u30DC\u30F3\u30CD\u30C3\u30C8\u3092\u958B\u3051\u3066\u307F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9AD8\u6E29\u306E\u84B8\u6C17\u3084\u708E\u304C\u5674\u304D\u51FA\u3057\u3066\u5927\u3084\u3051\u3069\u3092\u3059\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6A4B\u306E\u8ECA\u9053\u306B\u51FA\u3066\u5F8C\u308D\u306E\u8ECA\u3092\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6A4B\u306E\u4E0A\u306F\u9003\u3052\u5834\u304C\u5C11\u306A\u304F\u3066\u8ECA\u306B\u3072\u304B\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u4E8B\u6545\u8ECA\u4E21\u304B\u3089\u7159\u304C\u51FA\u3066\u3044\u308B\u3068\u304D\u306F\u8ECA\u4E21\u706B\u707D\u306E\u5371\u967A\u304C\u3042\u308A\u307E\u3059\u3002\u8FD1\u3065\u304B\u305A119\u756A\u3057\u3001\u6A4B\u304B\u3089\u96E2\u308C\u305F\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3088\u3046\u3002"
    },
    {
      id: "traf_05",
      category: "traffic",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "car_crash",
      title: "\u99C5\u524D\u30ED\u30FC\u30BF\u30EA\u30FC\u3067\u8ECA\u3068\u6B69\u884C\u8005\u304C\u63A5\u89E6",
      sceneDesc: "\u99C5\u524D\u306E\u30ED\u30FC\u30BF\u30EA\u30FC\u3067\u8ECA\u3068\u6B69\u884C\u8005\u304C\u63A5\u89E6\u3057\u3001\u6B69\u884C\u8005\u304C\u5730\u9762\u306B\u5EA7\u308A\u8FBC\u3093\u3067\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u6B69\u884C\u8005\u304C\u3051\u304C\u3092\u3057\u3066\u3044\u308B\u4E8B\u6545\u306F\u3001\u307E\u305A\u6551\u6025\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u3068\u6B69\u884C\u8005\u304C\u3076\u3064\u304B\u308B\u4E8B\u6545", required: true },
        { id: "r2", label: "\u99C5\u306E\u524D\u306E\u30ED\u30FC\u30BF\u30EA\u30FC", required: true },
        { id: "r3", label: "\u6B69\u884C\u8005\u304C\u5EA7\u308A\u8FBC\u3093\u3067\u75DB\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30ED\u30FC\u30BF\u30EA\u30FC\u306E\u30D0\u30B9\u505C\u306E\u540D\u524D\u306F\u8A00\u308F\u306A\u3044", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6B69\u9053\u304B\u3089\u99C5\u54E1\u3055\u3093\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u30ED\u30FC\u30BF\u30EA\u30FC\u306F\u30D0\u30B9\u3084\u30BF\u30AF\u30B7\u30FC\u3082\u591A\u3044\u304B\u3089\u6B69\u9053\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u5165\u3063\u3066\u4E8B\u6545\u73FE\u5834\u306E\u771F\u3093\u4E2D\u3067\u58F0\u3092\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5F8C\u308D\u304B\u3089\u6765\u308B\u30D0\u30B9\u3084\u8ECA\u306B\u6C17\u3065\u304B\u308C\u305A\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u300C\u5927\u4E08\u592B\uFF1F\u300D\u3068\u805E\u3044\u3066\u3059\u3050\u7ACB\u3061\u4E0A\u304C\u3089\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5F37\u3044\u885D\u6483\u3092\u53D7\u3051\u305F\u3042\u3068\u306F\u7121\u7406\u306B\u52D5\u304B\u3055\u306A\u3044\u65B9\u304C\u3044\u3044\u3088\u3002"
        }
      ],
      explanation: "\u99C5\u524D\u30ED\u30FC\u30BF\u30EA\u30FC\u306F\u8ECA\u304C\u591A\u3044\u5834\u6240\u3067\u3059\u3002\u6B69\u9053\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089119\u756A\u3057\u3001\u99C5\u54E1\u3055\u3093\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_06",
      category: "traffic",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "bike_crash",
      title: "\u4F4F\u5B85\u8857\u306E\u89D2\u3067\u81EA\u8EE2\u8ECA\u540C\u58EB\u304C\u6FC0\u7A81",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u898B\u901A\u3057\u306E\u60AA\u3044\u89D2\u3067\u81EA\u8EE2\u8ECA\u540C\u58EB\u304C\u3076\u3064\u304B\u308A\u30011\u4EBA\u304C\u982D\u3092\u6253\u3063\u3066\u52D5\u3051\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u982D\u3092\u6253\u3063\u3066\u52D5\u3051\u306A\u3044\u3051\u304C\u4EBA\u304C\u3044\u308B\u3068\u304D\u306F\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u81EA\u8EE2\u8ECA\u540C\u58EB\u304C\u3076\u3064\u304B\u3063\u3066\u3051\u304C\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u89D2\u306E\u9053\u8DEF", required: true },
        { id: "r3", label: "1\u4EBA\u304C\u982D\u3092\u6253\u3063\u3066\u8D77\u304D\u4E0A\u304C\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u8FD1\u6240\u306E\u72AC\u306E\u540D\u524D\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8ECA\u304C\u6765\u306A\u3044\u304B\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u3001\u8FD1\u304F\u306E\u5BB6\u306E\u5927\u4EBA\u306B\u52A9\u3051\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u898B\u901A\u3057\u306E\u60AA\u3044\u89D2\u306F\u8ECA\u306B\u6CE8\u610F\u3057\u3066\u3001\u5927\u4EBA\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u982D\u3092\u6253\u3063\u305F\u4EBA\u3092\u7121\u7406\u306B\u7ACB\u305F\u305B\u3066\u6B69\u304B\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u982D\u3092\u6253\u3063\u305F\u3068\u304D\u306F\u52D5\u304B\u3055\u305A\u306B\u6551\u6025\u968A\u3092\u5F85\u3064\u306E\u304C\u5B89\u5168\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u9053\u306E\u771F\u3093\u4E2D\u306B\u3057\u3083\u304C\u307F\u8FBC\u3093\u3067\u898B\u7D9A\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u66F2\u304C\u3063\u3066\u304F\u308B\u8ECA\u304B\u3089\u898B\u3048\u306A\u304F\u3066\u5371\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u81EA\u8EE2\u8ECA\u540C\u58EB\u306E\u4E8B\u6545\u3067\u3082\u5927\u304D\u306A\u3051\u304C\u306B\u3064\u306A\u304C\u308A\u307E\u3059\u3002\u982D\u3092\u6253\u3063\u3066\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u305F\u3089119\u756A\u3057\u3001\u5B89\u5168\u306A\u4F4D\u7F6E\u304B\u3089\u5927\u4EBA\u3092\u547C\u307C\u3046\u3002"
    },
    {
      id: "traf_07",
      category: "traffic",
      difficulty: "\u6A19\u6E96",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "cargo_spill",
      title: "\u30C8\u30E9\u30C3\u30AF\u306E\u8377\u7269\u304C\u5D29\u308C\u3066\u9053\u8DEF\u3092\u3075\u3055\u3050",
      sceneDesc: "\u4EA4\u5DEE\u70B9\u3067\u30C8\u30E9\u30C3\u30AF\u306E\u8377\u53F0\u304B\u3089\u5927\u304D\u306A\u7BB1\u304C\u4F55\u500B\u3082\u843D\u3061\u3001\u9053\u8DEF\u304C\u3075\u3055\u304C\u3063\u3066\u5371\u967A\u3067\u3059\u3002\u3051\u304C\u4EBA\u306F\u3044\u307E\u305B\u3093\u3002",
      correctNumber: "110",
      numberHint: "\u3051\u304C\u4EBA\u304C\u304A\u3089\u305A\u3001\u9053\u8DEF\u306E\u5371\u967A\u3084\u4EA4\u901A\u6574\u7406\u304C\u5FC5\u8981\u306A\u3068\u304D\u306F\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u30C8\u30E9\u30C3\u30AF\u304B\u3089\u8377\u7269\u304C\u843D\u3061\u3066\u9053\u8DEF\u3092\u3075\u3055\u3044\u3067\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u5927\u304D\u306A\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u8ECA\u304C\u3076\u3064\u304B\u308A\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u7BB1\u306E\u4E2D\u8EAB\u3092\u60F3\u50CF\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6B69\u9053\u306E\u5B89\u5168\u306A\u5834\u6240\u306B\u3044\u3066\u3001\u8ECA\u9053\u306B\u306F\u51FA\u306A\u3044",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u9053\u8DEF\u306E\u7247\u3065\u3051\u3084\u4EA4\u901A\u6574\u7406\u306F\u8B66\u5BDF\u3084\u5927\u4EBA\u306B\u307E\u304B\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u98DB\u3073\u51FA\u3057\u3066\u843D\u3061\u305F\u7BB1\u3092\u62FE\u3044\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EA4\u5DEE\u70B9\u306E\u8ECA\u9053\u306B\u51FA\u308B\u306E\u306F\u3068\u3066\u3082\u5371\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u843D\u3061\u305F\u7BB1\u306E\u4E0A\u306B\u767B\u3063\u3066\u904A\u3076",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u306B\u3076\u3064\u304B\u3063\u305F\u308A\u5D29\u308C\u305F\u308A\u3057\u3066\u5927\u3051\u304C\u3092\u3059\u308B\u3088\u3002"
        }
      ],
      explanation: "\u9053\u8DEF\u306B\u5927\u304D\u306A\u843D\u4E0B\u7269\u304C\u3042\u3063\u3066\u4E8B\u6545\u306B\u3064\u306A\u304C\u308A\u305D\u3046\u306A\u3068\u304D\u306F\u8B66\u5BDF\uFF08110\u756A\uFF09\u3078\uFF01\u81EA\u5206\u306F\u7D76\u5BFE\u306B\u8ECA\u9053\u3078\u51FA\u306A\u3044\u3088\u3046\u306B\u3057\u3088\u3046\u3002"
    },
    {
      id: "traf_08",
      category: "traffic",
      difficulty: "\u6A19\u6E96",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "car_bike_crash",
      title: "\u5B66\u6821\u524D\u306E\u6A2A\u65AD\u6B69\u9053\u3067\u63A5\u89E6\u4E8B\u6545",
      sceneDesc: "\u5B66\u6821\u306E\u6821\u9580\u524D\u306E\u6A2A\u65AD\u6B69\u9053\u3067\u3001\u8ECA\u3068\u81EA\u8EE2\u8ECA\u304C\u3076\u3064\u304B\u308A\u4EBA\u304C\u5012\u308C\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u5012\u308C\u3066\u3044\u308B\u3051\u304C\u4EBA\u304C\u3044\u308B\u3068\u304D\u306F\u3001\u307E\u305A\u6551\u6025\u306E\u300C119\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u3068\u81EA\u8EE2\u8ECA\u306E\u4E8B\u6545\u3067\u4EBA\u304C\u5012\u308C\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u6821\u9580\u306E\u524D\u306E\u6A2A\u65AD\u6B69\u9053", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F1\u4EBA\u3001\u5730\u9762\u306B\u5012\u308C\u305F\u307E\u307E", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5B66\u6821\u306E\u30C1\u30E3\u30A4\u30E0\u306E\u97F3\u3092\u8AAC\u660E\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6821\u9580\u306E\u5185\u5074\u3084\u5B89\u5168\u306A\u6B69\u9053\u3078\u4E0B\u304C\u308A\u3001\u3059\u3050\u5148\u751F\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5B66\u6821\u306E\u5148\u751F\u3084\u5927\u4EBA\u306B\u3059\u3050\u77E5\u3089\u305B\u3066\u3001\u5B89\u5168\u306A\u5834\u6240\u3067\u898B\u5B88\u308D\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u51FA\u3066\u81EA\u8EE2\u8ECA\u3092\u3069\u304B\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u901A\u308A\u304B\u304B\u308B\u8ECA\u306B\u3076\u3064\u304B\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5012\u308C\u305F\u4EBA\u3092\u307F\u3093\u306A\u3067\u53D6\u308A\u56F2\u3093\u3067\u306E\u305E\u304D\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6551\u6025\u968A\u54E1\u3084\u5927\u4EBA\u306E\u4EBA\u306E\u52D5\u304D\u3092\u3058\u3083\u307E\u3057\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u5B66\u6821\u306E\u524D\u3067\u306E\u4E8B\u6545\u306F\u3059\u3050\u5148\u751F\u306B\u77E5\u3089\u305B\u3066119\u756A\uFF01\u8ECA\u9053\u306B\u306F\u51FA\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u52A9\u3051\u3092\u547C\u3073\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_09",
      category: "traffic",
      difficulty: "\u5FDC\u7528",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "car_crash",
      title: "\u4EA4\u5DEE\u70B9\u3067\u306E\u8FFD\u7A81\u4E8B\u6545\uFF08\u3051\u304C\u4EBA\u306A\u3057\u30FB\u5927\u6E0B\u6EDE\uFF09",
      sceneDesc: "\u4EA4\u5DEE\u70B9\u3067\u8ECA\u540C\u58EB\u304C\u8EFD\u304F\u3076\u3064\u304B\u308A\u3001\u3051\u304C\u4EBA\u306F\u3044\u307E\u305B\u3093\u304C2\u53F0\u304C\u52D5\u3051\u305A\u5371\u967A\u306A\u6E0B\u6EDE\u304C\u8D77\u304D\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u3051\u304C\u4EBA\u304C\u3044\u306A\u3044\u4EA4\u901A\u4E8B\u6545\u306E\u5BFE\u5FDC\u3084\u4EA4\u901A\u6574\u7406\u306F\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u540C\u58EB\u304C\u3076\u3064\u304B\u3063\u3066\u4EA4\u5DEE\u70B9\u3067\u6B62\u307E\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u904B\u8EE2\u624B\u306F\u5916\u306B\u51FA\u3066\u3044\u3066\u3051\u304C\u4EBA\u306F\u3044\u306A\u3055\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6D88\u9632\u8ECA\u30925\u53F0\u547C\u3093\u3067\u307B\u3057\u3044\u3068\u8A00\u3046", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6B69\u9053\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u96E2\u308C\u3066\u901A\u308A\u3001\u8ECA\u9053\u306B\u51FA\u306A\u3044",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u4E8B\u6545\u73FE\u5834\u306E\u8FD1\u304F\u306F\u8ECA\u304C\u6025\u30CF\u30F3\u30C9\u30EB\u3092\u5207\u308B\u3053\u3068\u304C\u3042\u308B\u304B\u3089\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6B62\u307E\u3063\u3066\u3044\u308B\u8ECA\u306E\u9593\u3092\u3059\u308A\u629C\u3051\u3066\u6E21\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6B7B\u89D2\u304B\u3089\u5225\u306E\u8ECA\u3084\u30D0\u30A4\u30AF\u304C\u98DB\u3073\u51FA\u3057\u3066\u304F\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u4EA4\u5DEE\u70B9\u306E\u771F\u3093\u4E2D\u3067\u624B\u4FE1\u53F7\u3092\u3057\u3066\u8A98\u5C0E\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EA4\u901A\u6574\u7406\u306F\u8B66\u5BDF\u5B98\u306E\u4ED5\u4E8B\u3002\u5B50\u3069\u3082\u304C\u8ECA\u9053\u306B\u51FA\u3066\u306F\u3060\u3081\u3060\u3088\u3002"
        }
      ],
      explanation: "\u3051\u304C\u4EBA\u304C\u3044\u306A\u3044\u4EA4\u901A\u4E8B\u6545\u306F\u8B66\u5BDF\uFF08110\u756A\uFF09\u304C\u5BFE\u5FDC\u3057\u307E\u3059\u3002\u73FE\u5834\u306E\u8FD1\u304F\u3067\u306F\u8ECA\u306E\u9593\u3092\u3059\u308A\u629C\u3051\u305A\u3001\u5B89\u5168\u306B\u96E2\u308C\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_10",
      category: "traffic",
      difficulty: "\u5FDC\u7528",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "car_wall_crash",
      title: "\u72ED\u3044\u9053\u3067\u8ECA\u304C\u5840\u306B\u885D\u7A81\u30FB\u904B\u8EE2\u624B\u304C\u52D5\u3051\u306A\u3044",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u72ED\u3044\u9053\u3067\u8ECA\u304C\u5BB6\u306E\u5840\u306B\u3076\u3064\u304B\u308A\u3001\u904B\u8EE2\u624B\u304C\u30CF\u30F3\u30C9\u30EB\u306B\u4F0F\u305B\u3066\u52D5\u3051\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u904B\u8EE2\u624B\u304C\u52D5\u3051\u306A\u3044\u3068\u304D\u306F\u6025\u75C5\u3084\u5927\u3051\u304C\u306E\u304A\u305D\u308C\uFF01\u3059\u3050\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u304C\u5840\u306B\u3076\u3064\u304B\u308A\u904B\u8EE2\u624B\u304C\u52D5\u3051\u306A\u3044", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u897F\u5074\u306E\u901A\u308A", required: true },
        { id: "r3", label: "\u904B\u8EE2\u624B\u304C\u610F\u8B58\u3092\u5931\u3063\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5840\u306E\u30D6\u30ED\u30C3\u30AF\u306E\u6570\u3092\u6570\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8ECA\u306E\u524D\u5F8C\u306B\u7ACB\u305F\u305A\u3001\u5B89\u5168\u306A\u8DDD\u96E2\u3092\u3068\u3063\u3066\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u8ECA\u304C\u6025\u306B\u52D5\u304D\u51FA\u3059\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u3001\u524D\u3084\u5F8C\u308D\u306B\u306F\u7ACB\u305F\u306A\u3044\u3067\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u8ECA\u306E\u771F\u6B63\u9762\u306B\u7ACB\u3063\u3066\u7A93\u3092\u306E\u305E\u304D\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30A2\u30AF\u30BB\u30EB\u3092\u8E0F\u3093\u3060\u307E\u307E\u8ECA\u304C\u6025\u306B\u52D5\u304D\u51FA\u3059\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u58CA\u308C\u305F\u5840\u306E\u305D\u3070\u306B\u8FD1\u3065\u3044\u3066\u4E2D\u3092\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5D29\u308C\u304B\u3051\u305F\u5840\u304C\u5012\u308C\u3066\u304F\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u904B\u8EE2\u4E2D\u306E\u6025\u75C5\u3067\u4E8B\u6545\u304C\u8D77\u304D\u308B\u3053\u3068\u3082\u3042\u308A\u307E\u3059\u3002\u8ECA\u304C\u6025\u306B\u52D5\u304F\u5371\u967A\u304C\u3042\u308B\u306E\u3067\u524D\u5F8C\u306B\u7ACB\u305F\u305A\u3001119\u756A\u3057\u3066\u5927\u4EBA\u3092\u547C\u3073\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_11",
      category: "traffic",
      difficulty: "\u5FDC\u7528",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "crossing_stuck",
      title: "\u8E0F\u5207\u306E\u3059\u3050\u305D\u3070\u3067\u8ECA\u304C\u52D5\u304B\u306A\u304F\u306A\u308A\u8B66\u5831\u6A5F\u304C\u9CF4\u308A\u59CB\u3081\u305F\uFF01",
      sceneDesc: "\u99C5\u306E\u8FD1\u304F\u306E\u7DDA\u8DEF\u308F\u304D\uFF08\u8E0F\u5207\uFF09\u3067\u8ECA\u304C\u52D5\u304B\u306A\u304F\u306A\u308A\u3001\u8D64\u3044\u8B66\u5831\u706F\u304C\u70B9\u6EC5\u3057\u59CB\u3081\u307E\u3057\u305F\uFF01\u904B\u8EE2\u624B\u306F\u5916\u306B\u51FA\u3088\u3046\u3068\u3057\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u8E0F\u5207\u306E\u7DCA\u6025\u30C8\u30E9\u30D6\u30EB\u306F\u975E\u5E38\u30DC\u30BF\u30F3\u3068\u3042\u308F\u305B\u3066\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3084\u99C5\u54E1\u3055\u3093\u3078\u3059\u3050\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u8E0F\u5207\u306E\u4E2D\u3067\u8ECA\u304C\u52D5\u304B\u306A\u304F\u306A\u308A\u96FB\u8ECA\u304C\u6765\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r2", label: "\u99C5\u306E\u3059\u3050\u897F\u5074\u306E\u8E0F\u5207", required: true },
        { id: "r3", label: "\u904B\u8EE2\u624B\u306F\u5916\u306B\u51FA\u3088\u3046\u3068\u3057\u3066\u3044\u308B\u304C\u5927\u5909\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u96FB\u8ECA\u306E\u8ECA\u4F53\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7D76\u5BFE\u306B\u7DDA\u8DEF\u306B\u5165\u3089\u305A\u3001\u8E0F\u5207\u306E\u5916\u306E\u975E\u5E38\u30DC\u30BF\u30F3\u3092\u5927\u4EBA\u306B\u983C\u3093\u3067\u96E2\u308C\u3066\u907F\u96E3\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u7DDA\u8DEF\u306B\u306F\u7D76\u5BFE\u5165\u3089\u305A\u3001\u3059\u3050\u5916\u3078\u96E2\u308C\u3066\u975E\u5E38\u30DC\u30BF\u30F3\u3084\u99C5\u54E1\u3055\u3093\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u8E0F\u5207\u306E\u4E2D\u306B\u5165\u3063\u3066\u8ECA\u306E\u5F8C\u308D\u3092\u62BC\u3057\u3066\u624B\u4F1D\u3046",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u96FB\u8ECA\u306F\u3059\u3050\u306B\u306F\u6B62\u307E\u308C\u306A\u3044\u304B\u3089\u3001\u7D76\u5BFE\u306B\u7DDA\u8DEF\u306E\u4E2D\u306B\u5165\u3063\u3066\u306F\u3060\u3081\u3060\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u906E\u65AD\u6A5F\u306E\u3059\u3050\u305D\u3070\u3067\u96FB\u8ECA\u304C\u6B62\u307E\u308B\u304B\u898B\u3066\u3044\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u885D\u7A81\u3057\u305F\u7834\u7247\u304C\u98DB\u3093\u3067\u304F\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u304B\u3089\u5927\u304D\u304F\u96E2\u308C\u3088\u3046\u3002"
        }
      ],
      explanation: "\u8E0F\u5207\u3067\u8ECA\u304C\u6B62\u307E\u3063\u305F\u3089\u3001\u7D76\u5BFE\u306B\u4E2D\u3078\u5165\u3089\u305A\u5927\u304D\u304F\u96E2\u308C\u307E\u3057\u3087\u3046\u3002\u8E0F\u5207\u306E\u975E\u5E38\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3001\u99C5\u54E1\u3055\u3093\u3084110\u756A\u3078\u3059\u3050\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "traf_12",
      category: "traffic",
      difficulty: "\u6A19\u6E96",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "mirror_broken",
      subtle: true,
      title: "\u516C\u5712\u524D\u306E\u30AB\u30FC\u30D6\u30DF\u30E9\u30FC\u304C\u6298\u308C\u3066\u9053\u8DEF\u306B\u306F\u307F\u51FA\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u516C\u5712\u306E\u89D2\u306E\u30AB\u30FC\u30D6\u30DF\u30E9\u30FC\u306E\u67F1\u304C\u6298\u308C\u3066\u8ECA\u9053\u306B\u306F\u307F\u51FA\u3057\u3066\u3044\u307E\u3059\u3002\u3051\u304C\u4EBA\u306F\u3044\u307E\u305B\u3093\u304C\u3001\u66F2\u304C\u308B\u8ECA\u304C\u898B\u3048\u306A\u304F\u3066\u5371\u306A\u3044\u3067\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u3051\u304C\u4EBA\u304C\u304A\u3089\u305A\u9053\u8DEF\u306E\u8A2D\u5099\u304C\u58CA\u308C\u3066\u901A\u884C\u304C\u5371\u306A\u3044\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u30AB\u30FC\u30D6\u30DF\u30E9\u30FC\u304C\u6298\u308C\u3066\u9053\u8DEF\u306B\u306F\u307F\u51FA\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u89D2\u306E\u9053\u8DEF", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u8ECA\u306B\u3076\u3064\u304B\u308A\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u516C\u5712\u306E\u3059\u3079\u308A\u53F0\u306E\u9AD8\u3055\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5272\u308C\u305F\u93E1\u3084\u8ECA\u9053\u306B\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5272\u308C\u305F\u93E1\u3084\u98DB\u3073\u51FA\u3057\u305F\u67F1\u306F\u5371\u306A\u3044\u304B\u3089\u89E6\u308C\u305A\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6298\u308C\u305F\u30DF\u30E9\u30FC\u3092\u7D20\u624B\u3067\u6301\u3061\u4E0A\u3052\u3066\u5143\u306E\u4F4D\u7F6E\u306B\u623B\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u91CD\u304F\u3066\u5272\u308C\u305F\u93E1\u3067\u624B\u3092\u5207\u3063\u305F\u308A\u3001\u8ECA\u306B\u3076\u3064\u304B\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u30DF\u30E9\u30FC\u304C\u898B\u3048\u306A\u3044\u89D2\u3092\u8D70\u308A\u629C\u3051\u3066\u6E21\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u304C\u6765\u3066\u3044\u3066\u3082\u898B\u3048\u306A\u3044\u304B\u3089\u3001\u3088\u304F\u6B62\u307E\u3063\u3066\u5B89\u5168\u3092\u78BA\u304B\u3081\u3088\u3046\u3002"
        }
      ],
      explanation: "\u30AB\u30FC\u30D6\u30DF\u30E9\u30FC\u3084\u6A19\u8B58\u304C\u6298\u308C\u3066\u9053\u8DEF\u304C\u5371\u967A\u306A\u3068\u304D\u306F\u8B66\u5BDF\uFF08110\u756A\uFF09\u3084\u9053\u8DEF\u7BA1\u7406\u8005\u3078\u9023\u7D61\u3057\u307E\u3059\u3002\u89E6\u308C\u305A\u306B\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "traf_13",
      category: "traffic",
      difficulty: "\u5FDC\u7528",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "car_bike_crash",
      title: "\u4F4F\u5B85\u8857\u3067\u8ECA\u3068\u81EA\u8EE2\u8ECA\u304C\u63A5\u89E6\u3057\u3001\u8ECA\u304C\u6B62\u307E\u3089\u305A\u8D70\u308A\u53BB\u3063\u305F",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u9053\u3067\u8ECA\u3068\u81EA\u8EE2\u8ECA\u304C\u63A5\u89E6\uFF01\u8ECA\u306F\u305D\u306E\u307E\u307E\u8D70\u308A\u53BB\u308A\u3001\u81EA\u8EE2\u8ECA\u306E\u4EBA\u304C\u80A9\u3092\u62BC\u3055\u3048\u3066\u3046\u305A\u304F\u307E\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u3072\u304D\u9003\u3052\u306F\u8B66\u5BDF\uFF08110\u756A\uFF09\u3082\u5FC5\u8981\u3060\u3051\u3069\u3001\u307E\u305A\u3051\u304C\u3092\u3057\u3066\u3044\u308B\u4EBA\u306E\u547D\u3092\u52A9\u3051\u308B\u300C119\u756A\u300D\u3092\u6700\u512A\u5148\u3057\u3088\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u3068\u81EA\u8EE2\u8ECA\u304C\u3076\u3064\u304B\u308A\u3001\u81EA\u8EE2\u8ECA\u306E\u4EBA\u304C\u3051\u304C\u3092\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u771F\u3093\u4E2D\u306E\u901A\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F1\u4EBA\u3067\u80A9\u3092\u62BC\u3055\u3048\u3066\u52D5\u3051\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u3051\u304C\u4EBA\u306E\u3053\u3068\u306F\u8A00\u308F\u305A\u8ECA\u306E\u8A71\u3060\u3051\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u9003\u3052\u305F\u8ECA\u3092\u8FFD\u3044\u304B\u3051\u305A\u3001\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u5927\u4EBA\u3092\u547C\u3093\u3067\u3051\u304C\u4EBA\u3092\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u3051\u304C\u4EBA\u306E\u6551\u52A9\u304C\u6700\u512A\u5148\u3002\u8ECA\u306E\u8272\u3084\u7279\u5FB4\u3092\u899A\u3048\u3066\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u4F1D\u3048\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u9003\u3052\u305F\u8ECA\u3092\u5168\u529B\u3067\u8FFD\u3044\u304B\u3051\u3066\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u306B\u3072\u304B\u308C\u305F\u308A\u3001\u3051\u304C\u4EBA\u3092\u4E00\u4EBA\u306B\u3057\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3051\u304C\u4EBA\u306E\u8155\u3092\u5F15\u3063\u5F35\u3063\u3066\u5BB6\u306E\u524D\u307E\u3067\u904B\u3076",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9AA8\u6298\u3057\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u7121\u7406\u306B\u52D5\u304B\u3055\u306A\u3044\u3067\u306D\u3002"
        }
      ],
      explanation: "\u3072\u304D\u9003\u3052\u4E8B\u6545\u3067\u3082\u3001\u3051\u304C\u4EBA\u304C\u3044\u308B\u3068\u304D\u306F\u307E\u305A\u547D\u3092\u52A9\u3051\u308B119\u756A\uFF01\u3042\u3068\u304B\u3089\u8B66\u5BDF\uFF08110\u756A\uFF09\u306B\u3082\u9023\u7D61\u3057\u3001\u899A\u3048\u3066\u3044\u308B\u8ECA\u306E\u8272\u306A\u3069\u3092\u4F1D\u3048\u3088\u3046\u3002"
    },
    {
      id: "traf_14",
      category: "traffic",
      difficulty: "\u6A19\u6E96",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "car_crash",
      title: "\u6A4B\u306E\u9014\u4E2D\u3067\u8ECA\u304C\u6545\u969C\u3057\u3066\u6B62\u307E\u308A\u5F8C\u7D9A\u8ECA\u304C\u5371\u306A\u3044",
      sceneDesc: "\u5DDD\u306B\u304B\u304B\u308B\u6A4B\u306E\u4E0A\u3067\u8ECA\u304C\u6545\u969C\u3057\u3066\u52D5\u304B\u306A\u304F\u306A\u308A\u3001\u5F8C\u308D\u306E\u8ECA\u304C\u3088\u3051\u304D\u308C\u305A\u3076\u3064\u304B\u308A\u305D\u3046\u3067\u3059\u3002\u3051\u304C\u4EBA\u306F\u3044\u307E\u305B\u3093\u3002",
      correctNumber: "110",
      numberHint: "\u3051\u304C\u4EBA\u304C\u304A\u3089\u305A\u3001\u6A4B\u306E\u4E0A\u3067\u306E\u4EA4\u901A\u6574\u7406\u3084\u5B89\u5168\u78BA\u4FDD\u304C\u5FC5\u8981\u306A\u3068\u304D\u306F\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u6A4B\u306E\u4E0A\u3067\u8ECA\u304C\u6545\u969C\u3057\u3066\u6B62\u307E\u308A\u8FFD\u7A81\u3057\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r2", label: "\u5DDD\u306B\u304B\u304B\u308B\u6A4B\u306E\u771F\u3093\u4E2D\u3042\u305F\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u5F8C\u308D\u306E\u8ECA\u304C\u5371\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5DDD\u3092\u6D41\u308C\u308B\u843D\u3061\u8449\u306E\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6A4B\u306E\u6B69\u9053\u3092\u5B89\u5168\u306B\u6E21\u308A\u304D\u308A\u3001\u6A4B\u306E\u5916\u304B\u3089\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u6A4B\u306E\u4E0A\u306F\u305B\u307E\u3044\u306E\u3067\u3001\u8ECA\u9053\u306B\u306F\u51FA\u305A\u6A4B\u306E\u5916\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u77E5\u3089\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6A4B\u306E\u8ECA\u9053\u306B\u7ACB\u3063\u3066\u5F8C\u308D\u306E\u8ECA\u306B\u5927\u304D\u304F\u624B\u3092\u632F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30B9\u30D4\u30FC\u30C9\u3092\u51FA\u3057\u305F\u8ECA\u306B\u6C17\u3065\u304B\u308C\u305A\u3072\u304B\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6A4B\u306E\u6B04\u5E72\uFF08\u624B\u3059\u308A\uFF09\u306B\u767B\u3063\u3066\u69D8\u5B50\u3092\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5DDD\u306B\u843D\u3061\u308B\u5371\u967A\u304C\u3042\u308B\u304B\u3089\u7D76\u5BFE\u306B\u767B\u3089\u306A\u3044\u3067\uFF01"
        }
      ],
      explanation: "\u6A4B\u306E\u4E0A\u3084\u898B\u901A\u3057\u306E\u60AA\u3044\u5834\u6240\u3067\u8ECA\u304C\u6B62\u307E\u3063\u3066\u3044\u308B\u3068\u8FFD\u7A81\u4E8B\u6545\u304C\u8D77\u304D\u3084\u3059\u3044\u3067\u3059\u3002\u3051\u304C\u4EBA\u304C\u306A\u3051\u308C\u3070110\u756A\u3057\u3066\u5B89\u5168\u306B\u96E2\u308C\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "traf_15",
      category: "traffic",
      difficulty: "\u5FDC\u7528",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "oil_slick",
      subtle: true,
      title: "\u4EA4\u5DEE\u70B9\u306E\u9053\u8DEF\u306B\u6CB9\u304C\u5E83\u304F\u6F0F\u308C\u3066\u30D0\u30A4\u30AF\u304C\u6ED1\u308A\u305D\u3046",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u4EA4\u5DEE\u70B9\u306E\u30A2\u30B9\u30D5\u30A1\u30EB\u30C8\u306B\u8679\u8272\u306B\u5149\u308B\u6CB9\u306E\u3088\u3046\u306A\u6DB2\u4F53\u304C\u5E83\u304F\u5E83\u304C\u308A\u3001\u5F37\u3044\u306B\u304A\u3044\u304C\u3057\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u9053\u8DEF\u3078\u306E\u5927\u91CF\u306E\u6CB9\u3084\u30AC\u30BD\u30EA\u30F3\u6F0F\u308C\u306F\u3001\u706B\u707D\u3084\u7206\u767A\u306E\u5371\u967A\u304C\u3042\u308B\u305F\u3081\u6D88\u9632\u306E\u300C119\u756A\u300D\u306B\u3082\u9023\u7D61\u3059\u308B\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u9053\u8DEF\u306B\u6CB9\u306E\u3088\u3046\u306A\u6DB2\u4F53\u304C\u5E83\u304F\u6F0F\u308C\u3066\u306B\u304A\u3044\u304C\u3059\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u5927\u304D\u306A\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u6ED1\u3063\u305F\u308A\u706B\u304C\u3064\u304D\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u304D\u308C\u3044\u306A\u8679\u8272\u3060\u3063\u305F\u3068\u3060\u3051\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6CB9\u3092\u8E0F\u3093\u3060\u308A\u8FD1\u3065\u3044\u305F\u308A\u305B\u305A\u3001\u96E2\u308C\u305F\u6B69\u9053\u304B\u3089\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u30AC\u30BD\u30EA\u30F3\u3084\u6CB9\u306F\u3059\u3079\u308A\u3084\u3059\u304F\u706B\u304C\u3064\u304F\u5371\u967A\u3082\u3042\u308B\u304B\u3089\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u51FA\u3066\u30CF\u30F3\u30AB\u30C1\u3067\u6CB9\u3092\u3075\u304D\u53D6\u308D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u306B\u3072\u304B\u308C\u308B\u3046\u3048\u3001\u6CB9\u304C\u808C\u3084\u670D\u306B\u3064\u304F\u3068\u3068\u3066\u3082\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6CB9\u306E\u4E0A\u3092\u81EA\u8EE2\u8ECA\u3067\u52E2\u3044\u3088\u304F\u8D70\u308A\u629C\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30BF\u30A4\u30E4\u304C\u6ED1\u3063\u3066\u5927\u8EE2\u5012\u3057\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u9053\u8DEF\u306B\u30AC\u30BD\u30EA\u30F3\u3084\u6CB9\u304C\u5E83\u304F\u6F0F\u308C\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u30B9\u30EA\u30C3\u30D7\u4E8B\u6545\u3060\u3051\u3067\u306A\u304F\u706B\u707D\u306E\u5371\u967A\u3082\u3042\u308A\u307E\u3059\u3002\u8FD1\u3065\u304B\u305A119\u756A\u3057\u3066\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    }
  ];
  var CRIME_SCENARIOS = [
    {
      id: "crime_01",
      category: "crime",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "intruder",
      title: "\u5BB6\u306E\u7A93\u3092\u5272\u3063\u3066\u4FB5\u5165\u3057\u3088\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u7559\u5B88\u305D\u3046\u306A\u5BB6\u306E\u7A93\u3092\u5DE5\u5177\u3067\u3053\u3058\u958B\u3051\u3001\u4E2D\u306B\u5165\u308D\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u7A7A\u304D\u5DE3\u3084\u4E0D\u6CD5\u4FB5\u5165\u306A\u3069\u306E\u72AF\u7F6A\u3092\u898B\u305F\u3089\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5BB6\u306E\u7A93\u3092\u58CA\u3057\u3066\u4FB5\u5165\u3057\u3088\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u5357\u5074\u306E\u5BB6", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u898B\u3048\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6551\u6025\u8ECA\u3092\u547C\u3093\u3067\u307B\u3057\u3044\u3068\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3066\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u72AF\u4EBA\u306B\u8FD1\u3065\u304F\u306E\u306F\u5371\u967A\u3002\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u3059\u3050\u901A\u5831\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u300C\u3053\u3089\uFF01\u3084\u3081\u308D\uFF01\u300D\u3068\u8FD1\u3065\u3044\u3066\u6355\u307E\u3048\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u304C\u53CD\u6483\u3057\u3066\u304F\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u306A\u3044\u3067\uFF01"
        },
        {
          id: "a3",
          label: "\u3059\u3050\u305D\u3070\u306E\u5840\u306B\u96A0\u308C\u3066\u305A\u3063\u3068\u306E\u305E\u304D\u898B\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u898B\u3064\u304B\u3063\u305F\u3089\u5371\u967A\u3060\u304B\u3089\u3001\u3057\u3063\u304B\u308A\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3088\u3046\u3002"
        }
      ],
      explanation: "\u7A7A\u304D\u5DE3\u3084\u4FB5\u5165\u306A\u3069\u306E\u4E8B\u4EF6\u3092\u898B\u305F\u3089\u3001\u7D76\u5BFE\u306B\u58F0\u3092\u304B\u3051\u305F\u308A\u8FD1\u3065\u3044\u305F\u308A\u305B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_02",
      category: "crime",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "car_peering",
      title: "\u99D0\u8ECA\u4E2D\u306E\u8ECA\u306E\u30C9\u30A2\u3092\u6B21\u3005\u958B\u3051\u3088\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u306B\u6B62\u307E\u3063\u3066\u3044\u308B\u3044\u304F\u3064\u3082\u306E\u8ECA\u306E\u30C9\u30A2\u30CE\u30D6\u3092\u5F15\u3063\u3071\u308A\u3001\u4E2D\u3092\u306E\u305E\u304D\u8FBC\u3093\u3067\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u8ECA\u4E0A\u306D\u3089\u3044\u306E\u7591\u3044\u304C\u3042\u308B\u5371\u967A\u306A\u884C\u70BA\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u99D0\u8ECA\u4E2D\u306E\u8ECA\u306E\u30C9\u30A2\u3092\u6B21\u3005\u958B\u3051\u3088\u3046\u3068\u306E\u305E\u3044\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u99D0\u8ECA\u5834\u4ED8\u8FD1", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u8ECA\u306E\u30AC\u30BD\u30EA\u30F3\u306E\u6B8B\u91CF\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8DDD\u96E2\u3092\u4FDD\u3063\u3066\u5B89\u5168\u306A\u5834\u6240\u3078\u79FB\u52D5\u3057\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3084110\u756A\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u7121\u7406\u306B\u6B62\u3081\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5177\u4F53\u7684\u306A\u884C\u52D5\u3092\u4F1D\u3048\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8D70\u3063\u3066\u884C\u3063\u3066\u300C\u4F55\u3057\u3066\u308B\u306E\uFF01\u300D\u3068\u554F\u3044\u8A70\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u306B\u8FFD\u3044\u304B\u3051\u3089\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u8ECA\u306E\u9670\u306B\u96A0\u308C\u3066\u3053\u3063\u305D\u308A\u5F8C\u3092\u3064\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5F8C\u3092\u3064\u3051\u308B\u306E\u306F\u5371\u967A\u3002\u8B66\u5BDF\u5B98\u306B\u307E\u304B\u305B\u3088\u3046\u3002"
        }
      ],
      explanation: "\u898B\u305F\u76EE\u3067\u306F\u306A\u304F\u300C\u4ED6\u4EBA\u306E\u8ECA\u306E\u30C9\u30A2\u3092\u6B21\u3005\u958B\u3051\u3088\u3046\u3068\u3057\u3066\u3044\u308B\u300D\u3068\u3044\u3046\u5177\u4F53\u7684\u306A\u5371\u967A\u884C\u70BA\u3092\u51B7\u9759\u306B110\u756A\u3078\u4F1D\u3048\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_03",
      category: "crime",
      difficulty: "\u57FA\u672C",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "shoplifting",
      title: "\u304A\u5E97\u306E\u5546\u54C1\u3092\u7121\u65AD\u3067\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u304A\u5E97\u306E\u524D\u306B\u4E26\u3093\u3060\u5546\u54C1\u3092\u3001\u4F1A\u8A08\u305B\u305A\u306B\u888B\u3078\u8A70\u3081\u8FBC\u3093\u3067\u8D70\u308A\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u76D7\u96E3\uFF08\u7A83\u76D7\uFF09\u3092\u898B\u3064\u3051\u305F\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u304A\u5E97\u306E\u5546\u54C1\u3092\u4F1A\u8A08\u305B\u305A\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u897F\u5074\u306E\u304A\u5E97", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u3001\u5317\u306E\u65B9\u3078\u9003\u3052\u3088\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5546\u54C1\u306E\u5473\u3092\u8AAC\u660E\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FFD\u3044\u304B\u3051\u305A\u3001\u304A\u5E97\u306E\u4EBA\u306B\u77E5\u3089\u305B\u3066\u8B66\u5BDF\u306B\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u81EA\u5206\u3067\u8FFD\u3044\u304B\u3051\u305A\u306B\u3001\u304A\u5E97\u306E\u5927\u4EBA\u3068\u8B66\u5BDF\u306B\u307E\u304B\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u5168\u529B\u3067\u8FFD\u3044\u304B\u3051\u3066\u4F53\u5F53\u305F\u308A\u3057\u3066\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7A81\u304D\u98DB\u3070\u3055\u308C\u305F\u308A\u3051\u304C\u3092\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u888B\u3092\u5F15\u3063\u5F35\u3063\u3066\u53D6\u308A\u8FD4\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u72AF\u4EBA\u306B\u8FD1\u3065\u304F\u306E\u306F\u3068\u3066\u3082\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u76D7\u96E3\u3092\u76EE\u6483\u3057\u3066\u3082\u81EA\u5206\u3067\u8FFD\u3044\u304B\u3051\u305F\u308A\u6355\u307E\u3048\u3088\u3046\u3068\u305B\u305A\u3001\u304A\u5E97\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066110\u756A\u3059\u308B\u306E\u304C\u5B89\u5168\u3067\u3059\u3002"
    },
    {
      id: "crime_04",
      category: "crime",
      difficulty: "\u57FA\u672C",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "bike_theft",
      title: "\u99D0\u8F2A\u5834\u3067\u81EA\u8EE2\u8ECA\u306E\u9375\u3092\u5DE5\u5177\u3067\u58CA\u3057\u3066\u3044\u308B",
      sceneDesc: "\u99C5\u306E\u99D0\u8F2A\u5834\u3067\u3001\u6B62\u3081\u3066\u3042\u308B\u81EA\u8EE2\u8ECA\u306E\u9375\u3092\u5927\u304D\u306A\u30DA\u30F3\u30C1\u3067\u7121\u7406\u3084\u308A\u5207\u308D\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u81EA\u8EE2\u8ECA\u306E\u9375\u3092\u58CA\u3057\u3066\u76D7\u3082\u3046\u3068\u3057\u3066\u3044\u308B\u884C\u70BA\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u99D0\u8F2A\u5834\u3067\u81EA\u8EE2\u8ECA\u306E\u9375\u3092\u5DE5\u5177\u3067\u58CA\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u6A2A\u306E\u99D0\u8F2A\u5834", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u5DE5\u5177\u3092\u6301\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u99C5\u306E\u304A\u5F01\u5F53\u306E\u7A2E\u985E\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u3065\u304B\u305A\u306B\u99C5\u54E1\u3055\u3093\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3001\u8B66\u5BDF\u3078\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5DE5\u5177\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA\u306B\u306F\u7279\u306B\u8FD1\u3065\u3044\u3066\u306F\u3044\u3051\u306A\u3044\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u5DE5\u5177\u3092\u53D6\u308A\u4E0A\u3052\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5DE5\u5177\u3067\u3051\u304C\u3092\u3055\u305B\u3089\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308A\u5927\u5909\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u76EE\u306E\u524D\u306B\u7ACB\u3063\u3066\u306B\u3089\u307F\u3064\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u3092\u523A\u6FC0\u305B\u305A\u3001\u3059\u3050\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3088\u3046\u3002"
        }
      ],
      explanation: "\u5DE5\u5177\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA\u306B\u306F\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u99C5\u54E1\u3055\u3093\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066\u8B66\u5BDF\uFF08110\u756A\uFF09\u306B\u5BFE\u5FDC\u3057\u3066\u3082\u3089\u3044\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_05",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "bag_theft",
      title: "\u30D9\u30F3\u30C1\u306E\u7F6E\u304D\u5F15\u304D\u3092\u3057\u3088\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u516C\u5712\u3067\u904A\u3093\u3067\u3044\u308B\u4EBA\u306E\u30AB\u30D0\u30F3\u3092\u3001\u30D9\u30F3\u30C1\u304B\u3089\u3053\u3063\u305D\u308A\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u4ED6\u4EBA\u306E\u30AB\u30D0\u30F3\u3092\u76D7\u3082\u3046\u3068\u3059\u308B\u7F6E\u304D\u5F15\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u30D9\u30F3\u30C1\u306E\u4ED6\u4EBA\u306E\u30AB\u30D0\u30F3\u3092\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u5E83\u5834\u308F\u304D\u306E\u30D9\u30F3\u30C1", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u516C\u5712\u306E\u5674\u6C34\u306E\u9AD8\u3055\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5468\u308A\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3001\u8B66\u5BDF\u3078\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u7121\u7406\u306B\u6B62\u3081\u306B\u884C\u304B\u305A\u3001\u5927\u4EBA\u3068\u8B66\u5BDF\u306B\u9023\u7D61\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u30AB\u30D0\u30F3\u3092\u596A\u3044\u8FD4\u305D\u3046\u3068\u3064\u304B\u307F\u304B\u304B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7A81\u304D\u98DB\u3070\u3055\u308C\u3066\u5927\u3051\u304C\u3092\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u4E00\u4EBA\u3067\u9060\u304F\u307E\u3067\u5F8C\u3092\u3064\u3051\u3066\u3044\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EBA\u901A\u308A\u306E\u5C11\u306A\u3044\u5834\u6240\u3078\u884C\u304F\u3068\u3068\u3066\u3082\u5371\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u7F6E\u304D\u5F15\u304D\u3092\u898B\u3066\u3082\u4E00\u4EBA\u3067\u7ACB\u3061\u5411\u304B\u308F\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_06",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "dangerous_jaywalk",
      title: "\u8D64\u4FE1\u53F7\u306E\u8ECA\u9053\u306B\u4F55\u5EA6\u3082\u98DB\u3073\u51FA\u3057\u3066\u8ECA\u3092\u6B62\u3081\u308B\u5371\u967A\u884C\u70BA",
      sceneDesc: "\u4EA4\u5DEE\u70B9\u3067\u8D64\u4FE1\u53F7\u306A\u306E\u306B\u4F55\u5EA6\u3082\u8ECA\u9053\u3078\u98DB\u3073\u51FA\u3057\u3001\u8D70\u3063\u3066\u304F\u308B\u8ECA\u3092\u6025\u30D6\u30EC\u30FC\u30AD\u3055\u305B\u3066\u3044\u3066\u5927\u5909\u5371\u967A\u3067\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u5927\u304D\u306A\u4E8B\u6545\u306B\u3064\u306A\u304C\u308A\u305D\u3046\u306A\u5371\u967A\u884C\u70BA\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3078\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u8D64\u4FE1\u53F7\u306E\u8ECA\u9053\u306B\u4F55\u5EA6\u3082\u98DB\u3073\u51FA\u3057\u3066\u5371\u967A", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u307E\u3060\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u4E8B\u6545\u306B\u306A\u308A\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u4FE1\u53F7\u6A5F\u306E\u9AD8\u3055\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u81EA\u5206\u306F\u5B89\u5168\u306A\u6B69\u9053\u306B\u3068\u3069\u307E\u308A\u3001\u5927\u4EBA\u3068\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u8ECA\u9053\u306B\u306F\u7D76\u5BFE\u306B\u51FA\u305A\u3001\u8B66\u5BDF\u5B98\u306B\u5B89\u5168\u306B\u4FDD\u8B77\u3057\u3066\u3082\u3089\u304A\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u98DB\u3073\u51FA\u3057\u3066\u8155\u3092\u5F15\u3063\u3071\u3063\u3066\u9023\u308C\u623B\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u307E\u3067\u8ECA\u306B\u3072\u304B\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u9762\u767D\u304C\u3063\u3066\u8FD1\u304F\u3067\u58F0\u3092\u304B\u3051\u3066\u304B\u3089\u304B\u3046",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u3092\u9A5A\u304B\u305B\u308B\u3068\u3055\u3089\u306B\u5371\u306A\u3044\u884C\u52D5\u306B\u3064\u306A\u304C\u308B\u3088\u3002"
        }
      ],
      explanation: "\u4E8B\u6545\u306B\u3064\u306A\u304C\u308B\u5371\u967A\u306A\u4EA4\u901A\u30C8\u30E9\u30D6\u30EB\u306F110\u756A\uFF01\u81EA\u5206\u306F\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u96E2\u308C\u3066\u901A\u5831\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_07",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "vandalism",
      title: "\u81EA\u52D5\u8CA9\u58F2\u6A5F\u3092\u5F37\u304F\u53E9\u3044\u3066\u58CA\u305D\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u81EA\u52D5\u8CA9\u58F2\u6A5F\u3092\u4F55\u5EA6\u3082\u5F37\u304F\u53E9\u3044\u305F\u308A\u8E74\u3063\u305F\u308A\u3057\u3066\u3001\u58CA\u3057\u3066\u4E2D\u8EAB\u3092\u53D6\u308D\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u7269\u3092\u58CA\u3057\u3066\u76D7\u3082\u3046\u3068\u3059\u308B\u884C\u70BA\u306F\u72AF\u7F6A\uFF01\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\u3002",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u81EA\u52D5\u8CA9\u58F2\u6A5F\u3092\u53E9\u3044\u3066\u58CA\u305D\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u6771\u5074\u306E\u901A\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u30AC\u30E9\u30B9\u304C\u5272\u308C\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u597D\u304D\u306A\u98F2\u307F\u7269\u306E\u540D\u524D\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u304A\u5E97\u306E\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u66B4\u308C\u3066\u3044\u308B\u4EBA\u306B\u306F\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u901A\u5831\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u300C\u58CA\u3057\u3061\u3083\u3060\u3081\u3060\u3088\uFF01\u300D\u3068\u3059\u3050\u8FD1\u304F\u3067\u6CE8\u610F\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8208\u596E\u3057\u3066\u3044\u308B\u4EBA\u306B\u8FD1\u3065\u304F\u306E\u306F\u3068\u3066\u3082\u5371\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3059\u3050\u96A3\u3067\u98F2\u307F\u7269\u3092\u8CB7\u304A\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7834\u7247\u304C\u98DB\u3093\u3060\u308A\u5DFB\u304D\u8FBC\u307E\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u7269\u3092\u58CA\u3057\u3066\u3044\u308B\u4EBA\u3092\u898B\u305F\u3089\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u8DDD\u96E2\u3092\u3068\u3063\u3066\u5927\u4EBA\u3084110\u756A\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_08",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "intruder",
      title: "\u4ED6\u4EBA\u306E\u5BB6\u306E\u30DD\u30B9\u30C8\u304B\u3089\u624B\u7D19\u3092\u629C\u304D\u53D6\u3063\u3066\u3044\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u3067\u3001\u3044\u304F\u3064\u3082\u306E\u5BB6\u306E\u30DD\u30B9\u30C8\u306B\u624B\u3092\u5165\u308C\u3066\u624B\u7D19\u3084\u90F5\u4FBF\u7269\u3092\u52DD\u624B\u306B\u629C\u304D\u53D6\u3063\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u4ED6\u4EBA\u306E\u90F5\u4FBF\u7269\u3092\u52DD\u624B\u306B\u629C\u304D\u53D6\u308B\u76D7\u96E3\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5BB6\u306E\u30DD\u30B9\u30C8\u304B\u3089\u90F5\u4FBF\u7269\u3092\u52DD\u624B\u306B\u629C\u304D\u53D6\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u5317\u5074\u306E\u901A\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30DD\u30B9\u30C8\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6C17\u3065\u304B\u308C\u306A\u3044\u3088\u3046\u306B\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u7121\u7406\u306B\u6B62\u3081\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u72B6\u6CC1\u3092\u4F1D\u3048\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u300C\u305D\u308C\u307C\u304F\u306E\u8FD1\u6240\u306E\u4EBA\u306E\u624B\u7D19\u3060\uFF01\u300D\u3068\u8FFD\u3044\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4E00\u4EBA\u3067\u8FFD\u3044\u304B\u3051\u308B\u3068\u5371\u306A\u3044\u76EE\u306B\u3042\u3046\u304B\u3082\u3057\u308C\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u76EE\u306E\u524D\u3067\u30B9\u30DE\u30DB\u3092\u5411\u3051\u3066\u64AE\u5F71\u3057\u7D9A\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u3092\u6012\u3089\u305B\u3066\u8972\u308F\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u90F5\u4FBF\u7269\u306E\u629C\u304D\u53D6\u308A\u306F\u72AF\u7F6A\u3067\u3059\u3002\u8FD1\u3065\u3044\u3066\u6CE8\u610F\u3057\u305F\u308A\u64AE\u5F71\u3057\u3088\u3046\u3068\u305B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_09",
      category: "crime",
      difficulty: "\u5FDC\u7528",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "intruder",
      title: "\u5B66\u6821\u306E\u88CF\u9580\u306E\u30D5\u30A7\u30F3\u30B9\u3092\u4E57\u308A\u8D8A\u3048\u3066\u4FB5\u5165",
      sceneDesc: "\u9589\u307E\u3063\u3066\u3044\u308B\u5B66\u6821\u306E\u88CF\u9580\u306E\u30D5\u30A7\u30F3\u30B9\u3092\u4E57\u308A\u8D8A\u3048\u3066\u3001\u6577\u5730\u306E\u4E2D\u306B\u4FB5\u5165\u3057\u3088\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u5B66\u6821\u3078\u306E\u4E0D\u6CD5\u4FB5\u5165\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3068\u5148\u751F\u3078\u3059\u3050\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5B66\u6821\u306E\u88CF\u9580\u306E\u30D5\u30A7\u30F3\u30B9\u3092\u4E57\u308A\u8D8A\u3048\u3066\u4FB5\u5165\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u88CF\u9580\u4ED8\u8FD1", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u6821\u5185\u306B\u5B50\u3069\u3082\u304C\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u904B\u52D5\u4F1A\u306E\u65E5\u7A0B\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u88CF\u9580\u306B\u8FD1\u3065\u304B\u305A\u3001\u3059\u3050\u8077\u54E1\u5BA4\u306E\u5148\u751F\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u81EA\u5206\u306E\u5B89\u5168\u3092\u5B88\u308A\u306A\u304C\u3089\u3059\u3050\u5148\u751F\u3068\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u300C\u3060\u308C\u3067\u3059\u304B\uFF01\u300D\u3068\u4E00\u4EBA\u3067\u8FD1\u3065\u3044\u3066\u78BA\u304B\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4E0D\u6CD5\u4FB5\u5165\u3057\u305F\u4EBA\u306B\u5B50\u3069\u3082\u4E00\u4EBA\u3067\u8FD1\u3065\u304F\u306E\u306F\u5927\u5909\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6821\u5EAD\u3067\u305D\u306E\u307E\u307E\u904A\u3073\u7D9A\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3059\u3050\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066\u5B89\u5168\u306A\u6559\u5BA4\u3084\u5834\u6240\u3078\u907F\u96E3\u3057\u3088\u3046\u3002"
        }
      ],
      explanation: "\u5B66\u6821\u306B\u52DD\u624B\u306B\u5165\u308D\u3046\u3068\u3059\u308B\u4EBA\u3092\u898B\u305F\u3089\u3001\u8FD1\u3065\u304B\u305A\u306B\u3059\u3050\u5148\u751F\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_10",
      category: "crime",
      difficulty: "\u5FDC\u7528",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "bike_theft",
      title: "\u99D0\u8F2A\u5834\u304B\u3089\u9375\u306E\u3064\u3044\u305F\u81EA\u8EE2\u8ECA\u3092\u7121\u7406\u3084\u308A\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u99C5\u306E\u99D0\u8F2A\u5834\u3067\u3001\u5F8C\u8F2A\u306B\u9375\u304C\u304B\u304B\u3063\u305F\u307E\u307E\u306E\u81EA\u8EE2\u8ECA\u3092\u6301\u3061\u4E0A\u3052\u3066\u8EFD\u30C8\u30E9\u30C3\u30AF\u306B\u7A4D\u3082\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u4ED6\u4EBA\u306E\u81EA\u8EE2\u8ECA\u3092\u7121\u7406\u3084\u308A\u6301\u3061\u53BB\u308B\u76D7\u96E3\u306E\u7591\u3044\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u9375\u306E\u304B\u304B\u3063\u305F\u81EA\u8EE2\u8ECA\u3092\u7121\u7406\u3084\u308A\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u6771\u5074\u306E\u99D0\u8F2A\u5834", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u96FB\u8ECA\u306E\u8ECA\u4E21\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u3065\u304B\u305A\u306B\u99C5\u54E1\u3055\u3093\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3001\u8B66\u5BDF\u3078\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u7121\u7406\u306B\u6B62\u3081\u306B\u884C\u304B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u8B66\u5BDF\u5B98\u306B\u4F1D\u3048\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u81EA\u8EE2\u8ECA\u306E\u30CF\u30F3\u30C9\u30EB\u3092\u3064\u304B\u3093\u3067\u5F15\u304D\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u306B\u5F15\u304D\u305A\u3089\u308C\u305F\u308A\u3051\u304C\u3092\u3059\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u8ECA\u306E\u5F8C\u308D\u306B\u7ACB\u3063\u3066\u767A\u9032\u3067\u304D\u306A\u3044\u3088\u3046\u306B\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u304C\u30D0\u30C3\u30AF\u3057\u3066\u3072\u304B\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308A\u7D76\u5BFE\u306B\u3060\u3081\u3060\u3088\uFF01"
        }
      ],
      explanation: "\u8ECA\u3092\u4F7F\u3063\u305F\u76D7\u96E3\u73FE\u5834\u3067\u306F\u3001\u8ECA\u306E\u524D\u306B\u7ACB\u3063\u305F\u308A\u6B62\u3081\u3088\u3046\u3068\u3059\u308B\u306E\u306F\u5927\u5909\u5371\u967A\u3067\u3059\u3002\u5B89\u5168\u306A\u5834\u6240\u304B\u3089110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_11",
      category: "crime",
      difficulty: "\u5FDC\u7528",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "stranger_lure",
      subtle: true,
      title: "\u516C\u5712\u3067\u77E5\u3089\u306A\u3044\u4EBA\u304C\u5B50\u3069\u3082\u3092\u8ECA\u3078\u8A98\u304A\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u516C\u5712\u308F\u304D\u306B\u6B62\u307E\u3063\u305F\u8ECA\u306E\u305D\u3070\u3067\u3001\u77E5\u3089\u306A\u3044\u4EBA\u304C\u5B50\u3069\u3082\u306B\u304A\u83D3\u5B50\u3092\u898B\u305B\u3066\u8155\u3092\u5F15\u304D\u3001\u8ECA\u3078\u4E57\u305B\u3088\u3046\u3068\u3057\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u9023\u308C\u53BB\u308A\u3084\u58F0\u304B\u3051\u306E\u4E0D\u5BE9\u306A\u884C\u52D5\u3092\u898B\u305F\u3089\u3001\u8FF7\u308F\u305A\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3068\u5468\u308A\u306E\u5927\u4EBA\u3078\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u77E5\u3089\u306A\u3044\u4EBA\u304C\u5B50\u3069\u3082\u3092\u7121\u7406\u3084\u308A\u8ECA\u306B\u4E57\u305B\u3088\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u5165\u308A\u53E3\u306E\u9053\u8DEF\u308F\u304D", required: true },
        { id: "r3", label: "\u5B50\u3069\u3082\u304C\u56F0\u3063\u3066\u3044\u308B\u69D8\u5B50\u3067\u5927\u5909\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u304A\u83D3\u5B50\u306E\u540D\u524D\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u81EA\u5206\u4E00\u4EBA\u3067\u8FD1\u3065\u304B\u305A\u3001\u3059\u3050\u8FD1\u304F\u306E\u5927\u4EBA\u3084\u304A\u5E97\u306B\u5927\u58F0\u3067\u52A9\u3051\u3092\u6C42\u3081\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5927\u4EBA\u306E\u529B\u3092\u501F\u308A\u3066\u3059\u3050\u8B66\u5BDF\u3078\u901A\u5831\u3059\u308B\u306E\u304C\u3044\u3061\u3070\u3093\u5B89\u5168\u3060\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u4E00\u4EBA\u3067\u76F8\u624B\u306E\u670D\u3092\u5F15\u3063\u5F35\u3063\u3066\u6226\u304A\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u307E\u3067\u9023\u308C\u53BB\u3089\u308C\u305F\u308A\u3051\u304C\u3092\u3055\u305B\u3089\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u304D\u3063\u3068\u77E5\u308A\u5408\u3044\u3060\u308D\u3046\u3068\u601D\u3063\u3066\u898B\u904E\u3054\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8155\u3092\u5F15\u304B\u308C\u3066\u56F0\u3063\u3066\u3044\u308B\u69D8\u5B50\u306A\u3089\u3001\u3059\u3050\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01"
        }
      ],
      explanation: "\u5B50\u3069\u3082\u3092\u7121\u7406\u3084\u308A\u8ECA\u306B\u4E57\u305B\u3088\u3046\u3068\u3059\u308B\u4E0D\u5BE9\u306A\u884C\u52D5\u3092\u898B\u305F\u3089\u3001\u4E00\u4EBA\u3067\u8FD1\u3065\u304B\u305A\u3001\u3059\u3050\u5468\u308A\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_12",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "vandalism",
      title: "\u99C5\u306E\u52DF\u91D1\u7BB1\u3092\u5DE5\u5177\u3067\u3053\u3058\u958B\u3051\u3088\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u99C5\u306E\u30B3\u30F3\u30B3\u30FC\u30B9\u306E\u3059\u307F\u3067\u3001\u7F6E\u304B\u308C\u3066\u3044\u308B\u52DF\u91D1\u7BB1\u306E\u9375\u3092\u30D0\u30FC\u30EB\u306E\u3088\u3046\u306A\u5DE5\u5177\u3067\u3053\u3058\u958B\u3051\u3088\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u52DF\u91D1\u7BB1\u3092\u58CA\u3057\u3066\u76D7\u3082\u3046\u3068\u3059\u308B\u306E\u306F\u72AF\u7F6A\uFF01\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3068\u99C5\u54E1\u3055\u3093\u3078\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u99C5\u306E\u52DF\u91D1\u7BB1\u3092\u5DE5\u5177\u3067\u3053\u3058\u958B\u3051\u3088\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u5165\u308A\u53E3\u306E\u30B3\u30F3\u30B3\u30FC\u30B9", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u5DE5\u5177\u3092\u6301\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u99C5\u306E\u5207\u7B26\u58F2\u308A\u5834\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u3065\u304B\u305A\u306B\u6539\u672D\u306E\u99C5\u54E1\u3055\u3093\u3078\u77E5\u3089\u305B\u3001\u8B66\u5BDF\u3078\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5DE5\u5177\u3092\u6301\u3063\u3066\u3044\u308B\u4EBA\u306B\u306F\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u99C5\u54E1\u3055\u3093\u3068\u8B66\u5BDF\u306B\u307E\u304B\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u300C\u3069\u308D\u307C\u3046\uFF01\u300D\u3068\u53EB\u3073\u306A\u304C\u3089\u98DB\u3073\u304B\u304B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5DE5\u5177\u3067\u3051\u304C\u3092\u3055\u305B\u3089\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308A\u5927\u5909\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3059\u3050\u305D\u3070\u3067\u9854\u3092\u3058\u3063\u3068\u306E\u305E\u304D\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u3092\u523A\u6FC0\u3057\u306A\u3044\u3088\u3046\u3001\u3057\u3063\u304B\u308A\u96E2\u308C\u3088\u3046\u3002"
        }
      ],
      explanation: "\u5DE5\u5177\u3067\u7269\u3092\u58CA\u3057\u3066\u3044\u308B\u4EBA\u306B\u306F\u7D76\u5BFE\u306B\u8FD1\u3065\u3044\u3066\u306F\u3044\u3051\u307E\u305B\u3093\u3002\u5B89\u5168\u306A\u8DDD\u96E2\u3092\u4FDD\u3063\u3066\u99C5\u54E1\u3055\u3093\u3068110\u756A\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_13",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "fence_peering",
      subtle: true,
      title: "\u5B66\u6821\u306E\u30D5\u30A7\u30F3\u30B9\u306E\u5916\u304B\u3089\u5B50\u3069\u3082\u3092\u3057\u3064\u3053\u304F\u64AE\u5F71\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5B66\u6821\u306E\u30D5\u30A7\u30F3\u30B9\u306E\u3059\u304D\u9593\u304B\u3089\u3001\u95A2\u4FC2\u8005\u3067\u306F\u306A\u3055\u305D\u3046\u306A\u4EBA\u304C\u6821\u5EAD\u306E\u5B50\u3069\u3082\u306B\u30AB\u30E1\u30E9\u3092\u5411\u3051\u7D9A\u3051\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u5B66\u6821\u306E\u5916\u304B\u3089\u5B50\u3069\u3082\u3092\u3057\u3064\u3053\u304F\u64AE\u5F71\u3059\u308B\u4E0D\u5BE9\u306A\u884C\u70BA\u306F\u3001\u5148\u751F\u3068\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5B66\u6821\u306E\u30D5\u30A7\u30F3\u30B9\u306E\u5916\u304B\u3089\u5B50\u3069\u3082\u3092\u3057\u3064\u3053\u304F\u64AE\u5F71\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u6821\u5EAD\u308F\u304D\u306E\u30D5\u30A7\u30F3\u30B9\u6CBF\u3044", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u5B50\u3069\u3082\u305F\u3061\u304C\u4E0D\u5B89\u305D\u3046\u306B\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30AB\u30E1\u30E9\u306E\u5024\u6BB5\u3092\u4E88\u60F3\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u30D5\u30A7\u30F3\u30B9\u304B\u3089\u96E2\u308C\u3001\u3059\u3050\u5148\u751F\u3084\u8077\u54E1\u5BA4\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u81EA\u5206\u3067\u554F\u3044\u8A70\u3081\u305A\u3001\u3059\u3050\u5148\u751F\u306B\u77E5\u3089\u305B\u3066\u5B89\u5168\u306B\u78BA\u8A8D\u3057\u3066\u3082\u3089\u304A\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u30D5\u30A7\u30F3\u30B9\u306B\u8FD1\u3065\u3044\u3066\u30AB\u30E1\u30E9\u3092\u624B\u3067\u6255\u3044\u306E\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3064\u304B\u307E\u308C\u305F\u308A\u30C8\u30E9\u30D6\u30EB\u306B\u5DFB\u304D\u8FBC\u307E\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u30AB\u30E1\u30E9\u306B\u5411\u304B\u3063\u3066\u30D4\u30FC\u30B9\u3057\u3066\u8A71\u3057\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u77E5\u3089\u306A\u3044\u4EBA\u306B\u8FD1\u3065\u3044\u305F\u308A\u500B\u4EBA\u60C5\u5831\u3092\u8A71\u3057\u3066\u306F\u3044\u3051\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u5B66\u6821\u306E\u307E\u308F\u308A\u3067\u4E0D\u5BE9\u306A\u64AE\u5F71\u3084\u5F85\u3061\u4F0F\u305B\u3092\u898B\u304B\u3051\u305F\u3089\u3001\u8FD1\u3065\u304B\u305A\u306B\u3059\u3050\u5148\u751F\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3066\u8B66\u5BDF\u3078\u9023\u7D61\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_14",
      category: "crime",
      difficulty: "\u5FDC\u7528",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "store_argument",
      title: "\u5546\u5E97\u8857\u3067\u5927\u58F0\u3067\u6012\u9CF4\u308A\u5408\u3044\u7269\u3092\u6295\u3052\u3064\u3051\u3066\u3044\u308B",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u304A\u5E97\u306E\u524D\u3067\u3001\u5927\u58F0\u3067\u6012\u9CF4\u308A\u5408\u3044\u306A\u304C\u3089\u770B\u677F\u3084\u8377\u7269\u3092\u6295\u3052\u3064\u3051\u3066\u3044\u3066\u3001\u901A\u884C\u4EBA\u306B\u5F53\u305F\u308A\u305D\u3046\u3067\u5371\u967A\u3067\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u7269\u3092\u6295\u3052\u305F\u308A\u66B4\u308C\u3066\u3044\u308B\u30C8\u30E9\u30D6\u30EB\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u3059\u3050\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u304A\u5E97\u306E\u524D\u3067\u6012\u9CF4\u308A\u5408\u3044\u3001\u7269\u3092\u6295\u3052\u3064\u3051\u3066\u5371\u967A", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u4E2D\u307B\u3069\u306E\u304A\u5E97\u306E\u524D", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u898B\u3048\u306A\u3044\u304C\u5F53\u305F\u308A\u305D\u3046\u3067\u5371\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30B1\u30F3\u30AB\u306E\u7406\u7531\u3092\u4E88\u60F3\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u5B89\u5168\u306A\u5834\u6240\u3078\u5927\u304D\u304F\u96E2\u308C\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3084\u304A\u5E97\u304B\u3089\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u7269\u304C\u98DB\u3093\u3067\u304F\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u3001\u5DFB\u304D\u8FBC\u307E\u308C\u306A\u3044\u5834\u6240\u3078\u3059\u3050\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "2\u4EBA\u306E\u9593\u306B\u5165\u3063\u3066\u300C\u30B1\u30F3\u30AB\u306F\u3084\u3081\u3066\uFF01\u300D\u3068\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8208\u596E\u3057\u3066\u3044\u308B\u4EBA\u306E\u9593\u306B\u5165\u308B\u3068\u5927\u3051\u304C\u3092\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3059\u3050\u8FD1\u304F\u3067\u7ACB\u3061\u6B62\u307E\u3063\u3066\u305A\u3063\u3068\u898B\u7269\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6295\u3052\u3089\u308C\u305F\u7269\u304C\u5F53\u305F\u3063\u305F\u308A\u3001\u5DFB\u304D\u8FBC\u307E\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u66B4\u308C\u3066\u3044\u308B\u4EBA\u3084\u6FC0\u3057\u3044\u30B1\u30F3\u30AB\u3092\u898B\u305F\u3089\u3001\u7D76\u5BFE\u306B\u9593\u306B\u5165\u3063\u305F\u308A\u898B\u7269\u305B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3066110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_15",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "porch_theft",
      subtle: true,
      title: "\u7384\u95A2\u5148\u306E\u5B85\u914D\u8377\u7269\u3092\u3053\u3063\u305D\u308A\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u914D\u9054\u54E1\u3067\u306F\u306A\u3044\u4EBA\u304C\u30AD\u30E7\u30ED\u30AD\u30E7\u30ED\u8FBA\u308A\u3092\u3046\u304B\u304C\u3044\u306A\u304C\u3089\u3001\u4ED6\u4EBA\u306E\u5BB6\u306E\u7384\u95A2\u5148\u306B\u7F6E\u304B\u308C\u305F\u8377\u7269\u3092\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u4ED6\u4EBA\u306E\u8377\u7269\u3092\u52DD\u624B\u306B\u6301\u3061\u53BB\u308B\u76D7\u96E3\uFF08\u7F6E\u304D\u914D\u6CE5\u68D2\uFF09\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u7384\u95A2\u5148\u306B\u7F6E\u304B\u308C\u305F\u8377\u7269\u3092\u52DD\u624B\u306B\u6301\u3061\u53BB\u308D\u3046\u3068\u3057\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u6771\u5074\u306E\u5BB6\u306E\u7384\u95A2\u524D", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u3001\u30AD\u30E7\u30ED\u30AD\u30E7\u30ED\u3057\u3066\u9003\u3052\u3088\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u8377\u7269\u306E\u4E2D\u8EAB\u304C\u4F55\u304B\u5F53\u3066\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u3065\u304B\u305A\u306B\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3001\u8B66\u5BDF\u3078\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u914D\u9054\u54E1\u3055\u3093\u3068\u306E\u3061\u304C\u3044\u3092\u3088\u304F\u89B3\u5BDF\u3067\u304D\u305F\u306D\u3002\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u901A\u5831\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u8D70\u3063\u3066\u884C\u3063\u3066\u8377\u7269\u3092\u5F15\u3063\u5F35\u3063\u3066\u53D6\u308A\u8FD4\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7A81\u304D\u98DB\u3070\u3055\u308C\u3066\u3051\u304C\u3092\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u4E00\u4EBA\u3067\u5BB6\u307E\u3067\u3053\u3063\u305D\u308A\u5F8C\u3092\u3064\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5F8C\u3092\u3064\u3051\u308B\u3068\u6C17\u3065\u304B\u308C\u3066\u5371\u967A\u306A\u76EE\u306B\u3042\u3046\u3088\u3002"
        }
      ],
      explanation: "\u914D\u9054\u54E1\u3055\u3093\u304C\u30A4\u30F3\u30BF\u30FC\u30DB\u30F3\u3092\u62BC\u3057\u3066\u5C4A\u3051\u308B\u59FF\u3068\u3061\u304C\u3044\u3001\u8FBA\u308A\u3092\u3046\u304B\u304C\u3044\u306A\u304C\u3089\u52DD\u624B\u306B\u6301\u3061\u53BB\u308B\u306E\u306F\u76D7\u96E3\u3067\u3059\u3002\u8FD1\u3065\u304B\u305A110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_16",
      category: "crime",
      difficulty: "\u57FA\u672C",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "suspicious_follow",
      title: "\u99C5\u306E\u307E\u308F\u308A\u3067\u5B50\u3069\u3082\u306E\u3042\u3068\u3092\u3057\u3064\u3053\u304F\u3064\u3044\u3066\u304F\u308B\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u99C5\u306E\u30ED\u30FC\u30BF\u30EA\u30FC\u304B\u3089\u5E30\u308B\u5B50\u3069\u3082\u306E\u3059\u3050\u5F8C\u308D\u3092\u3001\u77E5\u3089\u306A\u3044\u4EBA\u304C\u4E0D\u81EA\u7136\u306A\u8DDD\u96E2\u3067\u3058\u3063\u3068\u898B\u306A\u304C\u3089\u4F55\u5EA6\u3082\u5F8C\u3092\u3064\u3051\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u5F8C\u3092\u3064\u3051\u3089\u308C\u308B\u4E0D\u5BE9\u306A\u884C\u52D5\u3092\u898B\u305F\u3089\u3001\u3059\u3050\u5927\u4EBA\u306E\u3044\u308B\u5834\u6240\u3078\u907F\u96E3\u3057\u3066\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5B50\u3069\u3082\u306E\u3042\u3068\u3092\u3057\u3064\u3053\u304F\u3064\u3051\u3066\u3044\u308B\u4E0D\u5BE9\u306A\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u30ED\u30FC\u30BF\u30EA\u30FC\u304B\u3089\u897F\u3078\u5411\u304B\u3046\u6B69\u9053", required: true },
        { id: "r3", label: "\u5B50\u3069\u3082\u304C\u6016\u304C\u3063\u3066\u6025\u304E\u8DB3\u306B\u306A\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u99C5\u306E\u6642\u8A08\u306E\u91DD\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u4E00\u4EBA\u306B\u306A\u3089\u305A\u3001\u3059\u3050\u99C5\u54E1\u3055\u3093\u3084\u8FD1\u304F\u306E\u300C\u5B50\u3069\u3082110\u756A\u306E\u5BB6\u300D\u30FB\u304A\u5E97\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5927\u4EBA\u306E\u3044\u308B\u660E\u308B\u3044\u5834\u6240\u3078\u3059\u3050\u907F\u96E3\u3057\u3066\u52A9\u3051\u3092\u6C42\u3081\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u632F\u308A\u5411\u3044\u3066\u300C\u3064\u3044\u3066\u3053\u306A\u3044\u3067\uFF01\u300D\u3068\u4E00\u4EBA\u3067\u6012\u9CF4\u308A\u3064\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u3092\u523A\u6FC0\u3059\u308B\u3068\u3064\u304B\u307E\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u304B\u3089\u3001\u3059\u3050\u5927\u4EBA\u306E\u3044\u308B\u5834\u6240\u3078\u9003\u3052\u3088\u3046\u3002"
        },
        {
          id: "a3",
          label: "\u4EBA\u901A\u308A\u306E\u306A\u3044\u7D30\u3044\u88CF\u9053\u306B\u9003\u3052\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EBA\u76EE\u306E\u306A\u3044\u9053\u306F\u304B\u3048\u3063\u3066\u5371\u306A\u3044\u3088\u3002\u304A\u5E97\u3084\u99C5\u306A\u3069\u4EBA\u304C\u305F\u304F\u3055\u3093\u3044\u308B\u5834\u6240\u3078\u884C\u3053\u3046\uFF01"
        }
      ],
      explanation: "\u5F8C\u308D\u3092\u3064\u3051\u3089\u308C\u3066\u3044\u308B\u3068\u611F\u3058\u305F\u308A\u898B\u304B\u3051\u305F\u308A\u3057\u305F\u3089\u3001\u4EBA\u901A\u308A\u306E\u591A\u3044\u304A\u5E97\u3084\u99C5\u54E1\u3055\u3093\u306E\u3068\u3053\u308D\u3078\u907F\u96E3\u3057\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "crime_17",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "stranger_lure",
      title: "\u5546\u5E97\u8857\u306E\u88CF\u9053\u3067\u77E5\u3089\u306A\u3044\u4EBA\u304C\u5B50\u3069\u3082\u3092\u8A98\u3063\u3066\u3044\u308B",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u3059\u307F\u306E\u4EBA\u901A\u308A\u304C\u5C11\u306A\u3044\u5834\u6240\u3067\u3001\u77E5\u3089\u306A\u3044\u4EBA\u304C\u5B50\u3069\u3082\u306B\u300C\u4EBA\u6C17\u306E\u304A\u3082\u3061\u3083\u3092\u3042\u3052\u308B\u304B\u3089\u3053\u3063\u3061\u3078\u304A\u3044\u3067\u300D\u3068\u8155\u3092\u5F15\u3044\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u77E5\u3089\u306A\u3044\u4EBA\u304C\u5B50\u3069\u3082\u3092\u8A98\u3063\u3066\u9023\u308C\u3066\u884C\u3053\u3046\u3068\u3059\u308B\u306E\u306F\u5927\u5909\u5371\u967A\uFF01\u3059\u3050\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3068\u5927\u4EBA\u3078\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u77E5\u3089\u306A\u3044\u4EBA\u304C\u5B50\u3069\u3082\u306B\u58F0\u3092\u304B\u3051\u3066\u9023\u308C\u3066\u884C\u3053\u3046\u3068\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u5357\u5074\u306E\u7D30\u3044\u8DEF\u5730", required: true },
        { id: "r3", label: "\u5B50\u3069\u3082\u304C\u6238\u60D1\u3063\u3066\u3044\u3066\u5371\u306A\u3044\u72B6\u6CC1", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u304A\u3082\u3061\u3083\u306E\u5024\u6BB5\u3092\u4E88\u60F3\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u81EA\u5206\u3060\u3051\u3067\u8FD1\u3065\u304B\u305A\u3001\u3059\u3050\u8FD1\u304F\u306E\u304A\u5E97\u306E\u5927\u4EBA\u306B\u5927\u58F0\u3067\u77E5\u3089\u305B\u3066\u8B66\u5BDF\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5546\u5E97\u8857\u306E\u304A\u5E97\u306E\u5927\u4EBA\u306B\u3059\u3050\u52A9\u3051\u3092\u6C42\u3081\u3066\u3001\u307F\u3093\u306A\u3067\u5B88\u308D\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u81EA\u5206\u3082\u304A\u3082\u3061\u3083\u304C\u307B\u3057\u3044\u306E\u3067\u8FD1\u3065\u3044\u3066\u8A71\u3057\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u77E5\u3089\u306A\u3044\u4EBA\u306E\u7518\u3044\u8A98\u3044\u306B\u306F\u7D76\u5BFE\u306B\u3064\u3044\u3066\u884C\u3063\u3066\u306F\u3044\u3051\u306A\u3044\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u6016\u304F\u306A\u3063\u305F\u306E\u3067\u3060\u308C\u306B\u3082\u8A00\u308F\u305A\u306B\u5E30\u3063\u3066\u3057\u307E\u3046",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3059\u3050\u8FD1\u304F\u306E\u304A\u5E97\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308C\u3070\u3001\u305D\u306E\u5B50\u3092\u52A9\u3051\u308B\u3053\u3068\u304C\u3067\u304D\u308B\u3088\u3002"
        }
      ],
      explanation: "\u300C\u3044\u304B\u306E\u304A\u3059\u3057\uFF08\u3044\u304B\u306A\u3044\u30FB\u306E\u3089\u306A\u3044\u30FB\u304A\u304A\u3054\u3048\u3092\u3060\u3059\u30FB\u3059\u3050\u9003\u3052\u308B\u30FB\u3057\u3089\u305B\u308B\uFF09\u300D\u3092\u601D\u3044\u51FA\u305D\u3046\uFF01\u898B\u304B\u3051\u305F\u3089\u3059\u3050\u5927\u4EBA\u3068110\u756A\u3078\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "crime_18",
      category: "crime",
      difficulty: "\u6A19\u6E96",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "fence_peering",
      subtle: true,
      title: "\u516C\u5712\u306E\u30C8\u30A4\u30EC\u306E\u307E\u308F\u308A\u3092\u3046\u308D\u3046\u308D\u3057\u3066\u4E2D\u3092\u306E\u305E\u3044\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u516C\u5712\u306E\u516C\u8846\u30C8\u30A4\u30EC\u306E\u5165\u308A\u53E3\u4ED8\u8FD1\u3092\u3001\u7528\u4E8B\u3082\u306A\u3055\u305D\u3046\u306A\u4EBA\u304C\u4F55\u5EA6\u3082\u884C\u3063\u305F\u308A\u6765\u305F\u308A\u3057\u306A\u304C\u3089\u4E2D\u3092\u306E\u305E\u304D\u8FBC\u3093\u3067\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u516C\u5712\u306E\u30C8\u30A4\u30EC\u3092\u306E\u305E\u304D\u8FBC\u3080\u4E0D\u5BE9\u306A\u884C\u52D5\u3092\u898B\u305F\u3089\u3001\u8FD1\u3065\u304B\u305A\u306B\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3068\u5468\u308A\u306E\u5927\u4EBA\u3078\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u516C\u5712\u306E\u30C8\u30A4\u30EC\u306E\u307E\u308F\u308A\u3092\u3046\u308D\u3046\u308D\u3057\u3066\u4E2D\u3092\u306E\u305E\u3044\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u5317\u5074\u306E\u30C8\u30A4\u30EC\u4ED8\u8FD1", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u5B50\u3069\u3082\u304C\u8FD1\u304F\u3067\u904A\u3093\u3067\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u516C\u5712\u306E\u6728\u306E\u672C\u6570\u3092\u6570\u3048\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u30C8\u30A4\u30EC\u306B\u8FD1\u3065\u304B\u305A\u3001\u660E\u308B\u304F\u4EBA\u306E\u591A\u3044\u5834\u6240\u3078\u79FB\u52D5\u3057\u3066\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u4EBA\u76EE\u306E\u5C11\u306A\u3044\u30C8\u30A4\u30EC\u4ED8\u8FD1\u306F\u4E00\u4EBA\u3067\u8FD1\u3065\u304B\u305A\u3001\u3059\u3050\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u300C\u4F55\u3057\u3066\u308B\u3093\u3067\u3059\u304B\uFF1F\u300D\u3068\u4E00\u4EBA\u3067\u8FD1\u3065\u3044\u3066\u8A71\u3057\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4E0D\u5BE9\u306A\u4EBA\u306B\u4E00\u4EBA\u3067\u8A71\u3057\u304B\u3051\u308B\u306E\u306F\u3068\u3066\u3082\u5371\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6728\u306E\u9670\u306B\u96A0\u308C\u3066\u305A\u3063\u3068\u898B\u5F35\u308A\u7D9A\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u898B\u3064\u304B\u3063\u305F\u3089\u9003\u3052\u9045\u308C\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u3001\u3059\u3050\u4EBA\u306E\u591A\u3044\u5834\u6240\u3078\u96E2\u308C\u3088\u3046\u3002"
        }
      ],
      explanation: "\u516C\u5712\u306E\u30C8\u30A4\u30EC\u306A\u3069\u4EBA\u76EE\u304C\u5C11\u306A\u3044\u5834\u6240\u3067\u4E0D\u5BE9\u306A\u884C\u52D5\u3092\u898B\u305F\u3089\u3001\u4E00\u4EBA\u3067\u8FD1\u3065\u304B\u305A\u3059\u3050\u5927\u4EBA\u306E\u3044\u308B\u5834\u6240\u3078\u96E2\u308C\u3066110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    }
  ];

  // src/data/scenariosWaterComprehensive.ts
  var WATER_DISASTER_SCENARIOS = [
    {
      id: "water_01",
      category: "water_disaster",
      difficulty: "\u57FA\u672C",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "drowning",
      title: "\u5DDD\u3067\u4EBA\u304C\u304A\u307C\u308C\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u5DDD\u306E\u4E2D\u3067\u4EBA\u304C\u6D41\u3055\u308C\u3001\u624B\u3092\u3070\u305F\u3064\u304B\u305B\u3066\u52A9\u3051\u3092\u547C\u3093\u3067\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u5DDD\u3067\u304A\u307C\u308C\u3066\u3044\u308B\u4EBA\u3092\u6551\u52A9\u3059\u308B\u3068\u304D\u306F\u3001\u6D88\u9632\u30FB\u6551\u52A9\u968A\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5DDD\u3067\u4EBA\u304C\u304A\u307C\u308C\u3066\u6D41\u3055\u308C\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u6771\u306E\u5DDD\u3001\u6A4B\u306E\u8FD1\u304F", required: true },
        { id: "r3", label: "\u304A\u307C\u308C\u3066\u3044\u308B\u306E\u306F1\u4EBA\u3001\u52A9\u3051\u3092\u6C42\u3081\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6A4B\u3092\u4F5C\u3063\u305F\u5E74\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7D76\u5BFE\u306B\u5DDD\u3078\u98DB\u3073\u8FBC\u307E\u305A\u3001\u5927\u58F0\u3067\u5927\u4EBA\u3092\u547C\u3073\u3001\u6D6E\u304F\u7269\u304C\u3042\u308C\u3070\u5CB8\u304B\u3089\u6295\u3052\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u81EA\u5206\u3067\u98DB\u3073\u8FBC\u3080\u3068\u4E00\u7DD2\u306B\u6D41\u3055\u308C\u308B\u304B\u3089\u3001\u5CB8\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u6CF3\u304E\u304C\u5F97\u610F\u306A\u306E\u3067\u81EA\u5206\u3067\u5DDD\u306B\u98DB\u3073\u8FBC\u3093\u3067\u52A9\u3051\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5DDD\u306E\u6D41\u308C\u306F\u898B\u305F\u76EE\u3088\u308A\u305A\u3063\u3068\u5F37\u304F\u3001\u52A9\u3051\u3088\u3046\u3068\u3057\u305F\u4EBA\u3082\u304A\u307C\u308C\u3066\u3057\u307E\u3046\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u6C34\u8FBA\u30AE\u30EA\u30AE\u30EA\u307E\u3067\u4E0B\u308A\u3066\u624B\u3092\u4F38\u3070\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5F15\u3063\u5F35\u3089\u308C\u3066\u81EA\u5206\u3082\u5DDD\u306B\u843D\u3061\u3066\u3057\u307E\u3046\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u6C34\u306E\u4E8B\u6545\u3067\u3044\u3061\u3070\u3093\u5927\u5207\u306A\u30EB\u30FC\u30EB\u306F\u300C\u7D76\u5BFE\u306B\u81EA\u5206\u3067\u5DDD\u3078\u98DB\u3073\u8FBC\u307E\u306A\u3044\u3053\u3068\u300D\u3002\u3059\u3050119\u756A\u3057\u3066\u5927\u4EBA\u3092\u547C\u3073\u3001\u5B89\u5168\u306A\u5CB8\u304B\u3089\u6D6E\u304F\u7269\u3092\u6295\u3052\u3088\u3046\u3002"
    },
    {
      id: "water_02",
      category: "water_disaster",
      difficulty: "\u57FA\u672C",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "river_stranded",
      title: "\u5DDD\u306E\u5897\u6C34\u3067\u4E2D\u6D32\u306B\u53D6\u308A\u6B8B\u3055\u308C\u305F\u4EBA",
      sceneDesc: "\u96E8\u304C\u964D\u3063\u3066\u5DDD\u306E\u6C34\u304C\u6025\u306B\u5897\u3048\u3001\u5DDD\u306E\u771F\u3093\u4E2D\u306E\u4E2D\u6D32\u306B\u4EBA\u304C\u53D6\u308A\u6B8B\u3055\u308C\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u5897\u6C34\u3067\u53D6\u308A\u6B8B\u3055\u308C\u305F\u4EBA\u306E\u6551\u52A9\u306F\u3001\u6D88\u9632\u30FB\u6551\u52A9\u968A\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5DDD\u304C\u5897\u6C34\u3057\u3066\u4E2D\u6D32\u306B\u4EBA\u304C\u53D6\u308A\u6B8B\u3055\u308C\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5DDD\u306E\u6A4B\u3088\u308A\u4E0B\u6D41\u306E\u4E2D\u6D32", required: true },
        { id: "r3", label: "1\u4EBA\u304C\u53D6\u308A\u6B8B\u3055\u308C\u3066\u3044\u3066\u6C34\u304C\u5897\u3048\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6628\u65E5\u306E\u964D\u6C34\u91CF\u3092\u4E88\u60F3\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5824\u9632\u306E\u4E0A\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089119\u756A\u3057\u3001\u5468\u308A\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5897\u6C34\u3057\u305F\u5DDD\u306B\u306F\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u6551\u52A9\u968A\u3092\u5F85\u3068\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6D45\u305D\u3046\u306B\u898B\u3048\u308B\u3068\u3053\u308D\u3092\u6B69\u3044\u3066\u52A9\u3051\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5897\u6C34\u3057\u305F\u5DDD\u306F\u3072\u3056\u306E\u9AD8\u3055\u3067\u3082\u8DB3\u3092\u3068\u3089\u308C\u3066\u6D41\u3055\u308C\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5DDD\u8FBA\u307E\u3067\u4E0B\u308A\u3066\u30ED\u30FC\u30D7\u3092\u5C4A\u3051\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u6C34\u4F4D\u304C\u4E0A\u304C\u308B\u3068\u81EA\u5206\u3082\u9003\u3052\u3089\u308C\u306A\u304F\u306A\u308B\u3088\u3002"
        }
      ],
      explanation: "\u5897\u6C34\u3057\u305F\u5DDD\u306F\u6D41\u308C\u304C\u3068\u3066\u3082\u901F\u304F\u5371\u967A\u3067\u3059\u3002\u81EA\u5206\u3067\u306F\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u5824\u9632\u306E\u4E0A\u304B\u3089119\u756A\u3057\u3066\u6551\u52A9\u968A\u306B\u307E\u304B\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "water_03",
      category: "water_disaster",
      difficulty: "\u57FA\u672C",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "drowning",
      title: "\u6A4B\u306E\u8FD1\u304F\u3067\u5B50\u3069\u3082\u304C\u5DDD\u306B\u843D\u3061\u305F",
      sceneDesc: "\u6A4B\u306E\u305F\u3082\u3068\u306E\u5DDD\u8FBA\u3067\u3001\u5B50\u3069\u3082\u304C\u8DB3\u3092\u6ED1\u3089\u305B\u3066\u5DDD\u306B\u843D\u3061\u3066\u3057\u307E\u3044\u307E\u3057\u305F\uFF01",
      correctNumber: "119",
      numberHint: "\u5DDD\u306B\u843D\u3061\u305F\u4EBA\u3092\u52A9\u3051\u308B\u3068\u304D\u306F\u3001\u3059\u3050\u6D88\u9632\u30FB\u6551\u6025\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5B50\u3069\u3082\u304C\u5DDD\u306B\u843D\u3061\u3066\u304A\u307C\u308C\u305D\u3046", required: true },
        { id: "r2", label: "\u5DDD\u306B\u304B\u304B\u308B\u6A4B\u306E\u3059\u3050\u8FD1\u304F", required: true },
        { id: "r3", label: "\u843D\u3061\u305F\u306E\u306F\u5B50\u3069\u30821\u4EBA", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5DDD\u306E\u8272\u304C\u304D\u308C\u3044\u304B\u3069\u3046\u304B\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5DDD\u306B\u306F\u5165\u3089\u305A\u3001\u3059\u3050\u5927\u4EBA\u3092\u547C\u3093\u3067\u300C\u6D6E\u3044\u3066\u5F85\u3066\u300D\u3068\u5CB8\u304B\u3089\u58F0\u3092\u304B\u3051\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u98DB\u3073\u8FBC\u307E\u305A\u306B\u5927\u4EBA\u3068\u6551\u52A9\u968A\u3092\u547C\u3073\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u898B\u5B88\u308D\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u3059\u3050\u306B\u5DDD\u3078\u98DB\u3073\u8FBC\u3093\u3067\u5F15\u304D\u4E0A\u3052\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B50\u3069\u3082\u540C\u58EB\u3067\u52A9\u3051\u3088\u3046\u3068\u3057\u3066\u98DB\u3073\u8FBC\u3080\u306E\u306F\u3068\u3066\u3082\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6016\u304F\u306A\u3063\u3066\u3060\u308C\u306B\u3082\u8A00\u308F\u305A\u5E30\u3063\u3066\u3057\u307E\u3046",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4E00\u79D2\u3067\u3082\u65E9\u304F\u5927\u4EBA\u3068119\u756A\u306B\u77E5\u3089\u305B\u308B\u3053\u3068\u304C\u547D\u3092\u6551\u3046\u3088\u3002"
        }
      ],
      explanation: "\u53CB\u3060\u3061\u304C\u5DDD\u306B\u843D\u3061\u3066\u3082\u7D76\u5BFE\u306B\u98DB\u3073\u8FBC\u3093\u3067\u306F\u3044\u3051\u307E\u305B\u3093\u3002\u3059\u3050119\u756A\u3057\u3066\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u30DA\u30C3\u30C8\u30DC\u30C8\u30EB\u306A\u3069\u6D6E\u304F\u7269\u3092\u5CB8\u304B\u3089\u6295\u3052\u3088\u3046\u3002"
    },
    {
      id: "water_04",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "mountain",
      locationName: "\u88CF\u5C71\u30FB\u6797",
      visualType: "landslide",
      title: "\u88CF\u5C71\u3067\u571F\u7802\u304C\u5D29\u308C\u59CB\u3081\u3066\u3044\u308B",
      sceneDesc: "\u5927\u96E8\u306E\u3042\u3068\u3001\u88CF\u5C71\u306E\u659C\u9762\u304B\u3089\u8336\u8272\u3044\u6CE5\u6C34\u3068\u5C0F\u77F3\u304C\u30D1\u30E9\u30D1\u30E9\u3068\u5D29\u308C\u843D\u3061\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u571F\u7802\u5D29\u308C\u306E\u5371\u967A\u3084\u707D\u5BB3\u306E\u901A\u5831\u306F\u300C119\u756A\u300D\uFF08\u307E\u305F\u306F110\u756A\uFF09\u3067\u6025\u3044\u3067\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5C71\u306E\u659C\u9762\u304B\u3089\u6CE5\u6C34\u3068\u571F\u7802\u304C\u5D29\u308C\u59CB\u3081\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5317\u897F\u306B\u3042\u308B\u88CF\u5C71\u306E\u3075\u3082\u3068", required: true },
        { id: "r3", label: "\u8FD1\u304F\u306B\u4EBA\u304C\u3044\u306A\u3044\u304B\u78BA\u8A8D\u3067\u304D\u306A\u3044\u304C\u5927\u5909\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5C71\u306E\u6728\u306E\u7A2E\u985E\u3092\u8AAC\u660E\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5C71\u304B\u3089\u3059\u3050\u96E2\u308C\u3066\u9811\u4E08\u306A\u5EFA\u7269\u3084\u9AD8\u3044\u5834\u6240\u3078\u907F\u96E3\u3057\u3001\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5C0F\u77F3\u3084\u6CE5\u6C34\u306F\u571F\u7802\u5D29\u308C\u306E\u524D\u3076\u308C\u3002\u3059\u3050\u96E2\u308C\u3066\u907F\u96E3\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u5C71\u306E\u3059\u3050\u305D\u3070\u307E\u3067\u884C\u3063\u3066\u3069\u308C\u304F\u3089\u3044\u5D29\u308C\u3066\u3044\u308B\u304B\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5927\u304D\u306A\u571F\u7802\u304C\u4E00\u6C17\u306B\u5D29\u308C\u3066\u98F2\u307F\u8FBC\u307E\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u307E\u3060\u5C0F\u3055\u3044\u304B\u3089\u5927\u4E08\u592B\u3068\u601D\u3063\u3066\u3075\u3082\u3068\u3067\u5F85\u3064",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u571F\u7802\u5D29\u308C\u306F\u524D\u3076\u308C\u306E\u3059\u3050\u3042\u3068\u306B\u4E00\u6C17\u306B\u8D77\u304D\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u659C\u9762\u304B\u3089\u306E\u6CE5\u6C34\u30FB\u5C0F\u77F3\u30FB\u5730\u9CF4\u308A\u306F\u571F\u7802\u707D\u5BB3\u306E\u524D\u3076\u308C\u3067\u3059\u3002\u898B\u305F\u3089\u3059\u3050\u5C71\u304B\u3089\u96E2\u308C\u3066\u907F\u96E3\u3057\u3001\u5927\u4EBA\u3068119\u756A\u3078\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "water_05",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "fallen_tree",
      title: "\u5F37\u98A8\u3067\u5927\u6728\u304C\u5012\u308C\u3066\u9053\u3092\u3075\u3055\u3044\u3060",
      sceneDesc: "\u5F37\u3044\u98A8\u3067\u5B66\u6821\u306E\u308F\u304D\u306E\u5927\u304D\u306A\u6728\u304C\u5012\u308C\u3001\u6B69\u9053\u3068\u8ECA\u9053\u3092\u3075\u3055\u3044\u3067\u3044\u307E\u3059\u3002\u3051\u304C\u4EBA\u306F\u3044\u307E\u305B\u3093\u3002",
      correctNumber: "110",
      numberHint: "\u3051\u304C\u4EBA\u304C\u304A\u3089\u305A\u9053\u8DEF\u304C\u3075\u3055\u304C\u308C\u3066\u901A\u884C\u304C\u5371\u967A\u306A\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5927\u304D\u306A\u6728\u304C\u5012\u308C\u3066\u9053\u8DEF\u3092\u3075\u3055\u3044\u3067\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u6771\u5074\u306E\u9053\u8DEF", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u8ECA\u3084\u4EBA\u304C\u901A\u308C\u305A\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6728\u306E\u5E74\u9F62\u3092\u4E88\u60F3\u3057\u3066\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5012\u308C\u305F\u6728\u3084\u8FD1\u304F\u306E\u6728\u306E\u4E0B\u304B\u3089\u96E2\u308C\u3001\u5148\u751F\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u96FB\u7DDA\u3092\u5DFB\u304D\u8FBC\u3093\u3067\u3044\u305F\u308A\u5225\u306E\u679D\u304C\u843D\u3061\u3066\u304F\u308B\u3053\u3068\u3082\u3042\u308B\u304B\u3089\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u5012\u308C\u305F\u6728\u306E\u4E0A\u3092\u4E57\u308A\u8D8A\u3048\u3066\u901A\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6728\u304C\u52D5\u3044\u305F\u308A\u3001\u3061\u304E\u308C\u305F\u96FB\u7DDA\u306B\u89E6\u308C\u3066\u611F\u96FB\u3059\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u679D\u3092\u5F15\u3063\u5F35\u3063\u3066\u81EA\u5206\u3067\u3069\u304B\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u91CD\u3044\u6728\u306F\u52D5\u304F\u3068\u4E0B\u6577\u304D\u306B\u306A\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u5F37\u98A8\u3067\u5012\u308C\u305F\u6728\u306B\u306F\u96FB\u7DDA\u304C\u7D61\u3093\u3067\u3044\u308B\u3053\u3068\u3082\u3042\u308A\u307E\u3059\u3002\u8FD1\u3065\u304B\u305A\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u3068110\u756A\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "water_06",
      category: "water_disaster",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "fallen_wire",
      title: "\u5207\u308C\u305F\u96FB\u7DDA\u304C\u5782\u308C\u4E0B\u304C\u3063\u3066\u3044\u308B",
      sceneDesc: "\u5F37\u98A8\u306E\u3042\u3068\u3001\u516C\u5712\u306E\u305D\u3070\u306E\u96FB\u67F1\u304B\u3089\u96FB\u7DDA\u304C\u5207\u308C\u3066\u5730\u9762\u8FD1\u304F\u307E\u3067\u5782\u308C\u4E0B\u304C\u3063\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u5207\u308C\u305F\u96FB\u7DDA\u3067\u9053\u8DEF\u3084\u516C\u5712\u304C\u5371\u967A\u306A\u3068\u304D\u306F\u8B66\u5BDF\uFF08110\u756A\uFF09\u3084\u96FB\u529B\u4F1A\u793E\u3078\u3059\u3050\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u96FB\u7DDA\u304C\u5207\u308C\u3066\u5730\u9762\u8FD1\u304F\u306B\u5782\u308C\u4E0B\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u5165\u308A\u53E3\u306E\u96FB\u67F1\u306E\u305D\u3070", required: true },
        { id: "r3", label: "\u307E\u3060\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u611F\u96FB\u3057\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u516C\u5712\u306E\u30D9\u30F3\u30C1\u306E\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u30FB\u89E6\u308C\u305A\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u96E2\u308C\u308B\u3088\u3046\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5207\u308C\u305F\u96FB\u7DDA\u306B\u306F\u96FB\u6C17\u304C\u6D41\u308C\u3066\u3044\u3066\u3001\u89E6\u308C\u308B\u3068\u547D\u306B\u95A2\u308F\u308B\u3088\uFF01"
        },
        {
          id: "a2",
          label: "\u6728\u306E\u68D2\u3067\u96FB\u7DDA\u3092\u306F\u3058\u3044\u3066\u7AEF\u306B\u5BC4\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u68D2\u3092\u901A\u3057\u3066\u611F\u96FB\u3059\u308B\u3053\u3068\u304C\u3042\u308B\u304B\u3089\u7D76\u5BFE\u306B\u89E6\u308C\u306A\u3044\u3067\uFF01"
        },
        {
          id: "a3",
          label: "\u96FB\u7DDA\u306E\u4E0B\u3092\u304B\u304C\u3093\u3067\u304F\u3050\u308A\u629C\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u98A8\u3067\u63FA\u308C\u3066\u4F53\u306B\u5F53\u305F\u308B\u3068\u611F\u96FB\u3057\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u5207\u308C\u305F\u96FB\u7DDA\u306B\u306F\u7D76\u5BFE\u306B\u8FD1\u3065\u3044\u305F\u308A\u89E6\u3063\u305F\u308A\u3057\u3066\u306F\u3044\u3051\u307E\u305B\u3093\u3002\u5927\u304D\u304F\u96E2\u308C\u3066\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3001\u8B66\u5BDF\u3084\u96FB\u529B\u4F1A\u793E\u3078\u9023\u7D61\u3057\u3088\u3046\u3002"
    },
    {
      id: "water_07",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "road_flood",
      title: "\u5927\u96E8\u3067\u9053\u8DEF\u304C\u51A0\u6C34\u3057\u8ECA\u304C\u7ACB\u3061\u5F80\u751F",
      sceneDesc: "\u6FC0\u3057\u3044\u96E8\u3067\u4EA4\u5DEE\u70B9\u306E\u4F4E\u3044\u5834\u6240\u306B\u6C34\u304C\u305F\u307E\u308A\u3001\u8ECA\u304C\u52D5\u304B\u306A\u304F\u306A\u3063\u3066\u4E2D\u306B\u4EBA\u304C\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u6C34\u306B\u3064\u304B\u3063\u305F\u8ECA\u306E\u4E2D\u306B\u4EBA\u304C\u9589\u3058\u8FBC\u3081\u3089\u308C\u305D\u3046\u306A\u3068\u304D\u306F\u3001\u6551\u52A9\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u9053\u8DEF\u304C\u51A0\u6C34\u3057\u3066\u8ECA\u304C\u52D5\u304B\u306A\u304F\u306A\u308A\u4EBA\u304C\u4E57\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u8ECA\u5185\u306B\u4EBA\u304C\u3044\u3066\u6C34\u4F4D\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u96E8\u306E\u7C92\u306E\u5927\u304D\u3055\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6C34\u306B\u3064\u304B\u3063\u3066\u3044\u306A\u3044\u9AD8\u3044\u5834\u6240\u3078\u907F\u96E3\u3057\u3001\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u51A0\u6C34\u3057\u305F\u9053\u8DEF\u306F\u30DE\u30F3\u30DB\u30FC\u30EB\u304C\u898B\u3048\u305A\u843D\u3061\u308B\u5371\u967A\u3082\u3042\u308B\u304B\u3089\u5165\u3089\u306A\u3044\u3067\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u6C34\u306E\u4E2D\u3092\u3058\u3083\u3076\u3058\u3083\u3076\u6B69\u3044\u3066\u8ECA\u3092\u62BC\u3057\u3066\u3042\u3052\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3075\u305F\u306E\u5916\u308C\u305F\u5074\u6E9D\u3084\u30DE\u30F3\u30DB\u30FC\u30EB\u306B\u843D\u3061\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u51A0\u6C34\u3057\u305F\u9053\u8DEF\u3067\u9577\u9774\u3067\u6C34\u904A\u3073\u3092\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u6C34\u6DF1\u304C\u6DF1\u304F\u306A\u3063\u305F\u308A\u6D41\u3055\u308C\u305F\u308A\u3057\u3066\u5927\u5909\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u51A0\u6C34\u3057\u305F\u9053\u8DEF\u306B\u306F\u5074\u6E9D\u3084\u30DE\u30F3\u30DB\u30FC\u30EB\u304C\u96A0\u308C\u3066\u3044\u3066\u5927\u5909\u5371\u967A\u3067\u3059\u3002\u9AD8\u3044\u5834\u6240\u3078\u907F\u96E3\u3057\u3001\u4EBA\u304C\u9589\u3058\u8FBC\u3081\u3089\u308C\u3066\u3044\u305F\u3089\u3059\u3050119\u756A\u3057\u3088\u3046\u3002"
    },
    {
      id: "water_08",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "river_flood",
      title: "\u5DDD\u306E\u6C34\u304C\u3042\u3075\u308C\u305D\u3046\u306B\u306A\u3063\u3066\u3044\u308B",
      sceneDesc: "\u5927\u96E8\u3067\u8336\u8272\u304F\u6FC1\u3063\u305F\u5DDD\u306E\u6C34\u304C\u5824\u9632\u306E\u4E0A\u30AE\u30EA\u30AE\u30EA\u307E\u3067\u8FEB\u308A\u3001\u3042\u3075\u308C\u305D\u3046\u3067\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u5DDD\u304C\u3042\u3075\u308C\u305D\u3046\u306A\u707D\u5BB3\u306E\u5371\u967A\u306F\u3001\u3059\u3050\u5927\u4EBA\u3068\u300C119\u756A\u300D\u3084\u5F79\u6240\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5DDD\u306E\u6C34\u304C\u5897\u3048\u7D9A\u3051\u3066\u3042\u3075\u308C\u305D\u3046\u306B\u306A\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u6771\u306E\u5DDD\u3068\u6A4B\u306E\u3042\u305F\u308A", required: true },
        { id: "r3", label: "\u8FD1\u304F\u306B\u4EBA\u304C\u3044\u306A\u3044\u304B\u5FC3\u914D\u3001\u3059\u3050\u907F\u96E3\u304C\u5FC5\u8981", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6A4B\u306E\u624B\u3059\u308A\u306E\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5DDD\u304B\u3089\u3059\u3050\u96E2\u308C\u3066\u9AD8\u3044\u5834\u6240\u3084\u5B89\u5168\u306A\u5EFA\u7269\u3078\u907F\u96E3\u3057\u3001\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5DDD\u306E\u69D8\u5B50\u3092\u898B\u306B\u884C\u304B\u305A\u3001\u3059\u3050\u9AD8\u3044\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6A4B\u306E\u4E0A\u304B\u3089\u5DDD\u306E\u6C34\u3092\u306E\u305E\u304D\u8FBC\u3093\u3067\u5199\u771F\u3092\u64AE\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4E00\u6C17\u306B\u6C34\u304C\u3042\u3075\u308C\u305F\u308A\u6A4B\u304C\u58CA\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5DDD\u8FBA\u306B\u7F6E\u3044\u3066\u304D\u305F\u304A\u3082\u3061\u3083\u3092\u53D6\u308A\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5897\u6C34\u3057\u305F\u5DDD\u8FBA\u306B\u306F\u7D76\u5BFE\u306B\u623B\u3063\u3066\u306F\u3044\u3051\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u5927\u96E8\u306E\u3068\u304D\u306F\u300C\u5DDD\u306E\u69D8\u5B50\u3092\u898B\u306B\u884C\u304B\u306A\u3044\u300D\u3053\u3068\u304C\u9244\u5247\uFF01\u3042\u3075\u308C\u305D\u3046\u306A\u3089\u3059\u3050\u5DDD\u304B\u3089\u96E2\u308C\u3066\u9AD8\u3044\u5834\u6240\u3078\u907F\u96E3\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "water_09",
      category: "water_disaster",
      difficulty: "\u5FDC\u7528",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "river_stranded",
      title: "\u5897\u6C34\u306B\u6C17\u3065\u304B\u305A\u6CB3\u5DDD\u6577\u3067\u904A\u3093\u3067\u3044\u308B\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u4E0A\u6D41\u306E\u96E8\u3067\u6025\u306B\u5DDD\u306E\u6C34\u304C\u8336\u8272\u304F\u5897\u3048\u3066\u304D\u305F\u306E\u306B\u3001\u6CB3\u5DDD\u6577\u306E\u4EBA\u304C\u6C17\u3065\u304B\u305A\u904A\u3093\u3067\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u6025\u306A\u5897\u6C34\u3067\u6D41\u3055\u308C\u305D\u3046\u306A\u5371\u967A\u304C\u3042\u308B\u3068\u304D\u306F\u3001\u3059\u3050\u5927\u4EBA\u3068\u300C119\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5DDD\u304C\u6025\u306B\u5897\u6C34\u3057\u3066\u3044\u308B\u306E\u306B\u6CB3\u5DDD\u6577\u306B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u6A4B\u306E\u4E0B\u6D41\u306E\u6CB3\u5DDD\u6577", required: true },
        { id: "r3", label: "\u6C34\u304B\u3055\u304C\u5897\u3048\u3066\u304D\u3066\u9003\u3052\u9045\u308C\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6CB3\u5DDD\u6577\u306E\u8349\u306E\u9AD8\u3055\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5824\u9632\u306E\u4E0A\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u304D\u306A\u58F0\u3067\u77E5\u3089\u305B\u3001\u5927\u4EBA\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u81EA\u5206\u306F\u7D76\u5BFE\u306B\u6CB3\u5DDD\u6577\u3078\u4E0B\u308A\u305A\u3001\u4E0A\u304B\u3089\u58F0\u3092\u304B\u3051\u3066\u5927\u4EBA\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6CB3\u5DDD\u6577\u307E\u3067\u8D70\u3063\u3066\u4E0B\u308A\u3066\u547C\u3073\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u307E\u3067\u5897\u6C34\u306B\u5DFB\u304D\u8FBC\u307E\u308C\u3066\u9003\u3052\u3089\u308C\u306A\u304F\u306A\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u81EA\u5206\u306E\u3053\u3068\u3067\u306F\u306A\u3044\u306E\u3067\u305D\u306E\u307E\u307E\u5E30\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u58F0\u3092\u304B\u3051\u3066\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308C\u3070\u547D\u3092\u6551\u3048\u308B\u3088\u3002"
        }
      ],
      explanation: "\u4E0A\u6D41\u3067\u96E8\u304C\u964D\u308B\u3068\u3001\u6674\u308C\u3066\u3044\u3066\u3082\u5DDD\u306F\u6025\u306B\u5897\u6C34\u3057\u307E\u3059\u3002\u81EA\u5206\u306F\u5B89\u5168\u306A\u5824\u9632\u306E\u4E0A\u304B\u3089\u77E5\u3089\u305B\u3001\u3059\u3050\u5927\u4EBA\u3084119\u756A\u3078\u9023\u7D61\u3057\u3088\u3046\u3002"
    },
    {
      id: "water_10",
      category: "water_disaster",
      difficulty: "\u5FDC\u7528",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "leaning_wall",
      title: "\u5730\u9707\u306E\u3042\u3068\u30D6\u30ED\u30C3\u30AF\u5840\u304C\u5927\u304D\u304F\u50BE\u3044\u3066\u3044\u308B",
      sceneDesc: "\u5F37\u3044\u63FA\u308C\u306E\u3042\u3068\u3001\u4F4F\u5B85\u8857\u306E\u901A\u5B66\u8DEF\u308F\u304D\u306E\u30D6\u30ED\u30C3\u30AF\u5840\u306B\u5927\u304D\u306A\u3072\u3073\u304C\u5165\u308A\u3001\u9053\u8DEF\u5074\u3078\u50BE\u3044\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u5D29\u308C\u305D\u3046\u306A\u5840\u3067\u9053\u8DEF\u304C\u5371\u967A\u306A\u3068\u304D\u306F\u3001\u7ACB\u3061\u5165\u308A\u7981\u6B62\u306B\u3057\u3066\u304F\u308C\u308B\u8B66\u5BDF\uFF08110\u756A\uFF09\u3084\u5927\u4EBA\u3078\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u30D6\u30ED\u30C3\u30AF\u5840\u306B\u3072\u3073\u304C\u5165\u308A\u9053\u8DEF\u5074\u3078\u50BE\u3044\u3066\u5012\u308C\u305D\u3046", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u901A\u5B66\u8DEF\u305E\u3044", required: true },
        { id: "r3", label: "\u307E\u3060\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u901A\u308B\u3068\u5371\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5840\u306B\u8CBC\u3089\u308C\u305F\u30DD\u30B9\u30BF\u30FC\u306E\u5185\u5BB9\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u30D6\u30ED\u30C3\u30AF\u5840\u304B\u3089\u5927\u304D\u304F\u96E2\u308C\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u8FD1\u3065\u304B\u306A\u3044\u3088\u3046\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u4F59\u9707\u3067\u3044\u3064\u5012\u308C\u3066\u304F\u308B\u304B\u5206\u304B\u3089\u306A\u3044\u304B\u3089\u3001\u3057\u3063\u304B\u308A\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u3069\u308C\u304F\u3089\u3044\u3050\u3089\u3064\u304F\u304B\u624B\u3067\u62BC\u3057\u3066\u307F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u62BC\u3057\u305F\u77AC\u9593\u306B\u5D29\u308C\u3066\u4E0B\u6577\u304D\u306B\u306A\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u5840\u306E\u3059\u3050\u6A2A\u3092\u6025\u3044\u3067\u8D70\u308A\u629C\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u53CD\u5BFE\u5074\u306E\u5B89\u5168\u306A\u9053\u3078\u5927\u304D\u304F\u3088\u3051\u3066\u901A\u308D\u3046\u3002"
        }
      ],
      explanation: "\u5730\u9707\u306E\u3042\u3068\u306F\u50BE\u3044\u305F\u30D6\u30ED\u30C3\u30AF\u5840\u3084\u81EA\u52D5\u8CA9\u58F2\u6A5F\u304C\u4F59\u9707\u3067\u5012\u308C\u308B\u5371\u967A\u304C\u3042\u308A\u307E\u3059\u3002\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u5927\u4EBA\u3084110\u756A\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "water_11",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "sinkhole_road",
      subtle: true,
      title: "\u516C\u5712\u306E\u6B69\u9053\u306B\u307D\u3063\u304B\u308A\u7A74\uFF08\u9665\u6CA1\uFF09\u304C\u958B\u3044\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5927\u96E8\u306E\u3042\u3068\u306E\u516C\u5712\u308F\u304D\u306E\u6B69\u9053\u306B\u4E38\u3044\u7A74\u304C\u958B\u3044\u3066\u3044\u3066\u3001\u307E\u308F\u308A\u306E\u571F\u3082\u5D29\u308C\u305D\u3046\u306B\u306A\u3063\u3066\u3044\u307E\u3059\u3002\u3051\u304C\u4EBA\u306F\u3044\u307E\u305B\u3093\u3002",
      correctNumber: "110",
      numberHint: "\u9053\u8DEF\u3084\u6B69\u9053\u306B\u5927\u304D\u306A\u7A74\u304C\u958B\u3044\u3066\u5371\u967A\u306A\u3068\u304D\u306F\u3001\u7ACB\u3061\u5165\u308A\u898F\u5236\u3092\u3057\u3066\u304F\u308C\u308B\u8B66\u5BDF\u306E\u300C110\u756A\u300D\uFF08\u3084\u5F79\u6240\uFF09\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u6B69\u9053\u306B\u307D\u3063\u304B\u308A\u7A74\u304C\u958B\u3044\u3066\u5D29\u308C\u305D\u3046\u306B\u306A\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u5165\u308A\u53E3\u308F\u304D\u306E\u6B69\u9053", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u843D\u3061\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u7A74\u306E\u5E95\u307E\u3067\u964D\u308A\u3066\u6E2C\u3063\u305F\u3068\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7A74\u306E\u3075\u3061\u306B\u8FD1\u3065\u304B\u305A\u5927\u304D\u304F\u96E2\u308C\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u6C17\u3092\u3064\u3051\u308B\u3088\u3046\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u9665\u6CA1\u3057\u305F\u7A74\u306E\u307E\u308F\u308A\u306F\u4E0B\u304C\u7A7A\u6D1E\u306B\u306A\u3063\u3066\u3044\u3066\u6025\u306B\u5D29\u308C\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a2",
          label: "\u7A74\u306E\u3075\u3061\u306B\u7ACB\u3063\u3066\u4E2D\u3092\u306E\u305E\u304D\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8DB3\u5143\u304C\u5D29\u308C\u3066\u7A74\u306E\u4E2D\u306B\u843D\u3061\u3066\u3057\u307E\u3046\u304A\u305D\u308C\u304C\u3042\u308B\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u7A74\u3092\u30B8\u30E3\u30F3\u30D7\u3057\u3066\u98DB\u3073\u8D8A\u3048\u3066\u904A\u3076",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7740\u5730\u3057\u305F\u5834\u6240\u304C\u5D29\u308C\u3066\u5927\u3051\u304C\u3092\u3059\u308B\u3088\u3002"
        }
      ],
      explanation: "\u9053\u8DEF\u3084\u6B69\u9053\u306E\u9665\u6CA1\uFF08\u7A74\uFF09\u306F\u3001\u898B\u3048\u3066\u3044\u308B\u3088\u308A\u5E83\u304F\u4E0B\u304C\u3048\u3050\u308C\u3066\u3044\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A110\u756A\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "water_12",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "manhole_open",
      title: "\u5927\u96E8\u3067\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u3075\u305F\u304C\u5916\u308C\u3066\u6C34\u304C\u5674\u304D\u51FA\u3057\u3066\u3044\u308B",
      sceneDesc: "\u6FC0\u3057\u3044\u96E8\u3067\u4F4F\u5B85\u8857\u306E\u9053\u8DEF\u306E\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u3075\u305F\u304C\u5916\u308C\u3001\u6C34\u304C\u30DC\u30B3\u30DC\u30B3\u3068\u5674\u304D\u51FA\u3057\u3066\u3044\u3066\u5927\u5909\u5371\u967A\u3067\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u3075\u305F\u304C\u5916\u308C\u3066\u9053\u8DEF\u304C\u5371\u967A\u306A\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\uFF08\u3084\u5F79\u6240\uFF09\u306B\u6025\u3044\u3067\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u9053\u8DEF\u306E\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u3075\u305F\u304C\u5916\u308C\u3066\u6C34\u304C\u5674\u304D\u51FA\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u771F\u3093\u4E2D\u306E\u901A\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u4EBA\u3084\u8ECA\u304C\u843D\u3061\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u6A21\u69D8\u3092\u8AAC\u660E\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6C34\u305F\u307E\u308A\u3084\u30DE\u30F3\u30DB\u30FC\u30EB\u306B\u8FD1\u3065\u304B\u305A\u3001\u9AD8\u3044\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u6C34\u3067\u898B\u3048\u306A\u304F\u306A\u3063\u305F\u30DE\u30F3\u30DB\u30FC\u30EB\u306B\u843D\u3061\u308B\u3068\u547D\u306B\u95A2\u308F\u308B\u304B\u3089\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u91CD\u3044\u3075\u305F\u3092\u81EA\u5206\u3067\u623B\u305D\u3046\u3068\u8FD1\u3065\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6C34\u306E\u52E2\u3044\u306B\u62BC\u3055\u308C\u305F\u308A\u7A74\u306B\u843D\u3061\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5674\u304D\u51FA\u3059\u6C34\u3067\u9577\u9774\u306E\u307E\u307E\u904A\u3076",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4E0B\u6C34\u306B\u5438\u3044\u8FBC\u307E\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308A\u7D76\u5BFE\u306B\u3060\u3081\u3060\u3088\uFF01"
        }
      ],
      explanation: "\u5927\u96E8\u306E\u3068\u304D\u306B\u3075\u305F\u304C\u5916\u308C\u305F\u30DE\u30F3\u30DB\u30FC\u30EB\u306F\u5927\u5909\u5371\u967A\u3067\u3059\u3002\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u3084110\u756A\u3078\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "water_13",
      category: "water_disaster",
      difficulty: "\u5FDC\u7528",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "loose_sign",
      title: "\u5F37\u98A8\u3067\u304A\u5E97\u306E\u5927\u304D\u306A\u770B\u677F\u304C\u4ECA\u306B\u3082\u843D\u3061\u305D\u3046",
      sceneDesc: "\u5F37\u3044\u98A8\u3067\u5546\u5E97\u8857\u306E\u304A\u5E97\u306E\u5927\u304D\u306A\u770B\u677F\u306E\u306D\u3058\u304C\u5916\u308C\u3001\u982D\u306E\u4E0A\u3067\u30B0\u30E9\u30B0\u30E9\u63FA\u308C\u3066\u4ECA\u306B\u3082\u843D\u3061\u305D\u3046\u3067\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u770B\u677F\u304C\u843D\u3061\u305D\u3046\u3067\u901A\u884C\u4EBA\u304C\u5371\u967A\u306A\u3068\u304D\u306F\u3001\u7ACB\u3061\u5165\u308A\u7981\u6B62\u306B\u3057\u3066\u304F\u308C\u308B\u8B66\u5BDF\uFF08110\u756A\uFF09\u3084\u304A\u5E97\u3078\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u304A\u5E97\u306E\u5927\u304D\u306A\u770B\u677F\u304C\u5916\u308C\u304B\u3051\u3066\u4ECA\u306B\u3082\u843D\u3061\u305D\u3046", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u6771\u5074\u306E\u304A\u5E97\u306E\u524D", required: true },
        { id: "r3", label: "\u307E\u3060\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u4E0B\u306B\u4EBA\u304C\u901A\u308B\u3068\u5371\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u770B\u677F\u306B\u66F8\u304B\u308C\u305F\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u770B\u677F\u306E\u4E0B\u304B\u3089\u5927\u304D\u304F\u96E2\u308C\u3001\u304A\u5E97\u306E\u4EBA\u3084\u5468\u308A\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u5F37\u98A8\u306E\u65E5\u306F\u982D\u4E0A\u306E\u770B\u677F\u3084\u30C8\u30BF\u30F3\u304C\u843D\u3061\u3066\u304F\u308B\u304B\u3089\u3001\u4E0B\u3092\u901A\u3089\u306A\u3044\u3067\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u770B\u677F\u306E\u771F\u4E0B\u306B\u7ACB\u3063\u3066\u624B\u3067\u652F\u3048\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u91CD\u3044\u770B\u677F\u304C\u843D\u3061\u3066\u304D\u305F\u3089\u5927\u3051\u304C\u3092\u3057\u3066\u3057\u307E\u3046\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u843D\u3061\u308B\u524D\u306B\u6025\u3044\u3067\u4E0B\u3092\u8D70\u308A\u629C\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8D70\u3063\u3066\u3044\u308B\u3061\u3087\u3046\u3069\u305D\u306E\u77AC\u9593\u306B\u843D\u3061\u3066\u304F\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u5F37\u98A8\u3084\u53F0\u98A8\u306E\u3068\u304D\u306F\u5916\u308C\u304B\u3051\u305F\u770B\u677F\u3084\u74E6\u306B\u6CE8\u610F\u3002\u771F\u4E0B\u306B\u306F\u5165\u3089\u305A\u5927\u304D\u304F\u96E2\u308C\u3066\u3001\u5927\u4EBA\u3084110\u756A\u3078\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "water_14",
      category: "water_disaster",
      difficulty: "\u5FDC\u7528",
      locationId: "mountain",
      locationName: "\u88CF\u5C71\u30FB\u6797",
      visualType: "landslide",
      subtle: true,
      title: "\u88CF\u5C71\u306E\u308F\u304D\u6C34\u304C\u6025\u306B\u8336\u8272\u304F\u6FC1\u3063\u3066\u571F\u306E\u306B\u304A\u3044\u304C\u3059\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u88CF\u5C71\u306E\u3075\u3082\u3068\u306E\u308F\u304D\u6C34\u304C\u6025\u306B\u8336\u8272\u304F\u6FC1\u308A\u3001\u6728\u304C\u30DF\u30B7\u30DF\u30B7\u3068\u50BE\u304D\u59CB\u3081\u3066\u3044\u307E\u3059\u3002\u571F\u7802\u5D29\u308C\u306E\u30B5\u30A4\u30F3\u3067\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u571F\u7802\u5D29\u308C\u306E\u524D\u3076\u308C\u3092\u898B\u305F\u3089\u3001\u3059\u3050\u907F\u96E3\u3057\u3066\u6D88\u9632\u30FB\u707D\u5BB3\u901A\u5831\u306E\u300C119\u756A\u300D\u3084\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u88CF\u5C71\u306E\u308F\u304D\u6C34\u304C\u6025\u306B\u6FC1\u308A\u3001\u6728\u304C\u50BE\u3044\u3066\u571F\u7802\u5D29\u308C\u306E\u524D\u3076\u308C\u304C\u3042\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5317\u897F\u306E\u88CF\u5C71\u306E\u3075\u3082\u3068", required: true },
        { id: "r3", label: "\u307E\u3060\u5D29\u308C\u3066\u306F\u3044\u306A\u3044\u304C\u3059\u3050\u907F\u96E3\u304C\u5FC5\u8981\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u308F\u304D\u6C34\u306E\u51B7\u305F\u3055\u3092\u89E6\u3063\u3066\u78BA\u304B\u3081\u305F\u3068\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u5C71\u304B\u3089\u96E2\u308C\u3066\u5B89\u5168\u306A\u5EFA\u7269\u3078\u907F\u96E3\u3057\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u3059\u3070\u3089\u3057\u3044\uFF01\u571F\u7802\u5D29\u308C\u306E\u5C0F\u3055\u306A\u524D\u3076\u308C\u306B\u6C17\u3065\u3044\u3066\u65E9\u304F\u907F\u96E3\u3067\u304D\u308C\u3070\u547D\u3092\u5B88\u308C\u308B\u3088\uFF01"
        },
        {
          id: "a2",
          label: "\u672C\u5F53\u306B\u5D29\u308C\u308B\u304B\u5C71\u306E\u8FD1\u304F\u3067\u3057\u3070\u3089\u304F\u89B3\u5BDF\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u571F\u7802\u5D29\u308C\u306F\u4E00\u77AC\u3067\u8D77\u304D\u308B\u304B\u3089\u3001\u524D\u3076\u308C\u3092\u898B\u305F\u3089\u3059\u3050\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a3",
          label: "\u6FC1\u3063\u305F\u6C34\u3092\u30D0\u30B1\u30C4\u306B\u304F\u3093\u3067\u898B\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u659C\u9762\u306E\u305D\u3070\u306B\u8FD1\u3065\u304F\u306E\u306F\u7D76\u5BFE\u306B\u3060\u3081\u3060\u3088\u3002"
        }
      ],
      explanation: "\u300C\u308F\u304D\u6C34\u304C\u6025\u306B\u6FC1\u308B\u30FB\u6B62\u307E\u308B\u300D\u300C\u6728\u304C\u50BE\u304F\u300D\u300C\u571F\u304F\u3055\u3044\u306B\u304A\u3044\u304C\u3059\u308B\u300D\u306F\u571F\u7802\u707D\u5BB3\u306E\u524D\u3076\u308C\u3067\u3059\u3002\u3059\u3050\u5C71\u304B\u3089\u96E2\u308C\u3066\u5927\u4EBA\u3068119\u756A\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "water_15",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "broken_railing",
      subtle: true,
      title: "\u6A4B\u306E\u624B\u3059\u308A\u306E\u4E00\u90E8\u304C\u58CA\u308C\u3066\u5927\u304D\u306A\u3059\u304D\u9593\u304C\u3067\u304D\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5DDD\u306B\u304B\u304B\u308B\u6A4B\u306E\u624B\u3059\u308A\u304C\u4E00\u90E8\u6298\u308C\u3066\u5916\u308C\u3001\u5C0F\u3055\u306A\u5B50\u3069\u3082\u306A\u3089\u5DDD\u3078\u843D\u3061\u3066\u3057\u307E\u3044\u305D\u3046\u306A\u3059\u304D\u9593\u304C\u3067\u304D\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u3051\u308C\u3069\u6A4B\u306E\u624B\u3059\u308A\u304C\u58CA\u308C\u3066\u8EE2\u843D\u306E\u5371\u967A\u304C\u3042\u308B\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\uFF08\u3084\u5F79\u6240\uFF09\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u6A4B\u306E\u624B\u3059\u308A\u304C\u58CA\u308C\u3066\u5DDD\u306B\u843D\u3061\u305D\u3046\u306A\u3059\u304D\u9593\u304C\u3042\u308B", required: true },
        { id: "r2", label: "\u5DDD\u306B\u304B\u304B\u308B\u6A4B\u306E\u6B69\u9053\u308F\u304D", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u5B50\u3069\u3082\u304C\u843D\u3061\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5DDD\u306B\u3044\u308B\u9B5A\u306E\u7A2E\u985E\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u58CA\u308C\u305F\u624B\u3059\u308A\u306E\u305D\u3070\u306B\u5BC4\u3089\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u58CA\u308C\u305F\u624B\u3059\u308A\u306F\u3050\u3089\u3064\u3044\u3066\u3044\u308B\u304B\u3089\u3001\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u306A\u3044\u3067\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u3059\u304D\u9593\u304B\u3089\u4E0B\u3092\u306E\u305E\u304D\u8FBC\u3093\u3067\u5DDD\u3092\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30D0\u30E9\u30F3\u30B9\u3092\u5D29\u3057\u3066\u5DDD\u306B\u843D\u3061\u3066\u3057\u307E\u3046\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u6298\u308C\u305F\u624B\u3059\u308A\u3092\u3072\u3082\u3067\u7D50\u3093\u3067\u81EA\u5206\u3067\u76F4\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5371\u967A\u306A\u5834\u6240\u3067\u306E\u4FEE\u7406\u306F\u5C02\u9580\u306E\u5927\u4EBA\u306B\u307E\u304B\u305B\u3088\u3046\u3002"
        }
      ],
      explanation: "\u6A4B\u306E\u624B\u3059\u308A\u3084\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u304C\u58CA\u308C\u3066\u3044\u308B\u3068\u8EE2\u843D\u306E\u5371\u967A\u304C\u3042\u308A\u307E\u3059\u3002\u8FD1\u3065\u304B\u305A\u3001\u5927\u4EBA\u3084\u8B66\u5BDF\uFF08110\u756A\uFF09\u3078\u65E9\u3081\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    }
  ];
  var COMPREHENSIVE_SCENARIOS = [
    {
      id: "comp_01",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "signal_out",
      title: "\u4EA4\u5DEE\u70B9\u306E\u4FE1\u53F7\u6A5F\u304C\u5168\u90E8\u6D88\u3048\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u5927\u304D\u306A\u4EA4\u5DEE\u70B9\u306E\u4FE1\u53F7\u6A5F\u304C\u505C\u96FB\u3067\u6D88\u3048\u3066\u3057\u307E\u3044\u3001\u8ECA\u304C\u884C\u304D\u4EA4\u3063\u3066\u3076\u3064\u304B\u308A\u305D\u3046\u3067\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u4FE1\u53F7\u6A5F\u304C\u6D88\u3048\u3066\u4EA4\u901A\u6574\u7406\u304C\u5FC5\u8981\u306A\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u4EA4\u5DEE\u70B9\u306E\u4FE1\u53F7\u6A5F\u304C\u5168\u90E8\u6D88\u3048\u3066\u3044\u3066\u5371\u967A", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u5927\u304D\u306A\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u307E\u3060\u4E8B\u6545\u3084\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u6E0B\u6EDE\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u4FE1\u53F7\u306E\u8272\u304C\u8D64\u304C\u597D\u304D\u304B\u9752\u304C\u597D\u304D\u304B\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7121\u7406\u306B\u6A2A\u65AD\u305B\u305A\u3001\u6B69\u9053\u306E\u5B89\u5168\u306A\u5834\u6240\u3067\u5927\u4EBA\u3084\u8B66\u5BDF\u5B98\u306E\u6307\u793A\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u4FE1\u53F7\u304C\u6D88\u3048\u305F\u4EA4\u5DEE\u70B9\u306F\u8ECA\u304C\u6B62\u307E\u3089\u306A\u3044\u3053\u3068\u304C\u3042\u308B\u304B\u3089\u7121\u7406\u306B\u6E21\u3089\u306A\u3044\u3067\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u9752\u3082\u8D64\u3082\u306A\u3044\u304B\u3089\u6025\u3044\u3067\u8D70\u3063\u3066\u6A2A\u65AD\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u304C\u6B62\u307E\u3089\u305A\u306B\u7A81\u3063\u8FBC\u3093\u3067\u304F\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u8ECA\u9053\u306B\u51FA\u3066\u624B\u3092\u4E0A\u3052\u3066\u8ECA\u3092\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EA4\u901A\u6574\u7406\u306F\u8B66\u5BDF\u5B98\u306B\u307E\u304B\u305B\u3066\u6B69\u9053\u306B\u3044\u3088\u3046\u3002"
        }
      ],
      explanation: "\u4FE1\u53F7\u6A5F\u304C\u6D88\u3048\u3066\u3044\u308B\u3068\u304D\u306F\u8B66\u5BDF\uFF08110\u756A\uFF09\u304C\u4EA4\u901A\u6574\u7406\u3092\u884C\u3044\u307E\u3059\u3002\u7121\u7406\u306B\u6E21\u3089\u305A\u5B89\u5168\u306A\u6B69\u9053\u3067\u5F85\u3061\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_02",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "lost_child",
      title: "\u5C0F\u3055\u306A\u8FF7\u5B50\u306E\u5B50\u3069\u3082\u304C\u6CE3\u3044\u3066\u3044\u308B",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u771F\u3093\u4E2D\u3067\u30013\u6B73\u304F\u3089\u3044\u306E\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C1\u4EBA\u3067\u6CE3\u3044\u3066\u89AA\u3092\u63A2\u3057\u3066\u3044\u307E\u3059\u3002\u3051\u304C\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "110",
      numberHint: "\u8FF7\u5B50\u306E\u4FDD\u8B77\u3084\u89AA\u5FA1\u3055\u3093\u63A2\u3057\u306F\u3001\u8B66\u5BDF\uFF08110\u756A\u3084\u4EA4\u756A\uFF09\u306B\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u8FF7\u5B50\u306B\u306A\u3063\u30661\u4EBA\u3067\u6CE3\u3044\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u771F\u3093\u4E2D\u3042\u305F\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u306F\u306A\u304F\u5143\u6C17\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6D88\u9632\u8ECA\u3092\u547C\u3093\u3067\u307B\u3057\u3044\u3068\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u304F\u306E\u304A\u5E97\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u5F85\u3061\u3001\u8B66\u5BDF\u306B\u9023\u7D61\u3059\u308B",
          verdict: "safe",
          feedback: "\u3084\u3055\u3057\u3044\uFF06\u5927\u6B63\u89E3\uFF01\u304A\u5E97\u306E\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u5F85\u3066\u3070\u5B89\u5FC3\u3060\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u8FF7\u5B50\u306E\u5B50\u3092\u9023\u308C\u3066\u4E00\u4EBA\u3067\u8857\u4E2D\u3092\u6B69\u304D\u56DE\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u89AA\u5FA1\u3055\u3093\u3068\u3059\u308C\u9055\u3063\u305F\u308A\u3001\u9053\u8DEF\u3067\u5371\u306A\u3044\u76EE\u306B\u3042\u3046\u304B\u3082\u3057\u308C\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6CE3\u3044\u3066\u3044\u308B\u3060\u3051\u306A\u306E\u3067\u653E\u3063\u3066\u304A\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5C0F\u3055\u306A\u5B50\u304C1\u4EBA\u3067\u9053\u8DEF\u306B\u98DB\u3073\u51FA\u3059\u3068\u3068\u3066\u3082\u5371\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u8FF7\u5B50\u3092\u898B\u3064\u3051\u305F\u3089\u3001\u8FD1\u304F\u306E\u304A\u5E97\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u4FDD\u8B77\u3057\u3066\u8B66\u5BDF\uFF08110\u756A\u30FB\u4EA4\u756A\uFF09\u3078\u9023\u7D61\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_03",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "gas_leak",
      title: "\u4F4F\u5B85\u8857\u3067\u5F37\u3044\u30AC\u30B9\u306E\u306B\u304A\u3044\u304C\u3059\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u5BB6\u306E\u5916\u306B\u3042\u308B\u30AC\u30B9\u7BA1\u306E\u8FD1\u304F\u304B\u3089\u30B7\u30E5\u30FC\u30C3\u3068\u97F3\u304C\u3057\u3066\u3001\u5F37\u3044\u30AC\u30B9\u306E\u306B\u304A\u3044\u304C\u7ACB\u3061\u3053\u3081\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u30AC\u30B9\u6F0F\u308C\u306F\u7206\u767A\u3084\u706B\u707D\u306E\u5371\u967A\uFF01\u3059\u3050\u6D88\u9632\u306E\u300C119\u756A\u300D\uFF08\u3068\u30AC\u30B9\u4F1A\u793E\uFF09\u3078\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u30AC\u30B9\u306E\u3088\u3046\u306A\u5F37\u3044\u306B\u304A\u3044\u3068\u30B7\u30E5\u30FC\u30C3\u3068\u3044\u3046\u97F3\u304C\u3059\u308B", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u6771\u5074\u306E\u901A\u308A", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u7206\u767A\u3057\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u4ECA\u65E5\u306E\u6669\u3054\u306F\u3093\u306E\u306B\u304A\u3044\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u706B\u6C17\u53B3\u7981\uFF01\u3059\u3050\u306B\u304A\u3044\u306E\u3057\u306A\u3044\u96E2\u308C\u305F\u5B89\u5168\u306A\u5834\u6240\u3078\u79FB\u52D5\u3057\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u30AC\u30B9\u306F\u5C0F\u3055\u306A\u706B\u82B1\u3067\u3082\u7206\u767A\u3059\u308B\u304B\u3089\u3001\u3059\u3050\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u30AC\u30B9\u7BA1\u3092\u89E6\u3063\u3066\u3069\u3053\u304B\u3089\u6F0F\u308C\u3066\u3044\u308B\u304B\u78BA\u304B\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30AC\u30B9\u3092\u5438\u3044\u8FBC\u3093\u3060\u308A\u9759\u96FB\u6C17\u3067\u5F15\u706B\u3059\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u306B\u304A\u3044\u304C\u3059\u308B\u5834\u6240\u3067\u96FB\u6C17\u306E\u30B9\u30A4\u30C3\u30C1\u3092\u30AB\u30C1\u30AB\u30C1\u62BC\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u96FB\u6C17\u306E\u30B9\u30A4\u30C3\u30C1\u306E\u5C0F\u3055\u306A\u706B\u82B1\u3067\u7206\u767A\u3059\u308B\u3053\u3068\u304C\u3042\u308B\u3088\uFF01"
        }
      ],
      explanation: "\u30AC\u30B9\u6F0F\u308C\u3092\u611F\u3058\u305F\u3089\u706B\u3084\u96FB\u6C17\u30B9\u30A4\u30C3\u30C1\u306B\u7D76\u5BFE\u89E6\u308C\u305A\u3001\u98A8\u4E0A\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3066119\u756A\u30FB\u5927\u4EBA\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_04",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "grass_fire",
      title: "\u516C\u5712\u3067\u82B1\u706B\u306E\u706B\u304C\u8349\u306B\u71C3\u3048\u79FB\u3063\u305F",
      sceneDesc: "\u516C\u5712\u306E\u3059\u307F\u3067\u904A\u3093\u3067\u3044\u305F\u82B1\u706B\u306E\u706B\u304C\u3001\u4E7E\u3044\u305F\u8349\u306B\u71C3\u3048\u79FB\u3063\u3066\u708E\u304C\u5E83\u304C\u308A\u59CB\u3081\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u8349\u306B\u706B\u304C\u71C3\u3048\u79FB\u3063\u3066\u5E83\u304C\u3063\u3066\u3044\u308B\u3068\u304D\u306F\u3001\u3059\u3050\u6D88\u9632\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u516C\u5712\u306E\u8349\u306B\u706B\u304C\u71C3\u3048\u79FB\u3063\u3066\u5E83\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u5357\u5074\u306E\u829D\u751F\u308F\u304D", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u6728\u306B\u71C3\u3048\u79FB\u308A\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u82B1\u706B\u306E\u7A2E\u985E\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u706B\u304B\u3089\u96E2\u308C\u3066\u5B89\u5168\u306A\u5834\u6240\u3078\u9003\u3052\u3001\u5468\u308A\u306E\u5927\u4EBA\u306B\u5927\u304D\u306A\u58F0\u3067\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u7121\u7406\u306B\u81EA\u5206\u3067\u6D88\u305D\u3046\u3068\u305B\u305A\u3001\u3059\u3050\u5927\u4EBA\u3068\u6D88\u9632\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6012\u3089\u308C\u308B\u306E\u304C\u6016\u3044\u306E\u3067\u3060\u307E\u3063\u3066\u9003\u3052\u5E30\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u77E5\u3089\u305B\u308B\u306E\u304C\u9045\u308C\u308B\u3068\u5927\u304D\u306A\u706B\u4E8B\u306B\u306A\u3063\u3066\u3057\u307E\u3046\u3088\u3002\u3059\u3050\u77E5\u3089\u305B\u3088\u3046\uFF01"
        },
        {
          id: "a3",
          label: "\u7D20\u624B\u3067\u8349\u3092\u5F15\u304D\u629C\u3044\u3066\u706B\u3092\u6B62\u3081\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5927\u3084\u3051\u3069\u3092\u3059\u308B\u304B\u3089\u7D76\u5BFE\u306B\u706B\u306B\u8FD1\u3065\u304B\u306A\u3044\u3067\uFF01"
        }
      ],
      explanation: "\u706B\u304C\u71C3\u3048\u79FB\u3063\u3066\u3057\u307E\u3063\u305F\u3089\u3001\u3053\u308F\u304C\u3089\u305A\u306B\u3059\u3050\u5927\u4EBA\u3068119\u756A\u3078\u77E5\u3089\u305B\u308B\u3053\u3068\u304C\u4F55\u3088\u308A\u5927\u5207\u3067\u3059\u3002"
    },
    {
      id: "comp_05",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "suspicious_box",
      title: "\u99C5\u524D\u306B\u6301\u3061\u4E3B\u4E0D\u660E\u306E\u7BB1\u304C\u7F6E\u304B\u308C\u3066\u7570\u81ED\u304C\u3059\u308B",
      sceneDesc: "\u99C5\u306E\u5165\u308A\u53E3\u306E\u30D9\u30F3\u30C1\u306E\u4E0B\u306B\u6301\u3061\u4E3B\u306E\u3044\u306A\u3044\u4E0D\u5BE9\u306A\u7BB1\u304C\u7F6E\u304B\u308C\u3001\u5909\u306A\u306B\u304A\u3044\u304C\u3057\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u4E0D\u5BE9\u7269\u3092\u898B\u3064\u3051\u305F\u3068\u304D\u306F\u3001\u7D76\u5BFE\u306B\u89E6\u3089\u305A\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3068\u99C5\u54E1\u3055\u3093\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u6301\u3061\u4E3B\u4E0D\u660E\u306E\u4E0D\u5BE9\u306A\u7BB1\u304C\u3042\u308A\u5909\u306A\u306B\u304A\u3044\u304C\u3059\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u5165\u308A\u53E3\u306E\u30D9\u30F3\u30C1\u306E\u4E0B", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u7BB1\u3092\u958B\u3051\u3066\u4E2D\u8EAB\u3092\u898B\u3066\u304B\u3089\u96FB\u8A71\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7D76\u5BFE\u306B\u89E6\u3089\u305A\u5927\u304D\u304F\u96E2\u308C\u3001\u99C5\u54E1\u3055\u3093\u3068\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u4E0D\u5BE9\u306A\u7BB1\u3084\u888B\u306B\u306F\u7D76\u5BFE\u89E6\u3089\u305A\u3001\u3059\u3050\u96E2\u308C\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u4E2D\u8EAB\u304C\u6C17\u306B\u306A\u308B\u306E\u3067\u7BB1\u3092\u958B\u3051\u3066\u307F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5371\u967A\u7269\u304C\u5165\u3063\u3066\u3044\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u304B\u3089\u7D76\u5BFE\u306B\u958B\u3051\u306A\u3044\u3067\uFF01"
        },
        {
          id: "a3",
          label: "\u5FD8\u308C\u7269\u3060\u3068\u601D\u3063\u3066\u4EA4\u756A\u307E\u3067\u904B\u3093\u3067\u3042\u3052\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7570\u81ED\u3084\u4E0D\u5BE9\u306A\u70B9\u304C\u3042\u308B\u7269\u306F\u52D5\u304B\u3055\u305A\u306B\u8B66\u5BDF\u306B\u9023\u7D61\u3057\u3088\u3046\u3002"
        }
      ],
      explanation: "\u99C5\u3084\u4EBA\u6DF7\u307F\u3067\u7570\u81ED\u3084\u4E0D\u5BE9\u306A\u70B9\u304C\u3042\u308B\u8377\u7269\u3092\u898B\u3064\u3051\u305F\u3089\u3001\u7D76\u5BFE\u306B\u89E6\u3063\u305F\u308A\u958B\u3051\u305F\u308A\u305B\u305A\u3001\u96E2\u308C\u3066\u99C5\u54E1\u3055\u3093\u3068110\u756A\u306B\u77E5\u3089\u305B\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_06",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "intruder",
      title: "\u7A7A\u304D\u5DE3\u306B\u5165\u3089\u308C\u305F\u76F4\u5F8C\u3067\u5BB6\u306E\u4EBA\u304C\u56F0\u3063\u3066\u3044\u308B",
      sceneDesc: "\u4F4F\u5B85\u8857\u306E\u5BB6\u306E\u30AC\u30E9\u30B9\u304C\u5272\u3089\u308C\u3066\u90E8\u5C4B\u304C\u8352\u3089\u3055\u308C\u3066\u304A\u308A\u3001\u5E30\u3063\u3066\u304D\u305F\u5BB6\u306E\u4EBA\u304C\u9A5A\u3044\u3066\u3044\u307E\u3059\u3002\u72AF\u4EBA\u306F\u3082\u3046\u3044\u307E\u305B\u3093\u3002",
      correctNumber: "110",
      numberHint: "\u7A7A\u304D\u5DE3\u306E\u88AB\u5BB3\u306B\u3042\u3063\u305F\u3068\u304D\u306F\u3001\u8A3C\u62E0\u3092\u6B8B\u3059\u305F\u3081\u306B\u3082\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u7A93\u30AC\u30E9\u30B9\u304C\u5272\u3089\u308C\u3066\u7A7A\u304D\u5DE3\u306B\u5165\u3089\u308C\u305F", required: true },
        { id: "r2", label: "\u4F4F\u5B85\u8857\u306E\u771F\u3093\u4E2D\u306E\u5BB6", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u304A\u3089\u305A\u72AF\u4EBA\u3082\u898B\u5F53\u305F\u3089\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u90E8\u5C4B\u3092\u304D\u308C\u3044\u306B\u7247\u3065\u3051\u305F\u3068\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5BB6\u306E\u4E2D\u3084\u5272\u308C\u305F\u30AC\u30E9\u30B9\u306B\u89E6\u3089\u305A\u3001\u5916\u306E\u5B89\u5168\u306A\u5834\u6240\u3067\u8B66\u5BDF\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u72AF\u4EBA\u304C\u307E\u3060\u96A0\u308C\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044\u3057\u3001\u8A3C\u62E0\u3092\u6D88\u3055\u306A\u3044\u305F\u3081\u306B\u3082\u5916\u3067\u5F85\u3068\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u89AA\u5207\u3067\u5272\u308C\u305F\u30AC\u30E9\u30B9\u3084\u8352\u3089\u3055\u308C\u305F\u90E8\u5C4B\u3092\u7247\u3065\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u30AC\u30E9\u30B9\u3067\u3051\u304C\u3092\u3059\u308B\u3057\u3001\u8B66\u5BDF\u306E\u8ABF\u3079\u308B\u8A3C\u62E0\u3082\u6D88\u3048\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u4E00\u4EBA\u3067\u5BB6\u306E\u4E2D\u306E\u62BC\u3057\u5165\u308C\u3092\u63A2\u3057\u56DE\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3082\u3057\u72AF\u4EBA\u304C\u96A0\u308C\u3066\u3044\u305F\u3089\u3068\u3066\u3082\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u7A7A\u304D\u5DE3\u306E\u88AB\u5BB3\u306B\u6C17\u3065\u3044\u305F\u3089\u3001\u4E2D\u306B\u5165\u3063\u305F\u308A\u7247\u3065\u3051\u305F\u308A\u305B\u305A\u3001\u5916\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089110\u756A\u3057\u3066\u8B66\u5BDF\u5B98\u3092\u5F85\u3061\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_07",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "collapsed_person",
      title: "\u5DDD\u6CBF\u3044\u306E\u30D9\u30F3\u30C1\u3067\u610F\u8B58\u306E\u306A\u3044\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u5DDD\u6CBF\u3044\u306E\u904A\u6B69\u9053\u306E\u30D9\u30F3\u30C1\u3067\u3001\u4EBA\u304C\u5012\u308C\u3066\u3044\u3066\u58F0\u3092\u304B\u3051\u3066\u3082\u307E\u3063\u305F\u304F\u53CD\u5FDC\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u547C\u3073\u304B\u3051\u3066\u3082\u53CD\u5FDC\u304C\u306A\u3044\u30FB\u610F\u8B58\u304C\u306A\u3044\u3068\u304D\u306F\u3001\u4E00\u523B\u3082\u65E9\u304F\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u4EBA\u304C\u5012\u308C\u3066\u3044\u3066\u547C\u3073\u304B\u3051\u3066\u3082\u53CD\u5FDC\u304C\u306A\u3044", required: true },
        { id: "r2", label: "\u5DDD\u6CBF\u3044\u306E\u904A\u6B69\u9053\u306E\u30D9\u30F3\u30C1", required: true },
        { id: "r3", label: "\u5012\u308C\u3066\u3044\u308B\u306E\u306F1\u4EBA\u3001\u610F\u8B58\u304C\u306A\u3044\u69D8\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5DDD\u3092\u6CF3\u3044\u3067\u3044\u308B\u30AB\u30E2\u306E\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3093\u3067119\u756A\u3057\u3001\u6551\u6025\u8ECA\u304C\u6765\u305F\u3089\u5834\u6240\u3092\u6848\u5185\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5DDD\u6CBF\u3044\u306F\u5834\u6240\u304C\u5206\u304B\u308A\u306B\u304F\u3044\u304B\u3089\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u6848\u5185\u3067\u304D\u308B\u3068\u52A9\u304B\u308B\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u5DDD\u306E\u6C34\u3092\u3059\u304F\u3063\u3066\u9854\u306B\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6C34\u3092\u304B\u3051\u308B\u3068\u6C17\u7BA1\u306B\u5165\u3063\u3066\u5371\u967A\u306A\u3046\u3048\u3001\u81EA\u5206\u3082\u5DDD\u306B\u843D\u3061\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u663C\u5BDD\u3060\u308D\u3046\u3068\u601D\u3063\u3066\u305D\u306E\u307E\u307E\u7ACB\u3061\u53BB\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u547D\u306B\u95A2\u308F\u308B\u6025\u75C5\u304B\u3082\u3057\u308C\u306A\u3044\u304B\u3089\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u78BA\u304B\u3081\u3088\u3046\u3002"
        }
      ],
      explanation: "\u547C\u3073\u304B\u3051\u3066\u3082\u53CD\u5FDC\u304C\u306A\u3044\u3068\u304D\u306F\u3059\u3050119\u756A\uFF01\u5DDD\u6CBF\u3044\u306A\u3069\u76EE\u5370\u304C\u5C11\u306A\u3044\u5834\u6240\u3067\u306F\u3001\u6A4B\u306E\u540D\u524D\u306A\u3069\u3092\u4F1D\u3048\u308B\u3068\u6551\u6025\u8ECA\u304C\u65E9\u304F\u7740\u3051\u307E\u3059\u3002"
    },
    {
      id: "comp_08",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "reckless_car",
      title: "\u5B66\u6821\u306E\u524D\u3067\u8ECA\u304C\u5927\u304D\u304F\u86C7\u884C\u3057\u3066\u5371\u967A\u904B\u8EE2",
      sceneDesc: "\u5B66\u6821\u306E\u524D\u306E\u901A\u5B66\u8DEF\u3092\u3001\u8ECA\u304C\u3075\u3089\u3075\u3089\u3068\u5927\u304D\u304F\u86C7\u884C\u3057\u306A\u304C\u3089\u8D70\u3063\u3066\u3044\u3066\u5927\u5909\u5371\u967A\u3067\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u5371\u967A\u306A\u904B\u8EE2\u3092\u3057\u3066\u3044\u308B\u8ECA\u3092\u6B62\u3081\u308B\u306E\u306F\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u304C\u5927\u304D\u304F\u86C7\u884C\u3057\u3066\u5371\u967A\u306A\u904B\u8EE2\u3092\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5C0F\u5B66\u6821\u306E\u524D\u306E\u901A\u5B66\u8DEF", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u3076\u3064\u304B\u308A\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u81EA\u5206\u306E\u597D\u304D\u306A\u8ECA\u306E\u7A2E\u985E\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u306E\u5185\u5074\u3084\u6821\u9580\u306E\u4E2D\u306A\u3069\u5B89\u5168\u306A\u5834\u6240\u3078\u3059\u3050\u9000\u907F\u3057\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u307E\u305A\u306F\u81EA\u5206\u304C\u8ECA\u306B\u3076\u3064\u304B\u3089\u306A\u3044\u5B89\u5168\u306A\u5834\u6240\u3078\u9000\u907F\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u51FA\u3066\u5927\u304D\u304F\u624B\u3092\u632F\u3063\u3066\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3075\u3089\u3064\u3044\u3066\u3044\u308B\u8ECA\u306E\u524D\u306B\u51FA\u308B\u306E\u306F\u547D\u306B\u95A2\u308F\u308B\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u8ECA\u306E\u30CA\u30F3\u30D0\u30FC\u3092\u898B\u3088\u3046\u3068\u8D70\u3063\u3066\u8FFD\u3044\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7121\u7406\u306B\u8FFD\u3044\u304B\u3051\u305A\u3001\u5B89\u5168\u7B2C\u4E00\u3067\u5927\u4EBA\u3068\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
        }
      ],
      explanation: "\u5371\u967A\u306A\u904B\u8EE2\u306E\u8ECA\u3092\u898B\u305F\u3089\u3001\u307E\u305A\u81EA\u5206\u304C\u9053\u8DEF\u304B\u3089\u96E2\u308C\u305F\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B110\u756A\u3078\u4F1D\u3048\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_09",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "mountain",
      locationName: "\u88CF\u5C71\u30FB\u6797",
      visualType: "mountain_injury",
      title: "\u88CF\u5C71\u3067\u30CF\u30A4\u30AB\u30FC\u304C\u8DB3\u3092\u6ED1\u3089\u305B\u3066\u52D5\u3051\u306A\u3044",
      sceneDesc: "\u88CF\u5C71\u306E\u30CF\u30A4\u30AD\u30F3\u30B0\u30B3\u30FC\u30B9\u306E\u5165\u308A\u53E3\u4ED8\u8FD1\u3067\u3001\u767B\u5C71\u5BA2\u304C\u8DB3\u3092\u304F\u3058\u3044\u3066\u52D5\u3051\u305A\u52A9\u3051\u3092\u547C\u3093\u3067\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u5C71\u3067\u3051\u304C\u3092\u3057\u3066\u52D5\u3051\u306A\u3044\u4EBA\u306E\u6551\u52A9\u306F\u3001\u6D88\u9632\u30FB\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u5C71\u9053\u3067\u8DB3\u3092\u3051\u304C\u3057\u3066\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u88CF\u5C71\u306E\u30CF\u30A4\u30AD\u30F3\u30B0\u30B3\u30FC\u30B9\u5165\u308A\u53E3\u4ED8\u8FD1", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F1\u4EBA\u3001\u610F\u8B58\u306F\u3042\u308B\u304C\u6B69\u3051\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5C71\u306E\u9802\u4E0A\u306E\u666F\u8272\u3092\u8AAC\u660E\u3059\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3093\u3067119\u756A\u3057\u3001\u5165\u308A\u53E3\u3067\u6551\u52A9\u968A\u3092\u6848\u5185\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5C71\u306E\u5165\u308A\u53E3\u3067\u6848\u5185\u3067\u304D\u308C\u3070\u3001\u6551\u52A9\u968A\u304C\u8FF7\u308F\u305A\u65E9\u304F\u5230\u7740\u3067\u304D\u308B\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u4E00\u4EBA\u3067\u5C71\u9053\u306E\u659C\u9762\u3092\u964D\u308A\u3066\u80CC\u8CA0\u3063\u3066\u904B\u3076",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u659C\u9762\u3067\u30D0\u30E9\u30F3\u30B9\u3092\u5D29\u3059\u3068\u4E8C\u4EBA\u3068\u3082\u6ED1\u843D\u3057\u3066\u5927\u3051\u304C\u3092\u3059\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u305D\u306E\u307E\u307E\u5C71\u9053\u3092\u5965\u3078\u9032\u3093\u3067\u5225\u306E\u4EBA\u3092\u63A2\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B50\u3069\u3082\u3060\u3051\u3067\u5C71\u306E\u5965\u306B\u5165\u308B\u3068\u906D\u96E3\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u5C71\u3084\u6797\u3067\u306E\u3051\u304C\u4EBA\u306F119\u756A\uFF01\u5B50\u3069\u3082\u3060\u3051\u3067\u5C71\u5965\u3078\u5165\u3063\u305F\u308A\u7121\u7406\u306B\u904B\u3093\u3060\u308A\u305B\u305A\u3001\u5927\u4EBA\u3092\u547C\u3093\u3067\u5165\u308A\u53E3\u304B\u3089\u6848\u5185\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_10",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "car_crash",
      title: "\u4EA4\u5DEE\u70B9\u3067\u8ECA\u3068\u8ECA\u304C\u885D\u7A81\u30FB\u3051\u304C\u4EBA\u3042\u308A\uFF0B\u7159\u3082\u5C11\u3057",
      sceneDesc: "\u4EA4\u5DEE\u70B9\u3067\u5927\u304D\u306A\u885D\u7A81\u4E8B\u6545\u304C\u767A\u751F\uFF01\u3051\u304C\u4EBA\u304C\u3044\u3066\u3001\u8ECA\u306E\u524D\u304B\u3089\u3046\u3063\u3059\u3089\u7159\u3082\u51FA\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u3051\u304C\u4EBA\u3068\u7159\u304C\u3042\u308B\u4E8B\u6545\u306F\u3001\u6551\u6025\u8ECA\u3068\u6D88\u9632\u8ECA\u3092\u3059\u3050\u547C\u3079\u308B\u300C119\u756A\u300D\u304C\u6700\u512A\u5148\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u8ECA\u540C\u58EB\u304C\u885D\u7A81\u3057\u3001\u3051\u304C\u4EBA\u3068\u8ECA\u304B\u3089\u306E\u7159\u304C\u3042\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u5927\u304D\u306A\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u8ECA\u306E\u4E2D\u306B\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B\u69D8\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u7159\u304C\u3042\u308B\u3053\u3068\u306F\u8A00\u308F\u306A\u304F\u3066\u3088\u3044", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8ECA\u9053\u306B\u51FA\u305A\u3001\u4EA4\u5DEE\u70B9\u304B\u3089\u5C11\u3057\u96E2\u308C\u305F\u5B89\u5168\u306A\u6B69\u9053\u3067\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5B8C\u74A7\uFF01\u3051\u304C\u4EBA\u3082\u7159\u3082\u3042\u308B\u5927\u304D\u306A\u4E8B\u6545\u3067\u306F\u3001\u81EA\u5206\u306E\u5B89\u5168\u3092\u5B88\u308A\u3064\u3064\u3059\u3050119\u756A\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u7159\u304C\u51FA\u3066\u3044\u308B\u8ECA\u306B\u8FD1\u3065\u3044\u3066\u4E2D\u306E\u4EBA\u3092\u5F15\u3063\u5F35\u308A\u51FA\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u708E\u304C\u4E0A\u304C\u3063\u305F\u308A\u4ED6\u306E\u8ECA\u306B\u3072\u304B\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002\u6551\u52A9\u968A\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a3",
          label: "\u4E8B\u6545\u306E\u305D\u3070\u306B\u7ACB\u3063\u3066\u52D5\u753B\u3092\u64AE\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u71C3\u3048\u4E0A\u304C\u3063\u305F\u3068\u304D\u306B\u5371\u306A\u3044\u3057\u3001\u6551\u52A9\u306E\u3058\u3083\u307E\u306B\u306A\u308B\u3088\u3002"
        }
      ],
      explanation: "\u3051\u304C\u4EBA\u3068\u7159\u306E\u4E21\u65B9\u304C\u3042\u308B\u4E8B\u6545\u306F119\u756A\u3067\u4E21\u65B9\u3092\u6B63\u78BA\u306B\u4F1D\u3048\u308B\u3068\u3001\u6551\u6025\u8ECA\u3068\u6D88\u9632\u8ECA\u304C\u4E00\u7DD2\u306B\u51FA\u52D5\u3067\u304D\u307E\u3059\u3002\u5B89\u5168\u306B\u96E2\u308C\u3066\u898B\u5B88\u308D\u3046\uFF01"
    },
    {
      id: "comp_11",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "safe_chimney_smoke",
      subtle: true,
      title: "\u5BB6\u306E\u3048\u3093\u3068\u3064\u304B\u3089\u7D30\u3044\u767D\u3044\u7159\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u62E1\u5927\u3057\u3066\u898B\u308B\u3068\u3001\u4F4F\u5B85\u8857\u306E\u5BB6\u306E\u5C4B\u6839\u306E\u300C\u3048\u3093\u3068\u3064\u300D\u304B\u3089\u7D30\u304F\u767D\u3044\u7159\u304C\u9759\u304B\u306B\u4E0A\u304C\u3063\u3066\u3044\u307E\u3059\u3002\u708E\u3084\u9ED2\u3044\u7159\u3001\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u3084\u9A12\u304E\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "none",
      numberHint: "\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\uFF01\u7A93\u304B\u3089\u3067\u306F\u306A\u304F\u300C\u3048\u3093\u3068\u3064\u300D\u304B\u3089\u306E\u9759\u304B\u306A\u767D\u3044\u7159\u3067\u3001\u708E\u3084\u9A12\u304E\u3082\u306A\u3044\u3088\u3002\u672C\u5F53\u306B110\u756A\u3084119\u756A\u304C\u5FC5\u8981\u304B\u306A\uFF1F",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "\u85AA\u30B9\u30C8\u30FC\u30D6\u3084\u304A\u98A8\u5442\u306E\u5B89\u5168\u306A\u7159\u306A\u306E\u3067\u3001\u901A\u5831\u305B\u305A\u5B89\u5FC3\u3057\u3066\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u706B\u4E8B\u306E\u7159\u3068\u65E5\u5E38\u306E\u3048\u3093\u3068\u3064\u306E\u7159\u3092\u3057\u3063\u304B\u308A\u898B\u5206\u3051\u3089\u308C\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u5FF5\u306E\u305F\u3081119\u756A\u306B\u96FB\u8A71\u3057\u3066\u6D88\u9632\u8ECA\u3092\u547C\u3076",
          verdict: "danger",
          feedback: "\u3061\u3087\u3063\u3068\u5F85\u3063\u3066\uFF01\u5B89\u5168\u306A\u65E5\u5E38\u306E\u7159\u3067\u6D88\u9632\u8ECA\u3092\u547C\u3076\u3068\u3001\u672C\u5F53\u306E\u706B\u4E8B\u306B\u51FA\u52D5\u3067\u304D\u306A\u304F\u306A\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5BB6\u306E\u5EAD\u306B\u52DD\u624B\u306B\u5165\u3063\u3066\u5C4B\u6839\u3092\u8ABF\u3079\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF06\u30DE\u30CA\u30FC\u9055\u53CD\uFF01\u3088\u305D\u306E\u5BB6\u306E\u6577\u5730\u306B\u306F\u52DD\u624B\u306B\u5165\u3089\u306A\u3044\u3088\u3046\u306B\u3057\u3088\u3046\u3002"
        }
      ],
      explanation: "\u3048\u3093\u3068\u3064\u304B\u3089\u7D30\u304F\u9759\u304B\u306B\u51FA\u308B\u767D\u3044\u7159\u306F\u3001\u30B9\u30C8\u30FC\u30D6\u3084\u304A\u98A8\u5442\u306A\u3069\u65E5\u5E38\u306E\u98A8\u666F\u3067\u3059\u3002\u9ED2\u7159\u3084\u708E\u3001\u7126\u3052\u81ED\u3055\u304C\u306A\u3044\u304B\u3088\u304F\u89B3\u5BDF\u3057\u3066\u898B\u5206\u3051\u3088\u3046\uFF01"
    },
    {
      id: "comp_12",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "safe_roadwork",
      title: "\u5546\u5E97\u8857\u306E\u5165\u53E3\u3067\u9053\u8DEF\u3092\u6398\u3063\u3066\u3044\u308B\u4EBA\u305F\u3061\u304C\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u4F5C\u696D\u670D\u3068\u30D8\u30EB\u30E1\u30C3\u30C8\u3092\u3064\u3051\u305F\u4F5C\u696D\u54E1\u3055\u3093\u304C\u300C\u5DE5\u4E8B\u4E2D\u300D\u306E\u770B\u677F\u3068\u8D64\u3044\u30AB\u30E9\u30FC\u30B3\u30FC\u30F3\u3092\u7ACB\u3066\u3066\u5B89\u5168\u306B\u4F5C\u696D\u3057\u3066\u3044\u307E\u3059\u3002\u8A98\u5C0E\u54E1\u3055\u3093\u3082\u3044\u307E\u3059\u3002",
      correctNumber: "none",
      numberHint: "\u3088\u304F\u78BA\u8A8D\u3057\u3088\u3046\uFF01\u30D8\u30EB\u30E1\u30C3\u30C8\u3084\u5DE5\u4E8B\u306E\u770B\u677F\u3001\u8A98\u5C0E\u54E1\u3055\u3093\u3082\u3044\u308B\u5B89\u5168\u306A\u9053\u8DEF\u5DE5\u4E8B\u3060\u3088\u3002\u901A\u5831\u304C\u5FC5\u8981\u304B\u8003\u3048\u3088\u3046\uFF01",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u5DE5\u4E8B\u306A\u306E\u3067\u901A\u5831\u305B\u305A\u3001\u8A98\u5C0E\u54E1\u3055\u3093\u306E\u6848\u5185\u306B\u3057\u305F\u304C\u3063\u3066\u8FC2\u56DE\u3057\u3066\u901A\u308B",
          verdict: "safe",
          feedback: "\u3059\u3070\u3089\u3057\u3044\uFF01\u5B89\u5168\u306A\u5DE5\u4E8B\u3068\u898B\u5206\u3051\u3001\u8FD1\u3065\u304D\u3059\u304E\u305A\u30EB\u30FC\u30EB\u3092\u5B88\u3063\u3066\u901A\u308C\u308B\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u30AB\u30E9\u30FC\u30B3\u30FC\u30F3\u306E\u5185\u5074\u306B\u5165\u3063\u3066\u6A5F\u68B0\u3092\u8FD1\u304F\u3067\u898B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B89\u5168\u306A\u5DE5\u4E8B\u3067\u3082\u3001\u30AB\u30E9\u30FC\u30B3\u30FC\u30F3\u306E\u5185\u5074\u306F\u5371\u306A\u3044\u304B\u3089\u7D76\u5BFE\u306B\u5165\u3089\u306A\u3044\u3067\uFF01"
        },
        {
          id: "a3",
          label: "\u9053\u8DEF\u3092\u58CA\u3057\u3066\u3044\u308B\u3068\u601D\u3063\u3066110\u756A\u3059\u308B",
          verdict: "danger",
          feedback: "\u3088\u304F\u898B\u3088\u3046\uFF01\u770B\u677F\u3068\u5236\u670D\u30FB\u30D8\u30EB\u30E1\u30C3\u30C8\u304C\u3042\u308B\u6B63\u5F0F\u306A\u5DE5\u4E8B\u3060\u304B\u3089\u901A\u5831\u306F\u4E0D\u8981\u3060\u3088\u3002"
        }
      ],
      explanation: "\u770B\u677F\u3084\u30AB\u30E9\u30FC\u30B3\u30FC\u30F3\u3001\u8A98\u5C0E\u54E1\u304C\u3042\u308B\u5DE5\u4E8B\u306F\u8857\u3092\u76F4\u3059\u5B89\u5168\u306A\u4F5C\u696D\u3067\u3059\u3002\u901A\u5831\u306F\u4E0D\u8981\u3067\u3059\u304C\u3001\u30B3\u30FC\u30F3\u306E\u4E2D\u306B\u306F\u5165\u3089\u305A\u6848\u5185\u3069\u304A\u308A\u306B\u901A\u308D\u3046\u3002"
    },
    {
      id: "comp_13",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "safe_tag_play",
      title: "\u516C\u5712\u3067\u5B50\u3069\u3082\u305F\u3061\u304C\u5927\u58F0\u3067\u8FFD\u3044\u304B\u3051\u3063\u3053\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u516C\u5712\u306E\u5E83\u5834\u3067\u5B50\u3069\u3082\u305F\u3061\u304C\u7B11\u9854\u3067\u9B3C\u3054\u3063\u3053\u3092\u3057\u3066\u5143\u6C17\u306B\u8D70\u308A\u56DE\u3063\u3066\u3044\u307E\u3059\u3002\u6CE3\u3044\u3066\u3044\u308B\u5B50\u3084\u3051\u304C\u3092\u3057\u3066\u3044\u308B\u4EBA\u306F\u3044\u307E\u305B\u3093\u3002",
      correctNumber: "none",
      numberHint: "\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\uFF01\u307F\u3093\u306A\u7B11\u9854\u3067\u9B3C\u3054\u3063\u3053\u3092\u3057\u3066\u3044\u308B\u3060\u3051\u3060\u3088\u3002\u4E8B\u4EF6\u3084\u3051\u304C\u304C\u8D77\u304D\u3066\u3044\u308B\u304B\u306A\uFF1F",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "\u30C8\u30E9\u30D6\u30EB\u3067\u306F\u306A\u3044\u306E\u3067\u901A\u5831\u305B\u305A\u3001\u5B89\u5FC3\u3057\u3066\u8857\u306E\u898B\u56DE\u308A\u3092\u7D9A\u3051\u308B",
          verdict: "safe",
          feedback: "\u30CA\u30A4\u30B9\u5224\u65AD\uFF01\u672C\u5F53\u306B\u56F0\u3063\u3066\u3044\u308B\u4EBA\u304C\u3044\u308B\u304B\u843D\u3061\u7740\u3044\u3066\u78BA\u8A8D\u3067\u304D\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u5927\u58F0\u3092\u51FA\u3057\u3066\u3044\u308B\u304B\u3089110\u756A\u306B\u901A\u5831\u3059\u308B",
          verdict: "danger",
          feedback: "\u3061\u3087\u3063\u3068\u5F85\u3063\u3066\uFF01\u516C\u5712\u3067\u5143\u6C17\u306B\u904A\u3093\u3067\u3044\u308B\u3060\u3051\u306A\u3089110\u756A\u306F\u4F7F\u308F\u306A\u3044\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u904A\u3093\u3067\u3044\u308B\u5B50\u306E\u90AA\u9B54\u3092\u3057\u3066\u7121\u7406\u3084\u308A\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u5B89\u5168\u306B\u904A\u3093\u3067\u3044\u308B\u3060\u3051\u3060\u304B\u3089\u3001\u305D\u306E\u307E\u307E\u6E29\u304B\u304F\u898B\u5B88\u308D\u3046\u3002"
        }
      ],
      explanation: "\u7DCA\u6025\u901A\u5831\uFF08110\u756A\u30FB119\u756A\uFF09\u306F\u672C\u5F53\u306B\u52A9\u3051\u304C\u5FC5\u8981\u306A\u3068\u304D\u306E\u305F\u3081\u306E\u5927\u5207\u306A\u756A\u53F7\u3002\u65E5\u5E38\u306E\u98A8\u666F\u3068\u7570\u5909\u3092\u843D\u3061\u7740\u3044\u3066\u898B\u5206\u3051\u3088\u3046\uFF01"
    },
    {
      id: "comp_14",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "bench_slump",
      subtle: true,
      title: "\u99C5\u306E\u30D9\u30F3\u30C1\u3067\u5BDD\u3066\u3044\u308B\u3088\u3046\u306B\u898B\u3048\u308B\u304C\u547C\u5438\u304C\u82E6\u3057\u305D\u3046",
      sceneDesc: "\u4E00\u898B\u3059\u308B\u3068\u30D9\u30F3\u30C1\u3067\u4F11\u3093\u3067\u3044\u308B\u4EBA\u306E\u3088\u3046\u3067\u3059\u304C\u3001\u3088\u304F\u898B\u308B\u3068\u9854\u8272\u304C\u9752\u767D\u304F\u3001\u80A9\u3067\u606F\u3092\u3057\u3066\u3044\u3066\u547C\u3073\u304B\u3051\u3066\u3082\u307B\u3068\u3093\u3069\u53CD\u5FDC\u304C\u3042\u308A\u307E\u305B\u3093\uFF01",
      correctNumber: "119",
      numberHint: "\u305F\u3060\u306E\u663C\u5BDD\u3067\u306F\u306A\u304F\u3001\u9854\u8272\u304C\u9752\u767D\u304F\u3066\u547C\u5438\u304C\u82E6\u3057\u305D\u3046\uFF01\u547D\u306B\u95A2\u308F\u308B\u6025\u75C5\u3060\u304B\u3089\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u30D9\u30F3\u30C1\u3067\u9854\u8272\u304C\u9752\u767D\u304F\u547C\u5438\u304C\u82E6\u3057\u305D\u3046\u3067\u53CD\u5FDC\u304C\u5F31\u3044\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u6539\u672D\u8FD1\u304F\u306E\u30D9\u30F3\u30C1", required: true },
        { id: "r3", label: "1\u4EBA\u3067\u52D5\u3051\u305A\u547C\u3073\u304B\u3051\u306B\u307B\u3068\u3093\u3069\u5FDC\u3048\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u305F\u3060\u306E\u663C\u5BDD\u304B\u3082\u3057\u308C\u306A\u3044\u3068\u8A00\u3046", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u99C5\u54E1\u3055\u3093\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001AED\u306E\u5834\u6240\u3082\u78BA\u8A8D\u3057\u3066\u3082\u3089\u3046",
          verdict: "safe",
          feedback: "\u3059\u3070\u3089\u3057\u3044\u89B3\u5BDF\u529B\uFF01\u305F\u3060\u4F11\u3093\u3067\u3044\u308B\u4EBA\u3068\u6025\u75C5\u4EBA\u306E\u3061\u304C\u3044\u3092\u898B\u629C\u3051\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u5BDD\u3066\u3044\u308B\u3060\u3051\u3060\u308D\u3046\u3068\u601D\u3063\u3066\u653E\u3063\u3066\u304A\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9854\u8272\u304C\u9752\u767D\u304F\u547C\u5438\u304C\u82E6\u3057\u305D\u3046\u306A\u306E\u306F\u3068\u3066\u3082\u5371\u306A\u3044\u30B5\u30A4\u30F3\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u4F53\u3092\u5F37\u304F\u3086\u3055\u3076\u3063\u3066\u7ACB\u305F\u305B\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u7121\u7406\u306B\u52D5\u304B\u3055\u305A\u3001\u3059\u3050\u99C5\u54E1\u3055\u3093\u3068\u6551\u6025\u8ECA\u3092\u547C\u307C\u3046\u3002"
        }
      ],
      explanation: "\u4F11\u3093\u3067\u3044\u308B\u3088\u3046\u306B\u898B\u3048\u3066\u3082\u300C\u9854\u8272\u304C\u9752\u767D\u3044\u30FB\u547C\u5438\u304C\u82E6\u3057\u305D\u3046\u30FB\u53CD\u5FDC\u304C\u306A\u3044\u300D\u3068\u304D\u306F\u3059\u3050119\u756A\uFF01\u7D30\u304B\u3044\u30B5\u30A4\u30F3\u3092\u898B\u9003\u3055\u306A\u3044\u89B3\u5BDF\u529B\u304C\u547D\u3092\u6551\u3044\u307E\u3059\u3002"
    },
    {
      id: "comp_15",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "safe_bbq_smoke",
      title: "\u6CB3\u5DDD\u6577\u306E\u8A31\u53EF\u30A8\u30EA\u30A2\u3067\u5BB6\u65CF\u304C\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u3092\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u6CB3\u5DDD\u6577\u306E\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u5E83\u5834\u3067\u5927\u4EBA\u304C\u898B\u5B88\u308A\u306A\u304C\u3089\u30B3\u30F3\u30ED\u3067\u6599\u7406\u3092\u3057\u3066\u3044\u307E\u3059\u3002\u6D88\u706B\u7528\u306E\u6C34\u30D0\u30B1\u30C4\u3082\u3042\u308A\u3001\u8349\u306B\u706B\u304C\u79FB\u308B\u69D8\u5B50\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "none",
      numberHint: "\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\uFF01\u706B\u306F\u30B3\u30F3\u30ED\u306E\u4E2D\u3060\u3051\u3067\u6C34\u30D0\u30B1\u30C4\u3082\u7528\u610F\u3055\u308C\u3001\u5927\u4EBA\u304C\u898B\u5B88\u3063\u3066\u3044\u308B\u3088\u3002\u706B\u4E8B\u304B\u306A\uFF1F\u5B89\u5168\u306A\u65E5\u5E38\u304B\u306A\uFF1F",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "\u30EB\u30FC\u30EB\u3092\u5B88\u3063\u305F\u5B89\u5168\u306A\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u306A\u306E\u3067\u901A\u5831\u305B\u305A\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u5B8C\u74A7\uFF01\u5371\u967A\u306A\u8349\u3080\u3089\u706B\u707D\u3068\u3001\u5B89\u5168\u306A\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u306E\u9055\u3044\u3092\u3057\u3063\u304B\u308A\u898B\u5206\u3051\u3089\u308C\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u7159\u304C\u51FA\u3066\u3044\u308B\u304B\u3089\u3059\u3050119\u756A\u3067\u6D88\u9632\u8ECA\u3092\u547C\u3076",
          verdict: "danger",
          feedback: "\u3088\u304F\u898B\u3088\u3046\uFF01\u30B3\u30F3\u30ED\u306E\u4E2D\u3060\u3051\u3067\u6C34\u3082\u7528\u610F\u3055\u308C\u305F\u5B89\u5168\u306A\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u52DD\u624B\u306B\u30B3\u30F3\u30ED\u306B\u5DDD\u306E\u6C34\u3092\u304B\u3051\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u71B1\u3044\u84B8\u6C17\u304C\u51FA\u3066\u3084\u3051\u3069\u3059\u308B\u3057\u3001\u5B89\u5168\u306B\u697D\u3057\u3093\u3067\u3044\u308B\u4EBA\u306E\u8FF7\u60D1\u306B\u306A\u308B\u3088\u3002"
        }
      ],
      explanation: "\u7159\u304C\u51FA\u3066\u3044\u3066\u3082\u3001\u8A31\u53EF\u30A8\u30EA\u30A2\u3067\u30B3\u30F3\u30ED\u3092\u4F7F\u3044\u6C34\u30D0\u30B1\u30C4\u3082\u3042\u308B\u5B89\u5168\u306A\u30D0\u30FC\u30D9\u30AD\u30E5\u30FC\u306A\u3089\u901A\u5831\u4E0D\u8981\u3067\u3059\u3002\u8349\u306B\u71C3\u3048\u79FB\u3063\u3066\u3044\u306A\u3044\u304B\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\uFF01"
    },
    {
      id: "comp_16",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "lost_child_station",
      title: "\u99C5\u524D\u306E\u4EBA\u3054\u307F\u3067\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u8FF7\u5B50\u306B\u306A\u3063\u3066\u6CE3\u3044\u3066\u3044\u308B",
      sceneDesc: "\u99C5\u306E\u6539\u672D\u306E\u524D\u3067\u3001\u5C0F\u3055\u306A\u30EA\u30E5\u30C3\u30AF\u3092\u80CC\u8CA0\u3063\u305F4\u6B73\u304F\u3089\u3044\u306E\u5B50\u3069\u3082\u304C\u4E00\u4EBA\u3067\u6D99\u3092\u6D41\u3057\u306A\u304C\u3089\u300C\u304A\u6BCD\u3055\u3093\u3069\u3053\u2026\u300D\u3068\u30AD\u30E7\u30ED\u30AD\u30E7\u30ED\u3057\u3066\u3044\u307E\u3059\u3002\u3051\u304C\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "110",
      numberHint: "\u8FF7\u5B50\u306E\u4FDD\u8B77\u3084\u5BB6\u65CF\u3078\u3064\u306A\u3050\u5BFE\u5FDC\u306F\u3001\u99C5\u54E1\u3055\u3093\u3068\u3042\u308F\u305B\u3066\u8B66\u5BDF\u306E\u300C110\u756A\u300D\uFF08\u307E\u305F\u306F\u4EA4\u756A\uFF09\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u4E00\u4EBA\u3067\u6CE3\u3044\u3066\u8FF7\u5B50\u306B\u306A\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u306E\u6539\u672D\u306E\u524D\u3042\u305F\u308A", required: true },
        { id: "r3", label: "\u3051\u304C\u306F\u306A\u304F\u3001\u30EA\u30E5\u30C3\u30AF\u3092\u80CC\u8CA0\u3063\u305F4\u6B73\u304F\u3089\u3044\u306E\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u6551\u6025\u8ECA\u3067\u75C5\u9662\u3078\u904B\u3093\u3067\u307B\u3057\u3044\u3068\u8A00\u3046", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6539\u672D\u306E\u99C5\u54E1\u3055\u3093\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u4ED8\u304D\u6DFB\u3044\u3001\u8B66\u5BDF\u3078\u9023\u7D61\u3059\u308B",
          verdict: "safe",
          feedback: "\u3084\u3055\u3057\u3044\uFF06\u5927\u6B63\u89E3\uFF01\u99C5\u54E1\u3055\u3093\u3068\u4E00\u7DD2\u306B\u5F85\u3066\u3070\u3001\u8FF7\u5B50\u306E\u5B50\u3082\u5B89\u5FC3\u3060\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u8FF7\u5B50\u306E\u5B50\u306E\u624B\u3092\u5F15\u3044\u3066\u99C5\u524D\u30ED\u30FC\u30BF\u30EA\u30FC\u306E\u8ECA\u9053\u308F\u304D\u3092\u63A2\u3057\u56DE\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8ECA\u9053\u308F\u304D\u306F\u5371\u306A\u3044\u3057\u3001\u63A2\u3057\u306B\u6765\u305F\u304A\u6BCD\u3055\u3093\u3068\u3059\u308C\u9055\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3059\u3050\u304A\u6BCD\u3055\u3093\u304C\u6765\u308B\u3060\u308D\u3046\u3068\u601D\u3063\u3066\u4E00\u4EBA\u3067\u653E\u3063\u3066\u304A\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EBA\u3054\u307F\u3067\u5C0F\u3055\u306A\u5B50\u304C\u4E00\u4EBA\u304D\u308A\u3060\u3068\u3001\u30DB\u30FC\u30E0\u3084\u8ECA\u9053\u306B\u51FA\u3066\u3057\u307E\u3046\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u99C5\u3067\u8FF7\u5B50\u3092\u898B\u3064\u3051\u305F\u3089\u3001\u79FB\u52D5\u3055\u305B\u305A\u306B\u99C5\u54E1\u3055\u3093\u3078\u77E5\u3089\u305B\u3001\u5B89\u5168\u306A\u5834\u6240\u3067\u4FDD\u8B77\u3057\u306A\u304C\u3089\u8B66\u5BDF\uFF08110\u756A\u30FB\u4EA4\u756A\uFF09\u3078\u9023\u7D61\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_17",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "lost_child",
      title: "\u516C\u5712\u306E\u904A\u5177\u306E\u305D\u3070\u3067\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u4E00\u4EBA\u3067\u6CE3\u3044\u3066\u3044\u308B",
      sceneDesc: "\u516C\u5712\u306E\u3059\u3079\u308A\u53F0\u306E\u8FD1\u304F\u3067\u3001\u307E\u308F\u308A\u306B\u4FDD\u8B77\u8005\u306E\u59FF\u304C\u898B\u5F53\u305F\u3089\u305A\u3001\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u4E00\u4EBA\u3067\u5EA7\u308A\u8FBC\u3093\u3067\u6CE3\u3044\u3066\u3044\u307E\u3059\u3002\u3051\u304C\u306F\u306A\u3055\u305D\u3046\u3067\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u4FDD\u8B77\u8005\u304C\u8FD1\u304F\u306B\u3044\u306A\u3044\u8FF7\u5B50\u306E\u4FDD\u8B77\u306F\u3001\u8B66\u5BDF\uFF08110\u756A\u3084\u4EA4\u756A\uFF09\u306B\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u516C\u5712\u3067\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u4E00\u4EBA\u3067\u6CE3\u3044\u3066\u8FF7\u5B50\u306B\u306A\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u3059\u3079\u308A\u53F0\u306E\u8FD1\u304F", required: true },
        { id: "r3", label: "\u3051\u304C\u306F\u306A\u3055\u305D\u3046\u3060\u304C\u4FDD\u8B77\u8005\u304C\u8FD1\u304F\u306B\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u3059\u3079\u308A\u53F0\u306E\u8272\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u516C\u5712\u306B\u3044\u308B\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u58F0\u3092\u304B\u3051\u3001\u5B89\u5168\u306A\u5834\u6240\u3067\u4E00\u7DD2\u306B\u8B66\u5BDF\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5468\u308A\u306E\u5927\u4EBA\u306B\u3082\u5354\u529B\u3057\u3066\u3082\u3089\u3044\u3001\u5B89\u5168\u306A\u5834\u6240\u3067\u5F85\u3068\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u81EA\u5206\u306E\u81EA\u8EE2\u8ECA\u306E\u5F8C\u308D\u306B\u4E57\u305B\u3066\u5BB6\u307E\u3067\u9001\u308D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B50\u3069\u3082\u540C\u58EB\u306E\u4E8C\u4EBA\u4E57\u308A\u306F\u5371\u306A\u3044\u3057\u3001\u4F4F\u6240\u3082\u5206\u304B\u3089\u306A\u3044\u304B\u3089\u5927\u4EBA\u3068\u8B66\u5BDF\u306B\u307E\u304B\u305B\u3088\u3046\u3002"
        },
        {
          id: "a3",
          label: "\u6CE3\u304D\u3084\u3080\u307E\u3067\u307B\u3063\u3066\u304A\u3044\u3066\u904A\u3073\u3092\u7D9A\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5C0F\u3055\u306A\u5B50\u304C\u9053\u8DEF\u3084\u6C60\u306E\u305D\u3070\u306B\u884C\u3063\u3066\u3057\u307E\u3046\u3068\u5927\u5909\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u516C\u5712\u3067\u4E00\u4EBA\u304D\u308A\u306E\u8FF7\u5B50\u3092\u898B\u3064\u3051\u305F\u3089\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u5BC4\u308A\u6DFB\u3044\u3001\u8B66\u5BDF\uFF08110\u756A\u30FB\u4EA4\u756A\uFF09\u306B\u4FDD\u8B77\u3092\u304A\u9858\u3044\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_18",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "wandering_elderly",
      title: "\u304A\u5E74\u5BC4\u308A\u304C\u30D1\u30B8\u30E3\u30DE\u59FF\u3067\u4EA4\u5DEE\u70B9\u306E\u8FD1\u304F\u3092\u3075\u3089\u3075\u3089\u6B69\u3044\u3066\u3044\u308B",
      sceneDesc: "\u5927\u304D\u306A\u4EA4\u5DEE\u70B9\u306E\u305D\u3070\u3067\u3001\u30D1\u30B8\u30E3\u30DE\u3068\u30B5\u30F3\u30C0\u30EB\u59FF\u306E\u304A\u5E74\u5BC4\u308A\u304C\u300C\u3042\u308C\u3001\u3046\u3061\u306F\u3069\u3053\u3060\u3063\u305F\u304B\u306A\u2026\u300D\u3068\u4E0D\u5B89\u305D\u3046\u306B\u8ECA\u9053\u30AE\u30EA\u30AE\u30EA\u3092\u6B69\u3044\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u9053\u306B\u8FF7\u3063\u3066\u5371\u967A\u306A\u5834\u6240\u3092\u6B69\u3044\u3066\u3044\u308B\u304A\u5E74\u5BC4\u308A\u306E\u4FDD\u8B77\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u3059\u3050\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u304A\u5E74\u5BC4\u308A\u304C\u30D1\u30B8\u30E3\u30DE\u59FF\u3067\u9053\u306B\u8FF7\u3044\u8ECA\u9053\u8FD1\u304F\u3092\u6B69\u3044\u3066\u3044\u3066\u5371\u967A", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u5FC3\u306E\u5927\u304D\u306A\u4EA4\u5DEE\u70B9\u306E\u6B69\u9053\u308F\u304D", required: true },
        { id: "r3", label: "\u3051\u304C\u306F\u306A\u3055\u305D\u3046\u3060\u304C\u81EA\u5206\u306E\u5BB6\u304C\u5206\u304B\u3089\u305A\u56F0\u3063\u3066\u3044\u308B\u69D8\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30D1\u30B8\u30E3\u30DE\u306E\u67C4\u306E\u611F\u60F3\u3060\u3051\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8ECA\u9053\u306B\u51FA\u306A\u3044\u3088\u3046\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u8B66\u5BDF\u306B\u4FDD\u8B77\u3092\u304A\u9858\u3044\u3059\u308B",
          verdict: "safe",
          feedback: "\u3068\u3066\u3082\u3084\u3055\u3057\u3044\uFF06\u5927\u6B63\u89E3\uFF01\u5927\u4EBA\u306E\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u6B69\u9053\u3078\u898B\u5B88\u308A\u306A\u304C\u3089\u8B66\u5BDF\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u3073\u3063\u304F\u308A\u3055\u305B\u308B\u3088\u3046\u306B\u5F8C\u308D\u304B\u3089\u6025\u306B\u8155\u3092\u5F37\u304F\u5F15\u3063\u5F35\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9A5A\u3044\u3066\u8EE2\u3093\u3060\u308A\u3001\u304B\u3048\u3063\u3066\u8ECA\u9053\u3078\u98DB\u3073\u51FA\u3057\u3066\u3057\u307E\u3046\u3053\u3068\u304C\u3042\u308B\u3088\u3002\u3084\u3055\u3057\u304F\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u58F0\u3092\u304B\u3051\u3088\u3046\u3002"
        },
        {
          id: "a3",
          label: "\u305D\u306E\u3046\u3061\u601D\u3044\u51FA\u305B\u308B\u3060\u308D\u3046\u3068\u601D\u3063\u3066\u901A\u308A\u904E\u304E\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EA4\u5DEE\u70B9\u306E\u8ECA\u9053\u306B\u51FA\u308B\u3068\u5927\u304D\u306A\u4E8B\u6545\u306B\u3064\u306A\u304C\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u5B63\u7BC0\u306B\u5408\u308F\u306A\u3044\u670D\u88C5\u3084\u30D1\u30B8\u30E3\u30DE\u59FF\u3067\u4E0D\u5B89\u305D\u3046\u306B\u6B69\u3044\u3066\u3044\u308B\u304A\u5E74\u5BC4\u308A\u306F\u3001\u9053\u306B\u8FF7\u3063\u3066\u3044\u308B\u30B5\u30A4\u30F3\u3067\u3059\u3002\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u898B\u5B88\u308A\u3001110\u756A\u3078\u9023\u7D61\u3057\u3088\u3046\u3002"
    },
    {
      id: "comp_19",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "wandering_elderly",
      subtle: true,
      title: "\u9053\u306B\u8FF7\u3063\u305F\u304A\u5E74\u5BC4\u308A\u304C\u6691\u3055\u3067\u3075\u3089\u3064\u304D\u5EA7\u308A\u8FBC\u3093\u3067\u3044\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u5546\u5E97\u8857\u306E\u3072\u306A\u305F\u3067\u9053\u306B\u8FF7\u3063\u305F\u304A\u5E74\u5BC4\u308A\u304C\u5EA7\u308A\u8FBC\u307F\u3001\u9854\u304C\u771F\u3063\u8D64\u3067\u6C57\u3060\u304F\u306B\u306A\u3063\u3066\u300C\u307F\u305A\u2026\u304F\u3089\u3063\u3068\u3057\u3066\u2026\u300D\u3068\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u9053\u306B\u8FF7\u3063\u3066\u3044\u308B\u3060\u3051\u3067\u306A\u304F\u3001\u9854\u304C\u8D64\u304F\u307C\u3093\u3084\u308A\u3057\u3066\u71B1\u4E2D\u75C7\u306E\u5371\u967A\u304C\u3042\u308B\u3088\uFF01\u547D\u3092\u5B88\u308B\u6551\u6025\u306E\u300C119\u756A\u300D\u3092\u6700\u512A\u5148\u3057\u3088\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u304A\u5E74\u5BC4\u308A\u304C\u6691\u3055\u3067\u3075\u3089\u3064\u3044\u3066\u5EA7\u308A\u8FBC\u307F\u3001\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u6771\u5074\u306E\u901A\u308A", required: true },
        { id: "r3", label: "\u9854\u304C\u8D64\u304F\u547C\u3073\u304B\u3051\u3078\u306E\u8FD4\u4E8B\u304C\u5F31\u304F\u71B1\u4E2D\u75C7\u306E\u7591\u3044\u304C\u3042\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5143\u6C17\u305D\u3046\u3060\u304B\u3089\u69D8\u5B50\u898B\u3067\u3044\u3044\u3068\u8A00\u3046", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u304A\u5E97\u306E\u4EBA\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u6DBC\u3057\u3044\u65E5\u304B\u3052\u3078\u4F11\u307E\u305B\u308B\u306E\u3092\u624B\u4F1D\u3063\u3066\u3082\u3089\u3046",
          verdict: "safe",
          feedback: "\u3059\u3070\u3089\u3057\u3044\u89B3\u5BDF\u3068\u5224\u65AD\uFF01\u8FF7\u5B50\u3068\u71B1\u4E2D\u75C7\u306E\u30B5\u30A4\u30F3\u3092\u898B\u629C\u3044\u3066119\u756A\u3067\u304D\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u610F\u8B58\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u4EBA\u306E\u53E3\u306B\u7121\u7406\u3084\u308A\u6C34\u3092\u6D41\u3057\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u4EBA\u306B\u7121\u7406\u306B\u6C34\u3092\u98F2\u307E\u305B\u308B\u3068\u6C17\u7BA1\u306B\u5165\u3063\u3066\u5371\u306A\u3044\u3088\u3002\u3059\u3050\u5927\u4EBA\u3068\u6551\u6025\u8ECA\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a3",
          label: "\u3072\u306A\u305F\u306B\u5EA7\u3089\u305B\u305F\u307E\u307E\u9060\u304F\u304B\u3089\u898B\u3066\u3044\u308B\u3060\u3051\u306B\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u71B1\u4E2D\u75C7\u306F\u3069\u3093\u3069\u3093\u60AA\u5316\u3059\u308B\u304B\u3089\u3001\u3059\u3050\u5927\u4EBA\u3092\u547C\u3093\u3067119\u756A\u3057\u3088\u3046\u3002"
        }
      ],
      explanation: "\u8FF7\u5B50\u306E\u304A\u5E74\u5BC4\u308A\u3067\u3082\u300C\u9854\u304C\u8D64\u3044\u30FB\u3075\u3089\u3064\u304F\u30FB\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u300D\u3068\u304D\u306F\u71B1\u4E2D\u75C7\u3084\u6025\u75C5\u306E\u5371\u967A\uFF01\u307E\u305A119\u756A\u3057\u3001\u3059\u3050\u5927\u4EBA\u3092\u547C\u3073\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_20",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "suspicious_box",
      subtle: true,
      title: "\u516C\u5712\u306E\u30D9\u30F3\u30C1\u306E\u4E0B\u306B\u6301\u3061\u4E3B\u4E0D\u660E\u306E\u30AB\u30D0\u30F3\u304C\u7F6E\u304B\u308C\u5909\u306A\u97F3\u304C\u3059\u308B",
      sceneDesc: "\u3088\u304F\u898B\u308B\u3068\u3001\u516C\u5712\u306E\u30D9\u30F3\u30C1\u306E\u4E0B\u306B\u8AB0\u3082\u6301\u3061\u4E3B\u304C\u3044\u306A\u3044\u4E0D\u5BE9\u306A\u30AB\u30D0\u30F3\u304C\u7F6E\u304B\u308C\u3001\u4E2D\u304B\u3089\u30AB\u30C1\u30AB\u30C1\u3068\u5909\u306A\u97F3\u304C\u3057\u3066\u5C11\u3057\u7126\u3052\u304F\u3055\u3044\u306B\u304A\u3044\u304C\u3057\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u6301\u3061\u4E3B\u4E0D\u660E\u3067\u5909\u306A\u97F3\u3084\u306B\u304A\u3044\u304C\u3059\u308B\u4E0D\u5BE9\u7269\u306F\u3001\u7D76\u5BFE\u306B\u89E6\u308C\u305A\u306B\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3078\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u6301\u3061\u4E3B\u4E0D\u660E\u306E\u30AB\u30D0\u30F3\u304C\u7F6E\u304B\u308C\u3001\u5909\u306A\u97F3\u3068\u306B\u304A\u3044\u304C\u3059\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u771F\u3093\u4E2D\u306E\u30D9\u30F3\u30C1\u306E\u4E0B", required: true },
        { id: "r3", label: "\u4ECA\u306E\u3068\u3053\u308D\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u304C\u8FD1\u3065\u304F\u3068\u5371\u306A\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30D5\u30A1\u30B9\u30CA\u30FC\u3092\u958B\u3051\u3066\u4E2D\u3092\u78BA\u8A8D\u3057\u305F\u3068\u8A00\u3046", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7D76\u5BFE\u306B\u89E6\u3089\u305A\u5927\u304D\u304F\u96E2\u308C\u3001\u516C\u5712\u306E\u5927\u4EBA\u3084\u5468\u308A\u306E\u4EBA\u306B\u3082\u96E2\u308C\u308B\u3088\u3046\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u4E0D\u5BE9\u306A\u30AB\u30D0\u30F3\u3084\u7BB1\u306B\u306F\u7D76\u5BFE\u306B\u89E6\u308C\u305A\u3001\u3059\u3050\u96E2\u308C\u3066\u901A\u5831\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u5FD8\u308C\u7269\u304B\u3082\u3057\u308C\u306A\u3044\u306E\u3067\u30AB\u30D0\u30F3\u3092\u6301\u3061\u4E0A\u3052\u3066\u632F\u3063\u3066\u307F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u632F\u52D5\u3067\u7834\u88C2\u3057\u305F\u308A\u4E2D\u8EAB\u304C\u6F0F\u308C\u51FA\u3059\u304A\u305D\u308C\u304C\u3042\u308B\u304B\u3089\u7D76\u5BFE\u306B\u89E6\u308C\u306A\u3044\u3067\uFF01"
        },
        {
          id: "a3",
          label: "\u30D9\u30F3\u30C1\u306B\u5EA7\u3063\u3066\u97F3\u306E\u6B63\u4F53\u3092\u8033\u3092\u8FD1\u3065\u3051\u3066\u805E\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3059\u3050\u5927\u304D\u304F\u96E2\u308C\u3066\u8B66\u5BDF\u5B98\u306B\u5B89\u5168\u3092\u78BA\u8A8D\u3057\u3066\u3082\u3089\u304A\u3046\u3002"
        }
      ],
      explanation: "\u5909\u306A\u97F3\u3084\u306B\u304A\u3044\u3001\u4E0D\u81EA\u7136\u306A\u7F6E\u304B\u308C\u65B9\u3092\u3057\u3066\u3044\u308B\u8377\u7269\u3092\u898B\u305F\u3089\u3001\u7D76\u5BFE\u306B\u89E6\u308C\u305F\u308A\u958B\u3051\u305F\u308A\u305B\u305A\u3001\u96E2\u308C\u3066\u5927\u4EBA\u3068110\u756A\u3078\u9023\u7D61\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_21",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "safe_parent_child",
      subtle: true,
      title: "\u99C5\u306E\u524D\u3067\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u30AD\u30E7\u30ED\u30AD\u30E7\u30ED\u3057\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u62E1\u5927\u3057\u3066\u898B\u308B\u3068\u3001\u3059\u3050\u96A3\u3067\u304A\u6BCD\u3055\u3093\u3068\u3057\u3063\u304B\u308A\u624B\u3092\u3064\u306A\u304E\u306A\u304C\u3089\u3001\u306B\u3053\u306B\u3053\u7B11\u9854\u3067\u6539\u672D\u304B\u3089\u51FA\u3066\u304F\u308B\u304A\u7236\u3055\u3093\u3092\u63A2\u3057\u3066\u624B\u3092\u632F\u3063\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "none",
      numberHint: "\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\uFF01\u4E00\u4EBA\u3067\u6CE3\u3044\u3066\u3044\u308B\u8FF7\u5B50\u3067\u306F\u306A\u304F\u3001\u304A\u6BCD\u3055\u3093\u3068\u624B\u3092\u3064\u306A\u3044\u3067\u7B11\u9854\u3067\u5F85\u3061\u5408\u308F\u305B\u3092\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u5FC5\u8981\u304B\u306A\uFF1F",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "\u4FDD\u8B77\u8005\u3068\u4E00\u7DD2\u306E\u5B89\u5168\u306A\u5F85\u3061\u5408\u308F\u305B\u306A\u306E\u3067\u3001\u901A\u5831\u305B\u305A\u6E29\u304B\u304F\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u8FF7\u5B50\u3068\u697D\u3057\u3044\u5F85\u3061\u5408\u308F\u305B\u3092\u3057\u3063\u304B\u308A\u898B\u5206\u3051\u3089\u308C\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u30AD\u30E7\u30ED\u30AD\u30E7\u30ED\u3057\u3066\u3044\u308B\u304B\u3089\u5FF5\u306E\u305F\u3081110\u756A\u3059\u308B",
          verdict: "danger",
          feedback: "\u3088\u304F\u898B\u3088\u3046\uFF01\u304A\u6BCD\u3055\u3093\u3068\u624B\u3092\u3064\u306A\u3044\u3067\u7B11\u9854\u3067\u5F85\u3063\u3066\u3044\u308B\u5B89\u5168\u306A\u65E5\u5E38\u306E\u98A8\u666F\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u8D70\u3063\u3066\u8FD1\u3065\u3044\u3066\u300C\u8FF7\u5B50\u3067\u3059\u304B\uFF01\u300D\u3068\u5927\u58F0\u3067\u9A5A\u304F\u307B\u3069\u53EB\u3076",
          verdict: "danger",
          feedback: "\u4FDD\u8B77\u8005\u3068\u4E00\u7DD2\u306B\u697D\u3057\u3093\u3067\u3044\u308B\u3060\u3051\u3060\u304B\u3089\u3001\u3073\u3063\u304F\u308A\u3055\u305B\u305A\u306B\u898B\u5B88\u308D\u3046\u3002"
        }
      ],
      explanation: "\u5C0F\u3055\u306A\u5B50\u3069\u3082\u3092\u898B\u304B\u3051\u305F\u3089\u3001\u8FD1\u304F\u306B\u4FDD\u8B77\u8005\u304C\u3044\u308B\u304B\u3001\u56F0\u3063\u305F\u308A\u6CE3\u3044\u305F\u308A\u3057\u3066\u3044\u306A\u3044\u304B\u3092\u843D\u3061\u7740\u3044\u3066\u89B3\u5BDF\u3057\u3066\u304B\u3089\u5224\u65AD\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_22",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "safe_elderly_walk",
      subtle: true,
      title: "\u4F4F\u5B85\u8857\u306E\u6B69\u9053\u3092\u3086\u3063\u304F\u308A\u6B69\u304F\u304A\u5E74\u5BC4\u308A\u304C\u3044\u308B",
      sceneDesc: "\u3088\u304F\u62E1\u5927\u3057\u3066\u898B\u308B\u3068\u3001\u5E3D\u5B50\u3068\u30B9\u30CB\u30FC\u30AB\u30FC\u3092\u5C65\u3044\u305F\u304A\u5E74\u5BC4\u308A\u304C\u3001\u3057\u3063\u304B\u308A\u3057\u305F\u8DB3\u53D6\u308A\u3067\u30A8\u30B3\u30D0\u30C3\u30B0\u3092\u6301\u3061\u3001\u8FD1\u6240\u306E\u4EBA\u3068\u7B11\u9854\u3067\u3042\u3044\u3055\u3064\u3057\u306A\u304C\u3089\u6B69\u3044\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "none",
      numberHint: "\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\uFF01\u30D1\u30B8\u30E3\u30DE\u3084\u88F8\u8DB3\u3067\u56F0\u3063\u3066\u3044\u308B\u306E\u3067\u306F\u306A\u304F\u3001\u304D\u3061\u3093\u3068\u3057\u305F\u670D\u88C5\u3067\u7B11\u9854\u3067\u304A\u8CB7\u3044\u7269\u306E\u304A\u6563\u6B69\u4E2D\u3060\u3088\uFF01",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "\u5143\u6C17\u306B\u304A\u6563\u6B69\u3057\u3066\u3044\u308B\u65E5\u5E38\u306E\u98A8\u666F\u306A\u306E\u3067\u3001\u901A\u5831\u305B\u305A\u5B89\u5FC3\u3057\u3066\u898B\u5B88\u308B",
          verdict: "safe",
          feedback: "\u30CA\u30A4\u30B9\u89B3\u5BDF\u529B\uFF01\u672C\u5F53\u306B\u56F0\u3063\u3066\u3044\u308B\u4EBA\u3068\u5143\u6C17\u306A\u304A\u6563\u6B69\u306E\u9055\u3044\u3092\u898B\u6975\u3081\u3089\u308C\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u3086\u3063\u304F\u308A\u6B69\u3044\u3066\u3044\u308B\u304B\u3089\u8FF7\u5B50\u3060\u3068\u601D\u3063\u3066110\u756A\u3059\u308B",
          verdict: "danger",
          feedback: "\u3088\u304F\u898B\u3088\u3046\uFF01\u6B69\u9053\u306E\u5185\u5074\u3092\u3057\u3063\u304B\u308A\u6B69\u3044\u3066\u7B11\u9854\u3067\u3042\u3044\u3055\u3064\u3057\u3066\u3044\u308B\u3088\u3002\u901A\u5831\u306F\u4E0D\u8981\u3060\u306D\u3002"
        },
        {
          id: "a3",
          label: "\u6025\u306B\u6551\u6025\u8ECA\uFF08119\u756A\uFF09\u3092\u547C\u3076",
          verdict: "danger",
          feedback: "\u5177\u5408\u304C\u60AA\u305D\u3046\u306A\u30B5\u30A4\u30F3\u306F\u306A\u3044\u3088\u3002\u672C\u5F53\u306B\u5FC5\u8981\u306A\u3068\u304D\u306E\u305F\u3081\u306B119\u756A\u3092\u4F7F\u304A\u3046\u3002"
        }
      ],
      explanation: "\u670D\u88C5\u3084\u8868\u60C5\u3001\u6B69\u304D\u65B9\u3092\u3088\u304F\u89B3\u5BDF\u3059\u308B\u3053\u3068\u304C\u5927\u5207\uFF01\u56F0\u3063\u3066\u3044\u308B\u69D8\u5B50\u304C\u306A\u3051\u308C\u3070\u3001\u65E5\u5E38\u306E\u3084\u3055\u3057\u3044\u98A8\u666F\u3068\u3057\u3066\u898B\u5B88\u308A\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "comp_23",
      category: "comprehensive",
      difficulty: "\u5FDC\u7528",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "safe_street_performer",
      title: "\u5546\u5E97\u8857\u306E\u5E83\u5834\u3067\u4EBA\u3060\u304B\u308A\u3068\u5927\u304D\u306A\u6B53\u58F0\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B",
      sceneDesc: "\u3088\u304F\u62E1\u5927\u3057\u3066\u898B\u308B\u3068\u3001\u304A\u305D\u308D\u3044\u306E\u30A8\u30D7\u30ED\u30F3\u3092\u7740\u305F\u5546\u5E97\u8857\u306E\u30A4\u30D9\u30F3\u30C8\u4FC2\u306E\u4EBA\u304C\u3001\u30AB\u30E9\u30D5\u30EB\u306A\u98A8\u8239\u3092\u914D\u3063\u3066\u3044\u3066\u3001\u5B50\u3069\u3082\u305F\u3061\u304C\u7B11\u9854\u3067\u62CD\u624B\u3092\u3057\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "none",
      numberHint: "\u3088\u304F\u89B3\u5BDF\u3057\u3088\u3046\uFF01\u6012\u9CF4\u308A\u58F0\u3084\u30B1\u30F3\u30AB\u3067\u306F\u306A\u304F\u3001\u98A8\u8239\u3092\u914D\u308B\u30A4\u30D9\u30F3\u30C8\u3067\u307F\u3093\u306A\u7B11\u9854\u3067\u62CD\u624B\u3057\u3066\u3044\u308B\u3088\uFF01",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B89\u5168\u306A\u8857\u306E\u30A4\u30D9\u30F3\u30C8\u306A\u306E\u3067\u901A\u5831\u305B\u305A\u3001\u307B\u304B\u306E\u5834\u6240\u306E\u898B\u56DE\u308A\u3092\u7D9A\u3051\u308B",
          verdict: "safe",
          feedback: "\u3070\u3063\u3061\u308A\uFF01\u5927\u304D\u306A\u58F0\u3084\u4EBA\u3060\u304B\u308A\u306E\u4E2D\u8EAB\u3092\u3057\u3063\u304B\u308A\u89B3\u5BDF\u3067\u304D\u305F\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u4EBA\u304C\u96C6\u307E\u3063\u3066\u3044\u308B\u304B\u3089\u4E8B\u4EF6\u3060\u3068\u601D\u3063\u3066110\u756A\u3059\u308B",
          verdict: "danger",
          feedback: "\u3088\u304F\u898B\u3088\u3046\uFF01\u307F\u3093\u306A\u7B11\u9854\u3067\u98A8\u8239\u3092\u53D7\u3051\u53D6\u3063\u3066\u3044\u308B\u697D\u3057\u3044\u30A4\u30D9\u30F3\u30C8\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u4EBA\u3060\u304B\u308A\u306E\u4E2D\u306B\u52E2\u3044\u3088\u304F\u8D70\u308A\u8FBC\u3093\u3067\u62BC\u3057\u306E\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EBA\u304C\u96C6\u307E\u3063\u3066\u3044\u308B\u5834\u6240\u3067\u306F\u62BC\u3057\u305F\u308A\u8D70\u3063\u305F\u308A\u305B\u305A\u5B89\u5168\u306B\u901A\u308D\u3046\u3002"
        }
      ],
      explanation: "\u4EBA\u3060\u304B\u308A\u3084\u5927\u304D\u306A\u58F0\u306B\u6C17\u3065\u3044\u305F\u3089\u3001\u307E\u305A\u306F\u62E1\u5927\u3057\u3066\u300C\u56F0\u3063\u3066\u3044\u308B\u4EBA\u3084\u5371\u967A\u304C\u3042\u308B\u304B\u300D\u3092\u89B3\u5BDF\u3059\u308B\u30AF\u30BB\u3092\u3064\u3051\u3088\u3046\uFF01"
    }
  ];

  // src/data/scenariosWeatherTime.ts
  var WEATHER_TIME_SCENARIOS = [
    {
      id: "wt_rain_river_swell",
      category: "water_disaster",
      difficulty: "\u57FA\u672C",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "rain_river_swell",
      onlyWeathers: ["rainy"],
      title: "\u96E8\u3067\u5897\u6C34\u3057\u305F\u5DDD\u8FBA\u306B\u5B50\u3069\u3082\u304C\u8FD1\u3065\u3044\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u5F37\u3044\u96E8\u3067\u5DDD\u306E\u6C34\u304C\u8336\u8272\u304F\u306B\u3054\u308A\u3001\u6C34\u4F4D\u304C\u6025\u306B\u4E0A\u304C\u3063\u3066\u3044\u307E\u3059\uFF01\u305D\u308C\u306A\u306E\u306B\u5DDD\u8FBA\u30AE\u30EA\u30AE\u30EA\u3067\u6D41\u308C\u3066\u304D\u305F\u30DC\u30FC\u30EB\u3092\u53D6\u308D\u3046\u3068\u3057\u3066\u3044\u308B\u5B50\u3069\u3082\u304C\u3044\u3066\u3001\u4ECA\u306B\u3082\u8DB3\u304C\u3059\u3079\u308A\u305D\u3046\u3067\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u5897\u6C34\u3057\u305F\u5DDD\u306B\u843D\u3061\u305D\u3046\u306A\u7DCA\u6025\u306E\u6551\u52A9\u306F\u3001\u6D88\u9632\u30FB\u6551\u52A9\u968A\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u96E8\u3067\u5897\u6C34\u3057\u305F\u5DDD\u8FBA\u306B\u5B50\u3069\u3082\u304C\u8FD1\u3065\u3044\u3066\u5371\u306A\u3044", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u6771\u306E\u5DDD\u3001\u6A4B\u306E\u8FD1\u304F\u306E\u6CB3\u5DDD\u6577", required: true },
        { id: "r3", label: "\u5DDD\u306E\u6C34\u304C\u306B\u3054\u3063\u3066\u6025\u306B\u5897\u3048\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30DC\u30FC\u30EB\u306E\u8272\u3084\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u81EA\u5206\u306F\u5DDD\u8FBA\u306B\u4E0B\u308A\u305A\u3001\u5B89\u5168\u306A\u5824\u9632\u306E\u4E0A\u304B\u3089\u300C\u5371\u306A\u3044\u304B\u3089\u623B\u3063\u3066\uFF01\u300D\u3068\u58F0\u3092\u304B\u3051\u3001\u5927\u4EBA\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u96E8\u306E\u65E5\u306E\u5DDD\u8FBA\u306F\u3068\u3066\u3082\u3059\u3079\u308A\u3084\u3059\u304F\u5371\u967A\u3060\u304B\u3089\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u4EE3\u308F\u308A\u306B\u30DC\u30FC\u30EB\u3092\u53D6\u3063\u3066\u3042\u3052\u308B\u305F\u3081\u3001\u81EA\u5206\u304C\u5DDD\u8FBA\u307E\u3067\u4E0B\u308A\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u96E8\u3067\u306C\u308C\u305F\u5DDD\u8FBA\u306F\u3059\u3079\u308A\u3084\u3059\u304F\u3001\u6025\u306B\u5897\u6C34\u3059\u308B\u3068\u6D41\u3055\u308C\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5098\u3092\u5DEE\u3057\u51FA\u3057\u3066\u5DDD\u8FBA\u306E\u5B50\u3069\u3082\u3092\u5F15\u3063\u5F35\u308D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8DB3\u3092\u3059\u3079\u3089\u305B\u3066\u4E00\u7DD2\u306B\u5DDD\u3078\u843D\u3061\u3066\u3057\u307E\u3046\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u96E8\u306E\u65E5\u306F\u4E0A\u6D41\u306E\u96E8\u3067\u5DDD\u304C\u6025\u306B\u5897\u6C34\u3057\u3001\u6D41\u308C\u3082\u901F\u304F\u306A\u308A\u307E\u3059\u3002\u3069\u3093\u306A\u5927\u5207\u306A\u7269\u304C\u6D41\u308C\u3066\u3082\u7D76\u5BFE\u306B\u5DDD\u3078\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u3084119\u756A\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "wt_rain_slip_bike",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "rain_slip_bike",
      onlyWeathers: ["rainy"],
      title: "\u96E8\u3067\u3059\u3079\u3063\u3066\u81EA\u8EE2\u8ECA\u304C\u8EE2\u5012\u3057\u3001\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u96E8\u3067\u306C\u308C\u305F\u4EA4\u5DEE\u70B9\u306E\u767D\u7DDA\u3068\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u4E0A\u3067\u81EA\u8EE2\u8ECA\u304C\u30B9\u30EA\u30C3\u30D7\u3057\u3066\u8EE2\u5012\u3057\u307E\u3057\u305F\uFF01\u4E57\u3063\u3066\u3044\u305F\u4EBA\u304C\u982D\u3068\u3072\u3056\u3092\u62BC\u3055\u3048\u3066\u3046\u305A\u304F\u307E\u308A\u3001\u7ACB\u3061\u4E0A\u304C\u308C\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u8EE2\u5012\u3057\u3066\u982D\u3092\u6253\u3061\u3001\u52D5\u3051\u306A\u3044\u3051\u304C\u4EBA\u304C\u3044\u308B\u3068\u304D\u306F\u6551\u6025\u8ECA\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u96E8\u306E\u9053\u8DEF\u3067\u81EA\u8EE2\u8ECA\u304C\u8EE2\u5012\u3057\u3001\u4EBA\u304C\u3051\u304C\u3092\u3057\u3066\u52D5\u3051\u306A\u3044", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u592E\u306E\u4EA4\u5DEE\u70B9\u306E\u8FD1\u304F", required: true },
        { id: "r3", label: "1\u4EBA\u304C\u982D\u3068\u3072\u3056\u3092\u62BC\u3055\u3048\u3066\u3046\u305A\u304F\u307E\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u81EA\u8EE2\u8ECA\u306E\u304B\u3054\u306B\u5165\u3063\u3066\u3044\u305F\u8CB7\u3044\u7269\u306E\u5185\u5BB9\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8ECA\u306B\u6C17\u3092\u3064\u3051\u3066\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u58F0\u3092\u304B\u3051\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u306B\u3082\u52A9\u3051\u3092\u6C42\u3081\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u96E8\u306E\u65E5\u306F\u8ECA\u304B\u3089\u3082\u898B\u3048\u306B\u304F\u3044\u306E\u3067\u3001\u81EA\u5206\u306E\u5B89\u5168\u3092\u78BA\u304B\u3081\u3066\u304B\u3089\u5927\u4EBA\u3068\u5354\u529B\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306E\u771F\u3093\u4E2D\u306B\u98DB\u3073\u51FA\u3057\u3066\u3001\u3072\u3068\u308A\u3067\u81EA\u8EE2\u8ECA\u3068\u4EBA\u3092\u6301\u3061\u4E0A\u3052\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u96E8\u306E\u65E5\u306F\u8ECA\u306E\u30D6\u30EC\u30FC\u30AD\u3082\u52B9\u304D\u306B\u304F\u304F\u3001\u8ECA\u9053\u306B\u98DB\u3073\u51FA\u3059\u3068\u4E8C\u6B21\u4E8B\u6545\u306B\u306A\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u982D\u3092\u6253\u3063\u305F\u4EBA\u3092\u7121\u7406\u306B\u7ACB\u305F\u305B\u3066\u6B69\u304B\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u982D\u3092\u6253\u3063\u3066\u3044\u308B\u3068\u304D\u306F\u7121\u7406\u306B\u52D5\u304B\u3055\u305A\u3001\u6551\u6025\u968A\u306E\u5230\u7740\u3092\u5F85\u3064\u3053\u3068\u304C\u5927\u5207\u3060\u3088\u3002"
        }
      ],
      explanation: "\u96E8\u306E\u65E5\u306F\u9053\u8DEF\u306E\u767D\u7DDA\u3084\u30DE\u30F3\u30DB\u30FC\u30EB\u304C\u3068\u3066\u3082\u3059\u3079\u308A\u3084\u3059\u304F\u306A\u308A\u307E\u3059\u3002\u8EE2\u3093\u3067\u982D\u3092\u6253\u3063\u305F\u4EBA\u304C\u3044\u305F\u3089\u3001\u8ECA\u306B\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u3059\u3050119\u756A\u3057\u3066\u5927\u4EBA\u3092\u547C\u3073\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "wt_rain_road_flood",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "station",
      locationName: "\u99C5",
      visualType: "road_flood",
      onlyWeathers: ["rainy"],
      title: "\u5927\u96E8\u3067\u99C5\u524D\u9053\u8DEF\u304C\u51A0\u6C34\u3057\u3001\u8ECA\u304C\u6C34\u306B\u3064\u304B\u3063\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u5F37\u3044\u96E8\u3067\u6392\u6C34\u6E9D\u304B\u3089\u6C34\u304C\u3042\u3075\u308C\u3001\u99C5\u524D\u306E\u4F4E\u3044\u9053\u8DEF\u304C\u5927\u304D\u306A\u6C34\u305F\u307E\u308A\u306E\u3088\u3046\u306B\u51A0\u6C34\u3057\u3066\u3044\u307E\u3059\uFF01\u8ECA\u304C\u6C34\u306E\u4E2D\u3067\u30A8\u30F3\u30B8\u30F3\u304C\u6B62\u307E\u308A\u3001\u4E2D\u306E\u4EBA\u304C\u30C9\u30A2\u3092\u958B\u3051\u3089\u308C\u305A\u56F0\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u51A0\u6C34\u3057\u305F\u8ECA\u306B\u4EBA\u304C\u9589\u3058\u8FBC\u3081\u3089\u308C\u3066\u52A9\u3051\u304C\u5FC5\u8981\u306A\u3068\u304D\u306F\u3001\u6D88\u9632\u30FB\u6551\u52A9\u968A\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5927\u96E8\u3067\u9053\u8DEF\u304C\u51A0\u6C34\u3057\u3001\u8ECA\u306E\u4E2D\u306B\u4EBA\u304C\u53D6\u308A\u6B8B\u3055\u308C\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u99C5\u524D\u306E\u4F4E\u3044\u9053\u8DEF", required: true },
        { id: "r3", label: "\u30BF\u30A4\u30E4\u304C\u534A\u5206\u4EE5\u4E0A\u6C34\u306B\u3064\u304B\u308A\u3001\u30C9\u30A2\u304C\u958B\u304B\u306A\u3044\u69D8\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u96FB\u8ECA\u306E\u6642\u523B\u8868\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6C34\u306B\u3064\u304B\u3063\u305F\u9053\u8DEF\u306B\u306F\u5165\u3089\u305A\u3001\u9AD8\u3044\u5B89\u5168\u306A\u5834\u6240\u304B\u3089119\u756A\u3068\u5927\u4EBA\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u30D0\u30C3\u30C1\u30EA\uFF01\u51A0\u6C34\u3057\u305F\u9053\u8DEF\u306F\u30D5\u30BF\u306E\u958B\u3044\u305F\u5074\u6E9D\u304C\u898B\u3048\u305A\u5371\u967A\u306A\u306E\u3067\u3001\u9AD8\u3044\u5834\u6240\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u9577\u3050\u3064\u3092\u306F\u3044\u3066\u3044\u308B\u306E\u3067\u6C34\u306E\u4E2D\u3092\u6B69\u3044\u3066\u8ECA\u306E\u30C9\u30A2\u3092\u5F15\u3063\u3071\u308A\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u306B\u3054\u3063\u305F\u6C34\u306E\u4E0B\u306B\u306F\u5074\u6E9D\u3084\u30DE\u30F3\u30DB\u30FC\u30EB\u306E\u7A74\u304C\u96A0\u308C\u3066\u3044\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6C34\u306E\u4E2D\u306B\u5165\u3063\u3066\u8ECA\u306E\u3046\u3057\u308D\u304B\u3089\u62BC\u3057\u3066\u52D5\u304B\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6C34\u5727\u3067\u8ECA\u306F\u3068\u3066\u3082\u91CD\u304F\u3001\u8DB3\u3092\u3068\u3089\u308C\u3066\u8EE2\u3076\u5371\u967A\u3082\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u5927\u96E8\u3067\u51A0\u6C34\u3057\u305F\u9053\u8DEF\u306F\u6DF1\u3055\u3084\u8DB3\u5143\u306E\u7A74\u304C\u308F\u304B\u3089\u305A\u5927\u5909\u5371\u967A\u3067\u3059\u3002\u7D76\u5BFE\u306B\u6C34\u306E\u4E2D\u3078\u5165\u3089\u305A\u3001\u5B89\u5168\u306A\u9AD8\u3044\u5834\u6240\u304B\u3089119\u756A\u3057\u3066\u6551\u52A9\u3092\u5F85\u3061\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "wt_night_unlit_bike",
      category: "traffic",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "unlit_bike",
      onlyTimes: ["night"],
      title: "\u591C\u306E\u6697\u3044\u9053\u3067\u7121\u706F\u706B\u306E\u81EA\u8EE2\u8ECA\u304C\u3075\u3089\u3075\u3089\u66B4\u8D70\u3057\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u591C\u306B\u306A\u3063\u3066\u771F\u3063\u6697\u306A\u4F4F\u5B85\u8857\u306E\u9053\u8DEF\u3092\u3001\u30E9\u30A4\u30C8\u3082\u3064\u3051\u305A\u306B\u731B\u30B9\u30D4\u30FC\u30C9\u3067\u30B8\u30B0\u30B6\u30B0\u8D70\u308B\u81EA\u8EE2\u8ECA\u304C\u3044\u307E\u3059\uFF01\u6B69\u884C\u8005\u3084\u8ECA\u3068\u3076\u3064\u304B\u308A\u305D\u3046\u3067\u5927\u5909\u5371\u967A\u3067\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u5371\u967A\u306A\u904B\u8EE2\u3084\u4EA4\u901A\u30C8\u30E9\u30D6\u30EB\u3092\u53D6\u308A\u3057\u307E\u3063\u3066\u3082\u3089\u3046\u306E\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u7121\u706F\u706B\u306E\u81EA\u8EE2\u8ECA\u304C\u731B\u30B9\u30D4\u30FC\u30C9\u3067\u5371\u967A\u306A\u904B\u8EE2\u3092\u3057\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u897F\u306E\u4F4F\u5B85\u8857\u306E\u9053\u8DEF", required: true },
        { id: "r3", label: "\u6B69\u884C\u8005\u3068\u3076\u3064\u304B\u308A\u305D\u3046\u3067\u5371\u967A\u306A\u72B6\u6CC1", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u81EA\u8EE2\u8ECA\u306E\u30D9\u30EB\u306E\u97F3\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u9053\u8DEF\u306E\u7AEF\u306E\u5B89\u5168\u306A\u5834\u6240\u3084\u660E\u308B\u3044\u304A\u5E97\u306E\u524D\u306B\u9000\u907F\u3057\u3066\u3001\u5927\u4EBA\u3068\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u591C\u306E\u7121\u706F\u706B\u81EA\u8EE2\u8ECA\u306F\u3068\u3066\u3082\u898B\u3048\u306B\u304F\u3044\u306E\u3067\u3001\u307E\u305A\u5B89\u5168\u306A\u660E\u308B\u3044\u5834\u6240\u3078\u9000\u907F\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u9053\u306E\u771F\u3093\u4E2D\u306B\u7ACB\u3061\u3075\u3055\u304C\u3063\u3066\u300C\u30E9\u30A4\u30C8\u3092\u3064\u3051\u3066\uFF01\u300D\u3068\u6B62\u3081\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u304C\u6C17\u3065\u304B\u305A\u305D\u306E\u307E\u307E\u3076\u3064\u304B\u3063\u3066\u304F\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u8D70\u3063\u3066\u8FFD\u3044\u304B\u3051\u3066\u81EA\u8EE2\u8ECA\u306E\u30CF\u30F3\u30C9\u30EB\u3092\u3064\u304B\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8EE2\u5012\u3057\u3066\u5927\u3051\u304C\u3092\u3059\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u591C\u306E\u7121\u706F\u706B\u81EA\u8EE2\u8ECA\u306F\u8ECA\u3084\u6B69\u884C\u8005\u304B\u3089\u898B\u3048\u305A\u5927\u5909\u5371\u967A\u3067\u3059\u3002\u81EA\u5206\u3082\u5915\u65B9\u301C\u591C\u306F\u5FC5\u305A\u30E9\u30A4\u30C8\u3092\u3064\u3051\u3001\u5371\u967A\u306A\u81EA\u8EE2\u8ECA\u3092\u898B\u305F\u3089\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u3051\u3066\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "wt_night_prowler",
      category: "crime",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "dark_prowler",
      onlyTimes: ["night"],
      title: "\u591C\u306E\u6697\u3044\u4F4F\u5B85\u8857\u3067\u5BB6\u306E\u7A93\u3092\u306E\u305E\u304D\u8FBC\u3080\u4E0D\u5BE9\u306A\u4EBA",
      sceneDesc: "\u591C\u306B\u306A\u3063\u3066\u660E\u304B\u308A\u304C\u6D88\u3048\u3066\u3044\u308B\u5BB6\u306E\u307E\u308F\u308A\u3092\u3001\u9ED2\u3044\u670D\u3092\u7740\u305F\u4EBA\u304C\u5C0F\u3055\u306A\u61D0\u4E2D\u96FB\u706F\u3067\u7167\u3089\u3057\u306A\u304C\u3089\u3001\u7A93\u306E\u30AB\u30AE\u304C\u958B\u3044\u3066\u3044\u306A\u3044\u304B\u78BA\u304B\u3081\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u7A7A\u304D\u5DE3\u3084\u4E0D\u5BE9\u306A\u884C\u52D5\u3092\u898B\u304B\u3051\u305F\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u6697\u3044\u5BB6\u306E\u307E\u308F\u308A\u3092\u61D0\u4E2D\u96FB\u706F\u3067\u7167\u3089\u3057\u3001\u7A93\u3092\u8ABF\u3079\u3066\u3044\u308B\u4E0D\u5BE9\u8005\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u897F\u306E\u4F4F\u5B85\u8857", required: true },
        { id: "r3", label: "\u9ED2\u3044\u670D\u3092\u7740\u305F1\u4EBA\u304C\u3046\u308D\u3064\u3044\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u305D\u306E\u5BB6\u306E\u8868\u672D\u306E\u6F22\u5B57\u306E\u753B\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7D76\u5BFE\u306B\u898B\u3064\u304B\u3089\u306A\u3044\u3088\u3046\u8DDD\u96E2\u3092\u3068\u308A\u3001\u660E\u308B\u3044\u5834\u6240\u3084\u5B89\u5168\u306A\u5BB6\u306E\u4E2D\u304B\u3089110\u756A\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u591C\u306E\u4E0D\u5BE9\u8005\u306B\u306F\u8FD1\u3065\u304B\u305A\u3001\u660E\u308B\u3044\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u8B66\u5BDF\u306B\u307E\u304B\u305B\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u8FD1\u304F\u307E\u3067\u884C\u3063\u3066\u300C\u3069\u306A\u305F\u3067\u3059\u304B\uFF1F\u300D\u3068\u5927\u58F0\u3067\u8A71\u3057\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u76F8\u624B\u304C\u9006\u4E0A\u3057\u3066\u8972\u3063\u3066\u304F\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3053\u3063\u305D\u308A\u5F8C\u308D\u3092\u3064\u3051\u3066\u9854\u3092\u30B9\u30DE\u30DB\u3067\u64AE\u308D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6697\u3044\u591C\u9053\u3067\u8FD1\u3065\u304F\u306E\u306F\u3068\u3066\u3082\u5371\u967A\u3002\u9060\u304F\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u901A\u5831\u3057\u3088\u3046\u3002"
        }
      ],
      explanation: "\u591C\u306E\u4F4F\u5B85\u8857\u3067\u7559\u5B88\u306E\u5BB6\u306E\u7A93\u3084\u7384\u95A2\u3092\u8ABF\u3079\u308B\u4E0D\u5BE9\u8005\u3092\u898B\u305F\u3089\u3001\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u7279\u5FB4\u3068\u5834\u6240\u3092110\u756A\u3067\u4F1D\u3048\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "wt_night_lamp_hazard",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "night_streetlamp_out",
      onlyTimes: ["night"],
      title: "\u591C\u306E\u901A\u5B66\u8DEF\u3067\u8857\u706F\u304C\u6D88\u3048\u3001\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u304C\u5012\u308C\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u5B66\u6821\u306E\u524D\u306E\u9053\u3067\u8857\u706F\u304C\u30C1\u30AB\u30C1\u30AB\u3057\u3066\u6D88\u3048\u3066\u771F\u3063\u6697\u306B\u306A\u3063\u3066\u3044\u307E\u3059\uFF01\u3057\u304B\u3082\u3059\u3050\u4E0B\u306B\u5012\u308C\u305F\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u304C\u9053\u3092\u3075\u3055\u3044\u3067\u3044\u3066\u3001\u901A\u308B\u4EBA\u3084\u81EA\u8EE2\u8ECA\u304C\u3064\u307E\u305A\u304D\u305D\u3046\u3067\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u9053\u8DEF\u306E\u5371\u967A\u306A\u969C\u5BB3\u7269\u3067\u901A\u884C\u304C\u5371\u306A\u3044\u3068\u304D\u306F\u3001\u5B89\u5168\u78BA\u4FDD\u306E\u305F\u3081\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u8857\u706F\u304C\u6D88\u3048\u3066\u771F\u3063\u6697\u306A\u9053\u306B\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u304C\u5012\u308C\u3066\u5371\u967A", required: true },
        { id: "r2", label: "\u5B66\u6821\u306E\u524D\u3092\u901A\u308B\u9053\u8DEF", required: true },
        { id: "r3", label: "\u6697\u304F\u3066\u898B\u3048\u305A\u3001\u4EBA\u3084\u81EA\u8EE2\u8ECA\u304C\u3076\u3064\u304B\u308A\u305D\u3046", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5B66\u6821\u306E\u30C1\u30E3\u30A4\u30E0\u306E\u97F3\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6697\u3044\u5834\u6240\u306B\u306F\u8FD1\u3065\u304B\u305A\u3001\u660E\u308B\u3044\u6B69\u9053\u304B\u3089110\u756A\u3057\u3066\u5468\u308A\u306E\u5927\u4EBA\u306B\u3082\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u6697\u304C\u308A\u306E\u9053\u8DEF\u306B\u306F\u98DB\u3073\u51FA\u3055\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u8B66\u5BDF\u306B\u5B89\u5168\u78BA\u4FDD\u3092\u304A\u9858\u3044\u3057\u3088\u3046\u3002"
        },
        {
          id: "a2",
          label: "\u6697\u3044\u9053\u8DEF\u306B\u5165\u3063\u3066\u81EA\u5206\u3067\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u3092\u6301\u3061\u4E0A\u3052\u3066\u76F4\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u91CD\u304F\u3066\u3051\u304C\u3092\u3059\u308B\u3046\u3048\u3001\u6697\u304F\u3066\u8ECA\u304B\u3089\u898B\u3048\u305A\u306F\u306D\u3089\u308C\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u96FB\u67F1\u3092\u305F\u305F\u3044\u3066\u8857\u706F\u304C\u3064\u304F\u304B\u305F\u3081\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6545\u969C\u3057\u305F\u96FB\u67F1\u3084\u8857\u706F\u306B\u3055\u308F\u308B\u3068\u611F\u96FB\u306E\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u591C\u306B\u8857\u706F\u304C\u6D88\u3048\u3066\u9053\u8DEF\u306B\u969C\u5BB3\u7269\u304C\u3042\u308B\u3068\u3001\u6B69\u884C\u8005\u3082\u8ECA\u3082\u6C17\u3065\u304D\u306B\u304F\u304F\u4E8B\u6545\u306E\u3082\u3068\u306B\u306A\u308A\u307E\u3059\u3002\u3055\u308F\u3089\u305A\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u8B66\u5BDF\u3078\u9023\u7D61\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "wt_evening_lost_child",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "evening_lost_child",
      onlyTimes: ["evening"],
      title: "\u5915\u66AE\u308C\u306E\u516C\u5712\u3067\u3072\u3068\u308A\u6CE3\u3044\u3066\u3044\u308B\u5C0F\u3055\u306A\u5B50\u3069\u3082",
      sceneDesc: "\u5915\u713C\u3051\u3067\u3060\u3093\u3060\u3093\u6697\u304F\u306A\u3063\u3066\u304D\u305F\u516C\u5712\u306B\u3001\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u3072\u3068\u308A\u307C\u3063\u3061\u3067\u30E9\u30F3\u30C9\u30BB\u30EB\u3092\u80CC\u8CA0\u3063\u305F\u307E\u307E\u6CE3\u3044\u3066\u3044\u307E\u3059\u3002\u300C\u304A\u3046\u3061\u304C\u308F\u304B\u3089\u306A\u3044\u2026\u300D\u3068\u56F0\u3063\u3066\u3044\u308B\u69D8\u5B50\u3067\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u8FF7\u5B50\u306B\u306A\u3063\u3066\u4FDD\u8B77\u304C\u5FC5\u8981\u306A\u5B50\u3069\u3082\u3092\u898B\u3064\u3051\u305F\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u76F8\u8AC7\u30FB\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5915\u65B9\u306E\u516C\u5712\u3067\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u8FF7\u5B50\u306B\u306A\u3063\u3066\u6CE3\u3044\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u5074\u306B\u3042\u308B\u516C\u5712\u306E\u30D9\u30F3\u30C1\u4ED8\u8FD1", required: true },
        { id: "r3", label: "\u3051\u304C\u306F\u306A\u3044\u304C\u3001\u3072\u3068\u308A\u3067\u5BB6\u304C\u308F\u304B\u3089\u305A\u56F0\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u516C\u5712\u306E\u3059\u3079\u308A\u53F0\u306E\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u304F\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u660E\u308B\u3044\u5834\u6240\u3067\u4ED8\u304D\u6DFB\u3044\u3001\u8B66\u5BDF\u5B98\u304C\u6765\u308B\u307E\u3067\u5B89\u5FC3\u3055\u305B\u3066\u5F85\u3064",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5915\u65B9\u306F\u3059\u3050\u306B\u6697\u304F\u306A\u308B\u304B\u3089\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u8B66\u5BDF\u3092\u5F85\u3068\u3046\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u5B50\u3069\u3082\u3060\u3051\u3067\u5BB6\u3092\u63A2\u3057\u3066\u3042\u3052\u3088\u3046\u3068\u3001\u6697\u3044\u88CF\u9053\u3078\u6B69\u3044\u3066\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5915\u65B9\u304B\u3089\u591C\u306B\u304B\u3051\u3066\u5B50\u3069\u3082\u3060\u3051\u3067\u6B69\u304D\u56DE\u308B\u3068\u3001\u3055\u3089\u306B\u8FF7\u3063\u305F\u308A\u5371\u967A\u306B\u906D\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u300C\u305D\u306E\u3046\u3061\u304A\u8FCE\u3048\u304C\u6765\u308B\u3088\u300D\u3068\u8A00\u3063\u3066\u305D\u306E\u307E\u307E\u5E30\u3063\u3066\u3057\u307E\u3046",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6697\u304F\u306A\u308B\u516C\u5712\u306B\u5C0F\u3055\u306A\u5B50\u3069\u3082\u3092\u3072\u3068\u308A\u3067\u6B8B\u3057\u3066\u306F\u3044\u3051\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u5915\u65B9\u306F\u3042\u3063\u3068\u3044\u3046\u9593\u306B\u6697\u304F\u306A\u308A\u307E\u3059\u3002\u8FF7\u5B50\u306E\u5B50\u3069\u3082\u3092\u898B\u3064\u3051\u305F\u3089\u3072\u3068\u308A\u306B\u305B\u305A\u3001\u8FD1\u304F\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5168\u306A\u5834\u6240\u3067\u8B66\u5BDF\u306B\u5F15\u304D\u7D99\u304E\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "wt_evening_elderly",
      category: "comprehensive",
      difficulty: "\u6A19\u6E96",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "wandering_elderly",
      onlyTimes: ["evening"],
      title: "\u5915\u66AE\u308C\u306E\u5546\u5E97\u8857\u3067\u5E30\u308A\u9053\u304C\u308F\u304B\u3089\u306A\u304F\u306A\u3063\u305F\u304A\u5E74\u5BC4\u308A",
      sceneDesc: "\u5915\u65B9\u3067\u8584\u6697\u304F\u306A\u3063\u3066\u304D\u305F\u5546\u5E97\u8857\u306E\u306F\u3057\u3067\u3001\u304A\u5E74\u5BC4\u308A\u304C\u300C\u3042\u308C\u3001\u5BB6\u306F\u3069\u3063\u3061\u3060\u3063\u305F\u304B\u306A\u2026\u300D\u3068\u4F55\u5EA6\u3082\u540C\u3058\u9053\u3092\u5F80\u5FA9\u3057\u3066\u4E0D\u5B89\u305D\u3046\u306B\u7ACB\u3061\u6B62\u307E\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u9053\u306B\u8FF7\u3063\u3066\u4FDD\u8B77\u304C\u5FC5\u8981\u306A\u304A\u5E74\u5BC4\u308A\u3092\u898B\u3064\u3051\u305F\u3068\u304D\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u306B\u9023\u7D61\u3057\u3088\u3046\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u5E30\u308A\u9053\u304C\u308F\u304B\u3089\u305A\u56F0\u3063\u3066\u3044\u308B\u304A\u5E74\u5BC4\u308A\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u5165\u308A\u53E3\u4ED8\u8FD1", required: true },
        { id: "r3", label: "\u3051\u304C\u306F\u306A\u3055\u305D\u3046\u3060\u304C\u3001\u5915\u65B9\u3067\u6697\u304F\u306A\u308A\u4E0D\u5B89\u305D\u3046\u306B\u3057\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5546\u5E97\u8857\u306E\u7279\u58F2\u30BB\u30FC\u30EB\u306E\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u304A\u5E97\u306E\u4EBA\u306B\u58F0\u3092\u304B\u3051\u3066\u4E00\u7DD2\u306B\u660E\u308B\u3044\u5E97\u5148\u3067\u4F11\u3093\u3067\u3082\u3089\u3044\u3001\u8B66\u5BDF\u306E\u5230\u7740\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u3059\u3070\u3089\u3057\u3044\u5BFE\u5FDC\uFF01\u5927\u4EBA\u3084\u304A\u5E97\u306E\u4EBA\u3068\u5354\u529B\u3057\u3066\u3001\u5B89\u5168\u3067\u660E\u308B\u3044\u5834\u6240\u3067\u5F85\u3066\u3070\u5B89\u5FC3\u3060\u306D\u3002"
        },
        {
          id: "a2",
          label: "\u6697\u304F\u306A\u308A\u59CB\u3081\u305F\u8ECA\u9053\u306E\u305D\u3070\u3092\u3072\u3068\u308A\u3067\u6848\u5185\u3057\u3066\u6B69\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5915\u65B9\u306F\u8ECA\u304B\u3089\u6B69\u884C\u8005\u304C\u898B\u3048\u306B\u304F\u304F\u3001\u4E8B\u6545\u306E\u5371\u967A\u304C\u9AD8\u307E\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5C11\u3057\u69D8\u5B50\u3092\u898B\u3066\u305D\u306E\u307E\u307E\u901A\u308A\u3059\u304E\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u591C\u306B\u306A\u308B\u3068\u3055\u3089\u306B\u5371\u967A\u304C\u5897\u3048\u308B\u306E\u3067\u3001\u65E9\u3081\u306B\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
        }
      ],
      explanation: "\u5915\u66AE\u308C\u6642\u306B\u9053\u306B\u8FF7\u3063\u3066\u3044\u308B\u304A\u5E74\u5BC4\u308A\u3092\u898B\u304B\u3051\u305F\u3089\u3001\u304A\u5E97\u306E\u4EBA\u306A\u3069\u8FD1\u304F\u306E\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u58F0\u3092\u304B\u3051\u3001\u5B89\u5168\u306B\u4FDD\u8B77\u3067\u304D\u308B\u3088\u3046\u8B66\u5BDF\u3078\u9023\u7D61\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "wt_morning_school_cross",
      category: "traffic",
      difficulty: "\u57FA\u672C",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "reckless_car",
      onlyTimes: ["morning"],
      title: "\u671D\u306E\u901A\u5B66\u8DEF\u3067\u4FE1\u53F7\u7121\u8996\u306E\u8ECA\u304C\u66B4\u8D70\u3057\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u671D\u306E\u901A\u5B66\u6642\u9593\u5E2F\u306B\u3001\u8D64\u4FE1\u53F7\u3092\u7121\u8996\u3057\u3066\u30B9\u30D4\u30FC\u30C9\u3092\u51FA\u3057\u305F\u8ECA\u304C\u4EA4\u5DEE\u70B9\u3078\u7A81\u3063\u8FBC\u307F\u3001\u6A2A\u65AD\u6B69\u9053\u306E\u8FD1\u304F\u3067\u6025\u30D6\u30EC\u30FC\u30AD\u3092\u304B\u3051\u306A\u304C\u3089\u30B8\u30B0\u30B6\u30B0\u8D70\u3063\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u4FE1\u53F7\u7121\u8996\u3084\u5371\u967A\u306A\u66B4\u8D70\u8ECA\u3092\u898B\u3064\u3051\u305F\u3068\u304D\u306F\u3001\u3059\u3050\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u4FE1\u53F7\u7121\u8996\u3092\u3057\u3066\u5371\u967A\u306A\u904B\u8EE2\u3092\u3057\u3066\u3044\u308B\u8ECA\u304C\u3042\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u592E\u306E\u4EA4\u5DEE\u70B9\uFF08\u901A\u5B66\u8DEF\uFF09", required: true },
        { id: "r3", label: "\u8ECA\u306E\u8272\u3084\u5411\u304B\u3063\u305F\u65B9\u5411\u3001\u307E\u3060\u3051\u304C\u4EBA\u306F\u3044\u306A\u3044\u3053\u3068", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u4ECA\u65E5\u306E\u7D66\u98DF\u306E\u30E1\u30CB\u30E5\u30FC\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6A2A\u65AD\u6B69\u9053\u304B\u3089\u4E0B\u304C\u3063\u3066\u30AC\u30FC\u30C9\u30EC\u30FC\u30EB\u306E\u5185\u5074\u306B\u5165\u308A\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u300C\u5371\u306A\u3044\uFF01\u300D\u3068\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u307E\u305A\u306F\u8ECA\u304B\u3089\u96E2\u308C\u305F\u5B89\u5168\u306A\u5834\u6240\u3078\u4E0B\u304C\u308A\u3001\u8B66\u5BDF\u306B\u3059\u3050\u901A\u5831\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u8ECA\u306E\u30CA\u30F3\u30D0\u30FC\u3092\u8AAD\u3080\u305F\u3081\u3001\u8ECA\u9053\u3078\u8FD1\u3065\u3044\u3066\u8FFD\u3044\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u66B4\u8D70\u8ECA\u306B\u8FD1\u3065\u304F\u3068\u5DFB\u304D\u8FBC\u307E\u308C\u3066\u5927\u3051\u304C\u3092\u3059\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u9752\u4FE1\u53F7\u3060\u304B\u3089\u3068\u6C17\u306B\u305B\u305A\u305D\u306E\u307E\u307E\u6A2A\u65AD\u6B69\u9053\u3092\u6E21\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u9752\u4FE1\u53F7\u3067\u3082\u5371\u967A\u306A\u8ECA\u304C\u6765\u3066\u3044\u308B\u3068\u304D\u306F\u6B62\u307E\u3063\u3066\u5B89\u5168\u3092\u78BA\u304B\u3081\u3088\u3046\u3002"
        }
      ],
      explanation: "\u671D\u306E\u901A\u5B66\u6642\u9593\u306F\u6025\u3050\u8ECA\u3082\u591A\u304F\u306A\u308A\u307E\u3059\u3002\u9752\u4FE1\u53F7\u3067\u3082\u5DE6\u53F3\u3092\u3088\u304F\u78BA\u8A8D\u3057\u3001\u5371\u967A\u306A\u8ECA\u3092\u898B\u305F\u3089\u3059\u3050\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3066110\u756A\u3057\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "wt_morning_collapse",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "collapsed_person",
      onlyTimes: ["morning"],
      title: "\u671D\u306E\u516C\u5712\u3067\u30B8\u30E7\u30AE\u30F3\u30B0\u4E2D\u306E\u4EBA\u304C\u6025\u306B\u5012\u308C\u305F\uFF01",
      sceneDesc: "\u671D\u306E\u516C\u5712\u306E\u904A\u6B69\u9053\u3067\u3001\u30B8\u30E7\u30AE\u30F3\u30B0\u3092\u3057\u3066\u3044\u305F\u4EBA\u304C\u6025\u306B\u80F8\u3092\u62BC\u3055\u3048\u3066\u3046\u305A\u304F\u307E\u308A\u3001\u305D\u306E\u307E\u307E\u5730\u9762\u306B\u5012\u308C\u3066\u3057\u307E\u3044\u307E\u3057\u305F\uFF01\u547C\u3073\u304B\u3051\u3066\u3082\u8FD4\u4E8B\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u6025\u306B\u5012\u308C\u3066\u53CD\u5FDC\u304C\u306A\u3044\u6025\u75C5\u4EBA\u3092\u898B\u305F\u3089\u3001\u3059\u3050\u6551\u6025\u8ECA\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u30B8\u30E7\u30AE\u30F3\u30B0\u4E2D\u306E\u4EBA\u304C\u6025\u306B\u5012\u308C\u3066\u610F\u8B58\u304C\u306A\u3044", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u5074\u306B\u3042\u308B\u516C\u5712\u306E\u904A\u6B69\u9053", required: true },
        { id: "r3", label: "\u547C\u3073\u304B\u3051\u3066\u3082\u8FD4\u4E8B\u304C\u306A\u3044\u72B6\u614B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u516C\u5712\u306B\u54B2\u3044\u3066\u3044\u308B\u82B1\u306E\u540D\u524D\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u5927\u58F0\u3067\u5468\u308A\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001AED\u3084\u6551\u6025\u8ECA\u306E\u8A98\u5C0E\u3092\u624B\u4F1D\u3046",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF011\u52061\u79D2\u304C\u5927\u5207\u306A\u306E\u3067\u3001\u5927\u4EBA\u3092\u547C\u3093\u3067119\u756A\u3068AED\u306E\u624B\u914D\u3092\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u75B2\u308C\u3066\u3044\u308B\u3060\u3051\u3068\u601D\u3044\u3001\u6C34\u3092\u98F2\u307E\u305B\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u610F\u8B58\u304C\u306A\u3044\u4EBA\u306B\u6C34\u3092\u98F2\u307E\u305B\u308B\u3068\u306E\u3069\u306B\u3064\u307E\u3063\u3066\u5927\u5909\u5371\u967A\u3060\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u30D9\u30F3\u30C1\u307E\u3067\u3072\u3068\u308A\u3067\u5F15\u304D\u305A\u3063\u3066\u904B\u307C\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5012\u308C\u305F\u4EBA\u3092\u7121\u7406\u306B\u52D5\u304B\u3055\u305A\u3001\u3059\u3050\u5927\u4EBA\u3068\u6551\u6025\u8ECA\u3092\u547C\u307C\u3046\u3002"
        }
      ],
      explanation: "\u6025\u306B\u5012\u308C\u3066\u53CD\u5FDC\u304C\u306A\u3044\u3068\u304D\u306F\u547D\u306B\u304B\u304B\u308F\u308B\u7DCA\u6025\u4E8B\u614B\u3067\u3059\u3002\u3059\u3050\u306B119\u756A\u3057\u3001\u5927\u58F0\u3067\u5927\u4EBA\u3092\u547C\u3093\u3067AED\u3084\u5FDC\u6025\u624B\u5F53\u306B\u3064\u306A\u3052\u307E\u3057\u3087\u3046\u3002"
    }
  ];

  // src/data/scenariosSeasonal.ts
  var SEASONAL_SCENARIOS = [
    // ===================== 春 (Spring) =====================
    {
      id: "season_spring_hanami_fire",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "spring_hanami_fire",
      onlySeasons: ["spring"],
      title: "\u304A\u82B1\u898B\u306E\u30B3\u30F3\u30ED\u304B\u3089\u67AF\u308C\u8349\u306B\u706B\u304C\u71C3\u3048\u79FB\u3063\u305F\uFF01",
      sceneDesc: "\u6625\u306E\u5F37\u3044\u98A8\u306B\u5439\u304B\u308C\u3066\u3001\u304A\u82B1\u898B\u3067\u4F7F\u3063\u3066\u3044\u305F\u30B3\u30F3\u30ED\u306E\u706B\u306E\u7C89\u304C\u8FD1\u304F\u306E\u67AF\u308C\u8349\u306B\u98DB\u3073\u706B\u3057\u3001\u30AA\u30EC\u30F3\u30B8\u8272\u306E\u708E\u3068\u7159\u304C\u5E83\u304C\u308A\u59CB\u3081\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u706B\u304C\u5E83\u304C\u3063\u3066\u706B\u4E8B\u306B\u306A\u308A\u305D\u3046\u306A\u3068\u304D\u306F\u3001\u3059\u3050\u6D88\u9632\u306E\u300C119\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u304A\u82B1\u898B\u306E\u30B3\u30F3\u30ED\u304B\u3089\u67AF\u308C\u8349\u306B\u706B\u304C\u71C3\u3048\u79FB\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u5074\u306B\u3042\u308B\u516C\u5712\u306E\u685C\u306E\u6728\u306E\u4E0B", required: true },
        { id: "r3", label: "\u98A8\u306B\u3042\u304A\u3089\u308C\u3066\u708E\u3068\u7159\u304C\u5E83\u304C\u308A\u305D\u3046\u3001\u3051\u304C\u4EBA\u306F\u307E\u3060\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u304A\u82B1\u898B\u306E\u304A\u5F01\u5F53\u306E\u304A\u304B\u305A\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u98A8\u4E0A\uFF08\u7159\u306E\u6765\u306A\u3044\u65B9\uFF09\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u5468\u308A\u306E\u4EBA\u306B\u3082\u300C\u706B\u4E8B\u3060\uFF01\u300D\u3068\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u6625\u306F\u98A8\u304C\u5F37\u304F\u3066\u706B\u304C\u5E83\u304C\u308A\u3084\u3059\u3044\u304B\u3089\u3001\u307E\u305A\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3057\u3066\u52A9\u3051\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u81EA\u5206\u306E\u4E0A\u7740\u3067\u71C3\u3048\u3066\u3044\u308B\u67AF\u308C\u8349\u3092\u305F\u305F\u3044\u3066\u6D88\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u670D\u306B\u706B\u304C\u71C3\u3048\u79FB\u3063\u305F\u308A\u3001\u7159\u3092\u5438\u3044\u8FBC\u3093\u3067\u3057\u307E\u3046\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u685C\u306E\u6728\u306E\u4E0B\u306B\u3068\u3069\u307E\u3063\u3066\u706B\u304C\u6D88\u3048\u308B\u307E\u3067\u898B\u5B88\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u98A8\u5411\u304D\u304C\u5909\u308F\u308B\u3068\u6025\u306B\u708E\u3084\u7159\u304C\u8FD1\u3065\u3044\u3066\u304F\u308B\u3053\u3068\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u6625\u306F\u7A7A\u6C17\u304C\u4E7E\u71E5\u3057\u3066\u98A8\u304C\u5F37\u3044\u65E5\u304C\u591A\u304F\u3001\u5C0F\u3055\u306A\u706B\u306E\u7C89\u3067\u3082\u67AF\u308C\u8349\u3078\u4E00\u6C17\u306B\u71C3\u3048\u5E83\u304C\u308A\u307E\u3059\u3002\u706B\u4E8B\u3092\u898B\u3064\u3051\u305F\u3089\u8FD1\u3065\u304B\u305A\u3001\u3059\u3050119\u756A\u3068\u5468\u308A\u306E\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "season_spring_bee_sting",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "spring_bee_sting",
      onlySeasons: ["spring"],
      title: "\u6625\u306E\u516C\u5712\u3067\u30CF\u30C1\u306B\u523A\u3055\u308C\u3066\u82E6\u3057\u305D\u3046\u306B\u5012\u308C\u305F\u4EBA",
      sceneDesc: "\u82B1\u58C7\u306E\u8FD1\u304F\u3067\u30CF\u30C1\u306B\u523A\u3055\u308C\u305F\u4EBA\u304C\u3001\u6025\u306B\u9854\u304C\u8D64\u304F\u816B\u308C\u3066\u606F\u82E6\u3057\u305D\u3046\u306B\u3057\u3083\u304C\u307F\u8FBC\u307F\u3001\u305D\u306E\u307E\u307E\u5730\u9762\u306B\u3050\u3063\u305F\u308A\u5012\u308C\u3066\u3057\u307E\u3044\u307E\u3057\u305F\uFF01",
      correctNumber: "119",
      numberHint: "\u30CF\u30C1\u306B\u523A\u3055\u308C\u3066\u606F\u82E6\u3057\u304F\u306A\u3063\u305F\u308A\u5012\u308C\u305F\u308A\u3057\u305F\u3068\u304D\u306F\u3001\u547D\u306B\u304B\u304B\u308F\u308B\u304B\u3089\u3059\u3050\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u30CF\u30C1\u306B\u523A\u3055\u308C\u305F\u4EBA\u304C\u606F\u82E6\u3057\u305D\u3046\u306B\u5012\u308C\u3066\u3057\u307E\u3063\u305F", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u82B1\u58C7\u306E\u8FD1\u304F", required: true },
        { id: "r3", label: "\u9854\u304C\u8D64\u304F\u306A\u308A\u3001\u3050\u3063\u305F\u308A\u3057\u3066\u82E6\u3057\u305D\u3046\u306A\u69D8\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u82B1\u58C7\u306B\u54B2\u3044\u3066\u3044\u308B\u30C1\u30E5\u30FC\u30EA\u30C3\u30D7\u306E\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u30CF\u30C1\u304C\u3044\u306A\u3044\u304B\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u5927\u58F0\u3067\u5927\u4EBA\u3092\u547C\u3073\u3001\u6551\u6025\u8ECA\u304C\u6765\u3084\u3059\u3044\u3088\u3046\u306B\u6848\u5185\u3059\u308B",
          verdict: "safe",
          feedback: "\u30D0\u30C3\u30C1\u30EA\uFF01\u30CF\u30C1\u306B\u523A\u3055\u308C\u3066\u4F53\u8ABF\u304C\u6025\u5909\u3057\u305F\u3068\u304D\u306F1\u52061\u79D2\u304C\u5927\u5207\u3002\u5927\u4EBA\u3068\u6551\u6025\u968A\u306B\u3059\u3050\u3064\u306A\u3054\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u30CF\u30C1\u3092\u8FFD\u3044\u6255\u3046\u305F\u3081\u3001\u624B\u3067\u30D6\u30F3\u30D6\u30F3\u632F\u308A\u56DE\u3057\u306A\u304C\u3089\u82B1\u58C7\u306B\u8FD1\u3065\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u624B\u3092\u632F\u308A\u56DE\u3059\u3068\u30CF\u30C1\u304C\u6012\u3063\u3066\u81EA\u5206\u307E\u3067\u523A\u3055\u308C\u3066\u3057\u307E\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u3057\u3070\u3089\u304F\u4F11\u3081\u3070\u6CBB\u308B\u3068\u601D\u3063\u3066\u69D8\u5B50\u3092\u898B\u308B\u3060\u3051\u306B\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5F37\u3044\u30A2\u30EC\u30EB\u30AE\u30FC\u53CD\u5FDC\uFF08\u30A2\u30CA\u30D5\u30A3\u30E9\u30AD\u30B7\u30FC\uFF09\u306F\u3059\u3050\u6551\u6025\u8ECA\u304C\u5FC5\u8981\u3060\u3088\u3002"
        }
      ],
      explanation: "\u6625\u304B\u3089\u79CB\u306B\u304B\u3051\u3066\u30CF\u30C1\u306E\u6D3B\u52D5\u304C\u5897\u3048\u307E\u3059\u3002\u523A\u3055\u308C\u305F\u3042\u3068\u306B\u606F\u82E6\u3057\u3055\u30FB\u3081\u307E\u3044\u30FB\u3050\u3063\u305F\u308A\u3059\u308B\u75C7\u72B6\u304C\u51FA\u305F\u3089\u3001\u6025\u3044\u3067119\u756A\u3057\u3066\u5927\u4EBA\u3092\u547C\u3073\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "season_spring_new_student_lost",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "school",
      locationName: "\u5B66\u6821",
      visualType: "spring_new_student_lost",
      onlySeasons: ["spring"],
      title: "\u5165\u5B66\u3057\u305F\u3070\u304B\u308A\u306E\u65B01\u5E74\u751F\u304C\u5E30\u308A\u9053\u306B\u8FF7\u3063\u3066\u6CE3\u3044\u3066\u3044\u308B",
      sceneDesc: "\u5B66\u6821\u306E\u5C11\u3057\u5148\u3067\u3001\u30D4\u30AB\u30D4\u30AB\u306E\u9EC4\u8272\u3044\u30AB\u30D0\u30FC\u304C\u3064\u3044\u305F\u30E9\u30F3\u30C9\u30BB\u30EB\u3092\u80CC\u8CA0\u3063\u305F\u65B01\u5E74\u751F\u304C\u3001\u3072\u3068\u308A\u307C\u3063\u3061\u3067\u300C\u304A\u3046\u3061\u306E\u9053\u304C\u308F\u304B\u3089\u306A\u3044\u3088\u2026\u300D\u3068\u6CE3\u3044\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u8FF7\u5B50\u306B\u306A\u3063\u3066\u5E30\u308C\u306A\u304F\u306A\u3063\u305F\u5B50\u3069\u3082\u3092\u5B89\u5168\u306B\u4FDD\u8B77\u3057\u3066\u3082\u3089\u3046\u306B\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u65B01\u5E74\u751F\u306E\u5B50\u3069\u3082\u304C\u5E30\u308A\u9053\u306B\u8FF7\u3063\u3066\u6CE3\u3044\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5B66\u6821\u306E\u6821\u9580\u304B\u3089\u3059\u3050\u8FD1\u304F\u306E\u6B69\u9053", required: true },
        { id: "r3", label: "\u3051\u304C\u306F\u306A\u3044\u304C\u3001\u3072\u3068\u308A\u3067\u56F0\u3063\u3066\u3044\u308B\u69D8\u5B50", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u81EA\u5206\u306E\u597D\u304D\u306A\u7D66\u98DF\u306E\u30E1\u30CB\u30E5\u30FC\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5B66\u6821\u306E\u5148\u751F\u3084\u8FD1\u304F\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u5B89\u5168\u306A\u5834\u6240\u3067\u4E00\u7DD2\u306B\u8B66\u5BDF\u306E\u5230\u7740\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5148\u751F\u3084\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u5B89\u5FC3\u3055\u305B\u3066\u5F85\u3066\u3070\u3001\u8FF7\u5B50\u306E\u5B50\u3082\u307B\u3063\u3068\u3067\u304D\u308B\u306D\uFF01"
        },
        {
          id: "a2",
          label: "\u300C\u3053\u3063\u3061\u3060\u3088\u300D\u3068\u5B50\u3069\u3082\u3060\u3051\u3067\u77E5\u3089\u306A\u3044\u4F4F\u5B85\u8857\u3092\u63A2\u3057\u56DE\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5B50\u3069\u3082\u3060\u3051\u3067\u6B69\u304D\u56DE\u308B\u3068\u3001\u3055\u3089\u306B\u8FF7\u3063\u305F\u308A\u4EA4\u901A\u4E8B\u6545\u306B\u906D\u3046\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u305D\u306E\u3046\u3061\u601D\u3044\u51FA\u3059\u3060\u308D\u3046\u3068\u58F0\u3092\u304B\u3051\u305A\u306B\u901A\u308A\u3059\u304E\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u3072\u3068\u308A\u3067\u3044\u308B\u3068\u5371\u967A\u306B\u5DFB\u304D\u8FBC\u307E\u308C\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u6625\u306E\u65B0\u5B66\u671F\u306F\u901A\u5B66\u8DEF\u306B\u6163\u308C\u3066\u3044\u306A\u30441\u5E74\u751F\u304C\u9053\u306B\u8FF7\u3044\u3084\u3059\u3044\u6642\u671F\u3067\u3059\u3002\u8FF7\u5B50\u3092\u898B\u3064\u3051\u305F\u3089\u3072\u3068\u308A\u306B\u305B\u305A\u3001\u5148\u751F\u3084\u5927\u4EBA\u30FB\u8B66\u5BDF\u306B\u52A9\u3051\u3092\u6C42\u3081\u3088\u3046\u3002"
    },
    // ===================== 夏・夏祭り (Summer Festival) =====================
    {
      id: "season_summer_stall_oil_fire",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "shopping",
      locationName: "\u5546\u5E97\u8857",
      visualType: "summer_stall_oil_fire",
      onlySeasons: ["summer"],
      title: "\u590F\u796D\u308A\u306E\u5C4B\u53F0\u3067\u63DA\u3052\u7269\u306E\u6CB9\u304B\u3089\u708E\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B\uFF01",
      sceneDesc: "\u5546\u5E97\u8857\u306E\u590F\u796D\u308A\u5C4B\u53F0\u3067\u3001\u63DA\u3052\u7269\u3092\u3057\u3066\u3044\u305F\u5927\u304D\u306A\u934B\u306E\u6CB9\u306B\u706B\u304C\u3064\u304D\u3001\u9AD8\u3044\u708E\u3068\u9ED2\u3044\u7159\u304C\u4E0A\u304C\u3063\u3066\u3044\u307E\u3059\uFF01\u5468\u308A\u306E\u63D0\u706F\u3084\u30C6\u30F3\u30C8\u306B\u71C3\u3048\u79FB\u308A\u305D\u3046\u3067\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u5C4B\u53F0\u306E\u6CB9\u706B\u707D\u306F\u3042\u3063\u3068\u3044\u3046\u9593\u306B\u5E83\u304C\u308B\u3088\uFF01\u3059\u3050\u6D88\u9632\u306E\u300C119\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u590F\u796D\u308A\u306E\u5C4B\u53F0\u3067\u6CB9\u304B\u3089\u706B\u304C\u51FA\u3066\u708E\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u5546\u5E97\u8857\u306E\u590F\u796D\u308A\u4F1A\u5834\u306E\u5C4B\u53F0\u4ED8\u8FD1", required: true },
        { id: "r3", label: "\u5468\u308A\u306E\u30C6\u30F3\u30C8\u3084\u63D0\u706F\u306B\u71C3\u3048\u79FB\u308A\u305D\u3046\u3067\u4EBA\u304C\u305F\u304F\u3055\u3093\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5C4B\u53F0\u306E\u713C\u304D\u305D\u3070\u306E\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5C4B\u53F0\u304B\u3089\u3059\u3050\u96E2\u308C\u3066\u5468\u308A\u306E\u4EBA\u306B\u3082\u300C\u706B\u4E8B\u3060\u3088\u3001\u96E2\u308C\u3066\uFF01\u300D\u3068\u4F1D\u3048\u3001\u5B89\u5168\u306A\u5834\u6240\u3078\u907F\u96E3\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u6CB9\u306E\u706B\u306F\u3068\u3066\u3082\u5371\u967A\u3060\u304B\u3089\u3001\u8FD1\u3065\u304B\u305A\u306B\u3059\u3050\u907F\u96E3\u3057\u3066\u6D88\u9632\u968A\u306B\u307E\u304B\u305B\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u30D0\u30B1\u30C4\u306E\u6C34\u3092\u71C3\u3048\u3066\u3044\u308B\u6CB9\u306E\u934B\u306B\u52E2\u3044\u3088\u304F\u304B\u3051\u308B",
          verdict: "danger",
          feedback: "\u3060\u3044\u304D\u3051\u3093\uFF01\u71C3\u3048\u3066\u3044\u308B\u6CB9\u306B\u6C34\u3092\u304B\u3051\u308B\u3068\u7206\u767A\u306E\u3088\u3046\u306B\u708E\u304C\u98DB\u3073\u6563\u3063\u3066\u3057\u307E\u3046\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u5C4B\u53F0\u306E\u3059\u3050\u524D\u3067\u30B9\u30DE\u30DB\u306E\u5199\u771F\u3092\u64AE\u3063\u3066\u898B\u3066\u3044\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6CB9\u304C\u306F\u306D\u305F\u308A\u7159\u3092\u5438\u3063\u305F\u308A\u3001\u907F\u96E3\u306E\u3058\u3083\u307E\u306B\u3082\u306A\u308B\u3088\u3002"
        }
      ],
      explanation: "\u6CB9\u706B\u707D\u306B\u6C34\u3092\u304B\u3051\u308B\u3068\u708E\u304C\u4E00\u6C17\u306B\u5927\u304D\u304F\u71C3\u3048\u4E0A\u304C\u3063\u3066\u5927\u5909\u5371\u967A\u3067\u3059\u3002\u5C4B\u53F0\u3067\u706B\u4E8B\u3092\u898B\u305F\u3089\u7D76\u5BFE\u306B\u8FD1\u3065\u304B\u305A\u3001\u3059\u3050\u907F\u96E3\u3057\u3066119\u756A\u3057\u3088\u3046\u3002"
    },
    {
      id: "season_summer_festival_lost_child",
      category: "comprehensive",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "summer_festival_lost_child",
      onlySeasons: ["summer"],
      title: "\u590F\u796D\u308A\u306E\u4EBA\u3054\u307F\u3067\u306F\u3050\u308C\u3066\u6CE3\u3044\u3066\u3044\u308B\u6D74\u8863\u306E\u8FF7\u5B50",
      sceneDesc: "\u516C\u5712\u306E\u590F\u796D\u308A\u4F1A\u5834\u3067\u3001\u6D74\u8863\u3092\u7740\u305F\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u304A\u7236\u3055\u3093\u30FB\u304A\u6BCD\u3055\u3093\u3068\u306F\u3050\u308C\u3066\u3057\u307E\u3044\u3001\u4EBA\u3054\u307F\u306E\u4E2D\u3067\u4E0D\u5B89\u305D\u3046\u306B\u7ACB\u3061\u5C3D\u304F\u3057\u3066\u6CE3\u3044\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "110",
      numberHint: "\u304A\u796D\u308A\u306E\u4EBA\u3054\u307F\u3067\u8FF7\u5B50\u306B\u306A\u3063\u305F\u5B50\u3069\u3082\u3092\u5B89\u5168\u306B\u4FDD\u8B77\u3057\u3066\u3082\u3089\u3046\u306B\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u590F\u796D\u308A\u4F1A\u5834\u3067\u5C0F\u3055\u306A\u5B50\u3069\u3082\u304C\u8FF7\u5B50\u306B\u306A\u3063\u3066\u6CE3\u3044\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u516C\u5712\u306E\u590F\u796D\u308A\u4F1A\u5834\uFF08\u3084\u3050\u3089\u306E\u8FD1\u304F\uFF09", required: true },
        { id: "r3", label: "\u6D74\u8863\u3092\u7740\u3066\u3044\u3066\u3051\u304C\u306F\u306A\u3044\u304C\u3001\u4FDD\u8B77\u8005\u3068\u306F\u3050\u308C\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u4F1A\u5834\u3067\u6D41\u308C\u3066\u3044\u308B\u592A\u9F13\u306E\u66F2\u540D\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8FD1\u304F\u306E\u5927\u4EBA\u3084\u304A\u796D\u308A\u306E\u30B9\u30BF\u30C3\u30D5\u3068\u4E00\u7DD2\u306B\u660E\u308B\u3044\u5834\u6240\u3067\u4ED8\u304D\u6DFB\u3044\u3001\u8B66\u5BDF\u306E\u5230\u7740\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u3059\u3070\u3089\u3057\u3044\uFF01\u304A\u796D\u308A\u306E\u4EBA\u3054\u307F\u3067\u306F\u5834\u6240\u3092\u52D5\u304B\u305A\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u8B66\u5BDF\u3084\u672C\u90E8\u3078\u3064\u306A\u3054\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u5B50\u3069\u3082\u3060\u3051\u3067\u624B\u3092\u3064\u306A\u3044\u3067\u4EBA\u3054\u307F\u306E\u5546\u5E97\u8857\u307E\u3067\u63A2\u3057\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EBA\u3054\u307F\u3092\u52D5\u304D\u56DE\u308B\u3068\u3001\u63A2\u3057\u3066\u3044\u308B\u304A\u3046\u3061\u306E\u4EBA\u3068\u3059\u308C\u9055\u3063\u305F\u308A\u81EA\u5206\u3082\u8FF7\u3046\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u300C\u304A\u796D\u308A\u3092\u697D\u3057\u3093\u3067\u3044\u308C\u3070\u898B\u3064\u304B\u308B\u3088\u300D\u3068\u305D\u306E\u307E\u307E\u96E2\u308C\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EBA\u3054\u307F\u306E\u4E2D\u306B\u5C0F\u3055\u306A\u5B50\u3069\u3082\u3092\u3072\u3068\u308A\u3067\u6B8B\u3057\u3066\u306F\u3044\u3051\u306A\u3044\u3088\u3002"
        }
      ],
      explanation: "\u590F\u796D\u308A\u306E\u4EBA\u3054\u307F\u3067\u306F\u3042\u3063\u3068\u3044\u3046\u9593\u306B\u5BB6\u65CF\u3068\u306F\u3050\u308C\u3066\u3057\u307E\u3044\u307E\u3059\u3002\u8FF7\u5B50\u3092\u898B\u3064\u3051\u305F\u3089\u3080\u3084\u307F\u306B\u79FB\u52D5\u305B\u305A\u3001\u304A\u796D\u308A\u306E\u30B9\u30BF\u30C3\u30D5\u3084\u5927\u4EBA\u30FB\u8B66\u5BDF\u306B\u3059\u3050\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "season_summer_heatstroke_park",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "summer_heatstroke_park",
      onlySeasons: ["summer"],
      title: "\u590F\u306E\u516C\u5712\u3067\u71B1\u4E2D\u75C7\u306B\u306A\u308A\u3050\u3063\u305F\u308A\u5012\u308C\u3066\u3044\u308B\u4EBA",
      sceneDesc: "\u590F\u306E\u5F37\u3044\u65E5\u5DEE\u3057\u306E\u4E0B\u3001\u516C\u5712\u3067\u904A\u3093\u3067\u3044\u305F\u4EBA\u304C\u9854\u304C\u771F\u3063\u8D64\u306B\u306A\u3063\u3066\u5927\u91CF\u306E\u6C57\u3092\u304B\u304D\u3001\u3075\u3089\u3075\u3089\u3057\u3066\u5730\u9762\u306B\u5012\u308C\u3066\u3057\u307E\u3044\u307E\u3057\u305F\uFF01\u547C\u3073\u304B\u3051\u3066\u3082\u307C\u3093\u3084\u308A\u3057\u3066\u8FD4\u4E8B\u304C\u306F\u3063\u304D\u308A\u3057\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u71B1\u4E2D\u75C7\u3067\u5012\u308C\u3066\u8FD4\u4E8B\u304C\u306F\u3063\u304D\u308A\u3057\u306A\u3044\u3068\u304D\u306F\u3001\u3059\u3050\u6551\u6025\u8ECA\u306E\u300C119\u756A\u300D\u3092\u547C\u307C\u3046\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u71B1\u4E2D\u75C7\u306E\u3088\u3046\u306A\u75C7\u72B6\u3067\u4EBA\u304C\u5012\u308C\u3001\u8FD4\u4E8B\u304C\u306F\u3063\u304D\u308A\u3057\u306A\u3044", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u5074\u306B\u3042\u308B\u516C\u5712\u306E\u5E83\u5834", required: true },
        { id: "r3", label: "\u9854\u304C\u8D64\u304F\u3050\u3063\u305F\u308A\u3057\u3066\u3044\u3066\u81EA\u5206\u3067\u6C34\u3092\u98F2\u3081\u306A\u3044\u72B6\u614B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u304B\u304D\u6C37\u306E\u30B7\u30ED\u30C3\u30D7\u306E\u5473\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u3059\u3050\u5927\u58F0\u3067\u5468\u308A\u306E\u5927\u4EBA\u3092\u547C\u3073\u3001\u65E5\u9670\u3078\u79FB\u3059\u624B\u4F1D\u3044\u3084\u3046\u3061\u308F\u3067\u3042\u304A\u3050\u306A\u3069\u5927\u4EBA\u3068\u5354\u529B\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u71B1\u4E2D\u75C7\u3067\u610F\u8B58\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u3068\u304D\u306F\u3059\u3050119\u756A\u3057\u3066\u3001\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u6DBC\u3057\u304F\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u4EBA\u306E\u53E3\u306B\u7121\u7406\u3084\u308A\u51B7\u305F\u3044\u6C34\u3092\u6D41\u3057\u8FBC\u3080",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u610F\u8B58\u304C\u306F\u3063\u304D\u308A\u3057\u306A\u3044\u4EBA\u306B\u7121\u7406\u306B\u6C34\u3092\u98F2\u307E\u305B\u308B\u3068\u306E\u3069\u306B\u3064\u307E\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u65E5\u306A\u305F\u306B\u5BDD\u304B\u305B\u305F\u307E\u307E\u300C\u3057\u3070\u3089\u304F\u5F85\u3068\u3046\u300D\u3068\u4F55\u3082\u3057\u306A\u3044",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6691\u3044\u65E5\u306A\u305F\u306B\u7F6E\u3044\u305F\u307E\u307E\u3060\u3068\u4F53\u6E29\u304C\u4E0A\u304C\u308A\u7D9A\u3051\u3066\u3068\u3066\u3082\u5371\u967A\u3060\u3088\u3002"
        }
      ],
      explanation: "\u590F\u306E\u71B1\u4E2D\u75C7\u306F\u547D\u306B\u304B\u304B\u308F\u308B\u3053\u3068\u304C\u3042\u308A\u307E\u3059\u3002\u3075\u3089\u3064\u304D\u30FB\u5410\u304D\u6C17\u30FB\u8FD4\u4E8B\u304C\u307C\u3093\u3084\u308A\u3057\u3066\u3044\u308B\u4EBA\u3092\u898B\u305F\u3089\u3001\u8FF7\u308F\u305A119\u756A\u3057\u3066\u5927\u4EBA\u3092\u547C\u3073\u307E\u3057\u3087\u3046\u3002"
    },
    {
      id: "season_summer_fireworks_hazard",
      category: "fire",
      difficulty: "\u6A19\u6E96",
      locationId: "river",
      locationName: "\u5DDD\u30FB\u6A4B",
      visualType: "summer_fireworks_hazard",
      onlySeasons: ["summer"],
      title: "\u6CB3\u5DDD\u6577\u3067\u6253\u3061\u4E0A\u3052\u82B1\u706B\u304C\u5012\u308C\u3066\u8349\u3080\u3089\u306B\u706B\u304C\u3064\u3044\u305F\uFF01",
      sceneDesc: "\u6CB3\u5DDD\u6577\u3067\u82B1\u706B\u3092\u3057\u3066\u3044\u305F\u30B0\u30EB\u30FC\u30D7\u306E\u82B1\u706B\u7B52\u304C\u6A2A\u5012\u3057\u306B\u306A\u308A\u3001\u706B\u82B1\u304C\u4E7E\u3044\u305F\u8349\u3080\u3089\u306B\u98DB\u3093\u3067\u30D1\u30C1\u30D1\u30C1\u3068\u708E\u304C\u71C3\u3048\u5E83\u304C\u308A\u59CB\u3081\u3066\u3044\u307E\u3059\uFF01\u6C34\u30D0\u30B1\u30C4\u3082\u8FD1\u304F\u306B\u3042\u308A\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u82B1\u706B\u306E\u706B\u304C\u8349\u3080\u3089\u306B\u71C3\u3048\u79FB\u3063\u3066\u706B\u4E8B\u306B\u306A\u308A\u305D\u3046\u306A\u3068\u304D\u306F\u3001\u3059\u3050\u6D88\u9632\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u82B1\u706B\u306E\u706B\u82B1\u304C\u8349\u3080\u3089\u306B\u98DB\u3093\u3067\u706B\u304C\u71C3\u3048\u5E83\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u6771\u306E\u5DDD\u3001\u6A4B\u306E\u8FD1\u304F\u306E\u6CB3\u5DDD\u6577", required: true },
        { id: "r3", label: "\u8349\u3080\u3089\u304C\u71C3\u3048\u3066\u7159\u304C\u51FA\u3066\u3044\u308B\u3001\u3051\u304C\u4EBA\u306F\u307E\u3060\u3044\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u82B1\u706B\u30BB\u30C3\u30C8\u306E\u5024\u6BB5\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u307E\u3060\u706B\u304C\u3064\u304F\u304B\u3082\u3057\u308C\u306A\u3044\u82B1\u706B\u3084\u708E\u304B\u3089\u5341\u5206\u96E2\u308C\u3001\u5824\u9632\u306E\u4E0A\u306A\u3069\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u901A\u5831\u3059\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u6A2A\u5012\u3057\u306B\u306A\u3063\u305F\u82B1\u706B\u306F\u307E\u305F\u98DB\u3073\u51FA\u3059\u3053\u3068\u304C\u3042\u308B\u304B\u3089\u3001\u3059\u3050\u5B89\u5168\u306A\u8DDD\u96E2\u3092\u3068\u308D\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u5012\u308C\u305F\u82B1\u706B\u7B52\u3092\u306E\u305E\u304D\u8FBC\u3093\u3067\u706B\u304C\u6D88\u3048\u305F\u304B\u78BA\u304B\u3081\u308B",
          verdict: "danger",
          feedback: "\u3060\u3044\u304D\u3051\u3093\uFF01\u9045\u308C\u3066\u82B1\u706B\u304C\u98DB\u3073\u51FA\u3057\u3066\u9854\u306B\u5F53\u305F\u308B\u3068\u5927\u3051\u304C\u3092\u3059\u308B\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u30B5\u30F3\u30C0\u30EB\u3070\u304D\u306E\u307E\u307E\u71C3\u3048\u3066\u3044\u308B\u8349\u3092\u8DB3\u3067\u8E0F\u307F\u6D88\u3059",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8DB3\u306B\u3084\u3051\u3069\u3092\u3057\u305F\u308A\u3001\u670D\u306B\u706B\u304C\u71C3\u3048\u79FB\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u82B1\u706B\u3092\u3059\u308B\u3068\u304D\u306F\u5FC5\u305A\u5927\u4EBA\u3068\u4E00\u7DD2\u306B\u884C\u3044\u3001\u6C34\u306E\u5165\u3063\u305F\u30D0\u30B1\u30C4\u3092\u7528\u610F\u3057\u307E\u3059\u3002\u3082\u3057\u8349\u3080\u3089\u306B\u71C3\u3048\u79FB\u3063\u305F\u308A\u82B1\u706B\u304C\u66B4\u767A\u3057\u305F\u3089\u8FD1\u3065\u304B\u305A119\u756A\u3057\u3088\u3046\u3002"
    },
    // ===================== 秋 (Autumn) =====================
    {
      id: "season_autumn_bonfire_hazard",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "mountain",
      locationName: "\u88CF\u5C71\u30FB\u6797",
      visualType: "autumn_bonfire_hazard",
      onlySeasons: ["autumn"],
      title: "\u88CF\u5C71\u306E\u305D\u3070\u3067\u843D\u3061\u8449\u306E\u305F\u304D\u706B\u304C\u98A8\u306B\u5439\u304B\u308C\u3066\u5E83\u304C\u308A\u305D\u3046\uFF01",
      sceneDesc: "\u88CF\u5C71\u306E\u3075\u3082\u3068\u3067\u8AB0\u304B\u304C\u70B9\u3051\u305F\u843D\u3061\u8449\u306E\u305F\u304D\u706B\u304C\u3001\u4E7E\u3044\u305F\u79CB\u98A8\u306B\u3042\u304A\u3089\u308C\u3066\u5927\u304D\u306A\u706B\u67F1\u3068\u7159\u306B\u306A\u308A\u3001\u3059\u3050\u5F8C\u308D\u306E\u96D1\u6728\u6797\u3078\u71C3\u3048\u79FB\u308A\u305D\u3046\u3067\u3059\uFF01\u8FD1\u304F\u306B\u4EBA\u306F\u898B\u3048\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u305F\u304D\u706B\u304C\u6797\u306B\u71C3\u3048\u79FB\u308A\u305D\u3046\u306A\u5C71\u706B\u4E8B\u306E\u5371\u967A\u306F\u3001\u3059\u3050\u6D88\u9632\u306E\u300C119\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u843D\u3061\u8449\u306E\u305F\u304D\u706B\u304C\u98A8\u3067\u5927\u304D\u304F\u306A\u308A\u6797\u306B\u71C3\u3048\u79FB\u308A\u305D\u3046", required: true },
        { id: "r2", label: "\u8857\u306E\u5317\u897F\u306B\u3042\u308B\u88CF\u5C71\u30FB\u6797\u306E\u3075\u3082\u3068", required: true },
        { id: "r3", label: "\u8FD1\u304F\u306B\u7BA1\u7406\u3057\u3066\u3044\u308B\u4EBA\u306F\u304A\u3089\u305A\u3001\u7159\u3068\u708E\u304C\u5E83\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u7D05\u8449\u3057\u3066\u3044\u308B\u8449\u3063\u3071\u306E\u7A2E\u985E\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u88CF\u5C71\u306B\u306F\u5165\u3089\u305A\u3001\u9053\u8DEF\u5074\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3066\u5927\u4EBA\u3068\u6D88\u9632\u306B\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u30D0\u30C3\u30C1\u30EA\uFF01\u79CB\u306E\u4E7E\u3044\u305F\u843D\u3061\u8449\u306F\u4E00\u6C17\u306B\u5C71\u706B\u4E8B\u306B\u306A\u308B\u304B\u3089\u3001\u8FD1\u3065\u304B\u305A\u3059\u3050119\u756A\u3057\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u6728\u306E\u679D\u3092\u62FE\u3063\u3066\u71C3\u3048\u3066\u3044\u308B\u843D\u3061\u8449\u3092\u304B\u304D\u5206\u3051\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u706B\u306E\u7C89\u304C\u821E\u3044\u4E0A\u304C\u3063\u3066\u670D\u3084\u5468\u308A\u306E\u843D\u3061\u8449\u306B\u3055\u3089\u306B\u71C3\u3048\u79FB\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u305F\u304D\u706B\u3060\u304B\u3089\u305D\u306E\u3046\u3061\u6D88\u3048\u308B\u3068\u601D\u3063\u3066\u305D\u306E\u307E\u307E\u306B\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u4EBA\u306E\u3044\u306A\u3044\u305F\u304D\u706B\u3092\u653E\u7F6E\u3059\u308B\u3068\u5927\u304D\u306A\u5C71\u706B\u4E8B\u306B\u306A\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u79CB\u306F\u843D\u3061\u8449\u304C\u305F\u304F\u3055\u3093\u7A4D\u3082\u308A\u3001\u7A7A\u6C17\u304C\u4E7E\u71E5\u3057\u3066\u706B\u304C\u3064\u304D\u3084\u3059\u304F\u306A\u308A\u307E\u3059\u3002\u7BA1\u7406\u3055\u308C\u3066\u3044\u306A\u3044\u305F\u304D\u706B\u3084\u7159\u3092\u898B\u305F\u3089\u8FD1\u3065\u304B\u305A\u3059\u3050119\u756A\u3057\u3088\u3046\u3002"
    },
    {
      id: "season_autumn_mountain_slip",
      category: "medical",
      difficulty: "\u6A19\u6E96",
      locationId: "mountain",
      locationName: "\u88CF\u5C71\u30FB\u6797",
      visualType: "autumn_mountain_slip",
      onlySeasons: ["autumn"],
      title: "\u88CF\u5C71\u3067\u843D\u3061\u8449\u306B\u8DB3\u3092\u3068\u3089\u308C\u3066\u8EE2\u3073\u3001\u52D5\u3051\u306A\u3044\u4EBA\u304C\u3044\u308B",
      sceneDesc: "\u88CF\u5C71\u306E\u30CF\u30A4\u30AD\u30F3\u30B0\u30B3\u30FC\u30B9\u3067\u3001\u306C\u308C\u305F\u843D\u3061\u8449\u306E\u4E0A\u3067\u3059\u3079\u3063\u3066\u8EE2\u3093\u3060\u4EBA\u304C\u8DB3\u9996\u3092\u62BC\u3055\u3048\u3066\u52D5\u3051\u306A\u304F\u306A\u308A\u3001\u300C\u52A9\u3051\u3066\uFF01\u300D\u3068\u624B\u3092\u632F\u3063\u3066\u3044\u307E\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u5C71\u9053\u3067\u3051\u304C\u3092\u3057\u3066\u52D5\u3051\u306A\u3044\u4EBA\u3092\u52A9\u3051\u3066\u3082\u3089\u3046\u306E\u306F\u3001\u6D88\u9632\u30FB\u6551\u6025\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u30CF\u30A4\u30AD\u30F3\u30B0\u4E2D\u306E\u4EBA\u304C\u843D\u3061\u8449\u3067\u3059\u3079\u3063\u3066\u8DB3\u3092\u3051\u304C\u3057\u52D5\u3051\u306A\u3044", required: true },
        { id: "r2", label: "\u8857\u306E\u5317\u897F\u306E\u88CF\u5C71\u30FB\u30CF\u30A4\u30AD\u30F3\u30B0\u30B3\u30FC\u30B9\u306E\u9014\u4E2D", required: true },
        { id: "r3", label: "\u610F\u8B58\u306F\u3042\u3063\u3066\u52A9\u3051\u3092\u547C\u3093\u3067\u3044\u308B\u304C\u3001\u81EA\u529B\u3067\u6B69\u3051\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u62FE\u3063\u305F\u3069\u3093\u3050\u308A\u306E\u6570\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u8DB3\u5143\u306E\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u300C\u4ECA\u3059\u3050\u52A9\u3051\u3092\u547C\u3076\u304B\u3089\u306D\uFF01\u300D\u3068\u58F0\u3092\u304B\u3051\u3001\u5927\u4EBA\u3068119\u756A\u306B\u3064\u306A\u3050",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u306C\u308C\u305F\u843D\u3061\u8449\u306F\u3068\u3066\u3082\u3059\u3079\u308A\u3084\u3059\u3044\u306E\u3067\u3001\u81EA\u5206\u3082\u8EE2\u3070\u306A\u3044\u3088\u3046\u306B\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u52A9\u3051\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u6025\u306A\u659C\u9762\u3092\u99C6\u3051\u4E0B\u308A\u3066\u3001\u3072\u3068\u308A\u3067\u305D\u306E\u4EBA\u3092\u80CC\u8CA0\u3063\u3066\u4E0B\u308D\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u843D\u3061\u8449\u3067\u3059\u3079\u3063\u30662\u4EBA\u3068\u3082\u3055\u3089\u306B\u5927\u3051\u304C\u3092\u3057\u3066\u3057\u307E\u3046\u304A\u305D\u308C\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6697\u304F\u306A\u308B\u307E\u3067\u5F85\u3063\u3066\u8AB0\u304B\u901A\u308A\u304B\u304B\u308B\u306E\u3092\u5F85\u3064",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u79CB\u306F\u65E5\u304C\u66AE\u308C\u308B\u306E\u304C\u65E9\u304F\u51B7\u3048\u8FBC\u3080\u306E\u3067\u3001\u3059\u3050119\u756A\u3057\u3066\u6551\u52A9\u3092\u547C\u307C\u3046\u3002"
        }
      ],
      explanation: "\u79CB\u306E\u5C71\u9053\u306F\u843D\u3061\u8449\u306E\u4E0B\u306B\u77F3\u3084\u306C\u304B\u308B\u307F\u304C\u96A0\u308C\u3066\u3044\u3066\u3059\u3079\u308A\u3084\u3059\u304F\u306A\u308A\u307E\u3059\u3002\u3051\u304C\u3092\u3057\u3066\u52D5\u3051\u306A\u3044\u4EBA\u3092\u898B\u3064\u3051\u305F\u3089\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u3059\u3050119\u756A\u3057\u3088\u3046\u3002"
    },
    {
      id: "season_autumn_dusk_bike",
      category: "traffic",
      difficulty: "\u6A19\u6E96",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "autumn_dusk_bike",
      onlySeasons: ["autumn"],
      title: "\u79CB\u306E\u4EA4\u5DEE\u70B9\u3067\u6025\u306B\u98DB\u3073\u51FA\u3057\u305F\u81EA\u8EE2\u8ECA\u304C\u8ECA\u3068\u63A5\u89E6\u3057\u305D\u3046\uFF01",
      sceneDesc: "\u79CB\u306F\u65E5\u304C\u50BE\u304F\u306E\u304C\u65E9\u304F\u898B\u901A\u3057\u304C\u60AA\u304F\u306A\u3063\u3066\u3044\u307E\u3059\u3002\u4EA4\u5DEE\u70B9\u3067\u4E00\u6642\u505C\u6B62\u3092\u7121\u8996\u3057\u3066\u98DB\u3073\u51FA\u3057\u305F\u81EA\u8EE2\u8ECA\u304C\u3001\u8ECA\u3068\u63A5\u89E6\u3057\u305D\u3046\u306B\u306A\u3063\u3066\u9053\u8DEF\u306E\u771F\u3093\u4E2D\u3067\u8EE2\u3073\u304B\u3051\u3066\u3044\u307E\u3059\uFF01",
      correctNumber: "110",
      numberHint: "\u4EA4\u5DEE\u70B9\u3067\u306E\u5371\u967A\u306A\u98DB\u3073\u51FA\u3057\u3084\u4EA4\u901A\u30C8\u30E9\u30D6\u30EB\u306E\u5B89\u5168\u5BFE\u5FDC\u306F\u3001\u8B66\u5BDF\u306E\u300C110\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "\u4EA4\u5DEE\u70B9\u3067\u4E00\u6642\u505C\u6B62\u3092\u7121\u8996\u3057\u305F\u81EA\u8EE2\u8ECA\u3068\u8ECA\u304C\u63A5\u89E6\u3057\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u592E\u306E\u4EA4\u5DEE\u70B9", required: true },
        { id: "r3", label: "\u3051\u304C\u4EBA\u306F\u307E\u3060\u3044\u306A\u3044\u304C\u3001\u9053\u8DEF\u304C\u5371\u967A\u306A\u72B6\u614B\u306B\u306A\u3063\u3066\u3044\u308B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u8FD1\u304F\u306E\u304A\u5E97\u306E\u713C\u304D\u3044\u3082\u306E\u306B\u304A\u3044\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u6B69\u9053\u306E\u5B89\u5168\u306A\u5834\u6240\u306B\u3068\u3069\u307E\u308A\u3001\u5468\u308A\u306E\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u3066\u5B89\u5168\u78BA\u4FDD\u3092\u307E\u304B\u305B\u308B",
          verdict: "safe",
          feedback: "\u6B63\u89E3\uFF01\u898B\u901A\u3057\u306E\u60AA\u3044\u4EA4\u5DEE\u70B9\u306B\u98DB\u3073\u51FA\u3055\u305A\u3001\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u8ECA\u9053\u306B\u51FA\u3066\u8ECA\u3092\u4E21\u624B\u3067\u6B62\u3081\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u8D70\u3063\u3066\u304F\u308B\u8ECA\u306B\u6C17\u3065\u304B\u308C\u305A\u306F\u306D\u3089\u308C\u3066\u3057\u307E\u3046\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u6025\u3044\u3067\u3044\u308B\u304B\u3089\u3068\u4FE1\u53F7\u3092\u78BA\u8A8D\u305B\u305A\u81EA\u5206\u3082\u8D70\u3063\u3066\u6E21\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u79CB\u306E\u5915\u65B9\u3084\u898B\u901A\u3057\u306E\u60AA\u3044\u6642\u9593\u5E2F\u3053\u305D\u3001\u3057\u3063\u304B\u308A\u6B62\u307E\u3063\u3066\u5DE6\u53F3\u3092\u78BA\u8A8D\u3057\u3088\u3046\u3002"
        }
      ],
      explanation: "\u79CB\u306F\u65E5\u6CA1\u304C\u65E9\u307E\u308A\u3001\u4EA4\u5DEE\u70B9\u3067\u8ECA\u3068\u81EA\u8EE2\u8ECA\u306E\u4E8B\u6545\u304C\u5897\u3048\u308B\u5B63\u7BC0\u3067\u3059\u3002\u5371\u967A\u306A\u72B6\u6CC1\u3092\u898B\u305F\u3089\u8ECA\u9053\u306B\u51FA\u305A\u3001\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u5927\u4EBA\u3084\u8B66\u5BDF\u306B\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    // ===================== 冬・雪景色 (Winter Snow) =====================
    {
      id: "season_winter_ice_slip",
      category: "medical",
      difficulty: "\u57FA\u672C",
      locationId: "intersection",
      locationName: "\u4EA4\u5DEE\u70B9",
      visualType: "winter_ice_slip",
      onlySeasons: ["winter"],
      title: "\u51CD\u3063\u305F\u9053\u3067\u3059\u3079\u3063\u3066\u8EE2\u3073\u3001\u982D\u3092\u6253\u3063\u3066\u52D5\u3051\u306A\u3044\u4EBA\uFF01",
      sceneDesc: "\u51AC\u306E\u5BD2\u3055\u3067\u30C4\u30EB\u30C4\u30EB\u306B\u51CD\u3063\u305F\u6A2A\u65AD\u6B69\u9053\u306E\u305D\u3070\u3067\u3001\u6B69\u884C\u8005\u304C\u8DB3\u3092\u3059\u3079\u3089\u305B\u3066\u4EF0\u5411\u3051\u306B\u8EE2\u5012\u3057\u307E\u3057\u305F\uFF01\u982D\u3092\u62BC\u3055\u3048\u3066\u3046\u305A\u304F\u307E\u308A\u3001\u7ACB\u3061\u4E0A\u304C\u308C\u307E\u305B\u3093\u3002",
      correctNumber: "119",
      numberHint: "\u51CD\u3063\u305F\u9053\u3067\u8EE2\u3093\u3067\u982D\u3092\u6253\u3061\u3001\u52D5\u3051\u306A\u3044\u3051\u304C\u4EBA\u304C\u3044\u308B\u3068\u304D\u306F\u6551\u6025\u8ECA\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "\u51CD\u3063\u305F\u9053\u3067\u4EBA\u304C\u3059\u3079\u3063\u3066\u8EE2\u3073\u3001\u982D\u3092\u6253\u3063\u3066\u52D5\u3051\u306A\u3044", required: true },
        { id: "r2", label: "\u8857\u306E\u4E2D\u592E\u306E\u4EA4\u5DEE\u70B9\u30FB\u6A2A\u65AD\u6B69\u9053\u306E\u305D\u3070", required: true },
        { id: "r3", label: "1\u4EBA\u304C\u3046\u305A\u304F\u307E\u3063\u3066\u7ACB\u3061\u4E0A\u304C\u308C\u306A\u3044\u72B6\u614B", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u8EE2\u3093\u3060\u4EBA\u306E\u30DE\u30D5\u30E9\u30FC\u306E\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u81EA\u5206\u3082\u3059\u3079\u3089\u306A\u3044\u3088\u3046\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u5927\u4EBA\u3092\u547C\u3073\u3001\u6551\u6025\u8ECA\u306E\u5230\u7740\u3092\u5F85\u3064",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u51CD\u3063\u305F\u9053\u306F\u8ECA\u3082\u6025\u306B\u6B62\u307E\u308C\u306A\u3044\u304B\u3089\u3001\u5B89\u5168\u306A\u6B69\u9053\u304B\u3089\u5927\u4EBA\u3068\u5354\u529B\u3057\u3066\u52A9\u3051\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u51CD\u3063\u305F\u8ECA\u9053\u3078\u8D70\u3063\u3066\u98DB\u3073\u51FA\u3057\u3001\u3072\u3068\u308A\u3067\u62B1\u3048\u4E0A\u3052\u3088\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u81EA\u5206\u3082\u3059\u3079\u3063\u3066\u8EE2\u3093\u3060\u308A\u3001\u30B9\u30EA\u30C3\u30D7\u3057\u305F\u8ECA\u306B\u3076\u3064\u304B\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u5BD2\u3044\u304B\u3089\u3068\u982D\u3092\u6253\u3063\u305F\u4EBA\u3092\u7121\u7406\u306B\u7ACB\u305F\u305B\u3066\u6B69\u304B\u305B\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u982D\u3084\u8170\u3092\u6253\u3063\u3066\u3044\u308B\u3068\u304D\u306F\u7121\u7406\u306B\u52D5\u304B\u3055\u305A\u3001\u6551\u6025\u968A\u306E\u5230\u7740\u3092\u5F85\u3068\u3046\u3002"
        }
      ],
      explanation: "\u51AC\u306E\u51CD\u3063\u305F\u9053\u8DEF\uFF08\u30A2\u30A4\u30B9\u30D0\u30FC\u30F3\uFF09\u306F\u4EBA\u3082\u8ECA\u3082\u3068\u3066\u3082\u3059\u3079\u308A\u3084\u3059\u304F\u306A\u308A\u307E\u3059\u3002\u8EE2\u3093\u3067\u52D5\u3051\u306A\u3044\u4EBA\u3092\u898B\u305F\u3089\u3001\u8ECA\u3068\u8DB3\u5143\u306B\u6C17\u3092\u3064\u3051\u306A\u304C\u3089\u3059\u3050119\u756A\u3057\u3088\u3046\u3002"
    },
    {
      id: "season_winter_roof_snow_hazard",
      category: "water_disaster",
      difficulty: "\u6A19\u6E96",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "winter_roof_snow_hazard",
      onlySeasons: ["winter"],
      title: "\u5C4B\u6839\u306E\u5927\u304D\u306A\u96EA\u306E\u304B\u305F\u307E\u308A\u304C\u6B69\u9053\u3078\u843D\u3061\u305D\u3046\uFF01",
      sceneDesc: "\u4F4F\u5B85\u306E\u5C4B\u6839\u306B\u7A4D\u3082\u3063\u305F\u5206\u539A\u3044\u96EA\u306E\u304B\u305F\u307E\u308A\u3068\u5927\u304D\u306A\u3064\u3089\u3089\u304C\u4ECA\u306B\u3082\u305A\u308A\u843D\u3061\u305D\u3046\u306B\u306A\u3063\u3066\u3044\u307E\u3059\uFF01\u3057\u304B\u3082\u3001\u3059\u3050\u4E0B\u306E\u8ED2\u5148\u8FD1\u304F\u306B\u6C17\u3065\u304B\u305A\u4EBA\u304C\u7ACB\u3063\u3066\u3044\u3066\u5927\u5909\u5371\u967A\u3067\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u843D\u96EA\u3067\u4EBA\u304C\u4E0B\u6577\u304D\u306B\u306A\u308B\u304A\u305D\u308C\u304C\u3042\u308B\u7DCA\u6025\u306E\u5371\u967A\u306F\u3001\u6D88\u9632\u30FB\u6551\u52A9\u968A\u306E\u300C119\u756A\u300D\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u5C4B\u6839\u306E\u5927\u304D\u306A\u96EA\u306E\u304B\u305F\u307E\u308A\u304C\u4ECA\u306B\u3082\u843D\u3061\u305D\u3046\u3067\u4E0B\u306B\u4EBA\u304C\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u897F\u306E\u4F4F\u5B85\u8857\u306E\u6B69\u9053\u6CBF\u3044", required: true },
        { id: "r3", label: "\u5927\u304D\u306A\u3064\u3089\u3089\u3068\u96EA\u304C\u305A\u308A\u843D\u3061\u3066\u304D\u3066\u3044\u308B\u5371\u967A\u306A\u72B6\u6CC1", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u5C4B\u6839\u74E6\u306E\u8272\u3084\u5F62\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u5C4B\u6839\u306E\u4E0B\u306B\u306F\u7D76\u5BFE\u306B\u5165\u3089\u305A\u3001\u96E2\u308C\u305F\u5B89\u5168\u306A\u5834\u6240\u304B\u3089\u300C\u4E0A\u3092\u898B\u3066\uFF01\u5371\u306A\u3044\u3088\uFF01\u300D\u3068\u58F0\u3092\u304B\u3051\u308B",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u5C4B\u6839\u304B\u3089\u306E\u843D\u96EA\u306F\u3068\u3066\u3082\u91CD\u304F\u3066\u5371\u967A\u3060\u304B\u3089\u3001\u96E2\u308C\u305F\u5834\u6240\u304B\u3089\u77E5\u3089\u305B\u3066\u52A9\u3051\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u5C4B\u6839\u306E\u771F\u4E0B\u307E\u3067\u8D70\u3063\u3066\u884C\u3063\u3066\u3001\u305D\u306E\u4EBA\u306E\u624B\u3092\u5F15\u3063\u5F35\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u3061\u3087\u3046\u3069\u96EA\u304C\u843D\u3061\u3066\u304D\u3066\u4E00\u7DD2\u306B\u4E0B\u6577\u304D\u306B\u306A\u308B\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        },
        {
          id: "a3",
          label: "\u96EA\u7389\u3092\u6295\u3052\u3066\u5C4B\u6839\u306E\u96EA\u3092\u5148\u306B\u843D\u3068\u305D\u3046\u3068\u3059\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u6025\u306B\u5927\u91CF\u306E\u96EA\u304C\u843D\u3061\u3066\u304D\u3066\u4E0B\u306E\u4EBA\u306B\u5F53\u305F\u3063\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u51AC\u306F\u5C4B\u6839\u306B\u7A4D\u3082\u3063\u305F\u96EA\u3084\u3064\u3089\u3089\u304C\u3001\u5C11\u3057\u6696\u304B\u304F\u306A\u308B\u3068\u4E00\u6C17\u306B\u305A\u308A\u843D\u3061\u3066\u304D\u307E\u3059\u3002\u8ED2\u5148\u306E\u4E0B\u306F\u6B69\u304B\u305A\u3001\u5371\u967A\u306A\u843D\u96EA\u3092\u898B\u3064\u3051\u305F\u3089\u96E2\u308C\u3066\u77E5\u3089\u305B\u3088\u3046\u3002"
    },
    {
      id: "season_winter_heater_fire",
      category: "fire",
      difficulty: "\u57FA\u672C",
      locationId: "residential",
      locationName: "\u4F4F\u5B85\u8857",
      visualType: "winter_heater_fire",
      onlySeasons: ["winter"],
      title: "\u30B9\u30C8\u30FC\u30D6\u304B\u3089\u706B\u304C\u51FA\u305F\uFF01\uFF1F\u51AC\u306E\u4F4F\u5B85\u304B\u3089\u9ED2\u3044\u7159\uFF01",
      sceneDesc: "\u4F4F\u5B85\u306E\u7A93\u304B\u3089\u30E2\u30AF\u30E2\u30AF\u3068\u9ED2\u3044\u7159\u3068\u8D64\u3044\u708E\u304C\u898B\u3048\u307E\u3059\uFF01\u3069\u3046\u3084\u3089\u90E8\u5C4B\u3067\u4E7E\u304B\u3057\u3066\u3044\u305F\u6D17\u6FEF\u7269\u304C\u30B9\u30C8\u30FC\u30D6\u306E\u4E0A\u306B\u843D\u3061\u3066\u706B\u304C\u3064\u3044\u305F\u3088\u3046\u3067\u3059\u3002",
      correctNumber: "119",
      numberHint: "\u5BB6\u306E\u4E2D\u304B\u3089\u9ED2\u3044\u7159\u3068\u708E\u304C\u898B\u3048\u305F\u3089\u706B\u4E8B\u3060\u3088\uFF01\u8FF7\u308F\u305A\u6D88\u9632\u306E\u300C119\u756A\u300D\u306B\u901A\u5831\u3057\u3088\u3046\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u4F4F\u5B85\u306E\u90E8\u5C4B\u304B\u3089\u706B\u304C\u51FA\u3066\u9ED2\u3044\u7159\u3068\u708E\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u897F\u306E\u4F4F\u5B85\u8857", required: true },
        { id: "r3", label: "\u7A93\u304B\u3089\u708E\u304C\u898B\u3048\u3066\u3044\u3066\u3001\u5BB6\u306E\u4E2D\u306B\u4EBA\u304C\u3044\u308B\u304B\u3082\u3057\u308C\u306A\u3044", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u30B9\u30C8\u30FC\u30D6\u306E\u30E1\u30FC\u30AB\u30FC\u540D\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u7159\u3092\u5438\u308F\u306A\u3044\u3088\u3046\u98A8\u4E0A\u306E\u5B89\u5168\u306A\u5834\u6240\u3078\u96E2\u308C\u3001\u5927\u58F0\u3067\u8FD1\u6240\u306E\u5927\u4EBA\u306B\u300C\u706B\u4E8B\u3060\uFF01\u300D\u3068\u77E5\u3089\u305B\u308B",
          verdict: "safe",
          feedback: "\u30D0\u30C3\u30C1\u30EA\uFF01\u51AC\u306F\u30B9\u30C8\u30FC\u30D6\u706B\u707D\u304C\u591A\u3044\u5B63\u7BC0\u3002\u8FD1\u3065\u304B\u305A\u3059\u3050119\u756A\u3068\u5927\u4EBA\u306B\u77E5\u3089\u305B\u3088\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u5BB6\u306E\u7384\u95A2\u3092\u958B\u3051\u3066\u4E2D\u306B\u5165\u308A\u3001\u81EA\u5206\u3067\u30B9\u30C8\u30FC\u30D6\u3092\u6B62\u3081\u306B\u884C\u304F",
          verdict: "danger",
          feedback: "\u3060\u3044\u304D\u3051\u3093\uFF01\u5BB6\u306E\u4E2D\u306F\u6709\u6BD2\u306A\u7159\u304C\u5145\u6E80\u3057\u3066\u3044\u3066\u3001\u606F\u304C\u3067\u304D\u306A\u304F\u306A\u3063\u3066\u3057\u307E\u3046\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u96EA\u3092\u4E21\u624B\u3067\u3059\u304F\u3063\u3066\u7A93\u304B\u3089\u6295\u3052\u5165\u308C\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u706B\u306E\u52E2\u3044\u306B\u306F\u307E\u3063\u305F\u304F\u52B9\u304B\u305A\u3001\u3084\u3051\u3069\u3084\u7159\u3092\u5438\u3046\u5371\u967A\u304C\u3042\u308B\u3088\u3002"
        }
      ],
      explanation: "\u51AC\u306F\u30B9\u30C8\u30FC\u30D6\u306E\u8FD1\u304F\u306B\u6D17\u6FEF\u7269\u3084\u5E03\u56E3\u3092\u7F6E\u3044\u305F\u3053\u3068\u304C\u539F\u56E0\u306E\u706B\u4E8B\u304C\u3068\u3066\u3082\u591A\u304F\u306A\u308A\u307E\u3059\u3002\u7159\u3084\u708E\u3092\u898B\u305F\u3089\u4E2D\u306B\u5165\u3089\u305A\u3001\u3059\u3050119\u756A\u3057\u3066\u907F\u96E3\u3057\u3088\u3046\u3002"
    },
    {
      id: "season_winter_frozen_pond_child",
      category: "water_disaster",
      difficulty: "\u57FA\u672C",
      locationId: "park",
      locationName: "\u516C\u5712",
      visualType: "winter_frozen_pond_child",
      onlySeasons: ["winter"],
      title: "\u51CD\u3063\u305F\u516C\u5712\u306E\u6C60\u306E\u4E0A\u306B\u5B50\u3069\u3082\u304C\u4E57\u3063\u3066\u6C37\u304C\u5272\u308C\u305D\u3046\uFF01",
      sceneDesc: "\u51AC\u306E\u5BD2\u3055\u3067\u8584\u304F\u51CD\u3063\u305F\u516C\u5712\u306E\u6C60\u306E\u4E0A\u306B\u3001\u5B50\u3069\u3082\u304C\u4E57\u3063\u3066\u6B69\u3044\u3066\u3057\u307E\u3044\u3001\u8DB3\u5143\u306E\u6C37\u306B\u30DF\u30B7\u30DF\u30B7\u3068\u30D2\u30D3\u304C\u5165\u3063\u3066\u4ECA\u306B\u3082\u51B7\u305F\u3044\u6C34\u3078\u843D\u3061\u305D\u3046\u3067\u3059\uFF01",
      correctNumber: "119",
      numberHint: "\u51CD\u3063\u305F\u6C60\u306B\u843D\u3061\u305D\u3046\u306A\u7DCA\u6025\u306E\u6551\u52A9\u306F\u3001\u6D88\u9632\u30FB\u6551\u52A9\u968A\u306E\u300C119\u756A\u300D\u3060\u3088\uFF01",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "\u51CD\u3063\u305F\u6C60\u306E\u4E0A\u306B\u5B50\u3069\u3082\u304C\u4E57\u3063\u3066\u6C37\u304C\u5272\u308C\u305D\u3046\u306B\u306A\u3063\u3066\u3044\u308B", required: true },
        { id: "r2", label: "\u8857\u306E\u5357\u5074\u306B\u3042\u308B\u516C\u5712\u306E\u6C60", required: true },
        { id: "r3", label: "\u6C37\u306B\u30D2\u30D3\u304C\u5165\u3063\u3066\u304A\u308A\u3001\u51B7\u305F\u3044\u6C34\u306B\u843D\u3061\u305D\u3046\u3067\u5371\u967A", required: true },
        { id: "r4", label: "\u81EA\u5206\u306E\u540D\u524D\u3068\u9023\u7D61\u5148\u3092\u4F1D\u3048\u308B", required: true },
        { id: "r5", label: "\u96EA\u3060\u308B\u307E\u306E\u5E3D\u5B50\u306E\u8272\u3092\u4F1D\u3048\u308B", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "\u81EA\u5206\u306F\u7D76\u5BFE\u306B\u6C37\u306E\u4E0A\u306B\u4E57\u3089\u305A\u3001\u6C60\u306E\u3075\u3061\u304B\u3089\u96E2\u308C\u3066\u300C\u52D5\u304B\u306A\u3044\u3067\uFF01\u300D\u3068\u58F0\u3092\u304B\u3051\u3001\u5927\u4EBA\u3068119\u756A\u3092\u547C\u3076",
          verdict: "safe",
          feedback: "\u5927\u6B63\u89E3\uFF01\u52A9\u3051\u3088\u3046\u3068\u3057\u3066\u6C37\u306E\u4E0A\u306B\u4E57\u308B\u30682\u4EBA\u3068\u3082\u843D\u3061\u3066\u3057\u307E\u3046\u304B\u3089\u3001\u5B89\u5168\u306A\u9678\u304B\u3089\u6551\u52A9\u3092\u547C\u307C\u3046\uFF01"
        },
        {
          id: "a2",
          label: "\u6025\u3044\u3067\u81EA\u5206\u3082\u6C37\u306E\u4E0A\u3092\u6B69\u3044\u3066\u884C\u3063\u3066\u624B\u3092\u3064\u304B\u3080",
          verdict: "danger",
          feedback: "\u3060\u3044\u304D\u3051\u3093\uFF01\u4F53\u91CD\u304C\u5897\u3048\u3066\u4E00\u6C17\u306B\u6C37\u304C\u5272\u308C\u3001\u4E00\u7DD2\u306B\u51B7\u305F\u3044\u6C60\u3078\u843D\u3061\u3066\u3057\u307E\u3046\u3088\uFF01"
        },
        {
          id: "a3",
          label: "\u6C37\u306E\u5F37\u3055\u3092\u78BA\u304B\u3081\u308B\u305F\u3081\u3001\u6C60\u306E\u3075\u3061\u3067\u30B8\u30E3\u30F3\u30D7\u3057\u3066\u307F\u308B",
          verdict: "danger",
          feedback: "\u304D\u3051\u3093\uFF01\u632F\u52D5\u3067\u6C37\u306E\u30D2\u30D3\u304C\u5E83\u304C\u3063\u3066\u5272\u308C\u3066\u3057\u307E\u3046\u3088\u3002"
        }
      ],
      explanation: "\u51AC\u306E\u6C60\u3084\u5DDD\u306E\u6C37\u306F\u898B\u305F\u76EE\u3088\u308A\u305A\u3063\u3068\u8584\u304F\u3001\u4E57\u308B\u3068\u7C21\u5358\u306B\u5272\u308C\u3066\u3057\u307E\u3044\u307E\u3059\u3002\u7D76\u5BFE\u306B\u6C37\u306E\u4E0A\u306B\u306F\u4E57\u3089\u305A\u3001\u5371\u306A\u3044\u4EBA\u3092\u898B\u305F\u3089\u3059\u3050119\u756A\u3068\u5927\u4EBA\u3092\u547C\u307C\u3046\u3002"
    }
  ];

  // src/data/scenarios.ts
  var ALL_SCENARIOS = [
    ...FIRE_SCENARIOS,
    ...MEDICAL_SCENARIOS,
    ...TRAFFIC_SCENARIOS,
    ...CRIME_SCENARIOS,
    ...WATER_DISASTER_SCENARIOS,
    ...COMPREHENSIVE_SCENARIOS,
    ...WEATHER_TIME_SCENARIOS,
    ...SEASONAL_SCENARIOS
  ];

  // src/audio.ts
  var SoundEffects = class {
    constructor(initialMuted = false) {
      __publicField(this, "ctx", null);
      __publicField(this, "bus", null);
      __publicField(this, "muted");
      this.muted = initialMuted;
    }
    unlock() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.bus = this.ctx.createGain();
        this.bus.gain.value = 0.65;
        this.bus.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
    }
    isMuted() {
      return this.muted;
    }
    setMuted(muted) {
      this.muted = muted;
    }
    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }
    play(name) {
      if (this.muted) return;
      this.unlock();
      const ctx = this.ctx;
      const bus = this.bus;
      if (!ctx || !bus) return;
      const now = ctx.currentTime;
      switch (name) {
        case "tap":
          this.tone(ctx, bus, "triangle", 540, 620, now, 0.065, 0.22);
          break;
        case "zoom":
          this.tone(ctx, bus, "sine", 380, 560, now, 0.14, 0.16);
          break;
        case "discover":
          this.tone(ctx, bus, "triangle", 587.33, 587.33, now, 0.11, 0.28);
          this.tone(ctx, bus, "triangle", 880, 880, now + 0.1, 0.18, 0.26);
          break;
        case "correct":
          this.tone(ctx, bus, "triangle", 523.25, 523.25, now, 0.1, 0.25);
          this.tone(ctx, bus, "triangle", 659.25, 659.25, now + 0.09, 0.11, 0.25);
          this.tone(ctx, bus, "triangle", 783.99, 783.99, now + 0.18, 0.22, 0.28);
          break;
        case "wrong":
          this.tone(ctx, bus, "sine", 290, 240, now, 0.13, 0.24);
          this.tone(ctx, bus, "sine", 235, 195, now + 0.13, 0.16, 0.22);
          break;
        case "dispatch":
          this.tone(ctx, bus, "sine", 660, 660, now, 0.18, 0.18);
          this.tone(ctx, bus, "sine", 523.25, 523.25, now + 0.19, 0.18, 0.18);
          this.tone(ctx, bus, "sine", 660, 660, now + 0.38, 0.18, 0.15);
          this.tone(ctx, bus, "sine", 523.25, 523.25, now + 0.57, 0.2, 0.13);
          break;
        case "clear":
          this.tone(ctx, bus, "triangle", 523.25, 523.25, now, 0.12, 0.25);
          this.tone(ctx, bus, "triangle", 659.25, 659.25, now + 0.11, 0.12, 0.25);
          this.tone(ctx, bus, "triangle", 783.99, 783.99, now + 0.22, 0.14, 0.25);
          this.tone(ctx, bus, "triangle", 1046.5, 1046.5, now + 0.34, 0.32, 0.28);
          break;
      }
    }
    tone(ctx, dest, type, freqStart, freqEnd, startTime, duration, peakGain) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, startTime);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);
      }
      gain.gain.setValueAtTime(1e-4, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(1e-4, startTime + duration);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    }
  };

  // src/types.ts
  var ALL_SEASONS = ["spring", "summer", "autumn", "winter"];
  var ALL_TIMES_OF_DAY = [
    "morning",
    "day",
    "evening",
    "night"
  ];
  var SEASON_LABELS = {
    spring: { label: "\u6625", shortLabel: "\u6625", icon: "\u{1F338}" },
    summer: { label: "\u590F\u30FB\u590F\u796D\u308A", shortLabel: "\u590F\u796D\u308A", icon: "\u{1F3EE}" },
    autumn: { label: "\u79CB", shortLabel: "\u79CB", icon: "\u{1F341}" },
    winter: { label: "\u51AC\u30FB\u96EA\u666F\u8272", shortLabel: "\u51AC\u30FB\u96EA", icon: "\u2744\uFE0F" }
  };
  var TIME_OF_DAY_LABELS = {
    morning: { label: "\u671D", icon: "\u{1F305}" },
    day: { label: "\u663C", icon: "\u2600\uFE0F" },
    evening: { label: "\u5915\u65B9", icon: "\u{1F307}" },
    night: { label: "\u591C", icon: "\u{1F319}" }
  };
  var WEATHER_LABELS = {
    sunny: { label: "\u6674\u308C", icon: "\u2600\uFE0F" },
    rainy: { label: "\u96E8", icon: "\u2614" }
  };
  function formatEnvironmentBadge(env) {
    const s = SEASON_LABELS[env.season];
    const t = TIME_OF_DAY_LABELS[env.timeOfDay];
    const wIcon = env.weather === "rainy" ? env.season === "winter" ? "\u{1F328}\uFE0F" : "\u2614" : env.timeOfDay === "night" ? "\u2728" : "\u{1F324}\uFE0F";
    const wLabel = env.weather === "rainy" && env.season === "winter" ? "\u96EA" : WEATHER_LABELS[env.weather].label;
    return `${s.icon} ${s.shortLabel}\u30FB${t.icon} ${t.label}\u30FB${wIcon} ${wLabel}`;
  }
  var CATEGORY_LABELS = {
    fire: "\u706B\u707D",
    medical: "\u6551\u6025",
    traffic: "\u4EA4\u901A\u4E8B\u6545",
    crime: "\u72AF\u7F6A\u30FB\u9632\u72AF",
    water_disaster: "\u6C34\u30FB\u81EA\u7136\u707D\u5BB3",
    comprehensive: "\u7DCF\u5408\u5224\u65AD"
  };
  var ALL_CATEGORIES = [
    "fire",
    "medical",
    "traffic",
    "crime",
    "water_disaster",
    "comprehensive"
  ];

  // src/storage.ts
  var STORAGE_KEY = "machi_safety_watcher_save_v1";
  function createDefaultSave() {
    const categoryStats = {};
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
      muted: false
    };
  }
  async function loadSaveData() {
    const defaults = createDefaultSave();
    let raw = null;
    try {
      const text = window.localStorage.getItem(STORAGE_KEY);
      raw = text ? JSON.parse(text) : null;
    } catch {
      raw = null;
    }
    if (!raw || typeof raw !== "object") {
      return defaults;
    }
    const categoryStats = { ...defaults.categoryStats };
    if (raw.categoryStats && typeof raw.categoryStats === "object") {
      for (const cat of ALL_CATEGORIES) {
        const s = raw.categoryStats[cat];
        if (s && typeof s === "object") {
          categoryStats[cat] = {
            attempts: Number.isFinite(s.attempts) ? s.attempts : 0,
            clears: Number.isFinite(s.clears) ? s.clears : 0,
            mistakes: Number.isFinite(s.mistakes) ? s.mistakes : 0
          };
        }
      }
    }
    return {
      schemaVersion: 1,
      missionsCleared: Number.isFinite(raw.missionsCleared) ? raw.missionsCleared : 0,
      incidentsFound: Number.isFinite(raw.incidentsFound) ? raw.incidentsFound : 0,
      correctReports: Number.isFinite(raw.correctReports) ? raw.correctReports : 0,
      safeActions: Number.isFinite(raw.safeActions) ? raw.safeActions : 0,
      categoryStats,
      wrongScenarioIds: Array.isArray(raw.wrongScenarioIds) ? raw.wrongScenarioIds.filter((v) => typeof v === "string") : [],
      completedScenarioIds: Array.isArray(raw.completedScenarioIds) ? raw.completedScenarioIds.filter(
        (v) => typeof v === "string"
      ) : [],
      muted: typeof raw.muted === "boolean" ? raw.muted : false
    };
  }
  async function persistSaveData(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
    }
  }
  function bindAutoSave(getData) {
    const timer = window.setInterval(() => {
      void persistSaveData(getData());
    }, 15e3);
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        void persistSaveData(getData());
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }
  function computeWatcherRank(save) {
    const coveredCategories = ALL_CATEGORIES.filter(
      (c) => save.categoryStats[c].clears > 0
    ).length;
    if (save.missionsCleared >= 8 && save.correctReports >= 15 && save.safeActions >= 15 && coveredCategories >= 5) {
      return {
        rank: "\u8857\u306E\u5B89\u5168\u30DE\u30B9\u30BF\u30FC",
        badge: "\u2605",
        nextGoalText: "\u6700\u9AD8\u30E9\u30F3\u30AF\u9054\u6210\uFF01\u3053\u308C\u304B\u3089\u3082\u8857\u3092\u898B\u5B88\u308D\u3046",
        progressPct: 100
      };
    }
    if (save.missionsCleared >= 3 && save.correctReports >= 5 && save.safeActions >= 5) {
      const pM2 = Math.min(1, save.missionsCleared / 8);
      const pR2 = Math.min(1, save.correctReports / 15);
      const pA2 = Math.min(1, save.safeActions / 15);
      const pC = Math.min(1, coveredCategories / 5);
      const pct2 = Math.round((pM2 + pR2 + pA2 + pC) / 4 * 100);
      return {
        rank: "\u4E00\u4EBA\u524D\u306E\u76E3\u8996\u54E1",
        badge: "\u25C6",
        nextGoalText: `\u300C\u8857\u306E\u5B89\u5168\u30DE\u30B9\u30BF\u30FC\u300D\u307E\u3067\uFF1A\u4EFB\u52D98\u56DE\u30FB\u6B63\u3057\u3044\u901A\u583115\u56DE\u30FB5\u5206\u91CE\u4EE5\u4E0A\u30AF\u30EA\u30A2`,
        progressPct: pct2
      };
    }
    const pM = Math.min(1, save.missionsCleared / 3);
    const pR = Math.min(1, save.correctReports / 5);
    const pA = Math.min(1, save.safeActions / 5);
    const pct = Math.round((pM + pR + pA) / 3 * 100);
    return {
      rank: "\u898B\u7FD2\u3044\u76E3\u8996\u54E1",
      badge: "\u25CF",
      nextGoalText: `\u300C\u4E00\u4EBA\u524D\u306E\u76E3\u8996\u54E1\u300D\u307E\u3067\uFF1A\u4EFB\u52D93\u56DE\u30FB\u6B63\u3057\u3044\u901A\u58315\u56DE\u30FB\u5B89\u5168\u884C\u52D55\u56DE`,
      progressPct: pct
    };
  }
  function getUnlearnedCategories(save) {
    const sorted = [...ALL_CATEGORIES].sort((a, b) => {
      const sa = save.categoryStats[a];
      const sb = save.categoryStats[b];
      if (sa.clears !== sb.clears) return sa.clears - sb.clears;
      return sb.mistakes - sa.mistakes;
    });
    return sorted.filter((c) => save.categoryStats[c].clears < 3).slice(0, 3);
  }
  function selectMissionScenarios(allScenarios, save, recentIds, env) {
    const count = save.missionsCleared === 0 ? 2 : [1, 2, 2, 3, 3][Math.floor(Math.random() * 5)];
    const wrongSet = new Set(save.wrongScenarioIds);
    const completedSet = new Set(save.completedScenarioIds);
    const eligible = env ? allScenarios.filter((s) => {
      if (s.onlySeasons && !s.onlySeasons.includes(env.season)) return false;
      if (s.onlyTimes && !s.onlyTimes.includes(env.timeOfDay)) return false;
      if (s.onlyWeathers && !s.onlyWeathers.includes(env.weather)) return false;
      return true;
    }) : allScenarios;
    const weightedPool = eligible.map((s) => {
      let weight = 1;
      if (wrongSet.has(s.id) && !recentIds.has(s.id)) {
        weight += 2.6;
      } else if (!completedSet.has(s.id)) {
        weight += 1.4;
      }
      if (recentIds.has(s.id)) {
        weight *= 0.15;
      }
      if (save.missionsCleared === 0 && s.difficulty === "\u57FA\u672C") {
        weight *= 2.5;
      }
      if (env) {
        const seasonMatch = s.onlySeasons && s.onlySeasons.includes(env.season) || s.preferredSeasons && s.preferredSeasons.includes(env.season);
        const timeMatch = s.onlyTimes && s.onlyTimes.includes(env.timeOfDay) || s.preferredTimes && s.preferredTimes.includes(env.timeOfDay);
        const weatherMatch = s.onlyWeathers && s.onlyWeathers.includes(env.weather) || s.preferredWeathers && s.preferredWeathers.includes(env.weather);
        if (seasonMatch) weight *= 5.5;
        if (timeMatch) weight *= 3.8;
        if (weatherMatch) weight *= 4.2;
      }
      return { scenario: s, weight };
    });
    const pickWeighted = (candidates) => {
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
    const picked = [];
    const usedLocations = /* @__PURE__ */ new Set();
    if (env) {
      const seasonalCandidates = weightedPool.filter(
        (item) => item.scenario.onlySeasons && item.scenario.onlySeasons.includes(env.season)
      );
      if (seasonalCandidates.length > 0 && count > 0) {
        const firstSeasonal = pickWeighted(seasonalCandidates);
        picked.push(firstSeasonal);
        usedLocations.add(firstSeasonal.locationId);
      }
    }
    while (picked.length < count) {
      const candidates = weightedPool.filter(
        (item) => !picked.some((p) => p.id === item.scenario.id) && !usedLocations.has(item.scenario.locationId)
      );
      if (candidates.length === 0) break;
      const chosen = pickWeighted(candidates);
      picked.push(chosen);
      usedLocations.add(chosen.locationId);
    }
    return picked;
  }

  // src/townData.ts
  var WORLD_W = 1600;
  var WORLD_H = 1e3;
  var LANDMARKS = {
    mountain: {
      id: "mountain",
      name: "\u88CF\u5C71\u30FB\u6797",
      x: 40,
      y: 40,
      w: 330,
      h: 225,
      labelX: 195,
      labelY: 92,
      spots: [
        { x: 145, y: 155 },
        { x: 265, y: 145 },
        { x: 205, y: 210 }
      ],
      roadNode: "r_nw"
    },
    station: {
      id: "station",
      name: "\u99C5",
      x: 425,
      y: 48,
      w: 440,
      h: 195,
      labelX: 645,
      labelY: 112,
      spots: [
        { x: 540, y: 208 },
        { x: 660, y: 215 },
        { x: 780, y: 205 }
      ],
      roadNode: "r_n_mid"
    },
    police_station: {
      id: "police_station",
      name: "\u8B66\u5BDF\u7F72",
      x: 925,
      y: 55,
      w: 280,
      h: 190,
      labelX: 1065,
      labelY: 102,
      spots: [{ x: 1065, y: 215 }],
      roadNode: "r_ne_police"
    },
    fire_station: {
      id: "fire_station",
      name: "\u6D88\u9632\u7F72",
      x: 1245,
      y: 55,
      w: 305,
      h: 190,
      labelX: 1395,
      labelY: 102,
      spots: [{ x: 1380, y: 215 }],
      roadNode: "r_ne_fire"
    },
    school: {
      id: "school",
      name: "\u5B66\u6821",
      x: 55,
      y: 315,
      w: 390,
      h: 290,
      labelX: 250,
      labelY: 365,
      spots: [
        { x: 165, y: 455 },
        { x: 315, y: 515 },
        { x: 390, y: 420 }
      ],
      roadNode: "r_w_mid"
    },
    intersection: {
      id: "intersection",
      name: "\u4EA4\u5DEE\u70B9",
      x: 515,
      y: 325,
      w: 350,
      h: 270,
      labelX: 690,
      labelY: 360,
      spots: [
        { x: 690, y: 465 },
        { x: 605, y: 465 },
        { x: 765, y: 520 }
      ],
      roadNode: "r_center"
    },
    shopping: {
      id: "shopping",
      name: "\u5546\u5E97\u8857",
      x: 930,
      y: 315,
      w: 380,
      h: 280,
      labelX: 1120,
      labelY: 358,
      spots: [
        { x: 1015, y: 465 },
        { x: 1140, y: 485 },
        { x: 1245, y: 450 }
      ],
      roadNode: "r_mid_shop_w"
    },
    residential: {
      id: "residential",
      name: "\u4F4F\u5B85\u8857",
      x: 55,
      y: 665,
      w: 440,
      h: 290,
      labelX: 275,
      labelY: 705,
      spots: [
        { x: 155, y: 785 },
        { x: 300, y: 805 },
        { x: 425, y: 865 },
        { x: 215, y: 895 }
      ],
      roadNode: "r_sw"
    },
    park: {
      id: "park",
      name: "\u516C\u5712",
      x: 555,
      y: 665,
      w: 400,
      h: 290,
      labelX: 755,
      labelY: 706,
      spots: [
        { x: 650, y: 790 },
        { x: 770, y: 830 },
        { x: 875, y: 785 }
      ],
      roadNode: "r_s_park"
    },
    river: {
      id: "river",
      name: "\u5DDD\u30FB\u6A4B",
      x: 1010,
      y: 650,
      w: 545,
      h: 310,
      labelX: 1280,
      labelY: 702,
      spots: [
        { x: 1255, y: 815 },
        { x: 1395, y: 710 },
        { x: 1205, y: 915 },
        { x: 1225, y: 865 }
      ],
      roadNode: "r_se_bridge"
    }
  };
  var ROAD_NODES = {
    // North horizontal road (y=280, x=350..1460)
    r_nw: { id: "r_nw", x: 365, y: 280, neighbors: ["r_n_west"] },
    r_n_west: {
      id: "r_n_west",
      x: 480,
      y: 280,
      neighbors: ["r_nw", "r_n_mid", "r_w_mid"]
    },
    r_n_mid: {
      id: "r_n_mid",
      x: 690,
      y: 280,
      neighbors: ["r_n_west", "r_ne_police", "r_center"]
    },
    r_ne_police: {
      id: "r_ne_police",
      x: 1065,
      y: 280,
      neighbors: ["r_n_mid", "r_ne_fire"]
    },
    r_ne_fire: {
      id: "r_ne_fire",
      x: 1380,
      y: 280,
      neighbors: ["r_ne_police", "r_e_far"]
    },
    // Middle horizontal road (y=465, split around the pedestrian shopping street)
    r_w_mid: {
      id: "r_w_mid",
      x: 480,
      y: 465,
      neighbors: ["r_n_west", "r_center", "r_sw"]
    },
    r_center: {
      id: "r_center",
      x: 690,
      y: 465,
      neighbors: ["r_n_mid", "r_w_mid", "r_mid_shop_w", "r_s_park"]
    },
    r_mid_shop_w: {
      id: "r_mid_shop_w",
      x: 915,
      y: 465,
      neighbors: ["r_center"]
    },
    r_e_far: {
      id: "r_e_far",
      x: 1380,
      y: 465,
      neighbors: ["r_ne_fire", "r_e_bridge_jct"]
    },
    // South horizontal road (y=635, x=245..1180)
    r_sw_deep: {
      id: "r_sw_deep",
      x: 275,
      y: 635,
      neighbors: ["r_sw"]
    },
    r_sw: {
      id: "r_sw",
      x: 480,
      y: 635,
      neighbors: ["r_w_mid", "r_sw_deep", "r_s_park"]
    },
    r_s_park: {
      id: "r_s_park",
      x: 690,
      y: 635,
      neighbors: ["r_center", "r_sw", "r_se_entry"]
    },
    r_se_entry: {
      id: "r_se_entry",
      x: 1065,
      y: 635,
      neighbors: ["r_s_park", "r_se_fork"]
    },
    r_se_fork: {
      id: "r_se_fork",
      x: 1100,
      y: 635,
      neighbors: ["r_se_entry", "r_se_bridge"]
    },
    // Diagonal bridge road & east vertical road junction
    r_se_bridge: {
      id: "r_se_bridge",
      x: 1315,
      y: 740,
      neighbors: ["r_se_fork", "r_e_bridge_jct"]
    },
    r_e_bridge_jct: {
      id: "r_e_bridge_jct",
      x: 1380,
      y: 772,
      neighbors: ["r_e_far", "r_se_bridge"]
    }
  };
  function shortestNodePath(startNodeId, targetNodeId) {
    const distMap = /* @__PURE__ */ new Map();
    const prevMap = /* @__PURE__ */ new Map();
    const unvisited = new Set(Object.keys(ROAD_NODES));
    for (const id of unvisited) {
      distMap.set(id, Infinity);
      prevMap.set(id, null);
    }
    distMap.set(startNodeId, 0);
    while (unvisited.size > 0) {
      let curr = null;
      let bestD = Infinity;
      for (const id of unvisited) {
        const d = distMap.get(id) ?? Infinity;
        if (d < bestD) {
          bestD = d;
          curr = id;
        }
      }
      if (!curr || bestD === Infinity) break;
      unvisited.delete(curr);
      if (curr === targetNodeId) break;
      const node = ROAD_NODES[curr];
      if (!node) continue;
      for (const nextId of node.neighbors) {
        if (!unvisited.has(nextId)) continue;
        const nextNode = ROAD_NODES[nextId];
        if (!nextNode) continue;
        const step = Math.hypot(nextNode.x - node.x, nextNode.y - node.y);
        const alt = bestD + step;
        if (alt < (distMap.get(nextId) ?? Infinity)) {
          distMap.set(nextId, alt);
          prevMap.set(nextId, curr);
        }
      }
    }
    const ids = [];
    let walk = targetNodeId;
    while (walk) {
      ids.unshift(walk);
      if (walk === startNodeId) break;
      walk = prevMap.get(walk) ?? null;
    }
    if (ids[0] !== startNodeId) {
      return { ids: [startNodeId], dist: Infinity };
    }
    return { ids, dist: distMap.get(targetNodeId) ?? Infinity };
  }
  function closestPointOnRoadGraph(px, py) {
    let best = null;
    const seenEdges = /* @__PURE__ */ new Set();
    for (const uNode of Object.values(ROAD_NODES)) {
      for (const vId of uNode.neighbors) {
        const key = uNode.id < vId ? `${uNode.id}|${vId}` : `${vId}|${uNode.id}`;
        if (seenEdges.has(key)) continue;
        seenEdges.add(key);
        const vNode = ROAD_NODES[vId];
        if (!vNode) continue;
        const dx = vNode.x - uNode.x;
        const dy = vNode.y - uNode.y;
        const lenSq = dx * dx + dy * dy;
        const t = lenSq > 0 ? Math.max(0, Math.min(1, ((px - uNode.x) * dx + (py - uNode.y) * dy) / lenSq)) : 0;
        const cx = uNode.x + dx * t;
        const cy = uNode.y + dy * t;
        const d2 = (px - cx) * (px - cx) + (py - cy) * (py - cy);
        if (!best || d2 < best.d2) {
          best = { u: uNode.id, v: vId, x: cx, y: cy, d2 };
        }
      }
    }
    return best ? { u: best.u, v: best.v, x: best.x, y: best.y } : null;
  }
  function findRoadPath(startNodeId, targetNodeId, finalX, finalY) {
    const closest = closestPointOnRoadGraph(finalX, finalY);
    if (!closest) {
      const fallback = shortestNodePath(startNodeId, targetNodeId);
      return fallback.ids.map((id) => ROAD_NODES[id]).filter(Boolean).map((n) => ({ x: n.x, y: n.y }));
    }
    const pathU = shortestNodePath(startNodeId, closest.u);
    const pathV = shortestNodePath(startNodeId, closest.v);
    const uNode = ROAD_NODES[closest.u];
    const vNode = ROAD_NODES[closest.v];
    const totalU = pathU.dist + Math.hypot(closest.x - uNode.x, closest.y - uNode.y);
    const totalV = pathV.dist + Math.hypot(closest.x - vNode.x, closest.y - vNode.y);
    const chosenIds = totalU <= totalV ? pathU.ids : pathV.ids;
    const pts = chosenIds.map((id) => ROAD_NODES[id]).filter(Boolean).map((n) => ({ x: n.x, y: n.y }));
    const last = pts[pts.length - 1];
    if (!last || Math.hypot(closest.x - last.x, closest.y - last.y) > 4) {
      pts.push({ x: closest.x, y: closest.y });
    }
    return pts;
  }

  // src/townRenderer.ts
  var TownRenderer = class {
    constructor(canvas) {
      __publicField(this, "canvas");
      __publicField(this, "ctx");
      __publicField(this, "baseCanvas");
      __publicField(this, "baseCtx");
      __publicField(this, "sprites", {});
      __publicField(this, "viewW", 1280);
      __publicField(this, "viewH", 720);
      __publicField(this, "dpr", 1);
      // Camera in world coordinates (center of view)
      __publicField(this, "camX", WORLD_W * 0.5);
      __publicField(this, "camY", WORLD_H * 0.5);
      __publicField(this, "camZoom", 0.8);
      __publicField(this, "targetX", WORLD_W * 0.5);
      __publicField(this, "targetY", WORLD_H * 0.5);
      __publicField(this, "targetZoom", 0.8);
      __publicField(this, "fitZoom", 0.75);
      __publicField(this, "time", 0);
      __publicField(this, "trainX", -200);
      __publicField(this, "cars", []);
      __publicField(this, "pedestrians", []);
      __publicField(this, "sparkles", []);
      __publicField(this, "sirenRings", []);
      __publicField(this, "tapRipples", []);
      __publicField(this, "waterJets", []);
      __publicField(this, "happyResidents", []);
      __publicField(this, "thankBubbles", []);
      // Miniature diorama ambient life
      __publicField(this, "birds", []);
      __publicField(this, "butterflies", []);
      __publicField(this, "cloudShadows", []);
      __publicField(this, "sunMotes", []);
      __publicField(this, "foliageClusters", []);
      __publicField(this, "leafAccum", 0);
      // Season, Time-of-day & Weather atmosphere state
      __publicField(this, "season", "spring");
      __publicField(this, "timeOfDay", "day");
      __publicField(this, "weather", "sunny");
      __publicField(this, "rainStreaks", []);
      __publicField(this, "rainPuddles", []);
      __publicField(this, "fireflies", []);
      __publicField(this, "seasonParticles", []);
      __publicField(this, "lanternSpots", []);
      __publicField(this, "hintTarget", null);
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not acquire 2D canvas context");
      this.ctx = ctx;
      this.baseCanvas = document.createElement("canvas");
      this.baseCanvas.width = WORLD_W;
      this.baseCanvas.height = WORLD_H;
      const bctx = this.baseCanvas.getContext("2d");
      if (!bctx) throw new Error("Could not acquire offscreen 2D context");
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
    setEnvironment(timeOfDay, weather, season) {
      this.timeOfDay = timeOfDay;
      this.weather = weather;
      if (season && season !== this.season) {
        this.season = season;
        this.initSeasonParticles();
        this.bakeStaticTown();
      }
    }
    getEnvironment() {
      return {
        season: this.season,
        timeOfDay: this.timeOfDay,
        weather: this.weather
      };
    }
    resize(width, height) {
      this.viewW = Math.max(320, width);
      this.viewH = Math.max(240, height);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.viewW * this.dpr);
      this.canvas.height = Math.round(this.viewH * this.dpr);
      this.canvas.style.width = `${this.viewW}px`;
      this.canvas.style.height = `${this.viewH}px`;
      const zx = this.viewW * 0.96 / WORLD_W;
      const zy = this.viewH * 0.94 / WORLD_H;
      this.fitZoom = Math.max(0.24, Math.min(zx, zy));
      if (this.targetZoom < this.fitZoom) {
        this.targetZoom = this.fitZoom;
      }
      this.clampCameraTarget();
    }
    getFitZoom() {
      return this.fitZoom;
    }
    getZoomRatio() {
      return this.camZoom / Math.max(0.01, this.fitZoom);
    }
    resetCamera(instant = false) {
      this.targetX = WORLD_W * 0.5;
      this.targetY = WORLD_H * 0.5;
      this.targetZoom = this.fitZoom;
      if (instant) {
        this.camX = this.targetX;
        this.camY = this.targetY;
        this.camZoom = this.targetZoom;
      }
    }
    focusOn(worldX, worldY, zoomMultiplier = 2.1, offsetForCard = false) {
      const minZ = this.fitZoom;
      const maxZ = this.fitZoom * 3.1;
      this.targetZoom = Math.max(minZ, Math.min(maxZ, this.fitZoom * zoomMultiplier));
      let tx = worldX;
      let ty = worldY;
      if (offsetForCard) {
        if (this.viewW >= 780) {
          tx += this.viewW * 0.16 / this.targetZoom;
        } else {
          ty += this.viewH * 0.19 / this.targetZoom;
        }
      }
      this.targetX = tx;
      this.targetY = ty;
      this.clampCameraTarget();
    }
    zoomBy(factor) {
      const minZ = this.fitZoom;
      const maxZ = this.fitZoom * 3.2;
      this.targetZoom = Math.max(minZ, Math.min(maxZ, this.targetZoom * factor));
      this.clampCameraTarget();
    }
    panByScreenDelta(dx, dy) {
      this.targetX -= dx / this.camZoom;
      this.targetY -= dy / this.camZoom;
      this.clampCameraTarget();
    }
    screenToWorld(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      return {
        x: (sx - this.viewW * 0.5) / this.camZoom + this.camX,
        y: (sy - this.viewH * 0.5) / this.camZoom + this.camY
      };
    }
    showHintRing(x, y) {
      this.hintTarget = { x, y, timer: 3.4 };
    }
    spawnTapRipple(x, y, isDiscovery = false) {
      this.tapRipples.push({
        x,
        y,
        life: 0,
        maxLife: isDiscovery ? 0.65 : 0.55,
        color: isDiscovery ? "#f59e0b" : "#38bdf8",
        isDiscovery
      });
      if (this.tapRipples.length > 8) {
        this.tapRipples.shift();
      }
    }
    spawnDispatchDeparture(x, y, unit) {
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
          color: "#f3ede0",
          kind: "dust",
          size: 5 + Math.random() * 4,
          rot: 0,
          vrot: 0,
          gravity: -12,
          drag: 0.94
        });
      }
      const accent = unit === "police" ? "#2563eb" : unit === "fire" ? "#dc2626" : "#ef4444";
      this.sirenRings.push({
        x,
        y: y - 8,
        life: 0,
        maxLife: 0.75,
        startR: 12,
        endR: 62,
        color: accent
      });
      const label = unit === "fire" ? "\u{1F692} \u51FA\u52D5\uFF01" : unit === "ambulance" ? "\u{1F691} \u51FA\u52D5\uFF01" : "\u{1F693} \u51FA\u52D5\uFF01";
      this.thankBubbles.push({
        x,
        y: y - 34,
        text: label,
        life: 0,
        maxLife: 1.5,
        accent
      });
    }
    emitVehicleTrail(v, dt) {
      if (v.arrived) {
        v.arrivedElapsed = (v.arrivedElapsed ?? 0) + dt;
        return;
      }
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
          color: Math.random() < 0.5 ? "#f5f0e3" : "#e6dfd0",
          kind: "dust",
          size: 4.5 + Math.random() * 3.5,
          rot: 0,
          vrot: 0,
          gravity: -6,
          drag: 0.94
        });
      }
      v.sirenAccum = (v.sirenAccum ?? 0) + dt;
      if (v.sirenAccum >= 0.34) {
        v.sirenAccum -= 0.34;
        const alt = Math.floor(this.time * 4) % 2 === 0;
        const ringColor = v.unit === "police" ? alt ? "#ef4444" : "#3b82f6" : v.unit === "fire" ? alt ? "#ef4444" : "#fb923c" : alt ? "#ef4444" : "#38bdf8";
        this.sirenRings.push({
          x: v.x,
          y: v.y - 6,
          life: 0,
          maxLife: 0.72,
          startR: 16,
          endR: 58,
          color: ringColor
        });
      }
    }
    spawnCelebration(x, y, text = "\u3042\u308A\u304C\u3068\u3046\uFF01") {
      this.spawnResolutionEffect(x, y, "none", text);
    }
    spawnResolutionEffect(x, y, unit, text = "\u3042\u308A\u304C\u3068\u3046\uFF01", vehicleX, vehicleY) {
      const confettiColors = [
        "#ffcf4a",
        "#ff7b6b",
        "#56d1a4",
        "#69b8ff",
        "#f472b6",
        "#ffffff"
      ];
      if (unit === "fire") {
        const fx = vehicleX ?? x + 48;
        const fy = vehicleY ?? y - 10;
        this.waterJets.push({
          fromX: fx,
          fromY: fy - 8,
          toX: x,
          toY: y,
          life: 0,
          maxLife: 2.1,
          splashAccum: 0
        });
        for (let i = 0; i < 16; i++) {
          const ang = Math.PI * 2 * i / 16 + Math.random() * 0.25;
          const spd = 24 + Math.random() * 44;
          this.pushParticle({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 26,
            life: 0,
            maxLife: 0.75 + Math.random() * 0.35,
            color: i % 2 === 0 ? "#7dd3fc" : "#e0f2fe",
            kind: "water",
            size: 3.8 + Math.random() * 2.2,
            rot: 0,
            vrot: 0,
            gravity: 85,
            drag: 0.97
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
            color: "#ffffff",
            kind: "steam",
            size: 7 + Math.random() * 6,
            rot: 0,
            vrot: 0,
            gravity: -8,
            drag: 0.96
          });
        }
      } else if (unit === "ambulance") {
        this.sirenRings.push({
          x,
          y,
          life: 0,
          maxLife: 1.1,
          startR: 12,
          endR: 68,
          color: "#34d399"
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
            color: isHeart ? "#fb7185" : "#34d399",
            kind: isHeart ? "heart" : "plus",
            size: isHeart ? 6.5 : 6,
            rot: 0,
            vrot: (Math.random() - 0.5) * 1.2,
            gravity: -6,
            drag: 0.97
          });
        }
      } else if (unit === "police") {
        this.sirenRings.push({
          x,
          y,
          life: 0,
          maxLife: 1,
          startR: 12,
          endR: 64,
          color: "#3b82f6"
        });
        for (let i = 0; i < 12; i++) {
          const ang = Math.PI * 2 * i / 12 + Math.random() * 0.2;
          const spd = 34 + Math.random() * 44;
          this.pushParticle({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 18,
            life: 0,
            maxLife: 1 + Math.random() * 0.45,
            color: i % 2 === 0 ? "#facc15" : "#60a5fa",
            kind: "star",
            size: 5.5 + Math.random() * 2.5,
            rot: Math.random() * Math.PI,
            vrot: (Math.random() - 0.5) * 5,
            gravity: 28,
            drag: 0.96
          });
        }
      }
      const confettiCount = unit === "none" ? 14 : 22;
      for (let i = 0; i < confettiCount; i++) {
        const ang = Math.PI * 2 * i / confettiCount + Math.random() * 0.3;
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
          kind: isConfetti ? "confetti" : "star",
          size: isConfetti ? 5.2 : 4.6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 9,
          gravity: isConfetti ? 58 : 35,
          drag: 0.96
        });
      }
      if (unit !== "none") {
        const shirts = ["#f59e0b", "#ec4899", "#38bdf8", "#22c55e"];
        const icons = unit === "ambulance" ? ["heart", "heart", "star"] : unit === "fire" ? ["star", "heart", "note"] : ["star", "note", "heart"];
        for (let i = 0; i < 2; i++) {
          const side = i === 0 ? -1 : 1;
          this.happyResidents.push({
            x: x + side * (22 + Math.random() * 10),
            y: y + 10 + (Math.random() - 0.5) * 8,
            shirt: shirts[Math.floor(Math.random() * shirts.length)],
            life: 0,
            maxLife: 2.5,
            phase: i * 1.9 + Math.random(),
            icon: icons[i % icons.length]
          });
        }
      }
      const accent = unit === "police" ? "#2563eb" : unit === "fire" ? "#ea580c" : unit === "ambulance" ? "#10b981" : "#16a34a";
      this.thankBubbles.push({
        x,
        y: y - 30,
        text,
        life: 0,
        maxLife: 2.7,
        accent
      });
    }
    pushParticle(p) {
      if (this.sparkles.length >= 240) {
        this.sparkles.shift();
      }
      this.sparkles.push(p);
    }
    clampCameraTarget() {
      const halfViewW = this.viewW * 0.5 / this.targetZoom;
      const halfViewH = this.viewH * 0.5 / this.targetZoom;
      const padX = 120;
      const padY = 90;
      if (halfViewW * 2 >= WORLD_W) {
        this.targetX = WORLD_W * 0.5;
      } else {
        this.targetX = Math.max(
          halfViewW - padX,
          Math.min(WORLD_W - halfViewW + padX, this.targetX)
        );
      }
      if (halfViewH * 2 >= WORLD_H) {
        this.targetY = WORLD_H * 0.5;
      } else {
        this.targetY = Math.max(
          halfViewH - padY,
          Math.min(WORLD_H - halfViewH + padY, this.targetY)
        );
      }
    }
    update(dt) {
      this.time += dt;
      const k = Math.min(1, dt * 7.5);
      this.camX += (this.targetX - this.camX) * k;
      this.camY += (this.targetY - this.camY) * k;
      this.camZoom += (this.targetZoom - this.camZoom) * k;
      this.trainX += dt * 115;
      if (this.trainX > WORLD_W + 260) {
        this.trainX = -320;
      }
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
      if (this.weather === "sunny" && this.timeOfDay !== "night") {
        this.leafAccum += dt;
        if (this.leafAccum >= 2.1 && this.foliageClusters.length > 0) {
          this.leafAccum = 0;
          const src = this.foliageClusters[Math.floor(Math.random() * this.foliageClusters.length)];
          this.pushParticle({
            x: src.x + (Math.random() - 0.5) * src.r,
            y: src.y + (Math.random() - 0.5) * src.r * 0.5,
            vx: 14 + Math.random() * 12,
            vy: 8 + Math.random() * 8,
            life: 0,
            maxLife: 2.8 + Math.random() * 1.4,
            color: this.timeOfDay === "evening" ? "#e89d54" : Math.random() < 0.7 ? "#86c66a" : "#d8e372",
            kind: "leaf",
            size: 3.4,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 2.8,
            gravity: 2,
            drag: 0.995
          });
        }
      }
      if (this.weather === "rainy" && this.season !== "winter") {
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
      if (this.seasonParticles.length > 0) {
        const snowBoost = this.season === "winter" && this.weather === "rainy" ? 1.55 : 1;
        for (const p of this.seasonParticles) {
          const sway = Math.sin(this.time * (this.season === "winter" ? 1.4 : 2.1) + p.phase) * (this.season === "winter" ? 18 : 22);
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
      const lightPhase = this.time % 15;
      const ewGo = lightPhase < 6.5;
      const nsGo = lightPhase >= 7.5 && lightPhase < 14;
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
        if (!ewGo && Math.abs(c.y - 465) < 28 && Math.abs(ux) > 0.7) {
          if (ux > 0 && c.x > 588 && c.x < 626) stop = true;
          if (ux < 0 && c.x > 754 && c.x < 792) stop = true;
        }
        if (!nsGo && Math.abs(c.x - 690) < 34 && Math.abs(uy) > 0.7) {
          if (uy > 0 && c.y > 366 && c.y < 402) stop = true;
          if (uy < 0 && c.y > 528 && c.y < 564) stop = true;
        }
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
            const a2 = c.waypoints[c.segIdx];
            const b2 = c.waypoints[(c.segIdx + 1) % n];
            const len2 = Math.max(1, Math.hypot(b2.x - a2.x, b2.y - a2.y));
            const rem = len2 - c.segDist;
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
      for (let i = this.sirenRings.length - 1; i >= 0; i--) {
        const r = this.sirenRings[i];
        r.life += dt;
        if (r.life >= r.maxLife) this.sirenRings.splice(i, 1);
      }
      for (let i = this.tapRipples.length - 1; i >= 0; i--) {
        const r = this.tapRipples[i];
        r.life += dt;
        if (r.life >= r.maxLife) this.tapRipples.splice(i, 1);
      }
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
            color: Math.random() < 0.5 ? "#7dd3fc" : "#ffffff",
            kind: "water",
            size: 3.2,
            rot: 0,
            vrot: 0,
            gravity: 95,
            drag: 0.96
          });
          if (Math.random() < 0.45) {
            this.pushParticle({
              x: j.toX + (Math.random() - 0.5) * 16,
              y: j.toY - 4,
              vx: (Math.random() - 0.5) * 14,
              vy: -18 - Math.random() * 14,
              life: 0,
              maxLife: 0.75 + Math.random() * 0.3,
              color: "#ffffff",
              kind: "steam",
              size: 6 + Math.random() * 5,
              rot: 0,
              vrot: 0,
              gravity: -6,
              drag: 0.96
            });
          }
        }
        if (j.life >= j.maxLife) this.waterJets.splice(i, 1);
      }
      for (let i = this.happyResidents.length - 1; i >= 0; i--) {
        const hr = this.happyResidents[i];
        hr.life += dt;
        if (hr.life >= hr.maxLife) this.happyResidents.splice(i, 1);
      }
      const dragPow = dt * 60;
      for (let i = this.sparkles.length - 1; i >= 0; i--) {
        const s = this.sparkles[i];
        s.life += dt;
        const damp = Math.pow(s.drag, dragPow);
        s.vx *= damp;
        s.vy = s.vy * damp + s.gravity * dt;
        if (s.kind === "leaf") {
          s.x += (s.vx + Math.sin(this.time * 2.4 + s.rot) * 10) * dt;
        } else if (s.kind === "confetti") {
          s.x += (s.vx + Math.sin(this.time * 7 + s.rot) * 12) * dt;
        } else {
          s.x += s.vx * dt;
        }
        s.y += s.vy * dt;
        s.rot += s.vrot * dt;
        if (s.life >= s.maxLife) this.sparkles.splice(i, 1);
      }
      for (let i = this.thankBubbles.length - 1; i >= 0; i--) {
        const b = this.thankBubbles[i];
        b.life += dt;
        b.y -= dt * 14;
        if (b.life >= b.maxLife) this.thankBubbles.splice(i, 1);
      }
    }
    render(incidents, dispatches, activeIncidentIndex, decoys = [], activeDecoyIndex = -1) {
      const ctx = this.ctx;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.fillStyle = this.getSurroundColor();
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.translate(this.viewW * 0.5, this.viewH * 0.5);
      ctx.scale(this.camZoom, this.camZoom);
      ctx.translate(-this.camX, -this.camY);
      ctx.drawImage(this.baseCanvas, 0, 0);
      if (this.timeOfDay === "evening" || this.timeOfDay === "morning") {
        this.drawDirectionalShadows(ctx);
      }
      if (this.weather === "rainy" && this.season !== "winter") {
        this.drawRainPuddles(ctx);
      }
      this.drawRiverAnimation(ctx);
      this.drawSwayingFoliage(ctx);
      this.drawTrafficLights(ctx);
      this.drawTrain(ctx);
      for (const c of this.cars) {
        this.drawMiniCar(ctx, c.x, c.y, c.angle, c.color);
      }
      const showUmbrella = this.weather === "rainy";
      for (const p of this.pedestrians) {
        const px = p.baseX + Math.sin(this.time * p.speed + p.phase) * p.rangeX;
        const py = p.baseY + Math.cos(this.time * p.speed * 0.8 + p.phase) * p.rangeY;
        this.drawTinyPerson(
          ctx,
          px,
          py,
          p.shirt,
          Math.sin(this.time * 7 + p.phase) * 1.2,
          showUmbrella ? p.umbrella : void 0
        );
      }
      this.drawHappyResidents(ctx);
      const zoomRatio = this.getZoomRatio();
      decoys.forEach((decoy, idx) => {
        this.drawDecoyVignette(ctx, decoy, idx === activeDecoyIndex, zoomRatio);
      });
      incidents.forEach((inc, idx) => {
        if (inc.status === "resolved") return;
        this.drawIncidentVignette(ctx, inc, idx === activeIncidentIndex, zoomRatio);
      });
      this.drawSirenRings(ctx);
      for (const v of dispatches) {
        this.drawEmergencyVehicle(ctx, v);
      }
      this.drawWaterJets(ctx);
      this.drawTapRipples(ctx);
      if (this.hintTarget) {
        const p = this.time * 1.4 % 1;
        const radius = 26 + p * 68;
        ctx.save();
        ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - p) * 0.85})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(this.hintTarget.x, this.hintTarget.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      this.drawDioramaAtmosphere(ctx);
      this.drawEnvironmentLighting(ctx, incidents, dispatches);
      if (this.weather === "rainy" && this.season !== "winter") {
        this.drawRainStreaks(ctx);
      }
      this.drawSeasonParticles(ctx);
      this.drawLandmarkLabels(ctx);
      this.drawParticles(ctx);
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
        ctx.fillStyle = "#fffdf5";
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = b.accent ?? "#e67e22";
        ctx.stroke();
        ctx.fillStyle = "#5a3921";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.text, 0, 1);
        ctx.restore();
      }
      ctx.restore();
    }
    buildLaneLoop(nodeIds, laneOffset = 8) {
      const base = nodeIds.map((id) => ROAD_NODES[id]).filter(Boolean).map((n2) => ({ x: n2.x, y: n2.y }));
      const n = base.length;
      if (n < 3) return base;
      const lines = [];
      for (let i = 0; i < n; i++) {
        const a = base[i];
        const b = base[(i + 1) % n];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.max(1, Math.hypot(dx, dy));
        const ux = dx / len;
        const uy = dy / len;
        const nx = uy;
        const ny = -ux;
        lines.push({
          px: a.x + nx * laneOffset,
          py: a.y + ny * laneOffset,
          ux,
          uy
        });
      }
      const maxMiter = laneOffset * 1.45;
      const out = [];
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
    createLoopCar(nodeIds, startFraction, speed, color, laneOffset = 8) {
      const waypoints = this.buildLaneLoop(nodeIds, laneOffset);
      const n = waypoints.length;
      const segLens = [];
      let totalLen = 0;
      for (let i = 0; i < n; i++) {
        const a2 = waypoints[i];
        const b2 = waypoints[(i + 1) % n];
        const len = Math.max(1, Math.hypot(b2.x - a2.x, b2.y - a2.y));
        segLens.push(len);
        totalLen += len;
      }
      let dist = (startFraction % 1 + 1) % 1 * totalLen;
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
        color
      };
    }
    initAmbientLife() {
      const outerCW = ["r_n_west", "r_ne_fire", "r_e_bridge_jct", "r_se_fork", "r_sw"];
      const outerCCW = ["r_n_west", "r_sw", "r_se_fork", "r_e_bridge_jct", "r_ne_fire"];
      const nwLoopCW = ["r_n_west", "r_n_mid", "r_center", "r_w_mid"];
      const swLoopCCW = ["r_w_mid", "r_sw", "r_s_park", "r_center"];
      const eastLoopCW = ["r_n_mid", "r_ne_fire", "r_e_bridge_jct", "r_se_fork", "r_s_park", "r_center"];
      const eastLoopCCW = ["r_n_mid", "r_center", "r_s_park", "r_se_fork", "r_e_bridge_jct", "r_ne_fire"];
      this.cars = [
        this.createLoopCar(outerCW, 0.08, 52, "#f2b84b", 8),
        this.createLoopCar(outerCW, 0.56, 52, "#64b587", 8),
        this.createLoopCar(outerCCW, 0.22, 48, "#e88b4f", 8),
        this.createLoopCar(outerCCW, 0.74, 48, "#8f77c9", 8),
        this.createLoopCar(nwLoopCW, 0.35, 50, "#e56b55", 8.5),
        this.createLoopCar(swLoopCCW, 0.62, 50, "#4d96d6", 8.5),
        this.createLoopCar(eastLoopCW, 0.18, 46, "#f4f1ea", 8),
        this.createLoopCar(eastLoopCCW, 0.45, 46, "#d97b93", 8)
      ];
      this.pedestrians = [
        { baseX: 1035, baseY: 462, rangeX: 55, rangeY: 5, phase: 0.2, speed: 0.55, shirt: "#e06c75", umbrella: "#ef4444" },
        { baseX: 1195, baseY: 468, rangeX: 55, rangeY: 5, phase: 1.9, speed: 0.48, shirt: "#569cd6", umbrella: "#38bdf8" },
        { baseX: 730, baseY: 790, rangeX: 45, rangeY: 22, phase: 0.8, speed: 0.4, shirt: "#f0a830", umbrella: "#facc15" },
        { baseX: 830, baseY: 855, rangeX: 30, rangeY: 16, phase: 2.5, speed: 0.35, shirt: "#5cb85c", umbrella: "#34d399" },
        { baseX: 250, baseY: 520, rangeX: 48, rangeY: 14, phase: 1.1, speed: 0.52, shirt: "#4fa3d1", umbrella: "#fb923c" },
        { baseX: 280, baseY: 828, rangeX: 42, rangeY: 4, phase: 3.1, speed: 0.38, shirt: "#d97b93", umbrella: "#f472b6" },
        { baseX: 615, baseY: 205, rangeX: 55, rangeY: 6, phase: 4, speed: 0.6, shirt: "#6a89cc", umbrella: "#a78bfa" }
      ];
      this.rainStreaks = [];
      for (let i = 0; i < 110; i++) {
        this.rainStreaks.push({
          x: Math.random() * (WORLD_W + 240),
          y: Math.random() * WORLD_H,
          len: 16 + Math.random() * 16,
          speed: 480 + Math.random() * 240,
          alpha: 0.24 + Math.random() * 0.28
        });
      }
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
        { x: 265, y: 828, rx: 16, ry: 6, rot: -0.08, phase: 0.5 }
      ];
      this.fireflies = [
        { cx: 845, cy: 860, rx: 58, ry: 34, speed: 0.65, phase: 0.2 },
        { cx: 790, cy: 820, rx: 44, ry: 26, speed: -0.58, phase: 1.5 },
        { cx: 905, cy: 810, rx: 38, ry: 24, speed: 0.72, phase: 2.8 },
        { cx: 1140, cy: 845, rx: 50, ry: 30, speed: -0.6, phase: 3.9 },
        { cx: 1205, cy: 760, rx: 46, ry: 26, speed: 0.55, phase: 5.1 },
        { cx: 185, cy: 195, rx: 52, ry: 28, speed: 0.62, phase: 0.9 }
      ];
      this.birds = [
        { cx: 460, cy: 260, rx: 280, ry: 115, speed: 0.22, phase: 0.3, scale: 1, flapSpeed: 6.2 },
        { cx: 1140, cy: 620, rx: 240, ry: 130, speed: -0.19, phase: 2.1, scale: 0.9, flapSpeed: 6.8 },
        { cx: 820, cy: 480, rx: 340, ry: 170, speed: 0.16, phase: 4.2, scale: 0.85, flapSpeed: 5.8 },
        { cx: 360, cy: 760, rx: 210, ry: 95, speed: -0.21, phase: 5.4, scale: 0.8, flapSpeed: 7.1 }
      ];
      this.butterflies = [
        { cx: 745, cy: 810, rx: 52, ry: 28, speed: 0.85, phase: 0.4, color: "#fef08a" },
        { cx: 870, cy: 825, rx: 40, ry: 22, speed: -0.78, phase: 2, color: "#fbcfe8" },
        { cx: 195, cy: 185, rx: 46, ry: 24, speed: 0.72, phase: 1.2, color: "#fef9c3" },
        { cx: 1140, cy: 830, rx: 44, ry: 26, speed: -0.82, phase: 3.6, color: "#bae6fd" },
        { cx: 635, cy: 745, rx: 36, ry: 20, speed: 0.9, phase: 4.9, color: "#fde68a" }
      ];
      this.cloudShadows = [
        { x: 260, y: 240, rx: 210, ry: 92, vx: 13, vy: 4.5, alpha: 0.038 },
        { x: 960, y: 540, rx: 250, ry: 105, vx: 11, vy: 3.8, alpha: 0.034 },
        { x: 1420, y: 200, rx: 190, ry: 84, vx: 14, vy: 4.2, alpha: 0.036 }
      ];
      this.sunMotes = [
        { x: 210, y: 170, r: 2.4, phase: 0.2, driftX: 16, driftY: 9 },
        { x: 420, y: 310, r: 2, phase: 1.1, driftX: 14, driftY: 11 },
        { x: 650, y: 190, r: 2.3, phase: 2.3, driftX: 18, driftY: 8 },
        { x: 880, y: 340, r: 1.9, phase: 3, driftX: 12, driftY: 10 },
        { x: 1120, y: 240, r: 2.5, phase: 0.8, driftX: 15, driftY: 9 },
        { x: 1380, y: 320, r: 2.1, phase: 4.1, driftX: 17, driftY: 12 },
        { x: 180, y: 510, r: 2.2, phase: 1.7, driftX: 14, driftY: 8 },
        { x: 540, y: 570, r: 2, phase: 2.9, driftX: 16, driftY: 10 },
        { x: 780, y: 740, r: 2.5, phase: 0.5, driftX: 18, driftY: 11 },
        { x: 930, y: 860, r: 2.1, phase: 3.7, driftX: 13, driftY: 9 },
        { x: 1240, y: 770, r: 2.4, phase: 5.1, driftX: 16, driftY: 10 },
        { x: 1450, y: 690, r: 2.2, phase: 2.1, driftX: 15, driftY: 8 },
        { x: 310, y: 810, r: 2, phase: 4.5, driftX: 14, driftY: 9 },
        { x: 1060, y: 510, r: 2.3, phase: 1.4, driftX: 15, driftY: 10 }
      ];
      const foliageCoords = [
        // Mountain trees
        [90, 195, 18, "rgba(163, 214, 118, 0.24)"],
        [158, 122, 17, "rgba(176, 224, 126, 0.24)"],
        [212, 142, 16, "rgba(155, 208, 114, 0.22)"],
        [268, 134, 17, "rgba(170, 220, 122, 0.24)"],
        [318, 196, 16, "rgba(155, 208, 114, 0.22)"],
        // Park trees & pond willow
        [602, 712, 20, "rgba(172, 224, 120, 0.26)"],
        [702, 708, 18, "rgba(166, 219, 116, 0.25)"],
        [852, 702, 19, "rgba(176, 226, 124, 0.26)"],
        [910, 810, 21, "rgba(182, 232, 132, 0.28)"],
        // Willow by pond
        [615, 862, 19, "rgba(166, 219, 116, 0.25)"],
        [728, 915, 18, "rgba(172, 224, 120, 0.25)"],
        // Scattered meadow & street trees
        [42, 330, 15, "rgba(170, 220, 120, 0.24)"],
        [42, 570, 15, "rgba(170, 220, 120, 0.24)"],
        [520, 340, 14, "rgba(176, 224, 124, 0.24)"],
        [1480, 380, 17, "rgba(170, 220, 120, 0.24)"],
        [1515, 530, 16, "rgba(176, 224, 124, 0.24)"],
        [1015, 705, 16, "rgba(170, 220, 120, 0.24)"],
        [1055, 880, 15, "rgba(170, 220, 120, 0.24)"],
        [1510, 920, 17, "rgba(170, 220, 120, 0.24)"]
      ];
      this.foliageClusters = foliageCoords.map(([x, y, r, color], i) => ({
        x,
        y,
        r,
        color,
        phase: i * 0.73,
        amp: 1.8 + i % 3 * 0.55
      }));
    }
    initSeasonParticles() {
      this.seasonParticles = [];
      if (this.season === "spring") {
        const petalColors = ["#fbcfe8", "#f9a8d4", "#fce7f3", "#fda4af"];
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
            alpha: 0.72 + Math.random() * 0.25
          });
        }
      } else if (this.season === "autumn") {
        const leafColors = ["#dc2626", "#ea580c", "#d97706", "#eab308", "#c2410c"];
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
            alpha: 0.78 + Math.random() * 0.2
          });
        }
      } else if (this.season === "winter") {
        for (let i = 0; i < 115; i++) {
          this.seasonParticles.push({
            x: Math.random() * WORLD_W,
            y: Math.random() * WORLD_H,
            vx: -8 + Math.random() * 16,
            vy: 30 + Math.random() * 34,
            size: 2 + Math.random() * 2.6,
            phase: Math.random() * Math.PI * 2,
            rot: 0,
            vrot: 0,
            color: i % 4 === 0 ? "#e0f2fe" : "#ffffff",
            alpha: 0.62 + Math.random() * 0.34
          });
        }
      }
    }
    bakeStaticTown() {
      const ctx = this.baseCtx;
      this.lanternSpots = [];
      const townMap = this.sprites.townMap;
      if (townMap && townMap.complete && townMap.naturalWidth > 0) {
        ctx.clearRect(0, 0, WORLD_W, WORLD_H);
        ctx.drawImage(townMap, 0, 0, WORLD_W, WORLD_H);
        this.drawSeasonalGroundDecor(ctx);
        this.drawIllustratedBuildingsOverlay(ctx);
        this.drawSeasonalTopDecor(ctx);
        ctx.save();
        ctx.strokeStyle = this.season === "winter" ? "rgba(148, 178, 210, 0.45)" : "rgba(138, 122, 92, 0.35)";
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, WORLD_W - 4, WORLD_H - 4);
        ctx.restore();
        return;
      }
      ctx.fillStyle = this.season === "winter" ? "#e8f1f8" : this.season === "autumn" ? "#d6cf9a" : "#c5dda0";
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      const patches = [
        { x: 180, y: 820, r: 190, c: "#bdd696" },
        { x: 750, y: 810, r: 210, c: "#add185" },
        { x: 240, y: 470, r: 180, c: "#c9dfa5" },
        { x: 1120, y: 450, r: 190, c: "#d2e2b2" },
        { x: 1360, y: 820, r: 220, c: "#b6d591" }
      ];
      for (const p of patches) {
        ctx.fillStyle = this.season === "winter" ? "#eff6fc" : this.season === "autumn" ? "#dfd096" : p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      this.drawStaticRiver(ctx);
      this.drawRoadNetwork(ctx);
      this.drawBridge(ctx);
      this.drawRailway(ctx);
      this.drawMountain(ctx);
      this.drawStation(ctx);
      this.drawPoliceStation(ctx);
      this.drawFireStation(ctx);
      this.drawSchool(ctx);
      this.drawIntersectionDecor(ctx);
      this.drawShoppingStreet(ctx);
      this.drawResidentialArea(ctx);
      this.drawPark(ctx);
      this.drawScatterTrees(ctx);
      this.drawSeasonalTopDecor(ctx);
      ctx.strokeStyle = this.season === "winter" ? "#9bb8d4" : "#8aa86a";
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, WORLD_W - 8, WORLD_H - 8);
    }
    /**
     * Ground-level seasonal transformation baked under buildings so roads & sprites remain crisp.
     */
    drawSeasonalGroundDecor(ctx) {
      ctx.save();
      if (this.season === "spring") {
        ctx.fillStyle = "rgba(255, 236, 244, 0.10)";
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        const flowerBeds = [
          [640, 222, 40, 12],
          // Station roundabout planter
          [616, 405, 22, 10],
          // Intersection planters
          [760, 405, 22, 10],
          [616, 526, 22, 10],
          [760, 526, 22, 10],
          [625, 682, 48, 12],
          // Park north flower beds
          [810, 682, 52, 12],
          [585, 815, 14, 38],
          // Park west flower bed
          [670, 922, 56, 12],
          // Park south flower bed
          [98, 578, 65, 10],
          // Schoolyard flower bed
          [360, 578, 56, 10]
        ];
        const flowerCols = ["#f472b6", "#facc15", "#fb7185", "#fef08a", "#c084fc", "#ffffff"];
        for (const [bx, by, bw, bh] of flowerBeds) {
          const count = Math.max(6, Math.round((bw + bh) * 0.24));
          for (let i = 0; i < count; i++) {
            const fx = bx - bw * 0.5 + i * 37 % 100 * 0.01 * bw;
            const fy = by - bh * 0.5 + i * 61 % 100 * 0.01 * bh;
            ctx.fillStyle = flowerCols[i % flowerCols.length];
            ctx.beginPath();
            ctx.arc(fx, fy, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (this.season === "summer") {
        ctx.fillStyle = "rgba(254, 249, 195, 0.08)";
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        ctx.fillStyle = "rgba(255, 245, 220, 0.35)";
        ctx.beginPath();
        ctx.ellipse(748, 748, 58, 34, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.season === "autumn") {
        ctx.fillStyle = "rgba(217, 132, 46, 0.13)";
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        const leafAreas = [
          [195, 195, 120, 55, 22],
          // Mountain
          [740, 800, 165, 110, 34],
          // Park
          [240, 540, 150, 45, 18],
          // Schoolyard
          [1080, 810, 95, 110, 20],
          // Riverbank west
          [1475, 470, 55, 110, 16],
          // East meadow
          [260, 810, 160, 95, 18]
          // Residential yards
        ];
        const autumnCols = ["#dc2626", "#ea580c", "#f59e0b", "#d97706", "#b91c1c"];
        for (const [cx, cy, rx, ry, count] of leafAreas) {
          for (let i = 0; i < count; i++) {
            const lx = cx + Math.sin(i * 12.7 + cx) * rx;
            const ly = cy + Math.cos(i * 19.3 + cy) * ry;
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(i * 1.3 % Math.PI);
            ctx.fillStyle = autumnCols[i % autumnCols.length];
            ctx.globalAlpha = 0.72;
            ctx.beginPath();
            ctx.ellipse(0, 0, 3.6, 1.9, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      } else if (this.season === "winter") {
        ctx.fillStyle = "rgba(232, 244, 255, 0.42)";
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
        const snowZones = [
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
          [1460, 885, 135, 105]
        ];
        for (const [sx, sy, rx, ry] of snowZones) {
          const g = ctx.createRadialGradient(sx, sy, rx * 0.15, sx, sy, Math.max(rx, ry));
          g.addColorStop(0, "rgba(252, 254, 255, 0.88)");
          g.addColorStop(0.75, "rgba(241, 248, 255, 0.78)");
          g.addColorStop(1, "rgba(241, 248, 255, 0)");
          ctx.fillStyle = g;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.scale(1, ry / rx);
          ctx.beginPath();
          ctx.arc(0, 0, rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.save();
        ctx.fillStyle = "#dbeafe";
        ctx.beginPath();
        ctx.ellipse(845, 868, 56, 30, -0.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.62)";
        ctx.beginPath();
        ctx.ellipse(838, 862, 42, 20, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(147, 197, 253, 0.72)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(816, 862);
        ctx.lineTo(836, 855);
        ctx.moveTo(848, 876);
        ctx.lineTo(874, 868);
        ctx.moveTo(830, 875);
        ctx.lineTo(846, 871);
        ctx.stroke();
        ctx.strokeStyle = "rgba(248, 252, 255, 0.9)";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(845, 868, 57, 31, -0.05, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "rgba(248, 252, 255, 0.88)";
        ctx.beginPath();
        ctx.ellipse(1225, 868, 24, 10, -0.55, 0, Math.PI * 2);
        ctx.fill();
        this.drawParkSnowman(ctx, 710, 748);
      }
      ctx.restore();
    }
    /**
     * Top-layer seasonal decorations baked above buildings:
     * Spring sakura canopies, Summer Festival yagura/stalls/lanterns, Autumn foliage, Winter roof snow & snowy trees.
     */
    drawSeasonalTopDecor(ctx) {
      ctx.save();
      const treeCrowns = [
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
        [1510, 920, 19]
      ];
      const drawFluffyCanopy = (tx, ty, tr, baseCol, midCol, hiCol, seed) => {
        const puffs = [
          [-0.42, 0.08, 0.56],
          [0.42, 0.1, 0.54],
          [-0.22, -0.28, 0.58],
          [0.24, -0.26, 0.55],
          [0, 0.24, 0.54],
          [0, -0.06, 0.62]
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
      if (this.season === "spring") {
        for (let i = 0; i < treeCrowns.length; i++) {
          const [tx, ty, tr] = treeCrowns[i];
          drawFluffyCanopy(
            tx,
            ty,
            tr,
            "rgba(244, 158, 200, 0.76)",
            "rgba(252, 208, 232, 0.84)",
            "rgba(255, 244, 248, 0.80)",
            i + 1
          );
        }
      } else if (this.season === "autumn") {
        const palettes = [
          ["rgba(210, 66, 42, 0.78)", "rgba(242, 118, 38, 0.80)", "rgba(253, 186, 116, 0.65)"],
          ["rgba(224, 114, 34, 0.78)", "rgba(245, 178, 36, 0.80)", "rgba(254, 240, 138, 0.65)"],
          ["rgba(202, 138, 22, 0.78)", "rgba(234, 179, 8, 0.80)", "rgba(254, 249, 195, 0.65)"],
          ["rgba(185, 48, 38, 0.78)", "rgba(234, 88, 52, 0.80)", "rgba(253, 164, 128, 0.65)"]
        ];
        for (let i = 0; i < treeCrowns.length; i++) {
          const [tx, ty, tr] = treeCrowns[i];
          const [baseCol, midCol, hiCol] = palettes[i % palettes.length];
          drawFluffyCanopy(tx, ty, tr, baseCol, midCol, hiCol, i + 11);
        }
      } else if (this.season === "winter") {
        for (let i = 0; i < treeCrowns.length; i++) {
          const [tx, ty, tr] = treeCrowns[i];
          drawFluffyCanopy(
            tx,
            ty - tr * 0.14,
            tr * 0.82,
            "rgba(219, 234, 254, 0.72)",
            "rgba(248, 252, 255, 0.88)",
            "rgba(255, 255, 255, 0.92)",
            i + 23
          );
        }
        const drawRoofSnow = (cx, cy, halfW, h) => {
          ctx.save();
          ctx.fillStyle = "rgba(252, 254, 255, 0.88)";
          ctx.strokeStyle = "rgba(186, 214, 240, 0.65)";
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
        drawRoofSnow(645, 130, 68, 12);
        drawRoofSnow(1055, 126, 46, 10);
        drawRoofSnow(1392, 124, 52, 11);
        drawRoofSnow(222, 368, 76, 12);
        for (const sx of [994, 1074, 1154, 1234]) {
          drawRoofSnow(sx, 366, 24, 8);
          drawRoofSnow(sx, 514, 24, 8);
        }
        const houseRoofs = [
          [125, 725, 26],
          [210, 728, 24],
          [342, 725, 27],
          [430, 728, 25],
          [137, 879, 28],
          [351, 877, 29]
        ];
        for (const [hx, hy, hw] of houseRoofs) {
          drawRoofSnow(hx, hy, hw, 9);
        }
      } else if (this.season === "summer") {
        this.drawSummerFestivalDecor(ctx);
      }
      ctx.restore();
    }
    drawParkSnowman(ctx, x, y) {
      ctx.save();
      ctx.fillStyle = "rgba(100, 130, 165, 0.24)";
      ctx.beginPath();
      ctx.ellipse(x, y + 10, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x, y + 2, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(x - 7, y - 8, 14, 3.6);
      ctx.fillRect(x + 3, y - 6, 3.2, 7.5);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x, y - 12, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(x - 2.6, y - 13.2, 1.1, 0, Math.PI * 2);
      ctx.arc(x + 2.6, y - 13.2, 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(x, y - 11.8);
      ctx.lineTo(x + 5.5, y - 10.6);
      ctx.lineTo(x, y - 9.8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(x - 5.5, y - 24, 11, 7);
      ctx.fillStyle = "#991b1b";
      ctx.fillRect(x - 7, y - 18, 14, 2);
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x - 9, y - 1);
      ctx.lineTo(x - 16, y - 6);
      ctx.moveTo(x + 9, y - 1);
      ctx.lineTo(x + 16, y - 6);
      ctx.stroke();
      ctx.restore();
    }
    drawSummerFestivalDecor(ctx) {
      const yx = 748;
      const yy = 742;
      ctx.save();
      ctx.fillStyle = "rgba(65, 45, 25, 0.2)";
      ctx.beginPath();
      ctx.ellipse(yx, yy + 18, 28, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8b5a2b";
      ctx.fillRect(yx - 19, yy - 16, 4, 34);
      ctx.fillRect(yx + 15, yy - 16, 4, 34);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#dc2626" : "#fffdf7";
        ctx.fillRect(yx - 18 + i * 6, yy - 6, 6, 17);
      }
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(yx - 18, yy - 6, 36, 17);
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.ellipse(yx, yy - 11, 7, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef3c7";
      ctx.beginPath();
      ctx.ellipse(yx, yy - 11, 4.2, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#b91c1c";
      ctx.beginPath();
      ctx.moveTo(yx - 25, yy - 16);
      ctx.lineTo(yx, yy - 30);
      ctx.lineTo(yx + 25, yy - 16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
      const drawYatai = (sx, sy, stripeCol) => {
        ctx.save();
        ctx.fillStyle = "rgba(65, 45, 25, 0.18)";
        ctx.fillRect(sx - 18, sy + 7, 36, 7);
        ctx.fillStyle = "#fef3c7";
        ctx.fillRect(sx - 16, sy - 4, 32, 13);
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(sx - 16, sy - 4, 32, 13);
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? stripeCol : "#ffffff";
          ctx.fillRect(sx - 18 + i * 6, sy - 14, 6, 11);
        }
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(sx - 18, sy - 14, 36, 11);
        this.lanternSpots.push({ x: sx - 14, y: sy - 2, color: "#ef4444" });
        this.lanternSpots.push({ x: sx + 14, y: sy - 2, color: "#f97316" });
        ctx.restore();
      };
      drawYatai(985, 424, "#ef4444");
      drawYatai(1085, 424, "#2563eb");
      drawYatai(1195, 424, "#f97316");
      drawYatai(1035, 502, "#dc2626");
      drawYatai(1185, 502, "#0ea5e9");
      const drawLanternString = (x1, y1, x2, y2, count, sag = 10) => {
        ctx.save();
        ctx.strokeStyle = "rgba(92, 64, 42, 0.65)";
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
          const col = isRed ? "#ef4444" : "#fffbeb";
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.ellipse(lx, ly + 4, 4.4, 5.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = isRed ? "#991b1b" : "#dc2626";
          ctx.lineWidth = 0.9;
          ctx.stroke();
          ctx.fillStyle = "#292524";
          ctx.fillRect(lx - 2.2, ly - 1.5, 4.4, 1.5);
          ctx.fillRect(lx - 2.2, ly + 8.8, 4.4, 1.5);
          this.lanternSpots.push({
            x: lx,
            y: ly + 4,
            color: isRed ? "#ff6b4a" : "#fde047"
          });
        }
        ctx.restore();
      };
      drawLanternString(yx, yy - 24, 620, 718, 5, 12);
      drawLanternString(yx, yy - 24, 868, 718, 5, 12);
      drawLanternString(yx, yy - 24, 635, 845, 5, 10);
      drawLanternString(yx, yy - 24, 862, 825, 5, 10);
      drawLanternString(950, 412, 1275, 412, 9, 14);
      drawLanternString(950, 492, 1275, 492, 9, 12);
    }
    drawIllustratedBuildingsOverlay(ctx) {
      const drawGroundedSprite = (key, cx, cy, maxW, maxH, flipX = false, shadowRx = maxW * 0.34, shadowRy = maxH * 0.14, shadowOffsetY = maxH * 0.32) => {
        const img = this.sprites[key];
        if (!img || !img.complete || img.naturalWidth === 0) return;
        ctx.save();
        ctx.fillStyle = "rgba(72, 58, 38, 0.12)";
        ctx.beginPath();
        ctx.ellipse(cx, cy + shadowOffsetY, shadowRx, shadowRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        this.drawSpriteFit(ctx, key, cx, cy, maxW, maxH, flipX);
      };
      drawGroundedSprite("landmarkStation", 645, 146, 285, 130, false, 96, 18, 42);
      drawGroundedSprite("landmarkPolice", 1055, 148, 240, 128, false, 78, 17, 42);
      drawGroundedSprite("unitPolice", 1138, 214, 52, 38, false, 18, 6, 11);
      drawGroundedSprite("landmarkFire", 1392, 146, 265, 136, false, 84, 18, 46);
      drawGroundedSprite("unitFire", 1330, 216, 56, 40, false, 19, 6, 12);
      drawGroundedSprite("unitAmbulance", 1412, 216, 54, 40, false, 18, 6, 12);
      drawGroundedSprite("landmarkSchool", 222, 392, 290, 145, false, 102, 20, 48);
      const shopXs = [958, 1038, 1118, 1198];
      shopXs.forEach((x, idx) => {
        drawGroundedSprite("landmarkShop", x + 36, 386, 86, 86, idx % 2 === 1, 30, 9, 28);
        drawGroundedSprite("landmarkShop", x + 36, 534, 84, 84, idx % 2 === 0, 29, 9, 27);
      });
      const houses = [
        [88, 702, 74, 58],
        [176, 708, 68, 54],
        [304, 702, 76, 58],
        [394, 708, 72, 54],
        [98, 856, 78, 60],
        [310, 854, 82, 60]
      ];
      houses.forEach(([x, y, w, h], idx) => {
        drawGroundedSprite(
          "landmarkHouse",
          x + w * 0.5,
          y + h * 0.65,
          w + 22,
          h + 36,
          idx % 2 === 1,
          30,
          10,
          29
        );
      });
    }
    drawStaticRiver(ctx) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(1560, 620);
      ctx.bezierCurveTo(1370, 650, 1210, 720, 1080, 995);
      ctx.lineTo(1595, 995);
      ctx.lineTo(1595, 620);
      ctx.closePath();
      ctx.fillStyle = "#a8cf7e";
      ctx.fill();
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(1585, 675);
      ctx.bezierCurveTo(1390, 710, 1265, 785, 1175, 1e3);
      ctx.strokeStyle = "#d8d2c3";
      ctx.lineWidth = 132;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(1585, 675);
      ctx.bezierCurveTo(1390, 710, 1265, 785, 1175, 1e3);
      ctx.strokeStyle = "#5bb4e0";
      ctx.lineWidth = 104;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(1585, 675);
      ctx.bezierCurveTo(1390, 710, 1265, 785, 1175, 1e3);
      ctx.strokeStyle = "#4aa2d0";
      ctx.lineWidth = 54;
      ctx.stroke();
      ctx.fillStyle = "#e7d8a8";
      ctx.beginPath();
      ctx.ellipse(1225, 868, 28, 13, -0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#9ac774";
      ctx.beginPath();
      ctx.ellipse(1225, 865, 18, 7, -0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawRoadNetwork(ctx) {
      const drawRoad = (x1, y1, x2, y2, width, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = "square";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      };
      const segments = [
        // Horizontal main roads
        [480, 465, 935, 465, 64],
        // Central Main Avenue (between School and Shopping Street)
        [1310, 465, 1595, 465, 56],
        // Far East Avenue
        [350, 280, 1460, 280, 44],
        // North Station-Police-Fire Road
        [250, 635, 1180, 635, 44],
        // South Residential-Park Road
        // Vertical main roads
        [690, 235, 690, 635, 64],
        // Central North-South Avenue (ends cleanly at park road)
        [480, 280, 480, 635, 42],
        // West Avenue (School / Residential)
        [1065, 240, 1065, 322, 42],
        // Police Station connector
        [1065, 585, 1065, 645, 42],
        // Shopping south connector
        [1380, 240, 1380, 745, 42],
        // Far East Fire Station to Bridge
        // Bridge approach
        [1065, 635, 1315, 745, 40],
        [1315, 745, 1495, 825, 40]
      ];
      for (const [x1, y1, x2, y2, w] of segments) {
        drawRoad(x1, y1, x2, y2, w + 18, "#ece4d3");
      }
      for (const [x1, y1, x2, y2, w] of segments) {
        drawRoad(x1, y1, x2, y2, w, "#606973");
      }
      ctx.save();
      ctx.strokeStyle = "#f3efe4";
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
      ctx.fillStyle = "#606973";
      ctx.fillRect(654, 429, 72, 72);
      const drawCrosswalk = (cx, cy, horiz, span = 52) => {
        ctx.fillStyle = "#f8f5ec";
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
      drawCrosswalk(480, 418, false);
    }
    drawBridge(ctx) {
      ctx.save();
      ctx.translate(1315, 745);
      ctx.rotate(0.42);
      ctx.fillStyle = "rgba(30, 65, 90, 0.24)";
      ctx.fillRect(-62, -22, 124, 54);
      ctx.fillStyle = "#737d87";
      ctx.fillRect(-60, -22, 120, 44);
      ctx.fillStyle = "#e7decb";
      ctx.fillRect(-60, -26, 120, 7);
      ctx.fillRect(-60, 19, 120, 7);
      ctx.fillStyle = "#c85a3b";
      ctx.fillRect(-60, -28, 120, 4);
      ctx.fillRect(-60, 24, 120, 4);
      for (let x = -54; x <= 54; x += 18) {
        ctx.fillStyle = "#a3442a";
        ctx.fillRect(x - 2, -30, 4, 7);
        ctx.fillRect(x - 2, 23, 4, 7);
      }
      ctx.restore();
    }
    drawRailway(ctx) {
      ctx.fillStyle = "#b9b4a6";
      ctx.fillRect(0, 52, WORLD_W, 30);
      ctx.fillStyle = "#7d6852";
      for (let x = 8; x < WORLD_W; x += 14) {
        ctx.fillRect(x, 57, 4, 20);
      }
      ctx.fillStyle = "#535c66";
      ctx.fillRect(0, 60, WORLD_W, 3);
      ctx.fillRect(0, 72, WORLD_W, 3);
    }
    drawMountain(ctx) {
      ctx.save();
      ctx.fillStyle = "#7fb069";
      ctx.beginPath();
      ctx.moveTo(20, 260);
      ctx.quadraticCurveTo(115, 35, 235, 115);
      ctx.quadraticCurveTo(315, 55, 375, 260);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#6da158";
      ctx.beginPath();
      ctx.moveTo(35, 260);
      ctx.quadraticCurveTo(155, 78, 285, 260);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#d9c49e";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(260, 255);
      ctx.quadraticCurveTo(225, 200, 175, 180);
      ctx.quadraticCurveTo(145, 165, 145, 130);
      ctx.stroke();
      const mTrees = [
        [85, 195, 22],
        [118, 152, 20],
        [160, 118, 22],
        [205, 140, 20],
        [255, 128, 21],
        [295, 165, 22],
        [325, 210, 19],
        [100, 232, 18],
        [188, 218, 19],
        [285, 218, 18]
      ];
      for (const [x, y, r] of mTrees) {
        this.drawMiniTree(ctx, x, y, r, true);
      }
      ctx.restore();
    }
    drawSpriteFit(ctx, key, cx, cy, maxW, maxH, flipX = false) {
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
    drawStation(ctx) {
      ctx.fillStyle = "#e5ddcb";
      this.roundRect(ctx, 430, 82, 430, 162, 14);
      ctx.fill();
      ctx.fillStyle = "#4c7ba3";
      ctx.fillRect(450, 82, 390, 20);
      ctx.fillStyle = "#6799c4";
      ctx.fillRect(450, 82, 390, 8);
      if (!this.drawSpriteFit(ctx, "landmarkStation", 645, 146, 285, 130)) {
        this.drawBuilding(ctx, 540, 108, 210, 62, 24, "#f8f3e7", "#4e7da3", "#3b6485");
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(645, 126, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#3b6485";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.fillStyle = "#8dbd6d";
      ctx.beginPath();
      ctx.ellipse(645, 218, 46, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d5ccb8";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#d4dde3";
      ctx.fillRect(765, 148, 78, 36);
      ctx.strokeStyle = "#738594";
      ctx.lineWidth = 2;
      for (let x = 776; x <= 832; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, 154);
        ctx.lineTo(x, 178);
        ctx.stroke();
      }
    }
    drawPoliceStation(ctx) {
      ctx.fillStyle = "#e5e8ec";
      this.roundRect(ctx, 935, 92, 265, 152, 12);
      ctx.fill();
      if (!this.drawSpriteFit(ctx, "landmarkPolice", 1055, 148, 240, 128)) {
        this.drawBuilding(ctx, 965, 104, 200, 74, 28, "#f4f6f9", "#355c8a", "#244163");
        ctx.fillStyle = "#f2be38";
        ctx.beginPath();
        ctx.arc(1065, 130, 12, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!this.drawSpriteFit(ctx, "unitPolice", 1138, 214, 52, 38)) {
        this.drawMiniCar(ctx, 1118, 214, 0, "#1e293b", true);
      }
    }
    drawFireStation(ctx) {
      ctx.fillStyle = "#ebe5dc";
      this.roundRect(ctx, 1255, 92, 285, 152, 12);
      ctx.fill();
      if (!this.drawSpriteFit(ctx, "landmarkFire", 1392, 146, 265, 136)) {
        this.drawBuilding(ctx, 1278, 104, 215, 76, 28, "#faf4ea", "#d6453a", "#a83128");
        this.drawBuilding(ctx, 1468, 86, 48, 48, 46, "#faf4ea", "#d6453a", "#a83128");
      }
      if (!this.drawSpriteFit(ctx, "unitFire", 1330, 216, 56, 40)) {
        this.drawMiniCar(ctx, 1327, 214, Math.PI / 2, "#d93829");
      }
      if (!this.drawSpriteFit(ctx, "unitAmbulance", 1412, 216, 54, 40)) {
        this.drawMiniCar(ctx, 1403, 214, Math.PI / 2, "#ffffff");
      }
    }
    drawSchool(ctx) {
      ctx.fillStyle = "#ead7ad";
      this.roundRect(ctx, 68, 326, 368, 265, 14);
      ctx.fill();
      ctx.strokeStyle = "#9db97b";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.strokeStyle = "#fffaf0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(255, 518, 122, 44, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (!this.drawSpriteFit(ctx, "landmarkSchool", 222, 392, 290, 145)) {
        this.drawBuilding(ctx, 94, 342, 232, 68, 34, "#fbf5e6", "#c97b4b", "#9e5c34");
        ctx.fillStyle = "#8bc2db";
        for (let x = 110; x <= 300; x += 24) {
          ctx.fillRect(x, 386, 14, 10);
          ctx.fillRect(x, 400, 14, 10);
        }
      }
      this.drawBuilding(ctx, 348, 362, 68, 78, 24, "#f2ede2", "#709176", "#537059");
      ctx.fillStyle = "#8b6a4e";
      ctx.fillRect(426, 412, 10, 12);
      ctx.fillRect(426, 444, 10, 12);
    }
    drawIntersectionDecor(ctx) {
      const corners = [
        [620, 402],
        [760, 402],
        [620, 528],
        [760, 528]
      ];
      for (const [x, y] of corners) {
        ctx.fillStyle = "#d9cfbc";
        this.roundRect(ctx, x - 16, y - 10, 32, 20, 6);
        ctx.fill();
        ctx.fillStyle = "#7bb867";
        ctx.beginPath();
        ctx.arc(x - 6, y, 7, 0, Math.PI * 2);
        ctx.arc(x + 6, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawShoppingStreet(ctx) {
      ctx.fillStyle = "#e7dcc8";
      this.roundRect(ctx, 940, 326, 365, 255, 14);
      ctx.fill();
      ctx.fillStyle = "#d6c6ad";
      ctx.fillRect(952, 444, 340, 42);
      const topShops = [
        [958, "#e06c55", "#f7f1e3"],
        [1038, "#4e91c4", "#f7f1e3"],
        [1118, "#e3a53b", "#f7f1e3"],
        [1198, "#5ea87d", "#f7f1e3"]
      ];
      topShops.forEach(([x, roof, wall], idx) => {
        if (!this.drawSpriteFit(ctx, "landmarkShop", x + 36, 386, 86, 86, idx % 2 === 1)) {
          this.drawBuilding(ctx, x, 344, 70, 62, 24, wall, roof, "#5a4a3f");
        }
      });
      const botShops = [
        [958, "#d47fa6", "#fbf6ec"],
        [1038, "#55a6a6", "#fbf6ec"],
        [1118, "#d97a4a", "#fbf6ec"],
        [1198, "#7d8cc4", "#fbf6ec"]
      ];
      botShops.forEach(([x, roof, wall], idx) => {
        if (!this.drawSpriteFit(ctx, "landmarkShop", x + 36, 534, 84, 84, idx % 2 === 0)) {
          this.drawBuilding(ctx, x, 502, 70, 58, 22, wall, roof, "#5a4a3f");
        }
      });
    }
    drawResidentialArea(ctx) {
      ctx.fillStyle = "#d7e3b9";
      this.roundRect(ctx, 64, 672, 425, 276, 16);
      ctx.fill();
      ctx.fillStyle = "#8b939b";
      ctx.fillRect(100, 818, 378, 22);
      ctx.fillRect(258, 672, 22, 250);
      const houses = [
        [88, 702, 74, 58, "#d96c4d"],
        [176, 708, 68, 54, "#5180ad"],
        [304, 702, 76, 58, "#df9f44"],
        [394, 708, 72, 54, "#65a67b"],
        [98, 856, 78, 60, "#c97b63"],
        [310, 854, 82, 60, "#5a7ea3"]
      ];
      houses.forEach(([x, y, w, h, roof], idx) => {
        if (!this.drawSpriteFit(
          ctx,
          "landmarkHouse",
          x + w * 0.5,
          y + h * 0.65,
          w + 22,
          h + 36,
          idx % 2 === 1
        )) {
          this.drawHouse(ctx, x, y, w, h, roof);
        }
      });
      this.drawMiniCar(ctx, 212, 878, 0, "#e8e4d8");
    }
    drawPark(ctx) {
      ctx.fillStyle = "#9fcc76";
      this.roundRect(ctx, 562, 674, 386, 274, 24);
      ctx.fill();
      ctx.strokeStyle = "#7eab58";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.strokeStyle = "#ede2c8";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(600, 912);
      ctx.quadraticCurveTo(750, 850, 910, 740);
      ctx.stroke();
      ctx.fillStyle = "#62bce6";
      ctx.beginPath();
      ctx.ellipse(845, 868, 64, 36, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d2c9b4";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = "#e05848";
      ctx.fillRect(622, 738, 12, 34);
      ctx.beginPath();
      ctx.moveTo(634, 742);
      ctx.lineTo(670, 774);
      ctx.lineTo(660, 778);
      ctx.lineTo(630, 750);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#a86e42";
      ctx.fillRect(720, 792, 32, 9);
      ctx.fillRect(795, 738, 32, 9);
      const pTrees = [
        [602, 712, 22],
        [702, 708, 20],
        [898, 708, 22],
        [615, 862, 21],
        [728, 915, 20]
      ];
      for (const [x, y, r] of pTrees) {
        this.drawMiniTree(ctx, x, y, r, false);
      }
    }
    drawScatterTrees(ctx) {
      const trees = [
        [42, 330, 18],
        [42, 570, 18],
        [520, 340, 16],
        [902, 340, 16],
        [1330, 350, 18],
        [1480, 380, 20],
        [1515, 530, 19],
        [1015, 705, 19],
        [1055, 880, 18],
        [1510, 920, 20]
      ];
      for (const [x, y, r] of trees) {
        this.drawMiniTree(ctx, x, y, r, false);
      }
    }
    drawBuilding(ctx, x, y, w, h, depth, wallColor, roofColor, trimColor) {
      ctx.fillStyle = "rgba(42, 52, 38, 0.17)";
      this.roundRect(ctx, x + 8, y + depth + 6, w, h, 6);
      ctx.fill();
      ctx.fillStyle = wallColor;
      ctx.fillRect(x, y + h - 8, w, depth + 8);
      ctx.strokeStyle = "rgba(60, 50, 40, 0.16)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y + h - 8, w, depth + 8);
      ctx.fillStyle = roofColor;
      this.roundRect(ctx, x - 2, y, w + 4, h, 5);
      ctx.fill();
      ctx.strokeStyle = trimColor;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    drawHouse(ctx, x, y, w, h, roofColor) {
      ctx.fillStyle = "rgba(42, 52, 38, 0.16)";
      ctx.fillRect(x + 7, y + 20, w, h);
      ctx.fillStyle = "#fcf8ee";
      ctx.fillRect(x, y + h * 0.45, w, h * 0.72);
      ctx.strokeStyle = "#d9cfb9";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y + h * 0.45, w, h * 0.72);
      ctx.fillStyle = "#8cc2dc";
      ctx.fillRect(x + 10, y + h * 0.68, 14, 12);
      ctx.fillRect(x + w - 24, y + h * 0.68, 14, 12);
      ctx.fillStyle = "#9c6844";
      ctx.fillRect(x + w * 0.5 - 6, y + h * 0.72, 12, h * 0.45);
      ctx.fillStyle = roofColor;
      ctx.beginPath();
      ctx.moveTo(x - 4, y + h * 0.52);
      ctx.lineTo(x + w * 0.5, y);
      ctx.lineTo(x + w + 4, y + h * 0.52);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(40, 30, 20, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    drawMiniTree(ctx, x, y, r, pine) {
      ctx.fillStyle = "rgba(35, 50, 30, 0.18)";
      ctx.beginPath();
      ctx.ellipse(x + 5, y + r * 0.55, r * 0.78, r * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8b5e3c";
      ctx.fillRect(x - 3, y, 6, r * 0.6);
      if (pine) {
        ctx.fillStyle = "#4e8a4d";
        ctx.beginPath();
        ctx.moveTo(x, y - r * 1.15);
        ctx.lineTo(x - r * 0.85, y + r * 0.25);
        ctx.lineTo(x + r * 0.85, y + r * 0.25);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = "#62a858";
        ctx.beginPath();
        ctx.arc(x, y - r * 0.25, r * 0.78, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#7dc26b";
        ctx.beginPath();
        ctx.arc(x - r * 0.25, y - r * 0.45, r * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawRiverAnimation(ctx) {
      const t = this.time;
      ctx.save();
      ctx.lineCap = "round";
      const ripplePts = [
        [1530, 686, 1],
        [1475, 704, 0.9],
        [1425, 725, 0.85],
        [1300, 792, 0.95],
        [1262, 838, 0.9],
        [1246, 882, 0.85],
        [1202, 922, 0.95],
        [1178, 965, 0.9]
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
          ry + shiftY
        );
        ctx.stroke();
      });
      if (this.weather === "rainy") {
        const riverRainDrops = [
          [1520, 695, 0],
          [1460, 712, 0.35],
          [1395, 735, 0.7],
          [1288, 815, 0.18],
          [1245, 865, 0.52],
          [1215, 920, 0.82],
          [1182, 965, 0.44],
          [835, 862, 0.25],
          [858, 874, 0.68]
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
        const glintPts = [
          [1515, 700],
          [1455, 718],
          [1285, 812],
          [1235, 902],
          [1190, 955]
        ];
        const glintColor = this.timeOfDay === "evening" ? "255, 214, 150" : this.timeOfDay === "night" ? "196, 224, 255" : "255, 253, 230";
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
      if (this.season === "winter") {
        const iceGlints = [
          [825, 860],
          [855, 866],
          [838, 876]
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
        const pondRipples = [
          [832, 864, 0],
          [862, 876, 0.5]
        ];
        for (const [px, py, offset] of pondRipples) {
          const p = (t * 0.42 + offset) % 1;
          ctx.strokeStyle = `rgba(255, 255, 255, ${((1 - p) * 0.48).toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(px, py, 6 + p * 22, 3.5 + p * 11, -0.1, 0, Math.PI * 2);
          ctx.stroke();
        }
        const pShift = Math.sin(t * 2) * 5;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(824 + pShift, 858);
        ctx.quadraticCurveTo(834 + pShift, 855, 844 + pShift, 858);
        ctx.moveTo(850 - pShift, 878);
        ctx.quadraticCurveTo(860 - pShift, 875, 870 - pShift, 878);
        ctx.stroke();
        const duckAng = t * 0.48;
        const dx = 845 + Math.cos(duckAng) * 24;
        const dy = 868 + Math.sin(duckAng * 2) * 8;
        const duckFlip = -Math.sin(duckAng) < 0 ? -1 : 1;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(dx - duckFlip * 6, dy + 1, 4.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#fff9db";
        ctx.beginPath();
        ctx.ellipse(dx, dy, 4.5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(dx + duckFlip * 3.2, dy - 2.4, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.arc(dx + duckFlip * 5.2, dy - 2.1, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    drawSwayingFoliage(ctx) {
      const t = this.time;
      ctx.save();
      for (let i = 0; i < this.foliageClusters.length; i++) {
        const f = this.foliageClusters[i];
        const swayX = Math.sin(t * 1.45 + f.phase) * f.amp;
        const swayY = Math.cos(t * 1.15 + f.phase * 1.3) * (f.amp * 0.45);
        ctx.fillStyle = this.season === "spring" ? "rgba(253, 212, 232, 0.34)" : this.season === "autumn" ? i % 2 === 0 ? "rgba(251, 146, 60, 0.30)" : "rgba(250, 204, 21, 0.28)" : this.season === "winter" ? "rgba(240, 249, 255, 0.34)" : f.color;
        ctx.beginPath();
        ctx.ellipse(
          f.x + swayX,
          f.y + swayY,
          f.r * 0.72,
          f.r * 0.55,
          Math.sin(t * 0.9 + f.phase) * 0.12,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.restore();
    }
    drawTrafficLights(ctx) {
      const phase = this.time % 15;
      const ewColor = phase < 6 ? "#2ecc71" : phase < 7.5 ? "#f1c40f" : "#e74c3c";
      const nsColor = phase >= 7.5 && phase < 13.5 ? "#2ecc71" : phase >= 13.5 ? "#f1c40f" : "#e74c3c";
      const drawSignal = (x, y, color) => {
        ctx.fillStyle = "#363d45";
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
    drawTrain(ctx) {
      const isLit = this.timeOfDay === "night" || this.timeOfDay === "evening";
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const cx = this.trainX - i * 74;
        if (cx < -90 || cx > WORLD_W + 90) continue;
        ctx.fillStyle = "rgba(0,0,0,0.16)";
        this.roundRect(ctx, cx + 3, 64, 66, 22, 5);
        ctx.fill();
        ctx.fillStyle = "#f5f2e8";
        this.roundRect(ctx, cx, 60, 66, 20, 5);
        ctx.fill();
        ctx.fillStyle = "#3b82c4";
        ctx.fillRect(cx + 2, 70, 62, 5);
        ctx.fillStyle = isLit ? "#fde68a" : "#7ab8db";
        for (let w = 8; w <= 50; w += 14) {
          ctx.fillRect(cx + w, 63, 9, 5);
        }
      }
      ctx.restore();
    }
    drawMiniCar(ctx, x, y, angle, color, isPolice = false) {
      const lightsOn = this.timeOfDay === "night" || this.timeOfDay === "evening" || this.weather === "rainy";
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (lightsOn) {
        const coneLen = this.timeOfDay === "night" ? 42 : 28;
        const alpha = this.timeOfDay === "night" ? 0.36 : 0.2;
        const g = ctx.createLinearGradient(12, 0, 12 + coneLen, 0);
        g.addColorStop(0, `rgba(255, 245, 190, ${alpha})`);
        g.addColorStop(1, "rgba(255, 245, 190, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(12, -5);
        ctx.lineTo(12 + coneLen, -14);
        ctx.lineTo(12 + coneLen, 14);
        ctx.lineTo(12, 5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      this.roundRect(ctx, -12, -6, 26, 15, 4);
      ctx.fill();
      ctx.fillStyle = isPolice ? "#ffffff" : color;
      this.roundRect(ctx, -13, -7, 26, 14, 4);
      ctx.fill();
      if (isPolice) {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(-13, -7, 8, 14);
        ctx.fillRect(5, -7, 8, 14);
      }
      ctx.fillStyle = "#9dd2ea";
      ctx.fillRect(-4, -5, 9, 10);
      if (lightsOn) {
        ctx.fillStyle = "#fef9c3";
        ctx.fillRect(11, -5.5, 2.5, 3);
        ctx.fillRect(11, 2.5, 2.5, 3);
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(-13.5, -5.5, 2, 3);
        ctx.fillRect(-13.5, 2.5, 2, 3);
      }
      ctx.restore();
    }
    drawTinyPerson(ctx, x, y, shirt, bob = 0, umbrellaColor) {
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.beginPath();
      ctx.ellipse(x, y + 6, umbrellaColor ? 6.5 : 4.5, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shirt;
      ctx.beginPath();
      ctx.arc(x, y + bob, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f8d5b8";
      ctx.beginPath();
      ctx.arc(x, y - 5 + bob, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3d2f28";
      ctx.beginPath();
      ctx.arc(x, y - 6.3 + bob, 3.2, Math.PI, Math.PI * 2);
      ctx.fill();
      if (umbrellaColor) {
        const ux = x + 1.5;
        const uy = y - 10 + bob;
        ctx.save();
        ctx.fillStyle = umbrellaColor;
        ctx.beginPath();
        ctx.arc(ux, uy, 8.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
        ctx.lineWidth = 0.7;
        for (let i = 0; i < 6; i++) {
          const a = Math.PI * 2 * i / 6;
          ctx.beginPath();
          ctx.moveTo(ux, uy);
          ctx.lineTo(ux + Math.cos(a) * 7.8, uy + Math.sin(a) * 7.8);
          ctx.stroke();
        }
        ctx.fillStyle = "#fef3c7";
        ctx.beginPath();
        ctx.arc(ux, uy, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    drawEmergencyVehicle(ctx, v) {
      const spriteKey = v.unit === "fire" ? "unitFire" : v.unit === "ambulance" ? "unitAmbulance" : "unitPolice";
      const goingLeft = Math.cos(v.angle) < -0.15;
      const bounce = v.arrived ? 0 : Math.sin(this.time * 17) * 1.6;
      const speedHz = v.arrived ? 7 : 18;
      const flashPhase = Math.sin(this.time * speedHz);
      const flash = flashPhase > 0;
      const spin = this.time * (v.arrived ? 4.2 : 9.5);
      const primaryRgb = v.unit === "police" ? flash ? "239, 68, 68" : "59, 130, 246" : "255, 48, 48";
      const secondaryRgb = v.unit === "police" ? flash ? "59, 130, 246" : "239, 68, 68" : "255, 160, 64";
      ctx.save();
      const groundGrad = ctx.createRadialGradient(v.x, v.y + 8, 4, v.x, v.y + 8, 36);
      groundGrad.addColorStop(0, `rgba(${primaryRgb}, ${v.arrived ? 0.22 : 0.32})`);
      groundGrad.addColorStop(1, `rgba(${primaryRgb}, 0)`);
      ctx.fillStyle = groundGrad;
      ctx.beginPath();
      ctx.ellipse(v.x, v.y + 8, 36, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(40, 35, 25, 0.26)";
      ctx.beginPath();
      ctx.ellipse(v.x, v.y + 13, 23, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      const roofX = v.x + (goingLeft ? -2 : 2);
      const roofY = v.y - 15 + bounce;
      if (this.drawSpriteFit(ctx, spriteKey, v.x, v.y - 2 + bounce, 60, 48, goingLeft)) {
        ctx.save();
        ctx.translate(roofX, roofY);
        const coneLen = v.arrived ? 22 : 30;
        const drawCone = (ang, rgb, alpha) => {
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
        const haloR = v.arrived ? 15 : 21;
        const halo1 = ctx.createRadialGradient(roofX - 4, roofY, 1, roofX - 4, roofY, haloR);
        halo1.addColorStop(0, "rgba(255, 255, 255, 0.92)");
        halo1.addColorStop(0.32, `rgba(${primaryRgb}, 0.72)`);
        halo1.addColorStop(1, `rgba(${primaryRgb}, 0)`);
        ctx.fillStyle = halo1;
        ctx.beginPath();
        ctx.arc(roofX - 4, roofY, haloR, 0, Math.PI * 2);
        ctx.fill();
        const halo2 = ctx.createRadialGradient(roofX + 5, roofY, 1, roofX + 5, roofY, haloR * 0.85);
        halo2.addColorStop(0, "rgba(255, 255, 255, 0.78)");
        halo2.addColorStop(0.35, `rgba(${secondaryRgb}, 0.58)`);
        halo2.addColorStop(1, `rgba(${secondaryRgb}, 0)`);
        ctx.fillStyle = halo2;
        ctx.beginPath();
        ctx.arc(roofX + 5, roofY, haloR * 0.85, 0, Math.PI * 2);
        ctx.fill();
        const glintS = flash ? 8 : 5;
        ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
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
      ctx.translate(v.x, v.y);
      ctx.rotate(v.angle);
      ctx.fillStyle = v.unit === "fire" ? "#e03124" : "#ffffff";
      this.roundRect(ctx, -17, -10, 34, 20, 5);
      ctx.fill();
      ctx.fillStyle = flash ? "#ff2a2a" : v.unit === "police" ? "#3b82f6" : "#ff9999";
      ctx.beginPath();
      ctx.arc(2, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    drawSirenRings(ctx) {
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
    drawWaterJets(ctx) {
      if (this.waterJets.length === 0) return;
      ctx.save();
      for (const j of this.waterJets) {
        const p = Math.min(1, j.life / j.maxLife);
        const alpha = p < 0.12 ? p / 0.12 : p > 0.78 ? (1 - p) / 0.22 : 1;
        const mx = (j.fromX + j.toX) * 0.5;
        const my = Math.min(j.fromY, j.toY) - 42 - Math.sin(this.time * 10) * 4;
        ctx.globalAlpha = alpha * 0.85;
        ctx.lineCap = "round";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(j.fromX, j.fromY);
        ctx.quadraticCurveTo(mx, my, j.toX, j.toY);
        ctx.stroke();
        ctx.strokeStyle = "#f0f9ff";
        ctx.lineWidth = 3.2;
        ctx.setLineDash([10, 8]);
        ctx.lineDashOffset = -this.time * 130;
        ctx.beginPath();
        ctx.moveTo(j.fromX, j.fromY);
        ctx.quadraticCurveTo(mx, my, j.toX, j.toY);
        ctx.stroke();
        ctx.setLineDash([]);
        const sp = this.time * 4.5 % 1;
        ctx.globalAlpha = alpha * (1 - sp) * 0.7;
        ctx.strokeStyle = "#bae6fd";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(j.toX, j.toY + 2, 8 + sp * 20, 4 + sp * 10, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawTapRipples(ctx) {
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
        ctx.globalAlpha = alpha * 0.7;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, rad * 0.68, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawHappyResidents(ctx) {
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
        ctx.strokeStyle = "#f8d5b8";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(hr.x - 3, hr.y - 1 + jump);
        ctx.lineTo(hr.x - 7, hr.y - 6 + jump);
        ctx.moveTo(hr.x + 3, hr.y - 1 + jump);
        ctx.lineTo(hr.x + 7, hr.y - 6 + jump);
        ctx.stroke();
        const iy = hr.y - 15 + jump * 0.4;
        if (hr.icon === "heart") {
          this.drawMiniHeart(ctx, hr.x, iy, 3.6, "#fb7185");
        } else if (hr.icon === "star") {
          this.drawMiniStar(ctx, hr.x, iy, 4.2, "#facc15");
        } else {
          ctx.fillStyle = "#38bdf8";
          ctx.font = "bold 10px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("\u266A", hr.x, iy + 3);
        }
        ctx.restore();
      }
      ctx.restore();
    }
    drawDioramaAtmosphere(ctx) {
      const t = this.time;
      const isRainy = this.weather === "rainy";
      const isNight = this.timeOfDay === "night";
      ctx.save();
      if (!isNight) {
        const alphaScale = isRainy ? 1.85 : 1;
        for (const c of this.cloudShadows) {
          const a = c.alpha * alphaScale;
          const grad = ctx.createRadialGradient(c.x, c.y, c.ry * 0.15, c.x, c.y, c.rx);
          grad.addColorStop(0, `rgba(68, 86, 110, ${a.toFixed(4)})`);
          grad.addColorStop(0.65, `rgba(68, 86, 110, ${(a * 0.45).toFixed(4)})`);
          grad.addColorStop(1, "rgba(68, 86, 110, 0)");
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
      if (!isRainy && !isNight && this.season !== "winter") {
        for (const b of this.butterflies) {
          const ang = t * b.speed + b.phase;
          const bx = b.cx + Math.cos(ang) * b.rx;
          const by = b.cy + Math.sin(ang * 1.5) * b.ry;
          const flap = 0.35 + Math.abs(Math.sin(t * 14 + b.phase)) * 0.65;
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(Math.atan2(Math.cos(ang * 1.5) * b.ry, -Math.sin(ang) * b.rx) * 0.25);
          ctx.fillStyle = b.color;
          ctx.strokeStyle = "rgba(120, 90, 60, 0.25)";
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.ellipse(-2.2, 0, 2.8 * flap, 2, -0.3, 0, Math.PI * 2);
          ctx.ellipse(2.2, 0, 2.8 * flap, 2, 0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
      if (!isRainy && !isNight) {
        const birdColor = this.timeOfDay === "evening" ? "#fde68a" : "#fffdf7";
        for (const bd of this.birds) {
          const ang = t * bd.speed + bd.phase;
          const bx = bd.cx + Math.cos(ang) * bd.rx;
          const by = bd.cy + Math.sin(ang) * bd.ry;
          const vx = -Math.sin(ang) * bd.rx * bd.speed;
          const vy = Math.cos(ang) * bd.ry * bd.speed;
          const heading = Math.atan2(vy, vx);
          const wing = Math.sin(t * bd.flapSpeed + bd.phase) * 3.2;
          ctx.fillStyle = "rgba(60, 55, 45, 0.08)";
          ctx.beginPath();
          ctx.ellipse(bx + 18, by + 28, 5 * bd.scale, 2.2 * bd.scale, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(heading);
          ctx.scale(bd.scale, bd.scale);
          ctx.strokeStyle = birdColor;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-4, -5 + wing);
          ctx.quadraticCurveTo(0, -1, 3, 0);
          ctx.quadraticCurveTo(0, 1, -4, 5 - wing);
          ctx.stroke();
          ctx.restore();
        }
      }
      if (!isRainy && !isNight) {
        const moteRgb = this.timeOfDay === "evening" ? "255, 210, 140" : this.timeOfDay === "morning" ? "255, 252, 236" : "255, 250, 212";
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
    getSurroundColor() {
      if (this.timeOfDay === "night") {
        return this.weather === "rainy" ? "#131d33" : "#192542";
      }
      if (this.timeOfDay === "evening") {
        return this.weather === "rainy" ? "#d4c3b6" : "#eedac3";
      }
      if (this.season === "winter") {
        return this.weather === "rainy" ? "#d6e3ef" : "#e6f0f8";
      }
      if (this.season === "autumn") {
        return this.weather === "rainy" ? "#dfd5c6" : "#f2e4cc";
      }
      if (this.season === "spring") {
        return this.weather === "rainy" ? "#e2e5ea" : "#f8eff0";
      }
      if (this.timeOfDay === "morning") {
        return this.weather === "rainy" ? "#dde4ea" : "#f7f1e3";
      }
      return this.weather === "rainy" ? "#dde5e8" : "#f4eedb";
    }
    drawDirectionalShadows(ctx) {
      const isEvening = this.timeOfDay === "evening";
      const isRainy = this.weather === "rainy";
      const alpha = isEvening ? isRainy ? 0.08 : 0.17 : isRainy ? 0.04 : 0.08;
      const dx = isEvening ? 34 : -20;
      const dy = isEvening ? 16 : 12;
      const color = isEvening ? `rgba(88, 42, 46, ${alpha})` : `rgba(65, 88, 122, ${alpha})`;
      const casters = [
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
        [910, 825, 24, 10]
      ];
      ctx.save();
      ctx.fillStyle = color;
      for (const [cx, cy, rx, ry] of casters) {
        ctx.beginPath();
        ctx.ellipse(
          cx + dx,
          cy + dy,
          rx * (isEvening ? 1.15 : 1),
          ry,
          isEvening ? 0.16 : -0.12,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.restore();
    }
    drawRainPuddles(ctx) {
      const t = this.time;
      const isNight = this.timeOfDay === "night";
      const isEvening = this.timeOfDay === "evening";
      ctx.save();
      for (const p of this.rainPuddles) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = isNight ? "rgba(130, 175, 235, 0.24)" : isEvening ? "rgba(235, 175, 135, 0.24)" : "rgba(148, 196, 228, 0.34)";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isNight ? "rgba(253, 230, 138, 0.16)" : "rgba(255, 255, 255, 0.24)";
        ctx.beginPath();
        ctx.ellipse(-p.rx * 0.22, -p.ry * 0.18, p.rx * 0.45, p.ry * 0.38, 0, 0, Math.PI * 2);
        ctx.fill();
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
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
    drawEnvironmentLighting(ctx, incidents, dispatches) {
      const t = this.time;
      const isRainy = this.weather === "rainy";
      ctx.save();
      if (this.timeOfDay === "morning") {
        const grad = ctx.createLinearGradient(WORLD_W, 0, 0, WORLD_H);
        grad.addColorStop(0, "rgba(255, 232, 186, 0.18)");
        grad.addColorStop(0.55, "rgba(255, 246, 226, 0.08)");
        grad.addColorStop(1, "rgba(186, 222, 255, 0.11)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      } else if (this.timeOfDay === "evening") {
        const grad = ctx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        grad.addColorStop(0, "rgba(251, 146, 60, 0.24)");
        grad.addColorStop(0.55, "rgba(234, 114, 72, 0.20)");
        grad.addColorStop(1, "rgba(124, 58, 114, 0.22)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      } else if (this.timeOfDay === "night") {
        const grad = ctx.createRadialGradient(
          WORLD_W * 0.5,
          WORLD_H * 0.45,
          160,
          WORLD_W * 0.5,
          WORLD_H * 0.5,
          WORLD_W * 0.72
        );
        grad.addColorStop(0, "rgba(16, 30, 68, 0.48)");
        grad.addColorStop(1, "rgba(10, 19, 46, 0.62)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      }
      if (isRainy) {
        ctx.fillStyle = this.timeOfDay === "night" ? "rgba(30, 52, 86, 0.14)" : "rgba(84, 112, 142, 0.16)";
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      }
      if (this.timeOfDay === "night" || this.timeOfDay === "evening") {
        const isNight = this.timeOfDay === "night";
        const glowMult = isNight ? 1 : 0.42;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const drawWindowGlow = (cx, cy, w, h, haloR, rgb = "255, 214, 120") => {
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
        for (const sx of [578, 610, 645, 680, 712]) {
          drawWindowGlow(sx, 162, 16, 10, 32);
        }
        for (const px of [1005, 1040, 1072, 1104]) {
          drawWindowGlow(px, 164, 14, 10, 28, "255, 232, 165");
        }
        drawWindowGlow(1055, 140, 8, 8, 22, "255, 92, 92");
        for (const fx of [1338, 1384, 1432]) {
          drawWindowGlow(fx, 166, 20, 12, 34, "255, 216, 130");
        }
        for (const scx of [146, 190, 236, 282]) {
          drawWindowGlow(scx, 405, 16, 9, 26, "255, 228, 152");
        }
        const shopXs = [958, 1038, 1118, 1198];
        for (const x of shopXs) {
          drawWindowGlow(x + 36, 400, 22, 10, 34, "255, 210, 120");
          drawWindowGlow(x + 36, 548, 22, 10, 34, "255, 210, 120");
        }
        const houseCenters = [
          [125, 748],
          [210, 750],
          [342, 748],
          [430, 750],
          [137, 902],
          [351, 900]
        ];
        for (const [hx, hy] of houseCenters) {
          drawWindowGlow(hx - 10, hy, 11, 9, 26, "255, 212, 118");
          drawWindowGlow(hx + 10, hy, 11, 9, 26, "255, 212, 118");
        }
        const streetLamps = [
          // North road
          [415, 256],
          [585, 256],
          [820, 256],
          [995, 256],
          [1220, 256],
          [1430, 256],
          // Central intersection & middle road
          [565, 434],
          [636, 412],
          [744, 412],
          [636, 518],
          [744, 518],
          [848, 434],
          // Shopping street promenade
          [988, 444],
          [1120, 444],
          [1252, 444],
          // South road
          [345, 610],
          [560, 610],
          [805, 610],
          [995, 610],
          // Park paths
          [662, 782],
          [818, 756],
          [742, 895],
          // Bridge & east road
          [1265, 712],
          [1365, 758],
          [1408, 385],
          [1408, 565],
          // Residential lane
          [165, 808],
          [268, 808],
          [392, 808]
        ];
        const lampRadius = isNight ? 58 : 34;
        for (const [lx, ly] of streetLamps) {
          const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, lampRadius);
          lg.addColorStop(0, `rgba(255, 240, 175, ${(0.56 * glowMult).toFixed(3)})`);
          lg.addColorStop(0.35, `rgba(255, 210, 115, ${(0.24 * glowMult).toFixed(3)})`);
          lg.addColorStop(1, "rgba(255, 195, 90, 0)");
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(lx, ly, lampRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255, 250, 215, ${(0.95 * glowMult).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        if (isNight) {
          for (const c of this.cars) {
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.angle);
            const cg = ctx.createLinearGradient(10, 0, 62, 0);
            cg.addColorStop(0, "rgba(255, 248, 200, 0.52)");
            cg.addColorStop(1, "rgba(255, 248, 200, 0)");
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
          if (this.trainX > -40 && this.trainX < WORLD_W + 60) {
            const hx = this.trainX + 66;
            const hy = 70;
            const tg = ctx.createLinearGradient(hx, hy, hx + 85, hy);
            tg.addColorStop(0, "rgba(255, 248, 200, 0.6)");
            tg.addColorStop(1, "rgba(255, 248, 200, 0)");
            ctx.fillStyle = tg;
            ctx.beginPath();
            ctx.moveTo(hx, hy - 6);
            ctx.lineTo(hx + 85, hy - 18);
            ctx.lineTo(hx + 85, hy + 18);
            ctx.lineTo(hx, hy + 6);
            ctx.closePath();
            ctx.fill();
          }
          for (const v of dispatches) {
            const flash = Math.sin(t * (v.arrived ? 7 : 18)) > 0;
            const rgb = v.unit === "police" ? flash ? "255, 70, 70" : "80, 165, 255" : "255, 75, 65";
            const bg = ctx.createRadialGradient(v.x, v.y - 10, 3, v.x, v.y - 10, 56);
            bg.addColorStop(0, `rgba(${rgb}, 0.72)`);
            bg.addColorStop(0.45, `rgba(${rgb}, 0.28)`);
            bg.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.arc(v.x, v.y - 10, 56, 0, Math.PI * 2);
            ctx.fill();
          }
          for (const inc of incidents) {
            if (inc.status === "resolved") continue;
            const vt = inc.scenario.visualType;
            if (vt === "fire_house" || vt === "forest_fire" || vt === "trash_fire" || vt === "grass_fire" || vt === "kitchen_oil_fire" || vt === "bbq_wildfire" || vt === "spark_pole" || vt === "fallen_wire" || vt === "spring_hanami_fire" || vt === "summer_stall_oil_fire" || vt === "summer_fireworks_hazard" || vt === "autumn_bonfire_hazard" || vt === "winter_heater_fire") {
              const flick = 48 + Math.sin(t * 15) * 8;
              const fg = ctx.createRadialGradient(inc.x, inc.y, 4, inc.x, inc.y, flick);
              fg.addColorStop(0, "rgba(255, 175, 75, 0.55)");
              fg.addColorStop(1, "rgba(255, 120, 40, 0)");
              ctx.fillStyle = fg;
              ctx.beginPath();
              ctx.arc(inc.x, inc.y, flick, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          if (!isRainy && this.season !== "winter") {
            for (const ff of this.fireflies) {
              const ang = t * ff.speed + ff.phase;
              const fx = ff.cx + Math.cos(ang) * ff.rx;
              const fy = ff.cy + Math.sin(ang * 1.4) * ff.ry;
              const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 3.4 + ff.phase * 2));
              const fg = ctx.createRadialGradient(fx, fy, 0.5, fx, fy, 9);
              fg.addColorStop(0, `rgba(235, 255, 160, ${(0.95 * tw).toFixed(3)})`);
              fg.addColorStop(1, "rgba(190, 242, 100, 0)");
              ctx.fillStyle = fg;
              ctx.beginPath();
              ctx.arc(fx, fy, 9, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        if (this.season === "summer" && this.lanternSpots.length > 0) {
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
              lRadius * pulse
            );
            const rgb = lp.color === "#fde047" ? "255, 224, 120" : "255, 130, 82";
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
    drawRainStreaks(ctx) {
      const isNight = this.timeOfDay === "night";
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineWidth = 1.4;
      for (const r of this.rainStreaks) {
        ctx.strokeStyle = isNight ? `rgba(186, 224, 255, ${(r.alpha * 0.85).toFixed(3)})` : `rgba(224, 242, 254, ${r.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.len * 0.24, r.y + r.len);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawSeasonParticles(ctx) {
      if (this.seasonParticles.length === 0) return;
      ctx.save();
      if (this.season === "spring") {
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
      } else if (this.season === "autumn") {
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
      } else if (this.season === "winter") {
        const count = this.weather === "rainy" ? this.seasonParticles.length : Math.round(this.seasonParticles.length * 0.62);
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
    drawParticles(ctx) {
      if (this.sparkles.length === 0) return;
      ctx.save();
      for (const s of this.sparkles) {
        const p = Math.min(1, s.life / s.maxLife);
        const alpha = s.kind === "steam" || s.kind === "dust" ? Math.sin(p * Math.PI) * 0.58 : Math.max(0, 1 - p);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(s.x, s.y);
        switch (s.kind) {
          case "confetti": {
            ctx.rotate(s.rot);
            const flutter = Math.cos(this.time * 12 + s.rot);
            ctx.fillStyle = s.color;
            ctx.fillRect(-s.size * 0.65, -s.size * 0.32 * flutter, s.size * 1.3, s.size * 0.65);
            break;
          }
          case "star":
            ctx.rotate(s.rot);
            this.drawMiniStar(ctx, 0, 0, s.size, s.color);
            break;
          case "heart":
            this.drawMiniHeart(ctx, 0, 0, s.size * 0.65, s.color);
            break;
          case "plus": {
            const r = s.size * 0.7;
            ctx.fillStyle = s.color;
            ctx.fillRect(-r, -r * 0.35, r * 2, r * 0.7);
            ctx.fillRect(-r * 0.35, -r, r * 0.7, r * 2);
            break;
          }
          case "water":
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, s.size * 0.65, s.size * 0.95, 0, 0, Math.PI * 2);
            ctx.fill();
            break;
          case "steam":
          case "dust": {
            const grow = s.size * (0.7 + p * 0.9);
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(0, 0, grow, 0, Math.PI * 2);
            ctx.fill();
            break;
          }
          case "leaf":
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
    drawMiniStar(ctx, x, y, r, color) {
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
    drawMiniHeart(ctx, x, y, s, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y + s);
      ctx.bezierCurveTo(x - s * 1.5, y - s * 0.2, x - s * 0.8, y - s * 1.3, x, y - s * 0.45);
      ctx.bezierCurveTo(x + s * 0.8, y - s * 1.3, x + s * 1.5, y - s * 0.2, x, y + s);
      ctx.closePath();
      ctx.fill();
    }
    drawDecoyVignette(ctx, decoy, isFocused, zoomRatio) {
      const { x, y } = decoy;
      const t = this.time;
      ctx.save();
      if (isFocused) {
        ctx.strokeStyle = "rgba(22, 163, 74, 0.85)";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(x, y, 32 + Math.sin(t * 5) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      this.drawVisualCue(ctx, decoy.scene.visualType, x, y, false, zoomRatio);
      if (decoy.checked) {
        if (zoomRatio >= 1.2) {
          const label = "\u2713 \u3042\u3093\u3057\u3093";
          ctx.font = 'bold 11px "VarelaRound", "IPAPGothic", sans-serif';
          const tw = ctx.measureText(label).width;
          const pw = tw + 14;
          const ph = 20;
          this.roundRect(ctx, x - pw / 2, y + 18, pw, ph, 10);
          ctx.fillStyle = "rgba(236, 253, 245, 0.94)";
          ctx.fill();
          ctx.strokeStyle = "#16a34a";
          ctx.lineWidth = 1.8;
          ctx.stroke();
          ctx.fillStyle = "#166534";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, x, y + 28);
        }
      } else if (zoomRatio >= 1.45 && !isFocused) {
        const label = "\u{1F50D} \u8ABF\u3079\u308B";
        ctx.font = 'bold 12px "VarelaRound", "IPAPGothic", sans-serif';
        const tw = ctx.measureText(label).width;
        const pw = tw + 16;
        const ph = 22;
        this.roundRect(ctx, x - pw / 2, y + 18, pw, ph, 11);
        ctx.fillStyle = "rgba(255, 251, 235, 0.96)";
        ctx.fill();
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#78350f";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x, y + 29);
      }
      ctx.restore();
    }
    drawIncidentVignette(ctx, inc, isFocused, zoomRatio) {
      const { x, y } = inc;
      const t = this.time;
      ctx.save();
      if (isFocused) {
        ctx.strokeStyle = "rgba(245, 158, 11, 0.85)";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(x, y, 32 + Math.sin(t * 5) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      const showAlert = !inc.scenario.subtle || zoomRatio >= 1.35 || isFocused;
      this.drawVisualCue(ctx, inc.scenario.visualType, x, y, showAlert, zoomRatio);
      if (zoomRatio >= 1.45 && inc.status === "active") {
        const label = "\u{1F50D} \u8ABF\u3079\u308B";
        ctx.font = 'bold 12px "VarelaRound", "IPAPGothic", sans-serif';
        const tw = ctx.measureText(label).width;
        const pw = tw + 16;
        const ph = 22;
        this.roundRect(ctx, x - pw / 2, y + 18, pw, ph, 11);
        ctx.fillStyle = "rgba(255, 251, 235, 0.96)";
        ctx.fill();
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#78350f";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x, y + 29);
      }
      ctx.restore();
    }
    drawVisualCue(ctx, vt, x, y, showAlert, zoomRatio) {
      const t = this.time;
      const alert = (dx, dy, char, bg) => {
        if (showAlert) this.drawSmallAlertIcon(ctx, x + dx, y + dy, char, bg);
      };
      void zoomRatio;
      switch (vt) {
        case "smoke_house":
        case "smoke_shop":
        case "smoke_school":
          this.drawSmokePlume(ctx, x, y, "#8f98a1", 5, false);
          break;
        case "exhaust_smoke":
          this.drawSmokePlume(ctx, x, y, "#374151", 5, true);
          if (Math.floor(t * 7) % 3 === 0) {
            this.drawSparks(ctx, x + 2, y - 2);
          }
          alert(14, -18, "!", "#ea580c");
          break;
        case "lab_smoke":
          this.drawSmokePlume(ctx, x, y, "#d4c94e", 5, false);
          ctx.strokeStyle = `rgba(234, 88, 12, ${0.35 + Math.sin(t * 9) * 0.25})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x, y - 4, 14 + t * 14 % 10, 0, Math.PI * 2);
          ctx.stroke();
          alert(14, -18, "!", "#ea580c");
          break;
        case "kitchen_oil_fire":
          this.drawFlames(ctx, x, y, 1.15);
          this.drawSmokePlume(ctx, x, y - 12, "#374151", 5, true);
          alert(15, -20, "!", "#dc2626");
          break;
        case "bbq_wildfire":
          ctx.fillStyle = "#475569";
          ctx.fillRect(x - 12, y - 2, 12, 8);
          this.drawFlames(ctx, x - 4, y - 2, 0.85);
          this.drawFlames(ctx, x + 10, y + 2, 1);
          this.drawSmokePlume(ctx, x + 4, y - 10, "#4b5563", 5, true);
          alert(16, -20, "!", "#dc2626");
          break;
        case "smoldering_leaves":
          ctx.fillStyle = "#9a5b2c";
          ctx.beginPath();
          ctx.ellipse(x, y + 4, 15, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(239, 68, 68, ${0.45 + Math.sin(t * 7) * 0.3})`;
          ctx.beginPath();
          ctx.arc(x, y + 2, 4.5, 0, Math.PI * 2);
          ctx.fill();
          this.drawSmokePlume(ctx, x, y, "#9ca3af", 3, false);
          alert(13, -16, "!", "#ea580c");
          break;
        case "fire_house":
        case "forest_fire":
        case "trash_fire":
        case "grass_fire":
          this.drawFlames(ctx, x, y, vt === "forest_fire" ? 1.3 : 1);
          this.drawSmokePlume(ctx, x, y - 10, "#4b5563", 5, true);
          break;
        case "spark_pole":
          this.drawSmokePlume(ctx, x, y - 6, "#717b85", 3, false);
          this.drawSparks(ctx, x, y);
          break;
        case "collapsed_person":
        case "playground_fall":
        case "choking_person":
        case "mountain_injury":
          ctx.fillStyle = "rgba(239, 68, 68, 0.22)";
          ctx.beginPath();
          ctx.arc(x, y, 16 + Math.sin(t * 4) * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(vt === "choking_person" ? 0 : Math.PI * 0.45);
          this.drawTinyPerson(ctx, 0, 0, "#e67e22", 0);
          ctx.restore();
          alert(12, -16, "!", "#e53e3e");
          break;
        case "bench_slump":
          ctx.fillStyle = "#9a643b";
          ctx.fillRect(x - 16, y + 1, 32, 8);
          ctx.save();
          ctx.translate(x, y - 2);
          ctx.rotate(0.55);
          this.drawTinyPerson(ctx, 0, 0, "#64748b", 0);
          ctx.restore();
          ctx.fillStyle = "rgba(147, 197, 253, 0.35)";
          ctx.beginPath();
          ctx.arc(x + 2, y - 4, 11 + Math.sin(t * 3.5) * 2, 0, Math.PI * 2);
          ctx.fill();
          alert(14, -18, "!", "#e53e3e");
          break;
        case "allergy_reaction":
          ctx.fillStyle = "rgba(239, 68, 68, 0.2)";
          ctx.beginPath();
          ctx.arc(x, y, 15 + Math.sin(t * 5) * 2.5, 0, Math.PI * 2);
          ctx.fill();
          this.drawTinyPerson(ctx, x - 3, y + 2, "#f97316", Math.sin(t * 10) * 0.8);
          this.drawTinyPerson(ctx, x + 10, y + 1, "#3b82f6", 0);
          alert(12, -18, "!", "#e53e3e");
          break;
        case "ladder_fall":
          ctx.strokeStyle = "#64748b";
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
          this.drawTinyPerson(ctx, 0, 0, "#10b981", 0);
          ctx.restore();
          alert(12, -18, "!", "#e53e3e");
          break;
        case "bleeding_glass":
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(x - 13, y + 4, 5, 3);
          ctx.fillRect(x - 6, y + 7, 4, 3);
          ctx.fillStyle = "rgba(220, 38, 38, 0.55)";
          ctx.beginPath();
          ctx.ellipse(x + 3, y + 6, 7, 4, 0, 0, Math.PI * 2);
          ctx.fill();
          this.drawTinyPerson(ctx, x + 6, y - 1, "#f59e0b", 0);
          alert(14, -18, "!", "#e53e3e");
          break;
        case "bike_crash":
          ctx.strokeStyle = "#334155";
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
          this.drawTinyPerson(ctx, 0, 0, "#3b82f6", 0);
          ctx.restore();
          alert(0, -18, "!", "#e53e3e");
          break;
        case "car_crash":
        case "car_wall_crash":
        case "car_bike_crash":
          this.drawMiniCar(ctx, x - 11, y, 0.32, "#e56b55");
          if (vt === "car_crash") {
            this.drawMiniCar(ctx, x + 12, y + 2, -2.75, "#4d96d6");
          } else if (vt === "car_bike_crash") {
            ctx.strokeStyle = "#1e293b";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(x + 14, y + 4, 5, 0, Math.PI * 2);
            ctx.stroke();
            this.drawTinyPerson(ctx, x + 18, y - 3, "#f59e0b", 0);
          } else {
            this.drawSmokePlume(ctx, x + 2, y - 4, "#94a3b8", 3, false);
          }
          if (Math.floor(t * 4) % 2 === 0) {
            ctx.fillStyle = "#fbbf24";
            ctx.beginPath();
            ctx.arc(x - 18, y - 6, 3.5, 0, Math.PI * 2);
            ctx.arc(x + 18, y - 6, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
          break;
        case "crossing_stuck":
          ctx.fillStyle = "#facc15";
          ctx.fillRect(x - 22, y - 14, 44, 4);
          ctx.fillStyle = "#1e293b";
          for (let sx = -18; sx <= 16; sx += 10) {
            ctx.fillRect(x + sx, y - 14, 5, 4);
          }
          this.drawMiniCar(ctx, x, y + 2, 0.15, "#e56b55");
          ctx.fillStyle = Math.floor(t * 5) % 2 === 0 ? "#ef4444" : "#7f1d1d";
          ctx.beginPath();
          ctx.arc(x - 20, y - 18, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = Math.floor(t * 5) % 2 === 1 ? "#ef4444" : "#7f1d1d";
          ctx.beginPath();
          ctx.arc(x + 20, y - 18, 4, 0, Math.PI * 2);
          ctx.fill();
          alert(0, -24, "!", "#dc2626");
          break;
        case "mirror_broken":
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x - 10, y + 10);
          ctx.lineTo(x - 6, y);
          ctx.lineTo(x + 12, y - 4);
          ctx.stroke();
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.arc(x + 13, y - 4, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#e0f2fe";
          ctx.beginPath();
          ctx.arc(x + 13, y - 4, 4.5, 0, Math.PI * 2);
          ctx.fill();
          alert(12, -18, "!", "#d97706");
          break;
        case "oil_slick":
          ctx.fillStyle = "rgba(30, 41, 59, 0.72)";
          ctx.beginPath();
          ctx.ellipse(x, y + 2, 22, 11, 0.18, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(168, 85, 247, 0.65)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(x - 3, y + 1, 13, 6, 0.18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
          ctx.beginPath();
          ctx.ellipse(x + 4, y + 3, 8, 4, -0.1, 0, Math.PI * 2);
          ctx.stroke();
          alert(14, -16, "!", "#ea580c");
          break;
        case "cargo_spill":
          this.drawMiniCar(ctx, x - 16, y, 0, "#94a3b8");
          ctx.fillStyle = "#c88c4b";
          ctx.fillRect(x + 2, y - 8, 12, 10);
          ctx.fillRect(x + 11, y + 1, 12, 10);
          ctx.fillRect(x - 2, y + 4, 11, 9);
          alert(8, -18, "!", "#d97706");
          break;
        case "intruder":
        case "car_peering":
        case "shoplifting":
        case "bike_theft":
        case "bag_theft":
        case "vandalism":
        case "dangerous_jaywalk": {
          const jiggle = Math.sin(t * 7) * 3.5;
          if (vt === "car_peering") {
            this.drawMiniCar(ctx, x - 6, y + 5, 0, "#64748b");
          }
          this.drawTinyPerson(ctx, x + jiggle, y - 2, "#334155", 0);
          ctx.strokeStyle = "rgba(59, 130, 246, 0.55)";
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(x, y, 17, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          alert(12, -18, "?", "#2563eb");
          break;
        }
        case "stranger_lure": {
          this.drawMiniCar(ctx, x - 16, y + 4, 0, "#475569");
          this.drawTinyPerson(ctx, x + 2, y, "#334155", 0);
          ctx.save();
          ctx.translate(x + 13, y + 2);
          ctx.scale(0.82, 0.82);
          this.drawTinyPerson(ctx, 0, 0, "#f472b6", Math.sin(t * 7) * 1.2);
          ctx.restore();
          alert(14, -18, "?", "#2563eb");
          break;
        }
        case "fence_peering": {
          this.drawTinyPerson(ctx, x, y, "#334155", 0);
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(x + 3, y - 5, 6, 4);
          if (Math.floor(t * 3) % 4 === 0) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
            ctx.beginPath();
            ctx.arc(x + 10, y - 4, 5, 0, Math.PI * 2);
            ctx.fill();
          }
          alert(14, -18, "?", "#2563eb");
          break;
        }
        case "store_argument": {
          const shake = Math.sin(t * 14) * 2.5;
          this.drawTinyPerson(ctx, x - 8 + shake, y, "#ef4444", 0);
          this.drawTinyPerson(ctx, x + 8 - shake, y, "#334155", 0);
          ctx.fillStyle = "#c88c4b";
          ctx.fillRect(x - 3, y + 6, 7, 6);
          alert(0, -18, "!", "#2563eb");
          break;
        }
        case "porch_theft": {
          const sneak = Math.sin(t * 5) * 4;
          this.drawTinyPerson(ctx, x + sneak, y, "#334155", 0);
          ctx.fillStyle = "#c88c4b";
          ctx.fillRect(x + sneak + 3, y - 3, 9, 8);
          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 1;
          ctx.strokeRect(x + sneak + 3, y - 3, 9, 8);
          alert(14, -18, "?", "#2563eb");
          break;
        }
        case "drowning":
        case "river_stranded":
        case "river_flood": {
          const ring = t * 1.6 % 1;
          ctx.strokeStyle = `rgba(255, 255, 255, ${1 - ring})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(x, y, 8 + ring * 20, 0, Math.PI * 2);
          ctx.stroke();
          if (vt !== "river_flood") {
            this.drawTinyPerson(ctx, x, y + Math.sin(t * 8) * 2.5, "#ef4444", 0);
          } else {
            ctx.fillStyle = "rgba(139, 98, 56, 0.55)";
            ctx.beginPath();
            ctx.ellipse(x, y, 36, 18, -0.35, 0, Math.PI * 2);
            ctx.fill();
          }
          alert(14, -18, "!", "#0284c7");
          break;
        }
        case "landslide":
          ctx.fillStyle = "#9c6b3b";
          ctx.beginPath();
          ctx.moveTo(x - 10, y - 18);
          ctx.lineTo(x + 22, y + 14);
          ctx.lineTo(x - 18, y + 16);
          ctx.closePath();
          ctx.fill();
          alert(0, -22, "!", "#b45309");
          break;
        case "fallen_tree":
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(0.4);
          ctx.fillStyle = "#7c4d2b";
          ctx.fillRect(-20, -3, 28, 7);
          ctx.fillStyle = "#4e8a4d";
          ctx.beginPath();
          ctx.arc(14, 0, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          alert(0, -20, "!", "#d97706");
          break;
        case "fallen_wire":
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(x - 16, y - 18);
          ctx.quadraticCurveTo(x, y + 10, x + 16, y + 4);
          ctx.stroke();
          this.drawSparks(ctx, x + 12, y + 4);
          break;
        case "road_flood":
          ctx.fillStyle = "rgba(56, 148, 204, 0.65)";
          ctx.beginPath();
          ctx.ellipse(x, y + 2, 34, 18, 0, 0, Math.PI * 2);
          ctx.fill();
          this.drawMiniCar(ctx, x, y, 0.1, "#e56b55");
          alert(0, -20, "!", "#0284c7");
          break;
        case "leaning_wall":
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(0.32);
          ctx.fillStyle = "#94a3b8";
          ctx.fillRect(-16, -8, 32, 14);
          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-2, -8);
          ctx.lineTo(3, 0);
          ctx.lineTo(-1, 6);
          ctx.stroke();
          ctx.restore();
          alert(12, -18, "!", "#d97706");
          break;
        case "sinkhole_road":
          ctx.fillStyle = "#334155";
          ctx.beginPath();
          ctx.ellipse(x, y + 2, 14, 9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#0f172a";
          ctx.beginPath();
          ctx.ellipse(x, y + 3, 9, 5.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#475569";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x - 16, y - 4);
          ctx.lineTo(x - 9, y);
          ctx.moveTo(x + 10, y + 4);
          ctx.lineTo(x + 17, y + 8);
          ctx.stroke();
          alert(14, -16, "!", "#d97706");
          break;
        case "manhole_open": {
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.ellipse(x - 4, y + 2, 9, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#64748b";
          ctx.beginPath();
          ctx.ellipse(x + 13, y + 5, 8, 5, 0.2, 0, Math.PI * 2);
          ctx.fill();
          const p = t * 2.2 % 1;
          ctx.strokeStyle = `rgba(56, 189, 248, ${1 - p})`;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(x - 4, y + 1, 5 + p * 14, 0, Math.PI * 2);
          ctx.stroke();
          alert(12, -18, "!", "#0284c7");
          break;
        }
        case "loose_sign": {
          const sway = Math.sin(t * 7) * 0.24;
          ctx.save();
          ctx.translate(x, y - 10);
          ctx.rotate(0.35 + sway);
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(-14, 0, 28, 12);
          ctx.strokeStyle = "#92400e";
          ctx.lineWidth = 2;
          ctx.strokeRect(-14, 0, 28, 12);
          ctx.restore();
          alert(14, -18, "!", "#d97706");
          break;
        }
        case "broken_railing":
          ctx.fillStyle = "#c85a3b";
          ctx.fillRect(x - 20, y - 3, 12, 4);
          ctx.fillRect(x + 8, y - 3, 12, 4);
          ctx.save();
          ctx.translate(x - 5, y + 2);
          ctx.rotate(0.55);
          ctx.fillStyle = "#9a3412";
          ctx.fillRect(0, 0, 12, 3.5);
          ctx.restore();
          alert(12, -16, "!", "#d97706");
          break;
        case "signal_out":
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(x - 12, y - 12, 24, 12);
          alert(0, -22, "!", "#dc2626");
          break;
        case "gas_leak":
          this.drawSmokePlume(ctx, x, y, "#c7e35b", 4, false);
          alert(14, -16, "!", "#ca8a04");
          break;
        case "lost_child":
          this.drawTinyPerson(ctx, x, y, "#f472b6", Math.abs(Math.sin(t * 5)) * -2);
          alert(10, -16, "?", "#db2777");
          break;
        case "lost_child_station": {
          const lookX = Math.sin(t * 3.8) * 3;
          ctx.save();
          ctx.translate(x + lookX, y + 1);
          ctx.scale(0.84, 0.84);
          ctx.fillStyle = "#facc15";
          ctx.fillRect(-5.5, -2, 4, 6);
          this.drawTinyPerson(ctx, 0, 0, "#fb7185", Math.abs(Math.sin(t * 6)) * -1.8);
          if (Math.floor(t * 5) % 2 === 0) {
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          alert(12, -16, "?", "#db2777");
          break;
        }
        case "wandering_elderly": {
          const swayX = Math.sin(t * 2.1) * 6;
          const wobble = Math.sin(t * 4.2) * 1.1;
          this.drawTinyPerson(ctx, x + swayX, y, "#93c5fd", wobble);
          ctx.fillStyle = "#e2e8f0";
          ctx.beginPath();
          ctx.arc(x + swayX, y - 6.3 + wobble, 3.4, Math.PI, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#92400e";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(x + swayX + 5, y - 1 + wobble);
          ctx.lineTo(x + swayX + 7, y + 6);
          ctx.stroke();
          alert(13, -17, "?", "#d97706");
          break;
        }
        case "suspicious_follow": {
          const step = Math.sin(t * 2.6) * 7;
          ctx.save();
          ctx.translate(x + 9 + step, y + 1);
          ctx.scale(0.82, 0.82);
          this.drawTinyPerson(ctx, 0, 0, "#f59e0b", Math.abs(Math.sin(t * 8)) * -1.6);
          ctx.restore();
          this.drawTinyPerson(ctx, x - 9 + step, y, "#334155", Math.sin(t * 6) * 0.8);
          ctx.strokeStyle = "rgba(59, 130, 246, 0.5)";
          ctx.lineWidth = 1.8;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(x + step * 0.5, y, 18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          alert(14, -18, "?", "#2563eb");
          break;
        }
        case "suspicious_box":
          ctx.fillStyle = "#a16207";
          ctx.fillRect(x - 9, y - 7, 18, 14);
          ctx.strokeStyle = "#fef08a";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x - 9, y - 7, 18, 14);
          this.drawSmokePlume(ctx, x, y - 6, "#cbd5e1", 2, false);
          alert(12, -16, "?", "#2563eb");
          break;
        case "reckless_car": {
          const swerveX = Math.sin(t * 5) * 14;
          const swerveAng = Math.cos(t * 5) * 0.45;
          this.drawMiniCar(ctx, x + swerveX, y, swerveAng, "#dc2626");
          alert(swerveX, -18, "!", "#dc2626");
          break;
        }
        // --- Everyday / safe confusing scenes (紛らわしい日常の風景) ---
        case "safe_chimney_smoke":
          ctx.fillStyle = "#b45309";
          ctx.fillRect(x - 5, y - 4, 10, 10);
          this.drawSmokePlume(ctx, x, y - 5, "#f8fafc", 3, false);
          break;
        case "safe_shop_steam":
          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(x - 10, y, 20, 8);
          this.drawSmokePlume(ctx, x, y - 2, "#ffffff", 4, false);
          break;
        case "safe_roadwork":
          for (const cx of [x - 14, x + 14]) {
            ctx.fillStyle = "#f97316";
            ctx.beginPath();
            ctx.moveTo(cx, y - 6);
            ctx.lineTo(cx - 5, y + 6);
            ctx.lineTo(cx + 5, y + 6);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(cx - 3, y - 1, 6, 2);
          }
          ctx.fillStyle = "#facc15";
          ctx.fillRect(x - 6, y - 12, 12, 8);
          this.drawTinyPerson(ctx, x, y + 2, "#0284c7", Math.sin(t * 4) * 0.6);
          ctx.fillStyle = "#facc15";
          ctx.beginPath();
          ctx.arc(x, y - 5, 4, Math.PI, Math.PI * 2);
          ctx.fill();
          break;
        case "safe_bbq_smoke":
          ctx.fillStyle = "#475569";
          ctx.fillRect(x - 6, y - 1, 12, 7);
          this.drawSmokePlume(ctx, x, y - 3, "#f1f5f9", 3, false);
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(x + 9, y + 1, 6, 6);
          this.drawTinyPerson(ctx, x - 14, y + 2, "#f59e0b", 0);
          this.drawTinyPerson(ctx, x + 18, y + 3, "#22c55e", Math.sin(t * 4) * 0.6);
          break;
        case "safe_tag_play": {
          const a1 = t * 2.4;
          const a2 = a1 + 1.8;
          this.drawTinyPerson(ctx, x + Math.cos(a1) * 12, y + Math.sin(a1) * 7, "#f59e0b", Math.abs(Math.sin(t * 9)) * -2);
          this.drawTinyPerson(ctx, x + Math.cos(a2) * 12, y + Math.sin(a2) * 7, "#38bdf8", Math.abs(Math.cos(t * 9)) * -2);
          break;
        }
        case "safe_delivery":
          this.drawMiniCar(ctx, x - 14, y + 4, 0, "#f8fafc");
          this.drawTinyPerson(ctx, x + 6, y + 1, "#2563eb", 0);
          ctx.fillStyle = "#d97706";
          ctx.fillRect(x + 9, y - 2, 7, 6);
          break;
        case "safe_cleaning":
          this.drawTinyPerson(ctx, x - 8, y, "#10b981", Math.sin(t * 5) * 0.7);
          this.drawTinyPerson(ctx, x + 8, y + 2, "#f59e0b", Math.cos(t * 5) * 0.7);
          ctx.strokeStyle = "#92400e";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(x - 4, y - 2);
          ctx.lineTo(x + 1, y + 8);
          ctx.stroke();
          break;
        case "safe_bench_rest":
          ctx.fillStyle = "#9a643b";
          ctx.fillRect(x - 15, y + 1, 30, 8);
          this.drawTinyPerson(ctx, x, y - 2, "#8b5cf6", 0);
          ctx.fillStyle = "#fef9c3";
          ctx.fillRect(x + 2, y - 3, 6, 5);
          break;
        case "safe_station_staff":
          this.drawTinyPerson(ctx, x, y, "#1e3a8a", 0);
          ctx.fillStyle = "#1e3a8a";
          ctx.fillRect(x - 4, y - 9, 8, 2.5);
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(x + 4, y - 2, 5, 6);
          break;
        case "safe_elderly_walk": {
          const walkX = Math.sin(t * 1.4) * 8;
          const bob = Math.abs(Math.sin(t * 5.2)) * -1.2;
          this.drawTinyPerson(ctx, x + walkX, y, "#10b981", bob);
          ctx.fillStyle = "#fde68a";
          ctx.beginPath();
          ctx.ellipse(x + walkX, y - 8 + bob, 5.5, 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(x + walkX + 4, y - 1 + bob, 4.5, 5.5);
          break;
        }
        case "safe_parent_child": {
          this.drawTinyPerson(ctx, x - 6, y, "#ec4899", Math.sin(t * 3.5) * 0.5);
          ctx.save();
          ctx.translate(x + 6, y + 2);
          ctx.scale(0.82, 0.82);
          this.drawTinyPerson(ctx, 0, 0, "#38bdf8", Math.abs(Math.sin(t * 5)) * -1.2);
          ctx.restore();
          ctx.strokeStyle = "#f8d5b8";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(x - 2, y);
          ctx.lineTo(x + 3, y + 1);
          ctx.stroke();
          break;
        }
        case "safe_street_performer": {
          this.drawTinyPerson(ctx, x, y, "#f97316", Math.sin(t * 5) * 1.1);
          const balloons = [
            [-5, -16, "#ef4444"],
            [2, -19, "#facc15"],
            [7, -15, "#38bdf8"]
          ];
          for (const [bx, by, bc] of balloons) {
            const sway = Math.sin(t * 3.5 + bx) * 1.5;
            ctx.strokeStyle = "rgba(100, 116, 139, 0.6)";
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
          this.drawTinyPerson(ctx, 0, 0, "#22c55e", Math.abs(Math.sin(t * 7)) * -1.5);
          ctx.restore();
          ctx.save();
          ctx.translate(x + 13, y + 4);
          ctx.scale(0.82, 0.82);
          this.drawTinyPerson(ctx, 0, 0, "#a855f7", Math.abs(Math.cos(t * 7)) * -1.5);
          ctx.restore();
          break;
        }
        case "unlit_bike": {
          const swerveX = Math.sin(t * 6) * 14;
          const swerveY = Math.cos(t * 6) * 4;
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(x + swerveX - 7, y + swerveY + 3, 5, 0, Math.PI * 2);
          ctx.arc(x + swerveX + 7, y + swerveY + 3, 5, 0, Math.PI * 2);
          ctx.moveTo(x + swerveX - 7, y + swerveY + 3);
          ctx.lineTo(x + swerveX + 7, y + swerveY + 3);
          ctx.stroke();
          this.drawTinyPerson(ctx, x + swerveX, y + swerveY - 2, "#334155", 0);
          alert(swerveX + 10, -18, "!", "#dc2626");
          break;
        }
        case "rain_slip_bike": {
          ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
          ctx.beginPath();
          ctx.ellipse(x, y + 5, 22, 10, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#334155";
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
          this.drawTinyPerson(ctx, 0, 0, "#0284c7", 0);
          ctx.restore();
          alert(0, -18, "!", "#e53e3e");
          break;
        }
        case "dark_prowler": {
          const sneak = Math.sin(t * 3.5) * 4;
          const beamAng = -0.8 + Math.sin(t * 2.8) * 0.45;
          ctx.save();
          ctx.translate(x + sneak, y - 3);
          ctx.rotate(beamAng);
          const bg = ctx.createLinearGradient(0, 0, 26, 0);
          bg.addColorStop(0, "rgba(254, 240, 138, 0.75)");
          bg.addColorStop(1, "rgba(254, 240, 138, 0)");
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(26, -7);
          ctx.lineTo(26, 7);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          this.drawTinyPerson(ctx, x + sneak, y, "#1e293b", 0);
          alert(13, -18, "?", "#2563eb");
          break;
        }
        case "rain_river_swell": {
          ctx.fillStyle = "rgba(139, 98, 56, 0.58)";
          ctx.beginPath();
          ctx.ellipse(x + 4, y + 4, 26, 13, -0.35, 0, Math.PI * 2);
          ctx.fill();
          const ring = t * 1.9 % 1;
          ctx.strokeStyle = `rgba(224, 242, 254, ${1 - ring})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(x + 8, y + 4, 4 + ring * 14, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(x + 12, y + 2 + Math.sin(t * 6) * 2, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.translate(x - 10, y - 1);
          ctx.scale(0.84, 0.84);
          this.drawTinyPerson(ctx, 0, 0, "#facc15", Math.sin(t * 7) * 1.2);
          ctx.restore();
          alert(14, -18, "!", "#0284c7");
          break;
        }
        case "evening_lost_child": {
          const lookX = Math.sin(t * 3.6) * 3;
          ctx.save();
          ctx.translate(x + lookX, y + 1);
          ctx.scale(0.84, 0.84);
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(-5.5, -2, 4, 6);
          this.drawTinyPerson(ctx, 0, 0, "#f472b6", Math.abs(Math.sin(t * 6)) * -1.6);
          if (Math.floor(t * 5) % 2 === 0) {
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          alert(12, -16, "?", "#db2777");
          break;
        }
        case "night_streetlamp_out": {
          ctx.fillStyle = "#475569";
          ctx.fillRect(x - 14, y - 18, 3, 20);
          if (Math.floor(t * 9) % 5 === 0) {
            ctx.fillStyle = "rgba(254, 240, 138, 0.85)";
            ctx.beginPath();
            ctx.arc(x - 12.5, y - 18, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.save();
          ctx.translate(x + 4, y + 4);
          ctx.rotate(0.28);
          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(-16, -2.5, 32, 5);
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 1.2;
          ctx.strokeRect(-16, -2.5, 32, 5);
          ctx.restore();
          alert(12, -18, "!", "#d97706");
          break;
        }
        case "safe_rain_umbrella": {
          const stroll = Math.sin(t * 1.5) * 6;
          this.drawTinyPerson(ctx, x - 7 + stroll, y, "#ec4899", Math.sin(t * 5) * 0.7, "#f43f5e");
          ctx.save();
          ctx.translate(x + 8 + stroll, y + 2);
          ctx.scale(0.84, 0.84);
          this.drawTinyPerson(ctx, 0, 0, "#38bdf8", Math.cos(t * 5) * 0.7, "#facc15");
          ctx.restore();
          break;
        }
        case "safe_night_patrol": {
          const walk = Math.sin(t * 1.3) * 7;
          ctx.save();
          ctx.translate(x + walk + 6, y - 2);
          const fg = ctx.createLinearGradient(0, 0, 22, 0);
          fg.addColorStop(0, "rgba(254, 249, 195, 0.65)");
          fg.addColorStop(1, "rgba(254, 249, 195, 0)");
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(22, -6);
          ctx.lineTo(22, 6);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          this.drawTinyPerson(ctx, x - 7 + walk, y, "#facc15", Math.sin(t * 4.5) * 0.6);
          this.drawTinyPerson(ctx, x + 6 + walk, y + 1, "#a3e635", Math.cos(t * 4.5) * 0.6);
          break;
        }
        case "safe_morning_walk": {
          const stretch = Math.abs(Math.sin(t * 3.8)) * -2.2;
          const pts = [
            [-12, 2, "#f97316"],
            [0, -4, "#10b981"],
            [12, 2, "#3b82f6"]
          ];
          for (const [dx, dy, shirt] of pts) {
            this.drawTinyPerson(ctx, x + dx, y + dy, shirt, stretch);
          }
          break;
        }
        case "safe_evening_home": {
          const march = Math.sin(t * 1.4) * 7;
          this.drawTinyPerson(ctx, x - 11 + march, y, "#eab308", Math.sin(t * 5) * 0.6);
          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(x - 7 + march, y + 1);
          ctx.lineTo(x - 5 + march, y - 10);
          ctx.stroke();
          ctx.fillStyle = "#facc15";
          ctx.fillRect(x - 5 + march, y - 10, 6, 4.5);
          ctx.save();
          ctx.translate(x + 2 + march, y + 2);
          ctx.scale(0.84, 0.84);
          this.drawTinyPerson(ctx, 0, 0, "#38bdf8", Math.cos(t * 5) * 0.8);
          ctx.restore();
          ctx.save();
          ctx.translate(x + 13 + march, y + 2);
          ctx.scale(0.84, 0.84);
          this.drawTinyPerson(ctx, 0, 0, "#fb7185", Math.sin(t * 5) * 0.8);
          ctx.restore();
          break;
        }
        // ===================== Seasonal Incident Vignettes =====================
        case "spring_hanami_fire": {
          ctx.fillStyle = "#60a5fa";
          ctx.fillRect(x - 16, y + 1, 20, 11);
          this.drawSmokePlume(ctx, x + 5, y - 4, "#52525b", 6, true);
          this.drawFlames(ctx, x + 6, y + 2, 0.92);
          this.drawFlames(ctx, x + 14, y + 5, 0.65);
          alert(14, -20, "!", "#dc2626");
          break;
        }
        case "spring_bee_sting": {
          ctx.save();
          ctx.translate(x - 2, y + 2);
          ctx.rotate(1.3);
          this.drawTinyPerson(ctx, 0, 0, "#f472b6", 0);
          ctx.restore();
          const bx = x + 6 + Math.cos(t * 10) * 8;
          const by = y - 10 + Math.sin(t * 13) * 4;
          ctx.fillStyle = "#facc15";
          ctx.beginPath();
          ctx.ellipse(bx, by, 3.2, 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(bx - 1, by - 2, 1.5, 4);
          alert(13, -18, "!", "#e53e3e");
          break;
        }
        case "spring_new_student_lost": {
          const sway = Math.sin(t * 3.5) * 2.5;
          ctx.save();
          ctx.translate(x + sway, y + 2);
          ctx.scale(0.84, 0.84);
          ctx.fillStyle = "#facc15";
          ctx.fillRect(-5.5, -2, 4.5, 6.5);
          this.drawTinyPerson(ctx, 0, 0, "#38bdf8", Math.abs(Math.sin(t * 6)) * -1.4);
          if (Math.floor(t * 5) % 2 === 0) {
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          alert(12, -16, "?", "#2563eb");
          break;
        }
        case "summer_stall_oil_fire": {
          ctx.fillStyle = "#fef3c7";
          ctx.fillRect(x - 14, y - 1, 28, 11);
          for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i % 2 === 0 ? "#ef4444" : "#ffffff";
            ctx.fillRect(x - 15 + i * 7.5, y - 9, 7.5, 8);
          }
          this.drawSmokePlume(ctx, x, y - 10, "#3f3f46", 7, true);
          this.drawFlames(ctx, x, y - 2, 1.05);
          alert(15, -22, "!", "#dc2626");
          break;
        }
        case "summer_festival_lost_child": {
          const sway = Math.sin(t * 3.8) * 3;
          ctx.save();
          ctx.translate(x + sway, y + 1);
          ctx.scale(0.85, 0.85);
          this.drawTinyPerson(ctx, 0, 0, "#ec4899", Math.abs(Math.sin(t * 6.5)) * -1.5);
          ctx.fillStyle = "#fde047";
          ctx.fillRect(-3.8, -0.5, 7.6, 2.2);
          if (Math.floor(t * 5) % 2 === 0) {
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(3.5, -4, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          alert(12, -17, "?", "#db2777");
          break;
        }
        case "summer_heatstroke_park": {
          ctx.save();
          ctx.translate(x, y + 3);
          ctx.rotate(1.38);
          this.drawTinyPerson(ctx, 0, 0, "#fb923c", 0);
          ctx.restore();
          ctx.strokeStyle = "rgba(239, 68, 68, 0.72)";
          ctx.lineWidth = 1.4;
          for (let i = -1; i <= 1; i++) {
            const hx = x + i * 7;
            ctx.beginPath();
            ctx.moveTo(hx, y - 5);
            ctx.quadraticCurveTo(hx + Math.sin(t * 6 + i) * 3, y - 11, hx, y - 16);
            ctx.stroke();
          }
          alert(13, -18, "!", "#dc2626");
          break;
        }
        case "summer_fireworks_hazard": {
          ctx.save();
          ctx.translate(x - 10, y + 4);
          ctx.rotate(0.45);
          ctx.fillStyle = "#1d4ed8";
          ctx.fillRect(-6, -2.5, 12, 5);
          ctx.restore();
          this.drawSparks(ctx, x + 2, y + 2);
          this.drawFlames(ctx, x + 10, y + 3, 0.82);
          this.drawSmokePlume(ctx, x + 10, y - 4, "#52525b", 5, false);
          alert(14, -20, "!", "#ea580c");
          break;
        }
        case "autumn_bonfire_hazard": {
          ctx.fillStyle = "#b45309";
          ctx.beginPath();
          ctx.ellipse(x, y + 5, 16, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          this.drawSmokePlume(ctx, x, y - 6, "#4b5563", 7, true);
          this.drawFlames(ctx, x, y + 1, 1);
          this.drawFlames(ctx, x - 9, y + 4, 0.65);
          alert(14, -22, "!", "#dc2626");
          break;
        }
        case "autumn_mountain_slip": {
          ctx.fillStyle = "rgba(234, 88, 12, 0.55)";
          ctx.beginPath();
          ctx.ellipse(x, y + 5, 16, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.translate(x, y + 2);
          ctx.rotate(1.15);
          this.drawTinyPerson(ctx, 0, 0, "#16a34a", 0);
          ctx.restore();
          alert(12, -17, "!", "#e53e3e");
          break;
        }
        case "autumn_dusk_bike": {
          const dart = Math.sin(t * 6.5) * 11;
          ctx.strokeStyle = "#334155";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(x + dart - 6, y + 3, 4.8, 0, Math.PI * 2);
          ctx.arc(x + dart + 6, y + 3, 4.8, 0, Math.PI * 2);
          ctx.moveTo(x + dart - 6, y + 3);
          ctx.lineTo(x + dart + 6, y + 3);
          ctx.stroke();
          this.drawTinyPerson(ctx, x + dart, y - 2, "#ea580c", 0);
          alert(dart + 10, -18, "!", "#dc2626");
          break;
        }
        case "winter_ice_slip": {
          ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
          ctx.strokeStyle = "#7dd3fc";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(x, y + 5, 20, 9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.save();
          ctx.translate(x + 2, y + 2);
          ctx.rotate(1.38);
          this.drawTinyPerson(ctx, 0, 0, "#2563eb", 0);
          ctx.restore();
          alert(13, -18, "!", "#e53e3e");
          break;
        }
        case "winter_roof_snow_hazard": {
          const wobble = Math.sin(t * 9) * 1.4;
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#93c5fd";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(x, y - 14 + wobble, 15, 6.5, 0.12, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#bae6fd";
          for (const ix of [-8, -2, 4, 10]) {
            ctx.beginPath();
            ctx.moveTo(x + ix - 2, y - 10 + wobble);
            ctx.lineTo(x + ix + 2, y - 10 + wobble);
            ctx.lineTo(x + ix, y - 3 + wobble);
            ctx.closePath();
            ctx.fill();
          }
          this.drawTinyPerson(ctx, x + 2, y + 6, "#f97316", 0);
          alert(16, -20, "!", "#dc2626");
          break;
        }
        case "winter_heater_fire": {
          this.drawSmokePlume(ctx, x, y - 6, "#374151", 8, true);
          this.drawFlames(ctx, x, y + 2, 1);
          alert(14, -22, "!", "#dc2626");
          break;
        }
        case "winter_frozen_pond_child": {
          ctx.fillStyle = "rgba(219, 234, 254, 0.9)";
          ctx.beginPath();
          ctx.ellipse(x, y + 4, 22, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#0284c7";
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
          this.drawTinyPerson(ctx, 0, 0, "#ef4444", Math.sin(t * 8) * 1.1);
          ctx.restore();
          alert(14, -18, "!", "#0284c7");
          break;
        }
        // ===================== Seasonal Everyday Decoy Vignettes =====================
        case "safe_spring_hanami": {
          ctx.fillStyle = "#f9a8d4";
          ctx.fillRect(x - 16, y - 2, 32, 16);
          ctx.strokeStyle = "#ec4899";
          ctx.lineWidth = 1.2;
          ctx.strokeRect(x - 16, y - 2, 32, 16);
          this.drawTinyPerson(ctx, x - 9, y + 3, "#38bdf8", Math.sin(t * 3) * 0.5);
          this.drawTinyPerson(ctx, x + 9, y + 3, "#f59e0b", Math.cos(t * 3) * 0.5);
          ctx.fillStyle = "#fef3c7";
          ctx.fillRect(x - 3, y + 3, 6, 4.5);
          break;
        }
        case "safe_spring_planting": {
          const fls = [
            [-10, 5, "#f472b6"],
            [-4, 6, "#facc15"],
            [3, 5, "#fb7185"],
            [9, 6, "#c084fc"]
          ];
          for (const [fx, fy, fc] of fls) {
            ctx.fillStyle = fc;
            ctx.beginPath();
            ctx.arc(x + fx, y + fy, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
          this.drawTinyPerson(ctx, x - 8, y - 1, "#22c55e", Math.sin(t * 3) * 0.6);
          this.drawTinyPerson(ctx, x + 8, y - 1, "#f97316", Math.cos(t * 3) * 0.6);
          break;
        }
        case "safe_summer_bon_odori": {
          const colors = ["#ec4899", "#38bdf8", "#f59e0b"];
          for (let i = 0; i < 3; i++) {
            const ang = t * 1.1 + i * Math.PI * 2 / 3;
            const dx = Math.cos(ang) * 13;
            const dy = Math.sin(ang) * 7;
            this.drawTinyPerson(
              ctx,
              x + dx,
              y + dy,
              colors[i],
              Math.abs(Math.sin(t * 4.5 + i)) * -1.8
            );
          }
          break;
        }
        case "safe_summer_stalls": {
          ctx.fillStyle = "#fef3c7";
          ctx.fillRect(x - 13, y - 1, 26, 10);
          for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i % 2 === 0 ? "#2563eb" : "#ffffff";
            ctx.fillRect(x - 14 + i * 7, y - 8, 7, 7);
          }
          this.drawSmokePlume(ctx, x, y - 9, "#ffffff", 3, false);
          this.drawTinyPerson(ctx, x - 6, y + 10, "#f472b6", Math.sin(t * 4) * 0.5);
          this.drawTinyPerson(ctx, x + 7, y + 10, "#22c55e", Math.cos(t * 4) * 0.5);
          break;
        }
        case "safe_autumn_leaves_play": {
          const lcols = ["#dc2626", "#ea580c", "#facc15", "#d97706"];
          for (let i = 0; i < 6; i++) {
            ctx.fillStyle = lcols[i % lcols.length];
            ctx.beginPath();
            ctx.arc(x - 8 + i * 3.2, y + 5 + i % 2 * 2, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
          this.drawTinyPerson(ctx, x - 11, y + 1, "#3b82f6", Math.abs(Math.sin(t * 5)) * -1.8);
          this.drawTinyPerson(ctx, x + 11, y + 1, "#ec4899", Math.abs(Math.cos(t * 5)) * -1.8);
          break;
        }
        case "safe_autumn_harvest": {
          ctx.fillStyle = "#b45309";
          ctx.fillRect(x - 4, y + 3, 8, 6);
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.arc(x - 1.5, y + 2, 2.2, 0, Math.PI * 2);
          ctx.arc(x + 2, y + 2, 2.2, 0, Math.PI * 2);
          ctx.fill();
          this.drawTinyPerson(ctx, x - 10, y + 1, "#16a34a", Math.sin(t * 3) * 0.5);
          this.drawTinyPerson(ctx, x + 10, y + 1, "#f59e0b", Math.cos(t * 3) * 0.5);
          break;
        }
        case "safe_winter_snowman": {
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y + 4, 6.5, 0, Math.PI * 2);
          ctx.arc(x, y - 4, 4.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(x - 4, y - 1, 8, 2);
          this.drawTinyPerson(ctx, x - 12, y + 2, "#ef4444", Math.abs(Math.sin(t * 4.5)) * -1.4);
          this.drawTinyPerson(ctx, x + 12, y + 2, "#2563eb", Math.abs(Math.cos(t * 4.5)) * -1.4);
          break;
        }
        case "safe_winter_snow_shovel": {
          const scoop = Math.sin(t * 3.5) * 2.5;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.ellipse(x, y + 6, 12, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          this.drawTinyPerson(ctx, x - 9 + scoop * 0.4, y + 1, "#0ea5e9", 0);
          this.drawTinyPerson(ctx, x + 9 - scoop * 0.4, y + 1, "#f97316", 0);
          break;
        }
      }
    }
    drawSmokePlume(ctx, x, y, color, count, heavy) {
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
    drawFlames(ctx, x, y, scale) {
      const flick = Math.sin(this.time * 16) * 2.5;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(-11, 5);
      ctx.quadraticCurveTo(-8, -14 + flick, 0, -20 - flick);
      ctx.quadraticCurveTo(9, -12 - flick, 11, 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(-6, 5);
      ctx.quadraticCurveTo(0, -10 - flick, 6, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    drawSparks(ctx, x, y) {
      if (Math.floor(this.time * 10) % 3 !== 0) {
        ctx.save();
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.4;
        for (let i = 0; i < 4; i++) {
          const ang = this.time * 9 + i * Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(ang) * 12, y + Math.sin(ang) * 12);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    drawSmallAlertIcon(ctx, x, y, char, bg) {
      const bob = Math.sin(this.time * 5.5) * 2.2;
      ctx.save();
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(x, y + bob, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = 'bold 11px "VarelaRound", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(char, x, y + bob + 0.5);
      ctx.restore();
    }
    drawLandmarkLabels(ctx) {
      const isNight = this.timeOfDay === "night";
      ctx.save();
      ctx.font = 'bold 15px "VarelaRound", "IPAPGothic", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const ids = Object.keys(LANDMARKS);
      for (const id of ids) {
        const lm = LANDMARKS[id];
        const tw = ctx.measureText(lm.name).width;
        const bw = tw + 18;
        const bh = 25;
        const bx = lm.labelX - bw * 0.5;
        const by = lm.labelY - bh * 0.5;
        this.roundRect(ctx, bx, by, bw, bh, 8);
        ctx.fillStyle = isNight ? "rgba(28, 41, 74, 0.9)" : "rgba(255, 250, 238, 0.88)";
        ctx.fill();
        ctx.strokeStyle = isNight ? "rgba(251, 191, 36, 0.72)" : "rgba(133, 98, 66, 0.55)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = isNight ? "#fef3c7" : "#4b3621";
        ctx.fillText(lm.name, lm.labelX, lm.labelY + 0.5);
      }
      ctx.restore();
    }
    roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  };

  // src/game.ts
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  var MachiSafetyGame = class {
    constructor(canvas) {
      __publicField(this, "canvas");
      __publicField(this, "renderer");
      __publicField(this, "sfx");
      __publicField(this, "save", createDefaultSave());
      __publicField(this, "unsubscribeAutoSave", null);
      __publicField(this, "screen", "title");
      __publicField(this, "paused", false);
      __publicField(this, "rafId", 0);
      __publicField(this, "lastTs", 0);
      // Season, Time-of-day & Weather state
      __publicField(this, "currentEnv", {
        season: "spring",
        timeOfDay: "day",
        weather: "sunny"
      });
      __publicField(this, "selectedSeasonPref", "auto");
      __publicField(this, "selectedTimePref", "auto");
      __publicField(this, "selectedWeatherPref", "auto");
      __publicField(this, "lastMissionEnvKey", "");
      // Mission runtime state
      __publicField(this, "incidents", []);
      __publicField(this, "decoys", []);
      __publicField(this, "dispatches", []);
      __publicField(this, "activeIncidentIndex", -1);
      __publicField(this, "activeDecoyIndex", -1);
      __publicField(this, "step", "none");
      __publicField(this, "recentScenarioIds", /* @__PURE__ */ new Set());
      // Per-mission stats
      __publicField(this, "missionFound", 0);
      __publicField(this, "missionCorrectReports", 0);
      __publicField(this, "missionSafeActions", 0);
      __publicField(this, "score", 0);
      // Shuffled options for current investigation
      __publicField(this, "currentReportOptions", []);
      __publicField(this, "selectedReportIds", /* @__PURE__ */ new Set());
      __publicField(this, "currentActionOptions", []);
      __publicField(this, "feedbackMsg", "");
      __publicField(this, "feedbackKind", "info");
      // Pointer interaction state
      __publicField(this, "pointerDown", false);
      __publicField(this, "pointerMoved", false);
      __publicField(this, "pointerStartX", 0);
      __publicField(this, "pointerStartY", 0);
      __publicField(this, "lastPointerX", 0);
      __publicField(this, "lastPointerY", 0);
      // DOM references
      __publicField(this, "titleOverlay");
      __publicField(this, "hudBar");
      __publicField(this, "zoomBar");
      __publicField(this, "envPill");
      __publicField(this, "missionPillText");
      __publicField(this, "titleRankBadge");
      __publicField(this, "muteButtons");
      __publicField(this, "panelSlot");
      __publicField(this, "modalSlot");
      __publicField(this, "dispatchBanner");
      __publicField(this, "handleResize", () => {
        this.renderer.resize(window.innerWidth, window.innerHeight);
      });
      __publicField(this, "handleKeyDown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && this.screen === "title" && this.modalSlot.classList.contains("hidden")) {
          e.preventDefault();
          this.sfx.unlock();
          this.sfx.play("tap");
          this.startMission();
          return;
        }
        if (e.key === "Escape") {
          if (!this.modalSlot.classList.contains("hidden")) {
            this.closeModal();
          } else if (this.step !== "none" && this.step !== "dispatching") {
            this.closeInvestigation();
          }
        } else if (e.key === "+" || e.key === "=") {
          if (this.screen === "playing") this.renderer.zoomBy(1.25);
        } else if (e.key === "-") {
          if (this.screen === "playing") this.renderer.zoomBy(0.8);
        } else if (e.key === "0") {
          if (this.screen === "playing") this.renderer.resetCamera();
        }
      });
      __publicField(this, "loop", (ts) => {
        const dt = Math.min(0.05, Math.max(1e-3, (ts - this.lastTs) / 1e3));
        this.lastTs = ts;
        if (!this.paused) {
          this.stepSimulation(dt);
        }
        this.renderer.render(
          this.incidents,
          this.dispatches,
          this.activeIncidentIndex,
          this.decoys,
          this.activeDecoyIndex
        );
        this.syncWindowState();
        this.rafId = requestAnimationFrame(this.loop);
      });
      this.canvas = canvas;
      this.renderer = new TownRenderer(canvas);
      this.sfx = new SoundEffects(false);
      this.titleOverlay = this.mustGet("title-overlay");
      this.hudBar = this.mustGet("hud-bar");
      this.zoomBar = this.mustGet("zoom-bar");
      this.envPill = this.mustGet("env-pill");
      this.missionPillText = this.mustGet("mission-pill-text");
      this.titleRankBadge = this.mustGet("title-rank-badge");
      this.panelSlot = this.mustGet("panel-slot");
      this.modalSlot = this.mustGet("modal-slot");
      this.dispatchBanner = this.mustGet("dispatch-banner");
      this.muteButtons = Array.from(
        document.querySelectorAll('[data-action="toggle-mute"]')
      );
      this.bindUIEvents();
      this.bindCanvasEvents();
      this.applyEnvironment(this.currentEnv);
      this.registerWindowHandle();
    }
    async init() {
      this.save = await loadSaveData();
      this.sfx.setMuted(this.save.muted);
      this.updateMuteButtons();
      this.updateTitleRank();
      this.unsubscribeAutoSave = bindAutoSave(() => this.save);
      window.addEventListener("resize", this.handleResize);
      window.addEventListener("keydown", this.handleKeyDown);
      this.handleResize();
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    }
    destroy() {
      cancelAnimationFrame(this.rafId);
      window.removeEventListener("resize", this.handleResize);
      window.removeEventListener("keydown", this.handleKeyDown);
      if (this.unsubscribeAutoSave) {
        this.unsubscribeAutoSave();
        this.unsubscribeAutoSave = null;
      }
    }
    mustGet(id) {
      const el = document.getElementById(id);
      if (!el) throw new Error(`Missing DOM element #${id}`);
      return el;
    }
    bindUIEvents() {
      const startBtn = this.mustGet("btn-start-mission");
      startBtn.addEventListener("click", () => {
        this.sfx.unlock();
        this.sfx.play("tap");
        this.startMission();
      });
      document.querySelectorAll('[data-action="open-records"]').forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sfx.unlock();
          this.sfx.play("tap");
          this.openRecordsModal();
        });
      });
      this.muteButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sfx.unlock();
          const muted = this.sfx.toggleMute();
          this.save.muted = muted;
          void persistSaveData(this.save);
          this.updateMuteButtons();
          if (!muted) this.sfx.play("tap");
        });
      });
      this.mustGet("btn-exit-mission").addEventListener("click", () => {
        this.sfx.play("tap");
        this.returnToTitle();
      });
      this.mustGet("btn-zoom-in").addEventListener("click", () => {
        this.sfx.play("zoom");
        this.renderer.zoomBy(1.32);
      });
      this.mustGet("btn-zoom-out").addEventListener("click", () => {
        this.sfx.play("zoom");
        this.renderer.zoomBy(0.76);
      });
      this.mustGet("btn-reset-view").addEventListener("click", () => {
        this.sfx.play("tap");
        this.renderer.resetCamera();
      });
      this.mustGet("btn-hint").addEventListener("click", () => {
        this.sfx.play("tap");
        this.triggerHint();
      });
      document.querySelectorAll("[data-season-pref]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.seasonPref;
          if (!val) return;
          this.sfx.unlock();
          this.sfx.play("tap");
          this.selectedSeasonPref = val;
          document.querySelectorAll("[data-season-pref]").forEach((b) => b.classList.toggle("active", b === btn));
          this.applyEnvironment({
            season: val === "auto" ? "spring" : val,
            timeOfDay: this.selectedTimePref === "auto" ? this.currentEnv.timeOfDay : this.selectedTimePref,
            weather: this.selectedWeatherPref === "auto" ? this.currentEnv.weather : this.selectedWeatherPref
          });
        });
      });
      document.querySelectorAll("[data-time-pref]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.timePref;
          if (!val) return;
          this.sfx.unlock();
          this.sfx.play("tap");
          this.selectedTimePref = val;
          document.querySelectorAll("[data-time-pref]").forEach((b) => b.classList.toggle("active", b === btn));
          this.applyEnvironment({
            season: this.selectedSeasonPref === "auto" ? this.currentEnv.season : this.selectedSeasonPref,
            timeOfDay: val === "auto" ? "day" : val,
            weather: this.selectedWeatherPref === "auto" ? this.currentEnv.weather : this.selectedWeatherPref
          });
        });
      });
      document.querySelectorAll("[data-weather-pref]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.weatherPref;
          if (!val) return;
          this.sfx.unlock();
          this.sfx.play("tap");
          this.selectedWeatherPref = val;
          document.querySelectorAll("[data-weather-pref]").forEach((b) => b.classList.toggle("active", b === btn));
          this.applyEnvironment({
            season: this.selectedSeasonPref === "auto" ? this.currentEnv.season : this.selectedSeasonPref,
            timeOfDay: this.selectedTimePref === "auto" ? this.currentEnv.timeOfDay : this.selectedTimePref,
            weather: val === "auto" ? "sunny" : val
          });
        });
      });
    }
    pickMissionEnvironment() {
      const pickRandomSeason = () => ALL_SEASONS[Math.floor(Math.random() * ALL_SEASONS.length)];
      const pickRandomTime = () => ALL_TIMES_OF_DAY[Math.floor(Math.random() * ALL_TIMES_OF_DAY.length)];
      const pickRandomWeather = () => Math.random() < 0.36 ? "rainy" : "sunny";
      const allFixed = this.selectedSeasonPref !== "auto" && this.selectedTimePref !== "auto" && this.selectedWeatherPref !== "auto";
      for (let attempt = 0; attempt < 8; attempt++) {
        const season = this.selectedSeasonPref === "auto" ? pickRandomSeason() : this.selectedSeasonPref;
        const timeOfDay = this.selectedTimePref === "auto" ? pickRandomTime() : this.selectedTimePref;
        const weather = this.selectedWeatherPref === "auto" ? pickRandomWeather() : this.selectedWeatherPref;
        const key = `${season}:${timeOfDay}:${weather}`;
        if (key !== this.lastMissionEnvKey || allFixed) {
          this.lastMissionEnvKey = key;
          return { season, timeOfDay, weather };
        }
      }
      const fallback = {
        season: this.selectedSeasonPref === "auto" ? "summer" : this.selectedSeasonPref,
        timeOfDay: this.selectedTimePref === "auto" ? "evening" : this.selectedTimePref,
        weather: this.selectedWeatherPref === "auto" ? "sunny" : this.selectedWeatherPref
      };
      this.lastMissionEnvKey = `${fallback.season}:${fallback.timeOfDay}:${fallback.weather}`;
      return fallback;
    }
    applyEnvironment(env) {
      this.currentEnv = { ...env };
      this.renderer.setEnvironment(env.timeOfDay, env.weather, env.season);
      this.envPill.textContent = formatEnvironmentBadge(env);
      this.envPill.className = `env-pill env-${env.timeOfDay}`;
      this.syncWindowState();
    }
    bindCanvasEvents() {
      this.canvas.addEventListener("pointerdown", (e) => {
        this.sfx.unlock();
        if (this.screen !== "playing") return;
        if (this.step === "dispatching") return;
        this.pointerDown = true;
        this.pointerMoved = false;
        this.pointerStartX = e.clientX;
        this.pointerStartY = e.clientY;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        this.canvas.setPointerCapture(e.pointerId);
      });
      this.canvas.addEventListener("pointermove", (e) => {
        if (!this.pointerDown || this.screen !== "playing") return;
        const dx = e.clientX - this.lastPointerX;
        const dy = e.clientY - this.lastPointerY;
        const totalDist = Math.hypot(
          e.clientX - this.pointerStartX,
          e.clientY - this.pointerStartY
        );
        if (totalDist > 10) {
          this.pointerMoved = true;
          this.renderer.panByScreenDelta(dx, dy);
        }
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
      });
      const onPointerEnd = (e) => {
        if (!this.pointerDown) return;
        this.pointerDown = false;
        if (this.canvas.hasPointerCapture(e.pointerId)) {
          this.canvas.releasePointerCapture(e.pointerId);
        }
        if (!this.pointerMoved && this.screen === "playing") {
          this.handleTownTap(e.clientX, e.clientY);
        }
      };
      this.canvas.addEventListener("pointerup", onPointerEnd);
      this.canvas.addEventListener("pointercancel", onPointerEnd);
      this.canvas.addEventListener(
        "wheel",
        (e) => {
          if (this.screen !== "playing") return;
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.15 : 0.87;
          this.renderer.zoomBy(factor);
        },
        { passive: false }
      );
    }
    handleTownTap(clientX, clientY) {
      if (this.step !== "none") return;
      const world = this.renderer.screenToWorld(clientX, clientY);
      const hitRadius = this.renderer.getZoomRatio() < 1.35 ? 64 : 52;
      let closestIdx = -1;
      let closestDist = Infinity;
      this.incidents.forEach((inc, idx) => {
        if (inc.status !== "active") return;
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
      this.sfx.play("zoom");
      this.renderer.spawnTapRipple(world.x, world.y, false);
      const nextZoom = Math.min(2.35, Math.max(1.85, this.renderer.getZoomRatio() + 0.55));
      this.renderer.focusOn(world.x, world.y, nextZoom, false);
    }
    startMission() {
      this.closeModal();
      this.screen = "playing";
      this.step = "none";
      this.activeIncidentIndex = -1;
      this.activeDecoyIndex = -1;
      this.dispatches = [];
      this.missionFound = 0;
      this.missionCorrectReports = 0;
      this.missionSafeActions = 0;
      const missionEnv = this.pickMissionEnvironment();
      this.applyEnvironment(missionEnv);
      const chosen = selectMissionScenarios(
        ALL_SCENARIOS,
        this.save,
        this.recentScenarioIds,
        missionEnv
      );
      const usedLocations = /* @__PURE__ */ new Set();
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
          status: "active",
          hadNumberMistake: false,
          hadReportMistake: false,
          hadActionMistake: false,
          resolvedAt: 0
        };
      });
      const decoyCount = this.save.missionsCleared === 0 ? 1 : 2;
      const eligibleDecoys = EVERYDAY_SCENES.filter((s) => {
        if (usedLocations.has(s.locationId)) return false;
        if (s.onlySeasons && !s.onlySeasons.includes(missionEnv.season)) return false;
        if (s.onlyTimes && !s.onlyTimes.includes(missionEnv.timeOfDay)) return false;
        if (s.onlyWeathers && !s.onlyWeathers.includes(missionEnv.weather)) return false;
        return true;
      });
      const seasonalDecoys = shuffle(
        eligibleDecoys.filter((s) => Boolean(s.onlySeasons))
      );
      const matchedDecoys = shuffle(
        eligibleDecoys.filter(
          (s) => !s.onlySeasons && Boolean(s.onlyTimes || s.onlyWeathers)
        )
      );
      const generalDecoys = shuffle(
        eligibleDecoys.filter(
          (s) => !s.onlySeasons && !s.onlyTimes && !s.onlyWeathers
        )
      );
      const decoyPool = [...seasonalDecoys, ...matchedDecoys, ...generalDecoys];
      this.decoys = [];
      const usedDecoyLocations = /* @__PURE__ */ new Set();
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
          checked: false
        });
      }
      this.titleOverlay.classList.add("hidden");
      this.hudBar.classList.remove("hidden");
      this.zoomBar.classList.remove("hidden");
      this.dispatchBanner.classList.add("hidden");
      this.panelSlot.innerHTML = "";
      this.panelSlot.classList.add("hidden");
      this.renderer.resetCamera(false);
      this.updateMissionPill();
      this.syncWindowState();
    }
    returnToTitle() {
      this.screen = "title";
      this.step = "none";
      this.activeIncidentIndex = -1;
      this.activeDecoyIndex = -1;
      this.incidents = [];
      this.decoys = [];
      this.dispatches = [];
      this.titleOverlay.classList.remove("hidden");
      this.hudBar.classList.add("hidden");
      this.zoomBar.classList.add("hidden");
      this.dispatchBanner.classList.add("hidden");
      this.panelSlot.innerHTML = "";
      this.panelSlot.classList.add("hidden");
      this.closeModal();
      this.updateTitleRank();
      this.renderer.resetCamera(false);
      this.syncWindowState();
    }
    triggerHint() {
      const active = this.incidents.find((i) => i.status === "active");
      if (!active) return;
      this.renderer.showHintRing(active.x, active.y);
      if (this.renderer.getZoomRatio() > 1.35) {
        this.renderer.focusOn(active.x, active.y, 1.45, false);
      }
    }
    updateMissionPill() {
      const remaining = this.incidents.filter((i) => i.status !== "resolved").length;
      const total = this.incidents.length;
      if (remaining > 0) {
        this.missionPillText.textContent = `\u62E1\u5927\u3057\u3066\u89B3\u5BDF\u3057\u3088\u3046\uFF01 \u306E\u3053\u308A\u78BA\u8A8D\uFF1A${remaining} / ${total}`;
      } else {
        this.missionPillText.textContent = `\u3059\u3079\u3066\u306E\u78BA\u8A8D\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\uFF01`;
      }
    }
    updateMuteButtons() {
      const muted = this.sfx.isMuted();
      this.muteButtons.forEach((btn) => {
        btn.textContent = muted ? "\u{1F507} \u6D88\u97F3" : "\u{1F50A} \u97F3\u3042\u308A";
        btn.setAttribute("aria-pressed", String(muted));
      });
    }
    updateTitleRank() {
      const info = computeWatcherRank(this.save);
      this.titleRankBadge.textContent = `${info.badge} ${info.rank}`;
    }
    openInvestigation(index) {
      const inc = this.incidents[index];
      if (!inc || inc.status === "resolved") return;
      this.sfx.play("discover");
      this.activeDecoyIndex = -1;
      this.activeIncidentIndex = index;
      inc.status = "investigating";
      this.step = "choose_number";
      this.feedbackMsg = "";
      this.feedbackKind = "info";
      this.currentReportOptions = shuffle(inc.scenario.reportOptions);
      this.selectedReportIds.clear();
      this.currentActionOptions = shuffle(inc.scenario.actionOptions);
      this.renderer.focusOn(inc.x, inc.y, 2.35, true);
      this.renderInvestigationCard();
      this.syncWindowState();
    }
    openDecoyCheck(index) {
      const decoy = this.decoys[index];
      if (!decoy || decoy.checked) return;
      this.sfx.play("discover");
      this.activeIncidentIndex = -1;
      this.activeDecoyIndex = index;
      this.step = "decoy_check";
      this.feedbackMsg = "";
      this.feedbackKind = "info";
      this.renderer.focusOn(decoy.x, decoy.y, 2.35, true);
      this.renderInvestigationCard();
      this.syncWindowState();
    }
    closeInvestigation() {
      const inc = this.incidents[this.activeIncidentIndex];
      if (inc && inc.status === "investigating") {
        inc.status = "active";
      }
      this.activeIncidentIndex = -1;
      this.activeDecoyIndex = -1;
      this.step = "none";
      this.panelSlot.innerHTML = "";
      this.panelSlot.classList.add("hidden");
      this.syncWindowState();
    }
    renderCallButtonsHtml() {
      return `
      <div class="call-btn-row">
        <button class="btn-call btn-110" id="btn-call-110" type="button">
          <div class="call-art-row">
            <img class="call-art-img" src="${SPRITE_ART.unitPolice}" alt="\u30D1\u30C8\u30AB\u30FC">
          </div>
          <span class="call-num">110\u756A</span>
          <span class="call-sub">\u8B66\u5BDF\uFF08\u4E8B\u4EF6\u30FB\u9632\u72AF\u30FB\u4EA4\u901A\uFF09</span>
        </button>
        <button class="btn-call btn-119" id="btn-call-119" type="button">
          <div class="call-art-row">
            <img class="call-art-img" src="${SPRITE_ART.unitFire}" alt="\u6D88\u9632\u8ECA">
            <img class="call-art-img" src="${SPRITE_ART.unitAmbulance}" alt="\u6551\u6025\u8ECA">
          </div>
          <span class="call-num">119\u756A</span>
          <span class="call-sub">\u6D88\u9632\u30FB\u6551\u6025\uFF08\u706B\u4E8B\u30FB\u6025\u75C5\u30FB\u6551\u52A9\uFF09</span>
        </button>
        <button class="btn-call btn-none" id="btn-call-none" type="button">
          <img class="call-art-img" src="${SPRITE_ART.iconSafeCheck}" alt="\u5B89\u5168\u306A\u65E5\u5E38\u306E\u78BA\u8A8D">
          <span class="btn-none-text">
            <span class="call-num">\u901A\u5831\u3057\u306A\u3044\uFF08\u69D8\u5B50\u898B\u30FB\u5B89\u5168\u306A\u65E5\u5E38\uFF09</span>
            <span class="call-sub">\u7DCA\u6025\u3067\u306F\u306A\u3044\u30FB\u5B89\u5168\u306A\u65E5\u5E38\u306E\u98A8\u666F</span>
          </span>
        </button>
      </div>
    `;
    }
    getSceneEnvClass() {
      const classes = [];
      if (this.currentEnv.timeOfDay === "evening") classes.push("env-evening");
      else if (this.currentEnv.timeOfDay === "night") classes.push("env-night");
      if (this.currentEnv.weather === "rainy") classes.push("env-rainy");
      return classes.join(" ");
    }
    renderInvestigationCard() {
      const envCls = this.getSceneEnvClass();
      if (this.step === "decoy_check" || this.step === "decoy_resolved") {
        const decoy = this.decoys[this.activeDecoyIndex];
        if (!decoy) return;
        const sc2 = decoy.scene;
        const artSrc2 = getSceneIllustration(sc2.visualType);
        this.panelSlot.classList.remove("hidden");
        if (this.step === "decoy_check") {
          this.panelSlot.innerHTML = `
          <div class="inv-card" role="dialog" aria-label="\u8857\u306E\u69D8\u5B50\u306E\u78BA\u8A8D">
            <div class="scene-visual-wrap ${envCls}">
              <img class="scene-visual-img" src="${artSrc2}" alt="${sc2.title}">
              <div class="scene-overlay-top">
                <span class="pill-cat">\u{1F50D} \u89B3\u5BDF\u30C1\u30A7\u30C3\u30AF</span>
                <span class="pill-loc">\u{1F4CD} ${sc2.locationName}</span>
                <button class="btn-close-sm" id="btn-inv-close" type="button" aria-label="\u9589\u3058\u308B">\u2715</button>
              </div>
              <div class="scene-caption-bar">${sc2.title}</div>
            </div>
            <p class="inv-desc">${sc2.sceneDesc}</p>
            <div class="inv-question">\u7D75\u3092\u3088\u304F\u898B\u3066\u8003\u3048\u3088\u3046\uFF01\u901A\u5831\u306F\u5FC5\u8981\u304B\u306A\uFF1F</div>
            ${this.renderFeedbackBox()}
            ${this.renderCallButtonsHtml()}
          </div>
        `;
          this.panelSlot.querySelector("#btn-inv-close")?.addEventListener("click", () => {
            this.sfx.play("tap");
            this.closeInvestigation();
          });
          this.panelSlot.querySelector("#btn-call-110")?.addEventListener("click", () => this.handleDecoyChoice("110"));
          this.panelSlot.querySelector("#btn-call-119")?.addEventListener("click", () => this.handleDecoyChoice("119"));
          this.panelSlot.querySelector("#btn-call-none")?.addEventListener("click", () => this.handleDecoyChoice("none"));
          return;
        }
        this.panelSlot.innerHTML = `
        <div class="inv-card inv-resolved" role="dialog" aria-label="\u89B3\u5BDF\u30C1\u30A7\u30C3\u30AF\u5B8C\u4E86">
          <div class="scene-visual-wrap compact ${envCls}">
            <img class="scene-visual-img" src="${artSrc2}" alt="${sc2.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">\u2713 \u5B89\u5FC3\u78BA\u8A8D\uFF01</span>
              <span class="pill-loc">\u{1F4CD} ${sc2.locationName}</span>
            </div>
          </div>
          <div class="resolved-hero-row">
            <img class="resolved-unit-img" src="${SPRITE_ART.iconSafeCheck}" alt="\u5B89\u5FC3\u78BA\u8A8D">
            <h2 class="inv-title">${sc2.safeFeedback}</h2>
          </div>
          <div class="explain-box">
            <div class="explain-label">\u89B3\u5BDF\u306E\u30DD\u30A4\u30F3\u30C8</div>
            <p class="explain-text">${sc2.explanation}</p>
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-decoy-done">\u8857\u306E\u898B\u56DE\u308A\u3092\u7D9A\u3051\u308B</button>
        </div>
      `;
        this.panelSlot.querySelector("#btn-decoy-done")?.addEventListener("click", () => {
          this.sfx.play("tap");
          this.closeInvestigation();
          this.renderer.resetCamera(false);
        });
        return;
      }
      const inc = this.incidents[this.activeIncidentIndex];
      if (!inc) return;
      const sc = inc.scenario;
      const artSrc = getSceneIllustration(sc.visualType, sc.category);
      this.panelSlot.classList.remove("hidden");
      if (this.step === "choose_number") {
        this.panelSlot.innerHTML = `
        <div class="inv-card" role="dialog" aria-label="\u72B6\u6CC1\u306E\u78BA\u8A8D\u3068\u901A\u5831\u5224\u65AD">
          <div class="scene-visual-wrap ${envCls}">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-cat">${CATEGORY_LABELS[sc.category]}</span>
              <span class="pill-diff">${sc.difficulty}</span>
              <span class="pill-loc">\u{1F4CD} ${sc.locationName}</span>
              <button class="btn-close-sm" id="btn-inv-close" type="button" aria-label="\u9589\u3058\u308B">\u2715</button>
            </div>
            <div class="scene-caption-bar">${sc.title}</div>
          </div>
          <p class="inv-desc">${sc.sceneDesc}</p>
          <div class="inv-question">\u7D75\u3092\u3088\u304F\u898B\u3066\u8003\u3048\u3088\u3046\uFF01\u3069\u3053\u306B\u901A\u5831\u3059\u308B\uFF1F</div>
          ${this.renderFeedbackBox()}
          ${this.renderCallButtonsHtml()}
        </div>
      `;
        this.panelSlot.querySelector("#btn-inv-close")?.addEventListener("click", () => {
          this.sfx.play("tap");
          this.closeInvestigation();
        });
        this.panelSlot.querySelector("#btn-call-110")?.addEventListener("click", () => this.handleChooseNumber("110"));
        this.panelSlot.querySelector("#btn-call-119")?.addEventListener("click", () => this.handleChooseNumber("119"));
        this.panelSlot.querySelector("#btn-call-none")?.addEventListener("click", () => this.handleChooseNumber("none"));
        return;
      }
      if (this.step === "report_info") {
        const numLabel = sc.correctNumber === "110" ? "110\u756A\uFF08\u8B66\u5BDF\uFF09" : "119\u756A\uFF08\u6D88\u9632\u30FB\u6551\u6025\uFF09";
        const optionsHtml = this.currentReportOptions.map((opt) => {
          const checked = this.selectedReportIds.has(opt.id);
          return `
            <button type="button" class="report-opt ${checked ? "selected" : ""}" data-opt-id="${opt.id}" aria-pressed="${checked}">
              <span class="check-box">${checked ? "\u2713" : ""}</span>
              <span class="opt-text">${opt.label}</span>
            </button>
          `;
        }).join("");
        this.panelSlot.innerHTML = `
        <div class="inv-card" role="dialog" aria-label="\u6A21\u64EC\u901A\u5831">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-num ${sc.correctNumber === "110" ? "p110" : "p119"}">\u{1F4DE} ${numLabel}</span>
              <span class="pill-loc">\u{1F4CD} ${sc.locationName}</span>
            </div>
            <div class="scene-caption-bar">${sc.title}</div>
          </div>
          <h2 class="inv-title">\u5FC5\u8981\u306A\u60C5\u5831\u3092\u3059\u3079\u3066\u9078\u307C\u3046\uFF01</h2>
          <p class="inv-sub">\u300C\u4F55\u304C\u30FB\u3069\u3053\u3067\u30FB\u3051\u304C\u4EBA/\u72B6\u6CC1\u30FB\u81EA\u5206\u306E\u540D\u524D\u3084\u9023\u7D61\u5148\u300D\u3092\u4F1D\u3048\u3088\u3046\uFF08\u8907\u6570\u9078\u629E\uFF09</p>
          ${this.renderFeedbackBox()}
          <div class="report-list">${optionsHtml}</div>
          <button type="button" class="btn-primary btn-full" id="btn-submit-report">\u3053\u306E\u5185\u5BB9\u3067\u901A\u5831\u3059\u308B</button>
        </div>
      `;
        this.panelSlot.querySelectorAll(".report-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.optId;
            if (!id) return;
            this.sfx.play("tap");
            if (this.selectedReportIds.has(id)) {
              this.selectedReportIds.delete(id);
            } else {
              this.selectedReportIds.add(id);
            }
            this.feedbackMsg = "";
            this.renderInvestigationCard();
          });
        });
        this.panelSlot.querySelector("#btn-submit-report")?.addEventListener("click", () => this.handleSubmitReport());
        return;
      }
      if (this.step === "choose_action") {
        const actionsHtml = this.currentActionOptions.map(
          (opt) => `
          <button type="button" class="action-opt" data-act-id="${opt.id}">
            ${opt.label}
          </button>
        `
        ).join("");
        const badgeText = sc.correctNumber === "none" ? "\u2713 \u901A\u5831\u4E0D\u8981\u3092\u898B\u629C\u3044\u305F\uFF01" : "\u2713 \u901A\u5831\u5B8C\u4E86\uFF01";
        this.panelSlot.innerHTML = `
        <div class="inv-card" role="dialog" aria-label="\u81EA\u5206\u306E\u5B89\u5168\u884C\u52D5\u3092\u9078\u629E">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">${badgeText}</span>
              <span class="pill-loc">\u{1F4CD} ${sc.locationName}</span>
            </div>
            <div class="scene-caption-bar">${sc.title}</div>
          </div>
          <h2 class="inv-title">\u3064\u304E\u306B\u3001\u81EA\u5206\u306F\u3069\u3046\u884C\u52D5\u3059\u308B\uFF1F</h2>
          <p class="inv-sub">\u7D75\u306E\u72B6\u6CC1\u3092\u898B\u3066\u3001\u3044\u3061\u3070\u3093\u5B89\u5168\u306A\u884C\u52D5\u3092\u9078\u307C\u3046\uFF01</p>
          ${this.renderFeedbackBox()}
          <div class="action-list">${actionsHtml}</div>
        </div>
      `;
        this.panelSlot.querySelectorAll(".action-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.actId;
            if (id) this.handleChooseAction(id);
          });
        });
        return;
      }
      if (this.step === "resolved") {
        const remaining = this.incidents.filter((i) => i.status !== "resolved").length;
        const nextLabel = remaining > 0 ? "\u6B21\u306E\u5834\u6240\u3092\u3055\u304C\u3059" : "\u4EFB\u52D9\u306E\u7D50\u679C\u3092\u898B\u308B";
        const unitArt = getUnitSpritePath(sc.dispatchUnit);
        const titleText = sc.dispatchUnit === "none" ? "\u5B89\u5168\u306A\u65E5\u5E38\u3092\u3057\u3063\u304B\u308A\u898B\u6975\u3081\u3089\u308C\u305F\u3088\uFF01" : `${sc.dispatchUnit === "fire" ? "\u6D88\u9632\u968A" : sc.dispatchUnit === "ambulance" ? "\u6551\u6025\u968A" : "\u8B66\u5BDF\u5B98"}\u304C\u5230\u7740\u3057\u3001\u5B89\u5168\u3092\u5B88\u308C\u305F\u3088\uFF01`;
        this.panelSlot.innerHTML = `
        <div class="inv-card inv-resolved" role="dialog" aria-label="\u89E3\u6C7A\u30EC\u30DD\u30FC\u30C8">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">${sc.dispatchUnit === "none" ? "\u2605 \u5B89\u5FC3\u78BA\u8A8D\uFF01" : "\u2605 \u89E3\u6C7A\uFF01"}</span>
              <span class="pill-loc">\u{1F4CD} ${sc.locationName}</span>
            </div>
          </div>
          <div class="resolved-hero-row">
            <img class="resolved-unit-img" src="${unitArt}" alt="\u5BFE\u5FDC\u30E6\u30CB\u30C3\u30C8">
            <h2 class="inv-title">${titleText}</h2>
          </div>
          <div class="explain-box">
            <div class="explain-label">\u5B89\u5168\u306E\u30DD\u30A4\u30F3\u30C8</div>
            <p class="explain-text">${sc.explanation}</p>
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-after-resolve">${nextLabel}</button>
        </div>
      `;
        this.panelSlot.querySelector("#btn-after-resolve")?.addEventListener("click", () => {
          this.sfx.play("tap");
          this.finishResolvedCard();
        });
      }
    }
    renderFeedbackBox() {
      if (!this.feedbackMsg) return "";
      return `<div class="feedback-box fb-${this.feedbackKind}">${this.feedbackMsg}</div>`;
    }
    handleDecoyChoice(num) {
      const decoy = this.decoys[this.activeDecoyIndex];
      if (!decoy) return;
      if (num === "none") {
        this.sfx.play("clear");
        decoy.checked = true;
        this.score += 30;
        this.renderer.spawnCelebration(decoy.x, decoy.y, "\u3042\u3093\u3057\u3093\uFF01");
        this.step = "decoy_resolved";
        this.feedbackMsg = "";
        this.renderInvestigationCard();
        this.syncWindowState();
      } else {
        this.sfx.play("wrong");
        this.feedbackKind = "warn";
        this.feedbackMsg = `\u30D2\u30F3\u30C8\uFF1A${decoy.scene.wrongCallHint}`;
        this.renderInvestigationCard();
      }
    }
    handleChooseNumber(num) {
      const inc = this.incidents[this.activeIncidentIndex];
      if (!inc) return;
      const sc = inc.scenario;
      if (num === sc.correctNumber) {
        this.sfx.play("correct");
        this.step = sc.correctNumber === "none" ? "choose_action" : "report_info";
        this.feedbackMsg = "";
        this.renderInvestigationCard();
        this.syncWindowState();
      } else {
        this.sfx.play("wrong");
        inc.hadNumberMistake = true;
        this.feedbackKind = "warn";
        this.feedbackMsg = `\u30D2\u30F3\u30C8\uFF1A${sc.numberHint}`;
        this.renderInvestigationCard();
      }
    }
    handleSubmitReport() {
      const inc = this.incidents[this.activeIncidentIndex];
      if (!inc) return;
      const requiredIds = this.currentReportOptions.filter((o) => o.required).map((o) => o.id);
      const wrongSelected = this.currentReportOptions.filter(
        (o) => !o.required && this.selectedReportIds.has(o.id)
      );
      const missingRequired = requiredIds.filter(
        (id) => !this.selectedReportIds.has(id)
      );
      if (wrongSelected.length === 0 && missingRequired.length === 0) {
        this.sfx.play("correct");
        this.step = "choose_action";
        this.feedbackMsg = "";
        this.renderInvestigationCard();
        this.syncWindowState();
      } else {
        this.sfx.play("wrong");
        inc.hadReportMistake = true;
        this.feedbackKind = "warn";
        if (wrongSelected.length > 0 && missingRequired.length > 0) {
          this.feedbackMsg = "\u3044\u3089\u306A\u3044\u60C5\u5831\u304C\u6DF7\u3056\u3063\u3066\u3044\u3066\u3001\u307E\u3060\u8DB3\u308A\u306A\u3044\u60C5\u5831\u3082\u3042\u308B\u3088\uFF01\u3082\u3046\u4E00\u5EA6\u3088\u304F\u898B\u3088\u3046\u3002";
        } else if (wrongSelected.length > 0) {
          this.feedbackMsg = `\u300C${wrongSelected[0].label}\u300D\u306F\u901A\u5831\u306B\u5FC5\u8981\u306A\u3044\u60C5\u5831\u3060\u3088\u3002\u306F\u305A\u3057\u3066\u9078\u307C\u3046\uFF01`;
        } else {
          this.feedbackMsg = `\u307E\u3060\u4F1D\u3048\u5FD8\u308C\u3066\u3044\u308B\u5927\u4E8B\u306A\u60C5\u5831\u304C ${missingRequired.length} \u3064\u3042\u308B\u3088\uFF01\uFF08\u4F55\u304C\u30FB\u3069\u3053\u3067\u30FB\u3051\u304C\u4EBA/\u72B6\u6CC1\u30FB\u540D\u524D\u3084\u9023\u7D61\u5148\uFF09`;
        }
        this.renderInvestigationCard();
      }
    }
    handleChooseAction(actionId) {
      const inc = this.incidents[this.activeIncidentIndex];
      if (!inc) return;
      const opt = this.currentActionOptions.find((a) => a.id === actionId);
      if (!opt) return;
      if (opt.verdict === "safe") {
        this.sfx.play("correct");
        if (inc.scenario.dispatchUnit === "none") {
          this.resolveIncidentImmediately(this.activeIncidentIndex);
        } else {
          this.beginDispatch(this.activeIncidentIndex);
        }
      } else {
        this.sfx.play("wrong");
        inc.hadActionMistake = true;
        this.feedbackKind = "warn";
        this.feedbackMsg = `\u26A0\uFE0F ${opt.feedback}`;
        this.renderInvestigationCard();
      }
    }
    resolveIncidentImmediately(incidentIndex) {
      const inc = this.incidents[incidentIndex];
      if (!inc) return;
      this.finalizeIncident(inc, "\u3042\u3093\u3057\u3093\uFF01");
    }
    beginDispatch(incidentIndex) {
      const inc = this.incidents[incidentIndex];
      if (!inc) return;
      const sc = inc.scenario;
      if (sc.dispatchUnit === "none") {
        this.resolveIncidentImmediately(incidentIndex);
        return;
      }
      inc.status = "dispatching";
      this.step = "dispatching";
      this.panelSlot.innerHTML = "";
      this.panelSlot.classList.add("hidden");
      const startNode = sc.dispatchUnit === "police" ? "r_ne_police" : "r_ne_fire";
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
        sirenAccum: 0
      });
      this.renderer.spawnDispatchDeparture(startPt.x, startPt.y, sc.dispatchUnit);
      const bannerLabel = sc.dispatchUnit === "fire" ? "\u{1F692} \u6D88\u9632\u8ECA\u304C\u51FA\u52D5\u3057\u307E\u3057\u305F\uFF01\u73FE\u5834\u3078\u5411\u304B\u3063\u3066\u3044\u307E\u3059\u2026" : sc.dispatchUnit === "ambulance" ? "\u{1F691} \u6551\u6025\u8ECA\u304C\u51FA\u52D5\u3057\u307E\u3057\u305F\uFF01\u73FE\u5834\u3078\u5411\u304B\u3063\u3066\u3044\u307E\u3059\u2026" : "\u{1F693} \u30D1\u30C8\u30AB\u30FC\u304C\u51FA\u52D5\u3057\u307E\u3057\u305F\uFF01\u73FE\u5834\u3078\u5411\u304B\u3063\u3066\u3044\u307E\u3059\u2026";
      this.dispatchBanner.textContent = bannerLabel;
      this.dispatchBanner.classList.remove("hidden");
      this.sfx.play("dispatch");
      this.renderer.resetCamera(false);
      this.syncWindowState();
    }
    onDispatchArrived(v) {
      const inc = this.incidents[v.incidentIndex];
      if (!inc) return;
      const bubbleText = v.unit === "fire" ? inc.scenario.category === "fire" ? "\u706B\u304C\u6D88\u3048\u305F\u3088\uFF01\u3042\u308A\u304C\u3068\u3046\uFF01" : "\u52A9\u304B\u3063\u305F\u3088\uFF01\u3042\u308A\u304C\u3068\u3046\uFF01" : v.unit === "ambulance" ? "\u307B\u3063\u3068\u3057\u305F\u3088\uFF01\u3042\u308A\u304C\u3068\u3046\uFF01" : "\u5B89\u5FC3\u3057\u305F\u3088\uFF01\u3042\u308A\u304C\u3068\u3046\uFF01";
      this.finalizeIncident(inc, bubbleText, v.x, v.y);
    }
    finalizeIncident(inc, bubbleText, vehicleX, vehicleY) {
      const sc = inc.scenario;
      inc.status = "resolved";
      this.dispatchBanner.classList.add("hidden");
      this.sfx.play("clear");
      this.renderer.spawnResolutionEffect(
        inc.x,
        inc.y,
        sc.dispatchUnit,
        bubbleText,
        vehicleX,
        vehicleY
      );
      this.renderer.focusOn(inc.x, inc.y, 2, true);
      const cleanReport = !inc.hadNumberMistake && !inc.hadReportMistake;
      const cleanAction = !inc.hadActionMistake;
      const hadAnyMistake = !cleanReport || !cleanAction;
      this.missionFound += 1;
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
        this.save.wrongScenarioIds = this.save.wrongScenarioIds.filter(
          (id) => id !== sc.id
        );
      }
      void persistSaveData(this.save);
      this.updateMissionPill();
      this.step = "resolved";
      this.renderInvestigationCard();
      this.syncWindowState();
    }
    finishResolvedCard() {
      this.panelSlot.innerHTML = "";
      this.panelSlot.classList.add("hidden");
      this.activeIncidentIndex = -1;
      this.step = "none";
      const remaining = this.incidents.filter((i) => i.status !== "resolved").length;
      if (remaining === 0) {
        this.completeMission();
      } else {
        this.renderer.resetCamera(false);
        this.syncWindowState();
      }
    }
    completeMission() {
      this.screen = "mission_complete";
      this.save.missionsCleared += 1;
      void persistSaveData(this.save);
      this.sfx.play("clear");
      this.renderer.resetCamera(false);
      const rankInfo = computeWatcherRank(this.save);
      this.modalSlot.classList.remove("hidden");
      this.modalSlot.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card mission-complete-card" role="dialog" aria-label="\u76E3\u8996\u4EFB\u52D9\u5B8C\u4E86">
          <div class="mc-badge">\u2728 \u76E3\u8996\u4EFB\u52D9 \u30AF\u30EA\u30A2\uFF01 \u2728</div>
          <h2 class="mc-title">\u8857\u306E\u5B89\u5168\u3092\u5B88\u308A\u304D\u308A\u307E\u3057\u305F\uFF01</h2>
          <div class="mc-stats">
            <div class="stat-tile">
              <div class="stat-val">${this.missionFound}\u4EF6</div>
              <div class="stat-lbl">\u767A\u898B\u3057\u305F\u7570\u5909</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.missionCorrectReports}\u56DE</div>
              <div class="stat-lbl">\u4E00\u767A\u3067\u6B63\u3057\u3044\u901A\u5831</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.missionSafeActions}\u56DE</div>
              <div class="stat-lbl">\u4E00\u767A\u3067\u5B89\u5168\u306A\u884C\u52D5</div>
            </div>
          </div>
          <div class="rank-panel">
            <div class="rank-row">
              <span class="rank-label">\u73FE\u5728\u306E\u76E3\u8996\u54E1\u30E9\u30F3\u30AF</span>
              <span class="rank-name">${rankInfo.badge} ${rankInfo.rank}</span>
            </div>
            <div class="rank-bar-bg">
              <div class="rank-bar-fill" style="width: ${rankInfo.progressPct}%"></div>
            </div>
            <div class="rank-hint">${rankInfo.nextGoalText}</div>
          </div>
          <div class="mc-actions">
            <button type="button" class="btn-primary" id="btn-next-mission">\u6B21\u306E\u76E3\u8996\u4EFB\u52D9\u3078</button>
            <button type="button" class="btn-secondary" id="btn-mc-records">\u30D7\u30EC\u30A4\u8A18\u9332\u3092\u898B\u308B</button>
            <button type="button" class="btn-ghost" id="btn-mc-title">\u30BF\u30A4\u30C8\u30EB\u3078</button>
          </div>
        </div>
      </div>
    `;
      this.modalSlot.querySelector("#btn-next-mission")?.addEventListener("click", () => {
        this.sfx.play("tap");
        this.startMission();
      });
      this.modalSlot.querySelector("#btn-mc-records")?.addEventListener("click", () => {
        this.sfx.play("tap");
        this.openRecordsModal();
      });
      this.modalSlot.querySelector("#btn-mc-title")?.addEventListener("click", () => {
        this.sfx.play("tap");
        this.returnToTitle();
      });
      this.syncWindowState();
    }
    openRecordsModal() {
      const rankInfo = computeWatcherRank(this.save);
      const unlearned = getUnlearnedCategories(this.save);
      const unlearnedText = unlearned.length > 0 ? unlearned.map((c) => CATEGORY_LABELS[c]).join("\u30FB") : "\u3059\u3079\u3066\u306E\u5206\u91CE\u3092\u3057\u3063\u304B\u308A\u5B66\u7FD2\u4E2D\uFF01";
      const catRows = ALL_CATEGORIES.map((cat) => {
        const st = this.save.categoryStats[cat];
        return `
        <div class="cat-row">
          <span class="cat-name">${CATEGORY_LABELS[cat]}</span>
          <span class="cat-val">\u89E3\u6C7A ${st.clears}\u56DE</span>
        </div>
      `;
      }).join("");
      this.modalSlot.classList.remove("hidden");
      this.modalSlot.innerHTML = `
      <div class="modal-backdrop" id="records-backdrop">
        <div class="modal-card records-card" role="dialog" aria-label="\u30D7\u30EC\u30A4\u8A18\u9332">
          <div class="rec-head">
            <h2 class="rec-title">\u{1F4CB} \u30D7\u30EC\u30A4\u8A18\u9332</h2>
            <button type="button" class="btn-close-sm" id="btn-close-records" aria-label="\u9589\u3058\u308B">\u2715</button>
          </div>
          <div class="rank-panel">
            <div class="rank-row">
              <span class="rank-label">\u76E3\u8996\u54E1\u30E9\u30F3\u30AF</span>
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
              <div class="stat-lbl">\u767A\u898B\u3057\u305F\u7570\u5909</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.save.correctReports}</div>
              <div class="stat-lbl">\u6B63\u3057\u3044\u901A\u5831</div>
            </div>
            <div class="stat-tile">
              <div class="stat-val">${this.save.safeActions}</div>
              <div class="stat-lbl">\u5B89\u5168\u306A\u884C\u52D5</div>
            </div>
          </div>
          <div class="rec-section">
            <div class="rec-sec-title">\u307E\u3060\u5B66\u7FD2\u3067\u304D\u3066\u3044\u306A\u3044\u30FB\u4F38\u3070\u305B\u308B\u5206\u91CE</div>
            <div class="unlearned-pill">${unlearnedText}</div>
          </div>
          <div class="rec-section">
            <div class="rec-sec-title">\u5206\u91CE\u5225\u306E\u8A18\u9332\uFF08\u5168${ALL_SCENARIOS.length}\u30B7\u30CA\u30EA\u30AA\u4E2D ${this.save.completedScenarioIds.length}\u4EF6\u30AF\u30EA\u30A2\uFF09</div>
            <div class="cat-grid">${catRows}</div>
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-ok-records">\u3068\u3058\u308B</button>
        </div>
      </div>
    `;
      const close = () => {
        this.sfx.play("tap");
        this.closeModal();
      };
      this.modalSlot.querySelector("#btn-close-records")?.addEventListener("click", close);
      this.modalSlot.querySelector("#btn-ok-records")?.addEventListener("click", close);
      this.modalSlot.querySelector("#records-backdrop")?.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) close();
      });
    }
    closeModal() {
      this.modalSlot.innerHTML = "";
      this.modalSlot.classList.add("hidden");
    }
    stepSimulation(dt) {
      this.renderer.update(dt);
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
        v.t += speed * dt / segLen;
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
    registerWindowHandle() {
      window.game = {
        state: {
          screen: "title",
          score: 0,
          lives: 3,
          player: { x: 800, y: 500 },
          missionCount: 0,
          incidentsRemaining: 0,
          totalIncidents: 0,
          decoyCount: 0,
          investigationStep: "none",
          rank: "\u898B\u7FD2\u3044\u76E3\u8996\u54E1",
          zoom: 1,
          season: this.currentEnv.season,
          timeOfDay: this.currentEnv.timeOfDay,
          weather: this.currentEnv.weather
        },
        sim: (seconds) => {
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
            this.activeDecoyIndex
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
        inspectIncident: (index) => {
          this.openInvestigation(index);
        },
        inspectDecoy: (index) => {
          this.openDecoyCheck(index);
        },
        setEnvironment: (timeOfDay, weather, season) => {
          this.applyEnvironment({
            season: season ?? this.currentEnv.season,
            timeOfDay,
            weather
          });
          this.renderer.render(
            this.incidents,
            this.dispatches,
            this.activeIncidentIndex,
            this.decoys,
            this.activeDecoyIndex
          );
        }
      };
    }
    syncWindowState() {
      if (!window.game) return;
      const rankInfo = computeWatcherRank(this.save);
      const remaining = this.incidents.filter((i) => i.status !== "resolved").length;
      window.game.state = {
        screen: this.screen === "mission_complete" ? "gameover" : this.screen === "playing" ? "playing" : "title",
        score: this.score,
        lives: 3,
        player: {
          x: Math.round(this.renderer.camX),
          y: Math.round(this.renderer.camY)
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
        weather: this.currentEnv.weather
      };
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const canvas = document.getElementById("town-canvas");
    if (!canvas) {
      throw new Error("Missing #town-canvas element");
    }
    const game = new MachiSafetyGame(canvas);
    await game.init();
  }
  void bootstrap();
})();
