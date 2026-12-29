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
      locationName: "商店街",
      visualType: "safe_shop_steam",
      title: "お店の前から白い湯気が出ている",
      sceneDesc: "よく見ると、商店街の肉まん屋さん・焼き鳥屋さんの軒先から白い湯気がふわふわ出ています。焦げたにおいや炎はなく、お客さんが笑顔で買っています。",
      safeFeedback: "よく観察できたね！これはお店のおいしい料理の湯気だから、火事ではないよ。",
      wrongCallHint: "ちょっと待って！よく見ると炎も焦げくさいにおいもなく、お店でふつうに料理をしている湯気だよ。通報はいらないね！",
      explanation: "煙のように見えても、お店から出る白い湯気やいいにおいは日常の風景です。炎や黒煙、騒ぎがないか落ち着いて見極めよう！"
    },
    {
      id: "decoy_roadwork",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "safe_roadwork",
      title: "道路にカラーコーンと作業員がいる",
      sceneDesc: "よく見ると、ヘルメットをかぶった作業員さんが「工事中」の看板と赤いコーンを立てて、安全に道路を直しています。誘導員さんもいます。",
      safeFeedback: "バッチリ見極めたね！看板や誘導員さんがいる安全な道路工事だから、通報は不要だよ。",
      wrongCallHint: "よく見てみよう！事故や落し物ではなく、看板とカラーコーンで安全に区切られたふつうの道路工事だよ。通報はいらないね！",
      explanation: "カラーコーンや看板、誘導員がいる工事は安全な作業です。工事現場には近づきすぎず、案内にしたがって通ろう。"
    },
    {
      id: "decoy_bbq",
      locationId: "river",
      locationName: "川・橋",
      visualType: "safe_bbq_smoke",
      title: "河川敷から白い煙が上がっている",
      sceneDesc: "よく見ると、河川敷のバーベキュー広場で家族がコンロを使って料理しています。そばに水の入ったバケツもあり、大人の人がしっかり見守っています。",
      safeFeedback: "すばらしい観察力！水バケツもあって安全に管理されたバーベキューだから大丈夫だね。",
      wrongCallHint: "よく見てみよう！草に燃え移ってはおらず、コンロの中で大人が見守りながら安全にバーベキューをしているよ。通報はいらないね！",
      explanation: "許可された場所で大人が見守り、消火用の水も用意しているバーベキューは安全です。草に燃え移るなど危険な広がりがないか確認しよう。"
    },
    {
      id: "decoy_tag_play",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_tag_play",
      title: "公園で大声を出して走り回っている",
      sceneDesc: "よく見ると、子どもたちがにこにこ笑いながら鬼ごっこをして元気に走り回っています。けがをしている子や困っている人はいません。",
      safeFeedback: "よく見極めたね！ケンカや事件ではなく、元気に遊んでいるだけだったね。",
      wrongCallHint: "よく見てみよう！みんな笑顔で鬼ごっこをしていて、けが人もケンカも起きていないよ。通報はいらないね！",
      explanation: "大きな声や走る姿を見ても、慌てて通報する前に「本当に困っている人がいるか・危険があるか」を落ち着いて観察しよう。"
    },
    {
      id: "decoy_delivery",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "safe_delivery",
      title: "家の玄関前で荷物を持っている人がいる",
      sceneDesc: "よく見ると、制服を着た宅配便の配達員さんが、トラックを止めてインターホンを押し、家の人に荷物を渡しています。",
      safeFeedback: "しっかり観察できたね！制服を着た配達員さんのお仕事中だったね。",
      wrongCallHint: "よく見てみよう！こっそり盗んでいるのではなく、制服を着た配達員さんがインターホンを押して荷物を届けているよ。通報はいらないね！",
      explanation: "見た目だけで決めつけず、どんな行動をしているか（インターホンを押している、制服を着ているなど）をよく観察することが大切です。"
    },
    {
      id: "decoy_cleaning",
      locationId: "school",
      locationName: "学校",
      visualType: "safe_cleaning",
      title: "学校の校門のあたりに大勢集まっている",
      sceneDesc: "よく見ると、先生と子どもたちがほうきとちりとりを持って、仲良く落ち葉そうじをしています。",
      safeFeedback: "安心したね！みんなで学校のそうじをしているところだったね。",
      wrongCallHint: "よく見てみよう！トラブルではなく、先生と子どもたちがほうきで落ち葉を掃いているだけだよ。通報はいらないね！",
      explanation: "人が集まっているときは、けが人やトラブルがないか拡大して確認してみよう。日常の活動なら安心して見守ろう。"
    },
    {
      id: "decoy_bench_rest",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_bench_rest",
      title: "公園のベンチで動かない人がいる",
      sceneDesc: "よく見ると、ベンチに座って気持ちよさそうに本を読みながらひと休みしている人です。顔色もよく、ページをめくっています。",
      safeFeedback: "よく気づいたね！具合が悪いのではなく、のんびり読書をしているところだったね。",
      wrongCallHint: "よく見てみよう！倒れたり苦しんだりしてはおらず、ベンチで元気に本を読んで休んでいるよ。通報はいらないね！",
      explanation: "ベンチで休んでいる人と、ぐったり倒れている人では様子が大きくちがいます。顔色や動きをよく観察して見分けよう。"
    },
    {
      id: "decoy_station_staff",
      locationId: "station",
      locationName: "駅",
      visualType: "safe_station_staff",
      title: "駅の設備をのぞき込んでいる人がいる",
      sceneDesc: "よく見ると、駅の制服と帽子をかぶった駅員さんが、メモを見ながら券売機や案内板の安全点検をしています。",
      safeFeedback: "ナイス観察！駅員さんの大切な安全点検だったね。",
      wrongCallHint: "よく見てみよう！壊そうとしているのではなく、制服を着た駅員さんが安全点検をしているよ。通報はいらないね！",
      explanation: "制服を着て点検や作業をしているスタッフを見分けるのも、立派な街の観察力です。"
    },
    {
      id: "decoy_parent_child",
      locationId: "station",
      locationName: "駅",
      visualType: "safe_parent_child",
      title: "駅前で小さな子どもがキョロキョロしている",
      sceneDesc: "よく見ると、すぐ隣にいるお母さんとしっかり手をつないで、笑顔で改札の方を見ながら家族の到着を待っています。",
      safeFeedback: "よく観察できたね！保護者と一緒で楽しそうに待ち合わせをしていたんだね。",
      wrongCallHint: "よく見てみよう！一人ぼっちではなく、すぐ隣のお母さんと手をつないで笑顔で待っているよ。迷子ではないから通報はいらないね！",
      explanation: "小さな子どもがキョロキョロしていても、すぐそばに保護者がいて楽しそうなら安心です。まわりの人も一緒に観察しよう！"
    },
    {
      id: "decoy_elderly_walk",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_elderly_walk",
      title: "公園の歩道をゆっくり歩くお年寄りがいる",
      sceneDesc: "よく見ると、帽子と運動靴を身につけたお年寄りが、しっかりした足取りで笑顔で公園のウォーキングを楽しんでいます。",
      safeFeedback: "ばっちり見極めたね！道に迷っているのではなく、元気にお散歩をしていたんだね。",
      wrongCallHint: "よく見てみよう！ふらついたり困ったりしてはおらず、帽子と運動靴で元気にお散歩しているよ。通報はいらないね！",
      explanation: "ゆっくり歩いていても、安全な服装で落ち着いてお散歩しているなら大丈夫。困っている様子や危険がないかよく観察しよう。"
    },
    {
      id: "decoy_street_performer",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "safe_street_performer",
      title: "商店街で人だかりができて大きな声がする",
      sceneDesc: "よく見ると、カラフルな衣装の大道芸人さんが風船で動物を作って見せており、まわりの子どもたちや大人が拍手して笑っています。",
      safeFeedback: "よく気づいたね！ケンカや事故ではなく、楽しい街のイベントだったんだね。",
      wrongCallHint: "よく見てみよう！みんな笑顔で拍手をして風船を見ているよ。トラブルではないから通報はいらないね！",
      explanation: "人だかりや大きな声を見ても、まずは「みんな笑っているか、困っている人がいないか」を拡大して確かめよう。"
    },
    {
      id: "decoy_rain_umbrella",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "safe_rain_umbrella",
      onlyWeathers: ["rainy"],
      title: "雨の日に色とりどりの傘をさして歩く人たち",
      sceneDesc: "よく見ると、雨の商店街で親子がカラフルな傘をさし、水たまりをよけながら笑顔で仲良く歩いています。転んだり困ったりしている人はいません。",
      safeFeedback: "よく観察できたね！雨の日を安全に気をつけて歩いている仲良し親子だったね。",
      wrongCallHint: "よく見てみよう！けが人やトラブルではなく、親子が傘をさして安全にお買い物へ歩いているところだよ。通報はいらないね！",
      explanation: "雨の日は傘で周りが少し見えにくくなりますが、落ち着いて歩いている日常の風景なら安心です。すべりやすい場所がないか見守ろう。"
    },
    {
      id: "decoy_night_patrol",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "safe_night_patrol",
      onlyTimes: ["night", "evening"],
      title: "暗い住宅街を懐中電灯で照らして歩く人たち",
      sceneDesc: "よく見ると、光る「防犯パトロール」ベストと帽子を身につけた地域の大人が2人で、懐中電灯を持ちながら道路や街灯の安全を見回っています。",
      safeFeedback: "すごい観察力！不審者ではなく、街を守ってくれている地域の防犯パトロール隊だったね。",
      wrongCallHint: "よく見てみよう！家の窓をのぞく不審者ではなく、「防犯パトロール」のベストを着て街を見回っている地域の人たちだよ。通報はいらないね！",
      explanation: "夜に懐中電灯を持っている人を見ても、防犯ベストを着て道路を堂々と見回っている地域パトロール隊なら安心です。服装や行動をよく見分けよう。"
    },
    {
      id: "decoy_morning_walk",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_morning_walk",
      onlyTimes: ["morning"],
      title: "朝の公園に集まって腕を大きく動かしている人たち",
      sceneDesc: "よく見ると、さわやかな朝の公園で近所の人たちが輪になって、にこにこしながら元気に朝のラジオ体操をしています。",
      safeFeedback: "よく気づいたね！助けを呼んでいるのではなく、元気な朝の体操だったんだね。",
      wrongCallHint: "よく見てみよう！みんな笑顔でそろって腕を伸ばして、朝のラジオ体操をしているだけだよ。通報はいらないね！",
      explanation: "朝の公園で人が集まって腕を動かしていても、みんな楽しそうに体操しているなら安全な日常の風景です。様子をよく見て見極めよう。"
    },
    {
      id: "decoy_evening_home",
      locationId: "school",
      locationName: "学校",
      visualType: "safe_evening_home",
      onlyTimes: ["evening"],
      title: "夕方の通学路をぞろぞろ歩く子どもたちと大人",
      sceneDesc: "よく見ると、夕方に旗を持った見守りボランティアの大人と一緒に、子どもたちが一列になって安全に下校しています。",
      safeFeedback: "ばっちり見極めたね！見守りの大人と一緒に安全に帰っているところだったね。",
      wrongCallHint: "よく見てみよう！迷子やトラブルではなく、見守りの大人と子どもたちが仲良く安全に下校しているよ。通報はいらないね！",
      explanation: "夕方は暗くなる前に大人と一緒に帰るのが安全です。見守り隊の人と歩いている様子を確認できたら安心して見守ろう。"
    },
    // ===================== 季節の安全な日常シーン =====================
    {
      id: "decoy_spring_hanami",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_spring_hanami",
      onlySeasons: ["spring"],
      title: "桜の木の下にシートを広げて集まっている人たち",
      sceneDesc: "よく見ると、桜の木の下にレジャーシートを広げて、家族が笑顔でお弁当を食べながらお花見ピクニックを楽しんでいます。火や煙もなく安全です。",
      safeFeedback: "よく観察できたね！みんなで楽しくお花見ピクニックをしている安全な風景だったね。",
      wrongCallHint: "よく見てみよう！火事やトラブルではなく、家族が桜の下でお弁当を食べて楽しくお花見をしているよ。通報はいらないね！",
      explanation: "春の公園は人が多く集まります。火の気や困っている人がいないか拡大して確かめ、楽しいお花見なら安心して見守ろう。"
    },
    {
      id: "decoy_spring_planting",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "safe_spring_planting",
      onlySeasons: ["spring"],
      title: "商店街の歩道わきでしゃがみ込んでいる人たち",
      sceneDesc: "よく見ると、商店街の人と子どもたちがスコップとじょうろを持って、花壇に色とりどりの春の花を仲良く植えています。",
      safeFeedback: "ナイス観察！具合が悪いのではなく、みんなでお花を植えているところだったね。",
      wrongCallHint: "よく見てみよう！倒れているのではなく、スコップとじょうろで花壇にお花を植えているよ。通報はいらないね！",
      explanation: "しゃがみ込んでいる人を見ても、道具や表情をよく観察すれば安全な作業かどうか見分けることができます。"
    },
    {
      id: "decoy_summer_bon_odori",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_summer_bon_odori",
      onlySeasons: ["summer"],
      title: "夏祭りのやぐらの周りで大勢が手を上げて輪になっている",
      sceneDesc: "よく見ると、浴衣を着た街のみんなが太鼓の音に合わせて笑顔で手を振り、楽しく盆踊りを踊っています。けが人やトラブルはありません。",
      safeFeedback: "バッチリ見極めたね！みんな笑顔で夏祭りの盆踊りを楽しんでいるところだったね。",
      wrongCallHint: "よく見てみよう！助けを呼んだりケンカをしているのではなく、やぐらの周りで楽しく盆踊りを踊っているよ。通報はいらないね！",
      explanation: "お祭りの会場はにぎやかで人の動きも大きくなります。笑顔で楽しんでいるか、本当に困っている人がいないか落ち着いて見極めよう。"
    },
    {
      id: "decoy_summer_stalls",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "safe_summer_stalls",
      onlySeasons: ["summer"],
      title: "夏祭りの屋台の前から白い湯気と大きな声がする",
      sceneDesc: "よく見ると、綿あめ屋さんや焼きとうもろこし屋さんの前でお客さんが笑顔で並んでいて、おいしい湯気が出ているだけです。炎や焦げた煙はありません。",
      safeFeedback: "よく気づいたね！火事ではなく、おいしい屋台の湯気とにぎやかな呼び込みの声だったね。",
      wrongCallHint: "よく見てみよう！炎や黒い煙は出ておらず、親子が楽しそうに夏祭りの屋台でお買い物をしているよ。通報はいらないね！",
      explanation: "屋台の白い湯気と、火事の炎や黒い煙は大きくちがいます。よく拡大して危険がないか確認する目が大切だよ。"
    },
    {
      id: "decoy_autumn_leaves_play",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_autumn_leaves_play",
      onlySeasons: ["autumn"],
      title: "公園で赤や黄色の落ち葉の山に人が集まっている",
      sceneDesc: "よく見ると、子どもたちが赤や黄色のきれいな落ち葉を集めて、にこにこ笑いながら落ち葉アートを作って遊んでいます。火は使っていません。",
      safeFeedback: "よく観察できたね！たき火ではなく、きれいな落ち葉で楽しく遊んでいるところだったね。",
      wrongCallHint: "よく見てみよう！煙も火も出ておらず、子どもたちが落ち葉を集めて笑顔で遊んでいるよ。通報はいらないね！",
      explanation: "落ち葉が集まっていても、煙や火がなく子どもたちが安全に遊んでいるなら安心です。火の気がないか確認できたら見守ろう。"
    },
    {
      id: "decoy_autumn_harvest",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "safe_autumn_harvest",
      onlySeasons: ["autumn"],
      title: "家の庭先で長い棒を持って上を見上げている人たち",
      sceneDesc: "よく見ると、そのおうちの家族が庭の柿の木から実を収穫して、かごに仲良く入れています。みんな笑顔で安全に作業しています。",
      safeFeedback: "すごい観察力！不審者ではなく、おうちの庭で秋の柿を収穫している家族だったね。",
      wrongCallHint: "よく見てみよう！不審な行動ではなく、おうちの家族が庭の木から柿をとってかごに入れているよ。通報はいらないね！",
      explanation: "一見ふしぎな動きに見えても、家の人と一緒に行っている日常の作業なら安全です。表情や持ち物をよく観察しよう。"
    },
    {
      id: "decoy_winter_snowman",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_winter_snowman",
      onlySeasons: ["winter"],
      title: "雪の公園で子どもたちが大きな丸いかたまりを転がしている",
      sceneDesc: "よく見ると、暖かい手袋とマフラーをした子どもたちが、安全な広場で楽しそうに雪だるまを作っています。池の氷には近づいていません。",
      safeFeedback: "よく見極めたね！安全な広場で楽しく雪だるまを作っているところだったね。",
      wrongCallHint: "よく見てみよう！けが人や危険な場所ではなく、子どもたちが公園の広場で楽しく雪だるまを作っているよ。通報はいらないね！",
      explanation: "冬は池の氷や道路から離れた安全な広場で雪遊びをするのがルールです。安全に遊んでいる様子を確認できたら見守ろう。"
    },
    {
      id: "decoy_winter_snow_shovel",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "safe_winter_snow_shovel",
      onlySeasons: ["winter"],
      title: "雪の住宅街でスコップを持って道路わきに集まる大人たち",
      sceneDesc: "よく見ると、近所の大人が数人で協力して、みんながすべらないように歩道の雪かきをしています。屋根の雪が落ちない場所を選んで安全に作業しています。",
      safeFeedback: "ナイス観察！みんなが安全に歩けるように雪かきをしてくれていたんだね。",
      wrongCallHint: "よく見てみよう！事故やトラブルではなく、地域の大人が歩道の雪かきをして安全にしてくれているよ。通報はいらないね！",
      explanation: "雪の日は地域の人が協力して歩道をきれいにします。作業の邪魔にならないよう気をつけて感謝しよう。"
    }
  ];

  // src/data/scenariosFireMedical.ts
  var FIRE_SCENARIOS = [
    {
      id: "fire_01",
      category: "fire",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "smoke_house",
      title: "家から煙が出ている",
      sceneDesc: "住宅街の家の窓から、もくもくと煙が上がっています。",
      correctNumber: "119",
      numberHint: "火事や煙を見つけたときは、消防署につながる「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "家から煙が出て火事かもしれない", required: true },
        { id: "r2", label: "場所は住宅街の西側の家", required: true },
        { id: "r3", label: "中に人がいるか分からない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "場所がまったく分からない", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近づかず、安全な場所に避難して大人の人にも知らせる",
          verdict: "safe",
          feedback: "正解！煙や火は急に広がるから、安全な場所から助けを呼ぼう。"
        },
        {
          id: "a2",
          label: "バケツに水をくんで一人で消しに行く",
          verdict: "danger",
          feedback: "きけん！子どもだけで火に近づくと、煙を吸ったりやけどをするよ。"
        },
        {
          id: "a3",
          label: "家の中に入ってだれかいないか確かめる",
          verdict: "danger",
          feedback: "きけん！煙がこもった建物の中に入るのはとても危険だよ。"
        }
      ],
      explanation: "煙を見たらすぐ119番！場所・状況・人の有無・聞かれた連絡先を伝え、自分は近づかず安全な場所へ避難しよう。"
    },
    {
      id: "fire_02",
      category: "fire",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "fire_house",
      title: "住宅から炎が見えている",
      sceneDesc: "住宅街の2階建ての家から赤い炎と黒い煙が上がっています！",
      correctNumber: "119",
      numberHint: "火事のときは、すぐに消防車を呼べる「119番」にかけよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "住宅から炎と黒い煙が出ている", required: true },
        { id: "r2", label: "住宅街の南側の家", required: true },
        { id: "r3", label: "逃げ遅れた人がいるかもしれない", required: true },
        { id: "r4", label: "聞かれた自分の名前・連絡先を伝える", required: true },
        { id: "r5", label: "昨日の天気について伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "風上（煙が来ない方）の安全な場所へ離れ、周囲に「火事だ！」と知らせる",
          verdict: "safe",
          feedback: "大正解！煙を避けながら周りの人にも知らせるのが安全だよ。"
        },
        {
          id: "a2",
          label: "スマホで近くから写真を撮る",
          verdict: "danger",
          feedback: "きけん！火の粉や爆発、消防車のじゃまになることもあるよ。"
        },
        {
          id: "a3",
          label: "忘れ物を取りに建物へ戻る",
          verdict: "danger",
          feedback: "きけん！命がいちばん大切。絶対に燃えている建物へ戻らないで！"
        }
      ],
      explanation: "炎が見える大きな火事は一刻を争います。119番に通報し、煙を吸わない風上の安全な場所へ避難しましょう。"
    },
    {
      id: "fire_03",
      category: "fire",
      difficulty: "基本",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "smoke_shop",
      title: "商店街のお店から煙",
      sceneDesc: "商店街の飲食店の換気口から濃い煙と焦げくさいにおいが出ています。",
      correctNumber: "119",
      numberHint: "お店から煙が出ているときは消防の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "お店から濃い煙が出ている", required: true },
        { id: "r2", label: "商店街の中ほどのお店", required: true },
        { id: "r3", label: "お客さんが外へ避難している様子", required: true },
        { id: "r4", label: "自分の名前と連絡先を答える", required: true },
        { id: "r5", label: "お店のメニューを説明する", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "お店から離れて安全な広場へ移動し、近くの大人に知らせる",
          verdict: "safe",
          feedback: "正解！商店街はお店が並んでいるから、早く離れて知らせよう。"
        },
        {
          id: "a2",
          label: "店の中をのぞき込んで火元をさがす",
          verdict: "danger",
          feedback: "きけん！急に炎が噴き出したり煙を吸ってしまうおそれがあるよ。"
        },
        {
          id: "a3",
          label: "商店街の入り口に立って見物する",
          verdict: "danger",
          feedback: "きけん！消防車の通り道をふさいでしまうよ。"
        }
      ],
      explanation: "商店街は建物が近いので燃え広がりやすいです。すぐ119番し、消防車が通れるように安全な場所へ避難しましょう。"
    },
    {
      id: "fire_04",
      category: "fire",
      difficulty: "標準",
      locationId: "school",
      locationName: "学校",
      visualType: "smoke_school",
      title: "学校の校舎から煙が出ている",
      sceneDesc: "放課後の学校の校舎の窓から白い煙が流れ出ています。",
      correctNumber: "119",
      numberHint: "建物から煙が出ているときは「119番」で消防を呼ぼう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "学校の校舎の窓から煙が出ている", required: true },
        { id: "r2", label: "場所は小学校の校舎", required: true },
        { id: "r3", label: "校庭に数人の人がいるが校舎内は不明", required: true },
        { id: "r4", label: "自分の名前や連絡先を伝える", required: true },
        { id: "r5", label: "学校の時間割を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "校舎から離れた校庭の端へ避難し、先生や大人に知らせる",
          verdict: "safe",
          feedback: "正解！広い安全な場所へ避難して、すぐ大人に伝えよう。"
        },
        {
          id: "a2",
          label: "教室にランドセルを取りに行く",
          verdict: "danger",
          feedback: "きけん！荷物よりも命が大切。校舎の中には戻らないで！"
        },
        {
          id: "a3",
          label: "煙が出ている窓の下に集まる",
          verdict: "danger",
          feedback: "きけん！割れたガラスが落ちてきたり煙を吸う危険があるよ。"
        }
      ],
      explanation: "学校で煙を見たら、先生や近くの大人に知らせて119番！荷物を取りに戻らず、校舎から離れた安全な場所へ避難しよう。"
    },
    {
      id: "fire_05",
      category: "fire",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "trash_fire",
      title: "公園のゴミ箱から火が出ている",
      sceneDesc: "公園のベンチ横のゴミ箱から火と煙が立ち上っています。",
      correctNumber: "119",
      numberHint: "小さな火でも燃え広がる前に消防の「119番」へ連絡しよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "公園のゴミ箱が燃えている", required: true },
        { id: "r2", label: "公園のベンチの近く", required: true },
        { id: "r3", label: "近くにけが人はいない", required: true },
        { id: "r4", label: "通報している自分の名前・連絡先", required: true },
        { id: "r5", label: "公園のブランコの数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "火から離れて安全な場所へ行き、近くの大人に知らせる",
          verdict: "safe",
          feedback: "正解！ゴミ箱の中にはスプレー缶など破裂するものがあるかもしれないよ。"
        },
        {
          id: "a2",
          label: "足で踏み消そうとする",
          verdict: "danger",
          feedback: "きけん！靴や服に火が移ったり、中身が破裂してけがをするよ。"
        },
        {
          id: "a3",
          label: "そのうち消えると思って放っておく",
          verdict: "danger",
          feedback: "きけん！風で落ち葉や木に燃え広がると大きな火事になるよ。"
        }
      ],
      explanation: "ゴミ箱の火は中のスプレー缶などが破裂する危険もあります。近づかず119番し、周囲の大人に知らせましょう。"
    },
    {
      id: "fire_06",
      category: "fire",
      difficulty: "基本",
      locationId: "mountain",
      locationName: "裏山・林",
      visualType: "forest_fire",
      title: "裏山から煙が上がっている",
      sceneDesc: "街の北西にある裏山の木々から、大きな煙が立ち上っています！",
      correctNumber: "119",
      numberHint: "山や林の火事も、消防の「119番」に通報するよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "裏山の林から煙が上がっている", required: true },
        { id: "r2", label: "街の北西にある裏山", required: true },
        { id: "r3", label: "山の中に人がいるか分からない", required: true },
        { id: "r4", label: "聞かれた自分の名前・連絡先を伝える", required: true },
        { id: "r5", label: "車の台数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "山には近づかず、街の安全な場所にいる",
          verdict: "safe",
          feedback: "正解！山林火災は風で急に広がるから、絶対に山へ近づかないでね。"
        },
        {
          id: "a2",
          label: "どこが燃えているか山道を登って見に行く",
          verdict: "danger",
          feedback: "きけん！煙に巻かれたり、火に囲まれて逃げられなくなるよ。"
        },
        {
          id: "a3",
          label: "落ち葉を集めて火を止めようとする",
          verdict: "danger",
          feedback: "きけん！子どもだけで山火事に近づくのは絶対にだめだよ。"
        }
      ],
      explanation: "山林火災は乾燥や風で一気に広がります。遠くからでも煙を見つけたらすぐ119番し、山には近づかないようにしよう。"
    },
    {
      id: "fire_07",
      category: "fire",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "grass_fire",
      title: "駅近くの空き地で枯れ草が燃えている",
      sceneDesc: "駅前の空き地で枯れ草から火が出て、風で少しずつ広がっています。",
      correctNumber: "119",
      numberHint: "枯れ草が燃えているときは、早く「119番」で消防を呼ぼう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "空き地の枯れ草が燃えている", required: true },
        { id: "r2", label: "駅のすぐ近くの空き地", required: true },
        { id: "r3", label: "今のところけが人は見えない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "電車の出発時刻を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "風上の安全な場所へ離れ、駅員さんや大人に知らせる",
          verdict: "safe",
          feedback: "正解！駅員さんなど近くの大人にも伝えると安全に誘導してもらえるよ。"
        },
        {
          id: "a2",
          label: "木の枝で火をたたいて消そうとする",
          verdict: "danger",
          feedback: "きけん！火の粉が飛んで服に燃え移るおそれがあるよ。"
        },
        {
          id: "a3",
          label: "空き地のすぐそばで立ち止まって見ている",
          verdict: "danger",
          feedback: "きけん！風向きが変わると急に煙や炎がこちらに来るよ。"
        }
      ],
      explanation: "枯れ草火災は風にあおられると人の走る速さより早く広がることがあります。すぐ119番し、風上へ避難しましょう。"
    },
    {
      id: "fire_08",
      category: "fire",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "smoke_house",
      title: "物置から煙とパチパチ音",
      sceneDesc: "住宅街の家の庭にある物置から煙が出て、パチパチと音がしています。",
      correctNumber: "119",
      numberHint: "煙とパチパチ音がするときは火事のサイン！すぐ「119番」だよ。",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "庭の物置から煙と燃える音がしている", required: true },
        { id: "r2", label: "住宅街の家の庭", required: true },
        { id: "r3", label: "家の人がまだ気づいていないかもしれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "家の屋根の色は分からないと答える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "安全な距離を保って大きな声で周囲に知らせる",
          verdict: "safe",
          feedback: "正解！近づきすぎず、大きな声で大人や近所の人に知らせよう。"
        },
        {
          id: "a2",
          label: "物置のドアを開けて中を確認する",
          verdict: "danger",
          feedback: "きけん！急に空気が入ると炎が一気に噴き出すことがあるよ。"
        },
        {
          id: "a3",
          label: "庭のホースで水をかけに近づく",
          verdict: "danger",
          feedback: "きけん！物置の中に灯油や塗料があると危険。子どもだけで近づかないで！"
        }
      ],
      explanation: "閉じられた物置のドアを開けると、空気が入って急に燃え上がることがあります。119番して安全な場所から知らせよう。"
    },
    {
      id: "fire_09",
      category: "fire",
      difficulty: "応用",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "spark_pole",
      title: "お店の看板付近から火花と煙",
      sceneDesc: "商店街のお店の看板の配線からバチバチと火花が飛び、煙が出ています。",
      correctNumber: "119",
      numberHint: "火花と煙が出ているときは電気火災の危険！まず「119番」だよ。",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "看板の配線から火花と煙が出ている", required: true },
        { id: "r2", label: "商店街の東側のお店", required: true },
        { id: "r3", label: "通行人は今のところけがなし", required: true },
        { id: "r4", label: "自分の名前と連絡先を答える", required: true },
        { id: "r5", label: "お店の営業時間だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "看板の下から離れ、周りの人にも近づかないよう知らせる",
          verdict: "safe",
          feedback: "正解！感電や落下物の危険もあるから、しっかり離れよう。"
        },
        {
          id: "a2",
          label: "水をかけて火花を止めようとする",
          verdict: "danger",
          feedback: "きけん！電気の火事に水をかけると感電するおそれがあるよ！"
        },
        {
          id: "a3",
          label: "配線を棒でつついてみる",
          verdict: "danger",
          feedback: "きけん！絶対に電気の線や看板に触れてはいけないよ。"
        }
      ],
      explanation: "電気の火花や煙には絶対に水をかけたり触ったりしてはいけません。すぐ119番し、周囲の人と一緒に離れましょう。"
    },
    {
      id: "fire_10",
      category: "fire",
      difficulty: "応用",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "fire_house",
      title: "ベランダから黒い煙が出ている",
      sceneDesc: "住宅街の2階ベランダから黒い煙が上がり、洗濯物が燃え始めています。",
      correctNumber: "119",
      numberHint: "火と黒い煙が見えたら迷わず消防の「119番」に通報しよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "2階ベランダから黒い煙と火が出ている", required: true },
        { id: "r2", label: "住宅街の角の家の2階", required: true },
        { id: "r3", label: "家の中に人がいるか分からない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "洗濯物の色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "道路の安全な場所へ離れ、近くの大人に知らせる",
          verdict: "safe",
          feedback: "正解！燃えた物が落ちてくることもあるから、建物から離れよう。"
        },
        {
          id: "a2",
          label: "ベランダの下に立って大声で呼び続ける",
          verdict: "danger",
          feedback: "きけん！燃えている物が真下に落ちてくる危険があるよ。"
        },
        {
          id: "a3",
          label: "玄関から中に入って様子を見る",
          verdict: "danger",
          feedback: "きけん！煙が充満しているかもしれないから中に入らないで！"
        }
      ],
      explanation: "2階からの火事では燃えた物が落ちてくる危険もあります。建物から離れた安全な場所で119番し、大人に知らせましょう。"
    },
    {
      id: "fire_11",
      category: "fire",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "exhaust_smoke",
      subtle: true,
      title: "家の換気扇から黒い油煙とパチパチ音",
      sceneDesc: "よく見ると、住宅街の家の換気扇から普通の料理の湯気とはちがう黒い煙が出ていて、焦げくさいにおいとパチパチ音がしています！",
      correctNumber: "119",
      numberHint: "料理の白い湯気ではなく、黒い煙や焦げくさいにおいがするときは火事のサイン！すぐ「119番」だよ。",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "家の換気扇から黒い煙と焦げたにおいが出ている", required: true },
        { id: "r2", label: "住宅街の北側の家", required: true },
        { id: "r3", label: "家の中に人がいるかもしれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "料理のレシピを予想して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近づかず安全な場所へ離れ、近くの大人に「火事かもしれない！」と知らせる",
          verdict: "safe",
          feedback: "正解！台所の油火災は急に大きくなるから、安全な場所から大人と消防を呼ぼう。"
        },
        {
          id: "a2",
          label: "家のドアを開けて台所をのぞき込む",
          verdict: "danger",
          feedback: "きけん！急に炎や濃い煙が噴き出すことがあるよ。"
        },
        {
          id: "a3",
          label: "料理の煙だと思い込んでそのまま帰る",
          verdict: "danger",
          feedback: "きけん！黒い煙や焦げたにおいは火事の大事なサインだよ。"
        }
      ],
      explanation: "白い湯気とちがい、黒く濃い煙やパチパチ音・焦げくさいにおいは火事のサイン。見つけたらすぐ119番しましょう。"
    },
    {
      id: "fire_12",
      category: "fire",
      difficulty: "応用",
      locationId: "school",
      locationName: "学校",
      visualType: "lab_smoke",
      subtle: true,
      title: "学校の理科室の窓からきいろっぽい煙",
      sceneDesc: "よく見ると、学校の校舎の理科室らしい窓から、ふだんは見ないきいろっぽい煙が流れ出て、中で警報音が鳴っています！",
      correctNumber: "119",
      numberHint: "建物から異常な煙と警報音が出ているときは、消防の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "学校の理科室の窓からきいろっぽい煙が出て警報が鳴っている", required: true },
        { id: "r2", label: "小学校の校舎の2階あたり", required: true },
        { id: "r3", label: "中に人が残っているか分からない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "理科のテストの点数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "煙を吸わないよう風上の校庭へ離れ、すぐ先生や大人に知らせる",
          verdict: "safe",
          feedback: "大正解！薬品の煙は体に悪いこともあるから、絶対に吸い込まないよう離れよう。"
        },
        {
          id: "a2",
          label: "どんな実験か見に理科室まで行く",
          verdict: "danger",
          feedback: "きけん！薬品の煙や火で体を傷めるおそれがあるよ。"
        },
        {
          id: "a3",
          label: "窓の真下に立ってにおいをかいでみる",
          verdict: "danger",
          feedback: "きけん！有毒な煙かもしれないから絶対ににおいをかいではだめだよ。"
        }
      ],
      explanation: "理科室などからの異常な煙や警報音を見聞きしたら、煙を吸わない風上へ離れて先生と119番に知らせましょう。"
    },
    {
      id: "fire_13",
      category: "fire",
      difficulty: "標準",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "kitchen_oil_fire",
      title: "お弁当屋さんの厨房で鍋から炎",
      sceneDesc: "商店街のお弁当屋さんの奥で、揚げ物の鍋から大きな炎が上がって店員さんが慌てています！",
      correctNumber: "119",
      numberHint: "お店の鍋から炎が上がっている火事は、すぐ消防の「119番」を呼ぼう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "お弁当屋さんの厨房で油の鍋から炎が上がっている", required: true },
        { id: "r2", label: "商店街の中ほどのお弁当屋さん", required: true },
        { id: "r3", label: "お店の人が外へ出ようとしている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "からあげの値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "お店から離れて安全な広場へ移動し、周りの人にも知らせる",
          verdict: "safe",
          feedback: "正解！油の火事は一気に燃え上がるから、子どもはすぐ離れよう。"
        },
        {
          id: "a2",
          label: "コップやバケツの水を油の鍋にかけに行く",
          verdict: "danger",
          feedback: "きけん！燃えている油に水をかけると炎が爆発的に広がって大やけどするよ！"
        },
        {
          id: "a3",
          label: "お店の入り口で立ち止まってのぞき見る",
          verdict: "danger",
          feedback: "きけん！避難する人や消防隊のじゃまになってしまうよ。"
        }
      ],
      explanation: "燃えている油に水をかけると炎が一気に大きくなるので絶対にダメ！すぐ119番し、安全な場所へ避難しましょう。"
    },
    {
      id: "fire_14",
      category: "fire",
      difficulty: "応用",
      locationId: "river",
      locationName: "川・橋",
      visualType: "bbq_wildfire",
      title: "河川敷のバーベキューの火が草に燃え移った",
      sceneDesc: "河川敷のバーベキューの火の粉が風で飛び、まわりの乾いた草むらに燃え移って炎が広がり始めています！",
      correctNumber: "119",
      numberHint: "バーベキューでも草むらに燃え移って広がっているときは火事！すぐ「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "バーベキューの火が河川敷の草に燃え移って広がっている", required: true },
        { id: "r2", label: "川の橋の近くの河川敷", required: true },
        { id: "r3", label: "風があってどんどん広がりそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "焼いていたお肉の種類を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "堤防の上の風上の安全な場所へ離れ、大人に知らせる",
          verdict: "safe",
          feedback: "大正解！河川敷は風が強く火が広がりやすいから、すぐ堤防の上へ逃げよう。"
        },
        {
          id: "a2",
          label: "川まで水をくみに行って一人で消そうとする",
          verdict: "danger",
          feedback: "きけん！火に近づいたり川に落ちたりして二重に危険だよ。"
        },
        {
          id: "a3",
          label: "バーベキューだから大丈夫と思って見ているだけ",
          verdict: "danger",
          feedback: "きけん！草むらに燃え移ったらもう立派な火事。すぐ119番しよう！"
        }
      ],
      explanation: "安全なバーベキューとちがい、草むらに火が移ったらすぐ119番！河川敷は風が通りやすいので早く風上へ避難しよう。"
    },
    {
      id: "fire_15",
      category: "fire",
      difficulty: "標準",
      locationId: "park",
      locationName: "公園",
      visualType: "smoldering_leaves",
      subtle: true,
      title: "公園の落ち葉の山からうすい煙と焦げくさいにおい",
      sceneDesc: "よく見ると、公園のすみの落ち葉の山から細い煙がずっと出ていて、下の方が赤くくすぶっています！",
      correctNumber: "119",
      numberHint: "まだ大きな炎がなくても、くすぶって煙が出ている落ち葉は火事のもと！すぐ「119番」しよう。",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "公園の落ち葉の山がくすぶって煙が出ている", required: true },
        { id: "r2", label: "公園の木のそばの落ち葉置き場", required: true },
        { id: "r3", label: "近くにけが人はいないが木に燃え移りそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "落ち葉の枚数を数えて伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近づかずに安全な場所から近くの大人に知らせる",
          verdict: "safe",
          feedback: "正解！小さな煙でも風で一気に燃え上がるから、早めの連絡が街を守るよ。"
        },
        {
          id: "a2",
          label: "落ち葉を手でかき分けて火種をさがす",
          verdict: "danger",
          feedback: "きけん！やけどをしたり、空気が入って急に炎が出るおそれがあるよ。"
        },
        {
          id: "a3",
          label: "炎が見えないからそのまま放っておく",
          verdict: "danger",
          feedback: "きけん！くすぶった火はあとから大きな火事になることが多いよ。"
        }
      ],
      explanation: "炎がまだ見えなくても、落ち葉やゴミから煙と焦げくさいにおいがしたら火事の前ぶれ。早めに119番して大人に知らせよう。"
    }
  ];
  var MEDICAL_SCENARIOS = [
    {
      id: "med_01",
      category: "medical",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "collapsed_person",
      title: "公園で人が倒れている",
      sceneDesc: "公園の歩道で、大人がぐったりして倒れたまま動けません。",
      correctNumber: "119",
      numberHint: "急病人や倒れている人を見たら、救急車を呼ぶ「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "人が倒れて動けない状態", required: true },
        { id: "r2", label: "場所は公園の歩道", required: true },
        { id: "r3", label: "呼びかけても返事が弱く具合が悪そう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "公園の木の数を数えて伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "周囲の安全を確かめ、近くの大人を呼んで一緒に見守る",
          verdict: "safe",
          feedback: "正解！安全を確かめて大人に助けを求め、救急車の到着を待とう。"
        },
        {
          id: "a2",
          label: "一人で無理やり抱き上げて運ぼうとする",
          verdict: "danger",
          feedback: "きけん！無理に動かすとけがや病気が悪化することがあるよ。"
        },
        {
          id: "a3",
          label: "眠っているだけだと思って通り過ぎる",
          verdict: "danger",
          feedback: "きけん！命に関わる急病かもしれないから、大人と一緒に確認しよう。"
        }
      ],
      explanation: "人が倒れていたらすぐ119番！無理に動かさず、周りの大人を呼んで救急車を誘導できるように見守りましょう。"
    },
    {
      id: "med_02",
      category: "medical",
      difficulty: "基本",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "collapsed_person",
      title: "商店街で胸を押さえて座り込む人",
      sceneDesc: "商店街のベンチで、お年寄りが胸を押さえてとても苦しそうにしています。",
      correctNumber: "119",
      numberHint: "胸が苦しそうな急病人は、すぐ救急車の「119番」を呼ぼう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "お年寄りが胸を押さえて苦しそう", required: true },
        { id: "r2", label: "商店街の真ん中にあるベンチ", required: true },
        { id: "r3", label: "意識はあるが立ち上がれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "商店街のセールの内容を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近くの店員さんや大人を呼び、楽な姿勢で見守る",
          verdict: "safe",
          feedback: "正解！大人に助けを求めて、救急隊員が来るまで安心させよう。"
        },
        {
          id: "a2",
          label: "無理に立たせて歩かせる",
          verdict: "danger",
          feedback: "きけん！心臓などの病気の場合、動かすととても危険だよ。"
        },
        {
          id: "a3",
          label: "冷たいジュースを無理やり飲ませる",
          verdict: "danger",
          feedback: "きけん！苦しそうなときに飲ませると、のどに詰まることがあるよ。"
        }
      ],
      explanation: "胸の痛みや強い苦しさは急いで病院に行く必要があります。119番して、近くの大人と一緒に救急車の到着を待ちましょう。"
    },
    {
      id: "med_03",
      category: "medical",
      difficulty: "基本",
      locationId: "school",
      locationName: "学校",
      visualType: "collapsed_person",
      title: "校庭で熱中症のように倒れた",
      sceneDesc: "暑い日、学校の校庭で走っていた人がふらふらして倒れ込んでしまいました。",
      correctNumber: "119",
      numberHint: "熱中症で倒れて動けないときは、救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "暑さで倒れてふらついている人がいる", required: true },
        { id: "r2", label: "小学校の校庭", required: true },
        { id: "r3", label: "顔が赤く、呼びかけへの返事がぼんやりしている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "今日の給食の献立を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "先生や近くの大人を呼び、日陰や涼しい場所へ運ぶのを手伝ってもらう",
          verdict: "safe",
          feedback: "正解！大人を呼んで体を冷やし、救急車を待とう。"
        },
        {
          id: "a2",
          label: "日当たりのよい校庭にそのまま寝かせておく",
          verdict: "danger",
          feedback: "きけん！直射日光を浴び続けると体温がどんどん上がってしまうよ。"
        },
        {
          id: "a3",
          label: "意識がぼんやりしているのに水をぐいぐい飲ませる",
          verdict: "danger",
          feedback: "きけん！意識がはっきりしないときに水を飲ませると気管に入る危険があるよ。"
        }
      ],
      explanation: "熱中症で意識がぼんやりしているときはすぐ119番！先生や大人と一緒に日陰へ移し、首やわきを冷やしながら待とう。"
    },
    {
      id: "med_04",
      category: "medical",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "bike_crash",
      title: "自転車で転倒して頭を打った",
      sceneDesc: "住宅街の道で自転車が転倒し、乗っていた人が頭を押さえて起き上がれません。",
      correctNumber: "119",
      numberHint: "頭を強く打って動けないけが人は、救急の「119番」を呼ぼう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "自転車で転んで頭を打った人がいる", required: true },
        { id: "r2", label: "住宅街の道路わき", required: true },
        { id: "r3", label: "けが人は1人で起き上がれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "自転車の値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "車が来ないか安全を確かめ、近くの大人に助けを呼ぶ",
          verdict: "safe",
          feedback: "正解！道路では車に気をつけて、大人と一緒に見守ろう。"
        },
        {
          id: "a2",
          label: "けが人の頭を強くゆすって起こす",
          verdict: "danger",
          feedback: "きけん！頭や首を打っているときは、動かすと悪化することがあるよ。"
        },
        {
          id: "a3",
          label: "車道の真ん中に立って手を振る",
          verdict: "danger",
          feedback: "きけん！自分が車にひかれてしまうおそれがあるよ。"
        }
      ],
      explanation: "自転車の転倒で頭を打ったときは119番！自分も車に気をつけながら、無理に動かさず大人の人と一緒に見守りましょう。"
    },
    {
      id: "med_05",
      category: "medical",
      difficulty: "標準",
      locationId: "park",
      locationName: "公園",
      visualType: "playground_fall",
      title: "公園の遊具から落ちて腕が動かない",
      sceneDesc: "公園のすべり台の下で子どもが転落し、腕を押さえて泣いています。",
      correctNumber: "119",
      numberHint: "高い場所から落ちて強い痛みがあるけが人は「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "遊具から落ちて腕をけがしている", required: true },
        { id: "r2", label: "公園のすべり台のそば", required: true },
        { id: "r3", label: "けが人は子ども1人、意識はある", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "すべり台の色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "腕を無理に引っ張らず、近くの大人を呼んで声をかける",
          verdict: "safe",
          feedback: "正解！骨が折れているかもしれないから、動かさず大人を呼ぼう。"
        },
        {
          id: "a2",
          label: "痛い腕をぐいっと引っ張って治そうとする",
          verdict: "danger",
          feedback: "きけん！骨折していたらさらにひどくなってしまうよ。"
        },
        {
          id: "a3",
          label: "背中に背負って家まで運ぶ",
          verdict: "danger",
          feedback: "きけん！落ちて転ぶと二人ともけがをしてしまうよ。"
        }
      ],
      explanation: "遊具からの転落で腕や足が動かないときは骨折のおそれがあります。無理に動かさず大人を呼び、119番しましょう。"
    },
    {
      id: "med_06",
      category: "medical",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "collapsed_person",
      title: "駅前で急に倒れた人がいる",
      sceneDesc: "駅の改札の外で、歩いていた人が急に倒れて返事がありません。",
      correctNumber: "119",
      numberHint: "意識がない・返事がない急病人は一刻も早く「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "人が急に倒れて返事がない", required: true },
        { id: "r2", label: "駅の入り口の広場", required: true },
        { id: "r3", label: "倒れているのは1人、意識がなさそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "切符の買い方を聞く", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ駅員さんや周りの大人に知らせ、AEDを持ってきてもらうよう頼む",
          verdict: "safe",
          feedback: "すばらしい！駅にはAEDがあることが多いから、大人に知らせよう。"
        },
        {
          id: "a2",
          label: "だれも呼ばずに一人でじっと見ているだけ",
          verdict: "danger",
          feedback: "きけん！意識がないときは1分1秒が大切。すぐ大人と119番を呼ぼう！"
        },
        {
          id: "a3",
          label: "人の輪の中に入って押しくらまんじゅうする",
          verdict: "danger",
          feedback: "きけん！助けに来る人のじゃまになってしまうよ。"
        }
      ],
      explanation: "返事がないときはすぐ119番とAED！駅員さんや周りの大人に大きな声で助けを求めましょう。"
    },
    {
      id: "med_07",
      category: "medical",
      difficulty: "標準",
      locationId: "river",
      locationName: "川・橋",
      visualType: "collapsed_person",
      title: "川沿いの階段で転んで足が動かない",
      sceneDesc: "川辺の階段で足を滑らせた人が座り込み、足首から血が出て動けません。",
      correctNumber: "119",
      numberHint: "けがをして動けない人がいるときは、救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "階段で転んで足をけがし動けない人がいる", required: true },
        { id: "r2", label: "川沿いの橋の近くの階段", required: true },
        { id: "r3", label: "けが人は1人、意識ははっきりしている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "川の魚の名前を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "自分は川に落ちない安全な場所から大人を呼ぶ",
          verdict: "safe",
          feedback: "正解！川辺の階段は滑りやすいから、自分も安全第一で行動しよう。"
        },
        {
          id: "a2",
          label: "急いで階段を駆け下りて引っ張り上げる",
          verdict: "danger",
          feedback: "きけん！自分も滑って川に落ちたりけがをするおそれがあるよ。"
        },
        {
          id: "a3",
          label: "川の水で傷口を洗おうと水辺に引きずる",
          verdict: "danger",
          feedback: "きけん！川の水はばい菌があり、水辺は転落の危険もあるよ。"
        }
      ],
      explanation: "川沿いでのけがは二次事故に注意。自分が安全な位置にいることを確認して119番し、近くの大人に助けを求めよう。"
    },
    {
      id: "med_08",
      category: "medical",
      difficulty: "応用",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "choking_person",
      title: "のどを詰まらせて苦しそうな人",
      sceneDesc: "商店街のベンチで食べ物を食べていた人が、のどを押さえて声が出なくなっています。",
      correctNumber: "119",
      numberHint: "のどに物が詰まって息ができないのは緊急事態！すぐ「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "のどに食べ物が詰まって苦しそうにしている", required: true },
        { id: "r2", label: "商店街のパン屋さんの前", required: true },
        { id: "r3", label: "声が出ず、とても苦しそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "パンの値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ近くの大人や店員さんに「のどが詰まっています！」と助けを呼ぶ",
          verdict: "safe",
          feedback: "正解！一刻を争うから、すぐ大人に応急手当と119番を頼もう。"
        },
        {
          id: "a2",
          label: "様子を見てしばらく待つ",
          verdict: "danger",
          feedback: "きけん！息ができない状態はとても危険。すぐに助けを呼ぼう！"
        },
        {
          id: "a3",
          label: "口の中に指を無理やり入れる",
          verdict: "danger",
          feedback: "きけん！奥に押し込んでしまったり、指をかまれる危険があるよ。"
        }
      ],
      explanation: "のどを両手で押さえるのは窒息のサイン。すぐ119番し、近くの大人に背中をたたくなどの応急処置を頼みましょう。"
    },
    {
      id: "med_09",
      category: "medical",
      difficulty: "応用",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "collapsed_person",
      title: "庭先でハチに刺されてぐったり",
      sceneDesc: "住宅街の庭先で、ハチに刺された人が顔色が悪くなりぐったり座り込んでいます。",
      correctNumber: "119",
      numberHint: "ハチに刺されてぐったり・顔色が悪いときは重いアレルギーの危険！すぐ「119番」だよ。",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "ハチに刺されて顔色が悪くぐったりしている", required: true },
        { id: "r2", label: "住宅街の東側の家の前", required: true },
        { id: "r3", label: "意識が弱くなりかけている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "庭の花の名前を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "ハチが近くにいないか気をつけ、安全な距離から大人を呼ぶ",
          verdict: "safe",
          feedback: "正解！自分も刺されないように気をつけて、すぐ大人と救急車を呼ぼう。"
        },
        {
          id: "a2",
          label: "ハチを手で追い払おうと暴れる",
          verdict: "danger",
          feedback: "きけん！ハチを刺激すると自分も刺されてしまうよ。"
        },
        {
          id: "a3",
          label: "少し休めば治ると思って帰る",
          verdict: "danger",
          feedback: "きけん！ハチ毒のアレルギーは急に重くなることがあるよ。"
        }
      ],
      explanation: "ハチに刺されて顔色が悪い・息苦しい・ぐったりしているときはすぐ119番！ハチを刺激せず安全な場所から助けを呼ぼう。"
    },
    {
      id: "med_10",
      category: "medical",
      difficulty: "応用",
      locationId: "station",
      locationName: "駅",
      visualType: "collapsed_person",
      title: "駅前でけいれんを起こして倒れた",
      sceneDesc: "駅のロータリーわきで、人が倒れて体がガタガタ震えています。",
      correctNumber: "119",
      numberHint: "急に倒れてけいれんしているときは、救急の「119番」を呼ぼう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "人が倒れてけいれんを起こしている", required: true },
        { id: "r2", label: "駅のロータリーの歩道", required: true },
        { id: "r3", label: "倒れているのは1人、返事ができない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "バスの行き先を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "周りの危ない物から離し、すぐ駅員さんや大人を呼ぶ",
          verdict: "safe",
          feedback: "正解！頭をぶつけないように周りを確認して、すぐ大人を呼ぼう。"
        },
        {
          id: "a2",
          label: "体を力いっぱい押さえつける",
          verdict: "danger",
          feedback: "きけん！無理に押さえつけるとかえってけがをさせてしまうよ。"
        },
        {
          id: "a3",
          label: "口の中にタオルや指を入れる",
          verdict: "danger",
          feedback: "きけん！息ができなくなったり指をかまれるので絶対にだめだよ。"
        }
      ],
      explanation: "けいれんしている人を見たら、押さえつけたり口に物を入れず、周りの安全を確かめて大人を呼び119番しましょう。"
    },
    {
      id: "med_11",
      category: "medical",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "bench_slump",
      subtle: true,
      title: "駅のベンチで顔色が真っ白になりうずくまる人",
      sceneDesc: "よく見ると、駅のベンチで座っている人が顔面蒼白で冷や汗をかき、お腹を押さえて小さくうめいています。",
      correctNumber: "119",
      numberHint: "ただ休んでいるのではなく、顔色が真っ白でとても苦しそうな急病人！すぐ救急の「119番」だよ。",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "ベンチで顔色が真っ白になりうずくまって苦しそうな人がいる", required: true },
        { id: "r2", label: "駅の改札の近くのベンチ", required: true },
        { id: "r3", label: "1人で動けず冷や汗をかいている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "駅の時計の針の色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ駅員さんや近くの大人を呼び、そばで見守る",
          verdict: "safe",
          feedback: "正解！顔色が悪く動けない急病人は、すぐ駅員さんと救急車を呼ぼう。"
        },
        {
          id: "a2",
          label: "休んでいるだけだと思って声をかけず帰る",
          verdict: "danger",
          feedback: "きけん！顔色が真っ白でうずくまっているのは重い急病のサインかもしれないよ。"
        },
        {
          id: "a3",
          label: "背中を強くたたいて元気を出させようとする",
          verdict: "danger",
          feedback: "きけん！具合の悪い人の体を強くたたくと悪化することがあるよ。"
        }
      ],
      explanation: "ベンチに座っていても、顔色が真っ白・冷や汗・うめき声があれば急病のサイン。すぐ駅員さんや大人を呼んで119番しましょう。"
    },
    {
      id: "med_12",
      category: "medical",
      difficulty: "応用",
      locationId: "school",
      locationName: "学校",
      visualType: "allergy_reaction",
      title: "学校の昇降口で急に息苦しさとじんましんが出た",
      sceneDesc: "学校の昇降口でおやつを食べたばかりの子どもが、急に顔が赤くなって息が苦しそうにしゃがみ込んでいます！",
      correctNumber: "119",
      numberHint: "急な息苦しさや重いアレルギー症状は命に関わる救急！すぐ「119番」を呼ぼう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "急に顔が赤くなり息が苦しそうにしゃがみ込んでいる子がいる", required: true },
        { id: "r2", label: "小学校の昇降口", required: true },
        { id: "r3", label: "アレルギー反応かもしれない、息が苦しそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "クラスの人数だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ保健室の先生や職員室の大人を大声で呼び、その子から離れない大人に託す",
          verdict: "safe",
          feedback: "大正解！重いアレルギーは時間が大切。すぐ先生に知らせて119番しよう。"
        },
        {
          id: "a2",
          label: "少し休めば治るからと教室まで一人で歩かせる",
          verdict: "danger",
          feedback: "きけん！急に歩かせたり目を離すと倒れてしまうおそれがあるよ。"
        },
        {
          id: "a3",
          label: "自分のおやつや飲み物を代わりに食べさせる",
          verdict: "danger",
          feedback: "きけん！息が苦しいときに飲食させるとさらに危険だよ。"
        }
      ],
      explanation: "食べ物のあとなどに急に息苦しくなるのは重いアレルギー（アナフィラキシー）の危険があります。すぐ先生と119番へ！"
    },
    {
      id: "med_13",
      category: "medical",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "ladder_fall",
      title: "庭の脚立から落ちて腰を押さえて動けない",
      sceneDesc: "住宅街の庭先で、木の枝を切っていた人が高い脚立から落ちてしまい、腰を押さえて起き上がれません。",
      correctNumber: "119",
      numberHint: "高いところから落ちて腰や背中が痛くて動けないときは、救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "脚立から落ちて腰を押さえて動けない人がいる", required: true },
        { id: "r2", label: "住宅街の南西の家の庭先", required: true },
        { id: "r3", label: "けが人は1人、意識はあるが動けない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "庭の木の高さを当てずっぽうで伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "無理に起こさず、近くの家の大人を呼んで救急車を待つ",
          verdict: "safe",
          feedback: "正解！腰や背中を打ったときは動かさずに救急隊を待つのがいちばん安全だよ。"
        },
        {
          id: "a2",
          label: "両腕を引っ張って家の中まで運ぼうとする",
          verdict: "danger",
          feedback: "きけん！背骨や腰をけがしているときに動かすと症状が重くなるよ。"
        },
        {
          id: "a3",
          label: "倒れた脚立に登って枝切りを代わりにする",
          verdict: "danger",
          feedback: "きけん！自分も落ちてけがをしてしまうよ。"
        }
      ],
      explanation: "高い場所からの転落で腰や背中が痛いときは、動かさずにすぐ119番！近くの大人と一緒に救急隊を待ちましょう。"
    },
    {
      id: "med_14",
      category: "medical",
      difficulty: "応用",
      locationId: "park",
      locationName: "公園",
      visualType: "collapsed_person",
      subtle: true,
      title: "暑い日の砂場わきでぐったりして返事がぼんやり",
      sceneDesc: "よく見ると、日当たりの強い公園の砂場わきで、子どもがぐったり座り込んで顔が真っ赤になり、返事がぼんやりしています。",
      correctNumber: "119",
      numberHint: "暑い日にぐったりして返事がぼんやりしているのは重い熱中症！すぐ「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "暑さでぐったりして返事がぼんやりしている子どもがいる", required: true },
        { id: "r2", label: "公園の砂場のそば", required: true },
        { id: "r3", label: "顔が真っ赤で自分で水分をとれなさそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "砂場のスコップの数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ近くの大人を呼び、日陰へ移して体を冷やすのを手伝ってもらう",
          verdict: "safe",
          feedback: "大正解！熱中症は早く体を冷やすことと119番が命を救うよ。"
        },
        {
          id: "a2",
          label: "日向にそのまま座らせて様子を見る",
          verdict: "danger",
          feedback: "きけん！日差しを浴び続けるとどんどん危険な状態になるよ。"
        },
        {
          id: "a3",
          label: "ぼんやりしている子の口に無理やり水を流し込む",
          verdict: "danger",
          feedback: "きけん！意識がはっきりしないときに無理に飲ませるとむせて危険だよ。"
        }
      ],
      explanation: "暑い日に「ぐったり・返事がぼんやり・自分で水を飲めない」は重い熱中症のサイン。すぐ119番して大人と一緒に日陰で冷やそう。"
    },
    {
      id: "med_15",
      category: "medical",
      difficulty: "標準",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "bleeding_glass",
      title: "割れたビンで足を深く切って血が止まらない",
      sceneDesc: "商店街の通路で落としたビンが割れ、転んだ人が足を深く切ってたくさんの血が出ています！",
      correctNumber: "119",
      numberHint: "深い切り傷で血がたくさん出て止まらないときは、すぐ救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "割れたガラスで足を深く切って血が止まらない人がいる", required: true },
        { id: "r2", label: "商店街の通路の真ん中あたり", required: true },
        { id: "r3", label: "けが人は1人、意識はあるが出血が多い", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "割れたビンの飲み物の味を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "割れたガラスを踏まないように気をつけ、お店の人や大人をすぐ呼ぶ",
          verdict: "safe",
          feedback: "正解！ガラス片で自分もけがをしないようにして、大人に止血と119番を頼もう。"
        },
        {
          id: "a2",
          label: "素手で割れたガラスを拾い集める",
          verdict: "danger",
          feedback: "きけん！自分の手も深く切ってしまうよ。"
        },
        {
          id: "a3",
          label: "けが人の血を素手で直接さわって拭く",
          verdict: "danger",
          feedback: "きけん！清潔なガーゼやビニール袋を使って大人が手当てするのが安全だよ。"
        }
      ],
      explanation: "出血が多い深い傷はすぐ119番！割れたガラスに気をつけながら、近くの大人を呼んで清潔な布で押さえてもらいましょう。"
    }
  ];

  // src/data/scenariosTrafficCrime.ts
  var TRAFFIC_SCENARIOS = [
    {
      id: "traf_01",
      category: "traffic",
      difficulty: "基本",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "car_crash",
      title: "交差点で車同士がぶつかった",
      sceneDesc: "交差点の真ん中で車同士が衝突し、運転手が痛そうにして動けません！",
      correctNumber: "119",
      numberHint: "交通事故でも「けが人がいる」ときは、命を助ける救急の「119番」を最優先しよう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "車同士がぶつかる交通事故が起きた", required: true },
        { id: "r2", label: "街の真ん中の大きな交差点", required: true },
        { id: "r3", label: "運転手がけがをして動けなさそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "車の色だけを伝えて電話を切る", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "歩道の安全な場所にとどまり、近くの大人に知らせる",
          verdict: "safe",
          feedback: "正解！車道に出るとほかの車にひかれる危険があるから歩道にいよう。"
        },
        {
          id: "a2",
          label: "車道に飛び出して車のドアを開けに行く",
          verdict: "danger",
          feedback: "きけん！ほかの車が走ってくるかもしれないから車道に出ないで！"
        },
        {
          id: "a3",
          label: "横断歩道の真ん中で立ち止まって見物する",
          verdict: "danger",
          feedback: "きけん！二次事故に巻き込まれるおそれがあるよ。"
        }
      ],
      explanation: "けが人がいる交通事故はまず119番（警察の110番も必要ですが人命が最優先）。車道に出ず、安全な歩道から知らせましょう。"
    },
    {
      id: "traf_02",
      category: "traffic",
      difficulty: "基本",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "car_bike_crash",
      title: "横断歩道で車と自転車が接触",
      sceneDesc: "交差点の横断歩道で車と自転車がぶつかり、自転車の人が倒れています。",
      correctNumber: "119",
      numberHint: "人が倒れてけがをしているときは、すぐ救急車の「119番」を呼ぼう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "車と自転車がぶつかった", required: true },
        { id: "r2", label: "大きな交差点の横断歩道", required: true },
        { id: "r3", label: "自転車の人が倒れて動けない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "場所がよく分からないと答える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "安全な歩道から近くの大人に助けを呼ぶ",
          verdict: "safe",
          feedback: "正解！自分が事故に巻き込まれないように歩道から助けを呼ぼう。"
        },
        {
          id: "a2",
          label: "一人で倒れた自転車を車道から引きずる",
          verdict: "danger",
          feedback: "きけん！走ってくる車から見えにくくてとても危ないよ。"
        },
        {
          id: "a3",
          label: "事故のすぐ横をすり抜けて横断する",
          verdict: "danger",
          feedback: "きけん！混乱した車が急に動くこともあるから近づかないで。"
        }
      ],
      explanation: "横断歩道での事故で人が倒れていたらすぐ119番！車道には出ず、歩道の安全な場所から大人に知らせましょう。けが人がいる事故では、警察への110番も必要だよ。"
    },
    {
      id: "traf_03",
      category: "traffic",
      difficulty: "基本",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "bike_crash",
      title: "商店街の角でバイクが転倒",
      sceneDesc: "商店街の入り口の角でバイクが転倒し、運転手が足を押さえて動けません。",
      correctNumber: "119",
      numberHint: "けがをして動けない人がいる事故は「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "バイクが転倒してけが人がいる", required: true },
        { id: "r2", label: "商店街の入り口の角", required: true },
        { id: "r3", label: "運転手1人が足を押さえて動けない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "お店の看板の色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "安全な歩道に下がり、お店の大人に知らせる",
          verdict: "safe",
          feedback: "正解！ガソリンが漏れることもあるから近づきすぎず大人を呼ぼう。"
        },
        {
          id: "a2",
          label: "重いバイクを一人で起こそうとする",
          verdict: "danger",
          feedback: "きけん！バイクは重くマフラーも熱いのでやけどやけがをするよ。"
        },
        {
          id: "a3",
          label: "運転手のヘルメットを無理やり脱がせる",
          verdict: "danger",
          feedback: "きけん！首をけがしているかもしれないから無理に外さないで！"
        }
      ],
      explanation: "転倒したバイクはマフラーが熱く、燃料が漏れる危険もあります。触れずに119番し、周りの大人に知らせましょう。けが人がいる事故では、警察への110番も必要だよ。"
    },
    {
      id: "traf_04",
      category: "traffic",
      difficulty: "標準",
      locationId: "river",
      locationName: "川・橋",
      visualType: "car_wall_crash",
      title: "橋の上で車がガードレールに衝突",
      sceneDesc: "川にかかる橋の上で車がガードレールにぶつかり、ボンネットから煙が出ています！",
      correctNumber: "119",
      numberHint: "車から煙が出ていてけが人や火災のおそれがあるときは「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "車がガードレールにぶつかり煙が出ている", required: true },
        { id: "r2", label: "川にかかる橋の上", required: true },
        { id: "r3", label: "運転手が車内に残っているかもしれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "川の深さを予想して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "橋のたもとの安全な歩道へ離れ、大人に知らせる",
          verdict: "safe",
          feedback: "正解！車が燃え出す危険もあるから、しっかり離れよう。"
        },
        {
          id: "a2",
          label: "煙が出ている車のボンネットを開けてみる",
          verdict: "danger",
          feedback: "きけん！高温の蒸気や炎が噴き出して大やけどをするよ。"
        },
        {
          id: "a3",
          label: "橋の車道に出て後ろの車を止める",
          verdict: "danger",
          feedback: "きけん！橋の上は逃げ場が少なくて車にひかれる危険があるよ。"
        }
      ],
      explanation: "事故車両から煙が出ているときは車両火災の危険があります。近づかず119番し、橋から離れた安全な場所へ避難しよう。事故のときは、警察への110番も必要だよ。"
    },
    {
      id: "traf_05",
      category: "traffic",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "car_crash",
      title: "駅前ロータリーで車と歩行者が接触",
      sceneDesc: "駅前のロータリーで車と歩行者が接触し、歩行者が地面に座り込んでいます。",
      correctNumber: "119",
      numberHint: "歩行者がけがをしている事故は、まず救急の「119番」を呼ぼう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "車と歩行者がぶつかる事故", required: true },
        { id: "r2", label: "駅の前のロータリー", required: true },
        { id: "r3", label: "歩行者が座り込んで痛がっている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "ロータリーのバス停の名前は言わない", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "歩道から駅員さんや近くの大人に知らせる",
          verdict: "safe",
          feedback: "正解！ロータリーはバスやタクシーも多いから歩道から助けを呼ぼう。"
        },
        {
          id: "a2",
          label: "車道に入って事故現場の真ん中で声をかける",
          verdict: "danger",
          feedback: "きけん！後ろから来るバスや車に気づかれず危険だよ。"
        },
        {
          id: "a3",
          label: "「大丈夫？」と聞いてすぐ立ち上がらせる",
          verdict: "danger",
          feedback: "きけん！強い衝撃を受けたあとは無理に動かさない方がいいよ。"
        }
      ],
      explanation: "駅前ロータリーは車が多い場所です。歩道の安全な場所から119番し、駅員さんや大人に知らせましょう。けが人がいる事故では、警察への110番も必要だよ。"
    },
    {
      id: "traf_06",
      category: "traffic",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "bike_crash",
      title: "住宅街の角で自転車同士が激突",
      sceneDesc: "住宅街の見通しの悪い角で自転車同士がぶつかり、1人が頭を打って動けません。",
      correctNumber: "119",
      numberHint: "頭を打って動けないけが人がいるときは「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "自転車同士がぶつかってけが人がいる", required: true },
        { id: "r2", label: "住宅街の角の道路", required: true },
        { id: "r3", label: "1人が頭を打って起き上がれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "近所の犬の名前を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "車が来ないか気をつけながら、近くの家の大人に助けを呼ぶ",
          verdict: "safe",
          feedback: "正解！見通しの悪い角は車に注意して、大人を呼ぼう。"
        },
        {
          id: "a2",
          label: "頭を打った人を無理に立たせて歩かせる",
          verdict: "danger",
          feedback: "きけん！頭を打ったときは動かさずに救急隊を待つのが安全だよ。"
        },
        {
          id: "a3",
          label: "道の真ん中にしゃがみ込んで見続ける",
          verdict: "danger",
          feedback: "きけん！曲がってくる車から見えなくて危ないよ。"
        }
      ],
      explanation: "自転車同士の事故でも大きなけがにつながります。頭を打って動けない人がいたら119番し、安全な位置から大人を呼ぼう。けが人がいる事故では、警察への110番も必要だよ。"
    },
    {
      id: "traf_07",
      category: "traffic",
      difficulty: "標準",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "cargo_spill",
      title: "トラックの荷物が崩れて道路をふさぐ",
      sceneDesc: "交差点でトラックの荷台から大きな箱が何個も落ち、道路がふさがって危険です。けが人はいません。",
      correctNumber: "110",
      numberHint: "けが人がおらず、道路の危険や交通整理が必要なときは警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "トラックから荷物が落ちて道路をふさいでいる", required: true },
        { id: "r2", label: "街の中心の大きな交差点", required: true },
        { id: "r3", label: "けが人はいないが車がぶつかりそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "箱の中身を想像して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "歩道の安全な場所にいて、車道には出ない",
          verdict: "safe",
          feedback: "正解！道路の片づけや交通整理は警察や大人にまかせよう。"
        },
        {
          id: "a2",
          label: "車道に飛び出して落ちた箱を拾いに行く",
          verdict: "danger",
          feedback: "きけん！交差点の車道に出るのはとても危ないよ。"
        },
        {
          id: "a3",
          label: "落ちた箱の上に登って遊ぶ",
          verdict: "danger",
          feedback: "きけん！車にぶつかったり崩れたりして大けがをするよ。"
        }
      ],
      explanation: "道路に大きな落下物があって事故につながりそうなときは警察（110番）へ！自分は絶対に車道へ出ないようにしよう。"
    },
    {
      id: "traf_08",
      category: "traffic",
      difficulty: "標準",
      locationId: "school",
      locationName: "学校",
      visualType: "car_bike_crash",
      title: "学校前の横断歩道で接触事故",
      sceneDesc: "学校の校門前の横断歩道で、車と自転車がぶつかり人が倒れています。",
      correctNumber: "119",
      numberHint: "倒れているけが人がいるときは、まず救急の「119番」に通報しよう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "車と自転車の事故で人が倒れている", required: true },
        { id: "r2", label: "小学校の校門の前の横断歩道", required: true },
        { id: "r3", label: "けが人は1人、地面に倒れたまま", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "学校のチャイムの音を説明する", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "校門の内側や安全な歩道へ下がり、すぐ先生を呼ぶ",
          verdict: "safe",
          feedback: "正解！学校の先生や大人にすぐ知らせて、安全な場所で見守ろう。"
        },
        {
          id: "a2",
          label: "車道に出て自転車をどかそうとする",
          verdict: "danger",
          feedback: "きけん！通りかかる車にぶつかる危険があるよ。"
        },
        {
          id: "a3",
          label: "倒れた人をみんなで取り囲んでのぞき込む",
          verdict: "danger",
          feedback: "きけん！救急隊員や大人の人の動きをじゃましてしまうよ。"
        }
      ],
      explanation: "学校の前での事故はすぐ先生に知らせて119番！車道には出ず、安全な場所から助けを呼びましょう。けが人がいる事故では、警察への110番も必要だよ。"
    },
    {
      id: "traf_09",
      category: "traffic",
      difficulty: "応用",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "car_crash",
      title: "交差点での追突事故（けが人なし・大渋滞）",
      sceneDesc: "交差点で車同士が軽くぶつかり、けが人はいませんが2台が動けず危険な渋滞が起きています。",
      correctNumber: "110",
      numberHint: "けが人がいない交通事故の対応や交通整理は警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "車同士がぶつかって交差点で止まっている", required: true },
        { id: "r2", label: "街の中心の交差点", required: true },
        { id: "r3", label: "運転手は外に出ていてけが人はいなさそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "消防車を5台呼んでほしいと言う", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "歩道の安全な場所から離れて通り、車道に出ない",
          verdict: "safe",
          feedback: "正解！事故現場の近くは車が急ハンドルを切ることがあるから離れよう。"
        },
        {
          id: "a2",
          label: "止まっている車の間をすり抜けて渡る",
          verdict: "danger",
          feedback: "きけん！死角から別の車やバイクが飛び出してくるよ。"
        },
        {
          id: "a3",
          label: "交差点の真ん中で手信号をして誘導する",
          verdict: "danger",
          feedback: "きけん！交通整理は警察官の仕事。子どもが車道に出てはだめだよ。"
        }
      ],
      explanation: "けが人がいない交通事故は警察（110番）が対応します。現場の近くでは車の間をすり抜けず、安全に離れましょう。"
    },
    {
      id: "traf_10",
      category: "traffic",
      difficulty: "応用",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "car_wall_crash",
      title: "狭い道で車が塀に衝突・運転手が動けない",
      sceneDesc: "住宅街の狭い道で車が家の塀にぶつかり、運転手がハンドルに伏せて動けません。",
      correctNumber: "119",
      numberHint: "運転手が動けないときは急病や大けがのおそれ！すぐ救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "車が塀にぶつかり運転手が動けない", required: true },
        { id: "r2", label: "住宅街の西側の通り", required: true },
        { id: "r3", label: "運転手が意識を失っているかもしれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "塀のブロックの数を数える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "車の前後に立たず、安全な距離をとって近くの大人を呼ぶ",
          verdict: "safe",
          feedback: "正解！車が急に動き出すかもしれないから、前や後ろには立たないでね。"
        },
        {
          id: "a2",
          label: "車の真正面に立って窓をのぞき込む",
          verdict: "danger",
          feedback: "きけん！アクセルを踏んだまま車が急に動き出す危険があるよ。"
        },
        {
          id: "a3",
          label: "壊れた塀のそばに近づいて中を見る",
          verdict: "danger",
          feedback: "きけん！崩れかけた塀が倒れてくるおそれがあるよ。"
        }
      ],
      explanation: "運転中の急病で事故が起きることもあります。車が急に動く危険があるので前後に立たず、119番して大人を呼びましょう。けが人がいる事故では、警察への110番も必要だよ。"
    },
    {
      id: "traf_11",
      category: "traffic",
      difficulty: "応用",
      locationId: "station",
      locationName: "駅",
      visualType: "crossing_stuck",
      title: "踏切のすぐそばで車が動かなくなり警報機が鳴り始めた！",
      sceneDesc: "駅の近くの線路わき（踏切）で車が動かなくなり、赤い警報灯が点滅し始めました！運転手は外に出ようとしています。",
      correctNumber: "110",
      numberHint: "踏切の緊急トラブルは非常ボタンとあわせて、警察の「110番」や駅員さんへすぐ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "踏切の中で車が動かなくなり電車が来そうで危険", required: true },
        { id: "r2", label: "駅のすぐ西側の踏切", required: true },
        { id: "r3", label: "運転手は外に出ようとしているが大変危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "電車の車体の色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "絶対に線路に入らず、踏切の外の非常ボタンを大人に頼んで離れて避難する",
          verdict: "safe",
          feedback: "大正解！線路には絶対入らず、すぐ外へ離れて非常ボタンや駅員さんに知らせよう！"
        },
        {
          id: "a2",
          label: "踏切の中に入って車の後ろを押して手伝う",
          verdict: "danger",
          feedback: "きけん！電車はすぐには止まれないから、絶対に線路の中に入ってはだめだよ！"
        },
        {
          id: "a3",
          label: "遮断機のすぐそばで電車が止まるか見ている",
          verdict: "danger",
          feedback: "きけん！衝突した破片が飛んでくるおそれがあるから大きく離れよう。"
        }
      ],
      explanation: "踏切で車が止まったら、絶対に中へ入らず大きく離れましょう。踏切の非常ボタンを押し、駅員さんや110番へすぐ知らせよう。"
    },
    {
      id: "traf_12",
      category: "traffic",
      difficulty: "標準",
      locationId: "park",
      locationName: "公園",
      visualType: "mirror_broken",
      subtle: true,
      title: "公園前のカーブミラーが折れて道路にはみ出している",
      sceneDesc: "よく見ると、公園の角のカーブミラーの柱が折れて車道にはみ出しています。けが人はいませんが、曲がる車が見えなくて危ないです。",
      correctNumber: "110",
      numberHint: "けが人がおらず道路の設備が壊れて通行が危ないときは、警察の「110番」に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "カーブミラーが折れて道路にはみ出している", required: true },
        { id: "r2", label: "公園の角の道路", required: true },
        { id: "r3", label: "けが人はいないが車にぶつかりそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "公園のすべり台の高さを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "割れた鏡や車道に近づかず、安全な歩道から大人に知らせる",
          verdict: "safe",
          feedback: "正解！割れた鏡や飛び出した柱は危ないから触れずに知らせよう。"
        },
        {
          id: "a2",
          label: "折れたミラーを素手で持ち上げて元の位置に戻す",
          verdict: "danger",
          feedback: "きけん！重くて割れた鏡で手を切ったり、車にぶつかる危険があるよ。"
        },
        {
          id: "a3",
          label: "ミラーが見えない角を走り抜けて渡る",
          verdict: "danger",
          feedback: "きけん！車が来ていても見えないから、よく止まって安全を確かめよう。"
        }
      ],
      explanation: "カーブミラーや標識が折れて道路が危険なときは警察（110番）や道路管理者へ連絡します。触れずに安全な場所から知らせよう。"
    },
    {
      id: "traf_13",
      category: "traffic",
      difficulty: "応用",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "car_bike_crash",
      title: "住宅街で車と自転車が接触し、車が止まらず走り去った",
      sceneDesc: "住宅街の道で車と自転車が接触！車はそのまま走り去り、自転車の人が肩を押さえてうずくまっています。",
      correctNumber: "119",
      numberHint: "ひき逃げは警察（110番）も必要だけど、まずけがをしている人の命を助ける「119番」を最優先しよう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "車と自転車がぶつかり、自転車の人がけがをしている", required: true },
        { id: "r2", label: "住宅街の真ん中の通り", required: true },
        { id: "r3", label: "けが人は1人で肩を押さえて動けない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "けが人のことは言わず車の話だけする", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "逃げた車を追いかけず、安全な歩道から大人を呼んでけが人を見守る",
          verdict: "safe",
          feedback: "大正解！けが人の救助が最優先。車の色や特徴を覚えて大人や警察に伝えよう。"
        },
        {
          id: "a2",
          label: "逃げた車を全力で追いかけて止める",
          verdict: "danger",
          feedback: "きけん！車にひかれたり、けが人を一人にしてしまうよ。"
        },
        {
          id: "a3",
          label: "けが人の腕を引っ張って家の前まで運ぶ",
          verdict: "danger",
          feedback: "きけん！骨折しているかもしれないから無理に動かさないでね。"
        }
      ],
      explanation: "ひき逃げ事故でも、けが人がいるときはまず命を助ける119番！あとから警察（110番）にも連絡し、覚えている車の色などを伝えよう。"
    },
    {
      id: "traf_14",
      category: "traffic",
      difficulty: "標準",
      locationId: "river",
      locationName: "川・橋",
      visualType: "car_crash",
      title: "橋の途中で車が故障して止まり後続車が危ない",
      sceneDesc: "川にかかる橋の上で車が故障して動かなくなり、後ろの車がよけきれずぶつかりそうです。けが人はいません。",
      correctNumber: "110",
      numberHint: "けが人がおらず、橋の上での交通整理や安全確保が必要なときは警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "橋の上で車が故障して止まり追突しそうで危険", required: true },
        { id: "r2", label: "川にかかる橋の真ん中あたり", required: true },
        { id: "r3", label: "けが人はいないが後ろの車が危ない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "川を流れる落ち葉の数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "橋の歩道を安全に渡りきり、橋の外から大人や警察に知らせる",
          verdict: "safe",
          feedback: "正解！橋の上はせまいので、車道には出ず橋の外の安全な場所から知らせよう。"
        },
        {
          id: "a2",
          label: "橋の車道に立って後ろの車に大きく手を振る",
          verdict: "danger",
          feedback: "きけん！スピードを出した車に気づかれずひかれるおそれがあるよ。"
        },
        {
          id: "a3",
          label: "橋の欄干（手すり）に登って様子を見る",
          verdict: "danger",
          feedback: "きけん！川に落ちる危険があるから絶対に登らないで！"
        }
      ],
      explanation: "橋の上や見通しの悪い場所で車が止まっていると追突事故が起きやすいです。けが人がなければ110番して安全に離れましょう。"
    },
    {
      id: "traf_15",
      category: "traffic",
      difficulty: "応用",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "oil_slick",
      subtle: true,
      title: "交差点の道路に油が広く漏れてバイクが滑りそう",
      sceneDesc: "よく見ると、交差点のアスファルトに虹色に光る油のような液体が広く広がり、強いにおいがしています！",
      correctNumber: "119",
      numberHint: "道路への大量の油やガソリン漏れは、火災や爆発の危険があるため消防の「119番」にも連絡するよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "道路に油のような液体が広く漏れてにおいがする", required: true },
        { id: "r2", label: "街の中心の大きな交差点", required: true },
        { id: "r3", label: "けが人はいないが滑ったり火がつきそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "きれいな虹色だったとだけ伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "油を踏んだり近づいたりせず、離れた歩道から大人に知らせる",
          verdict: "safe",
          feedback: "大正解！ガソリンや油はすべりやすく火がつく危険もあるから離れよう。"
        },
        {
          id: "a2",
          label: "車道に出てハンカチで油をふき取ろうとする",
          verdict: "danger",
          feedback: "きけん！車にひかれるうえ、油が肌や服につくととても危険だよ。"
        },
        {
          id: "a3",
          label: "油の上を自転車で勢いよく走り抜ける",
          verdict: "danger",
          feedback: "きけん！タイヤが滑って大転倒してしまうよ。"
        }
      ],
      explanation: "道路にガソリンや油が広く漏れているときは、スリップ事故だけでなく火災の危険もあります。近づかず119番して大人に知らせよう。道路の危険を取り除くには、警察への110番も必要だよ。"
    }
  ];
  var CRIME_SCENARIOS = [
    {
      id: "crime_01",
      category: "crime",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "intruder",
      title: "家の窓を割って侵入しようとしている",
      sceneDesc: "住宅街の留守そうな家の窓を工具でこじ開け、中に入ろうとしている人がいます！",
      correctNumber: "110",
      numberHint: "空き巣や不法侵入などの犯罪を見たら、警察の「110番」に通報しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "家の窓を壊して侵入しようとしている人がいる", required: true },
        { id: "r2", label: "住宅街の南側の家", required: true },
        { id: "r3", label: "今のところけが人は見えない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "救急車を呼んでほしいと伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "絶対に近づかず、安全な場所へ離れて大人や警察に知らせる",
          verdict: "safe",
          feedback: "大正解！犯人に近づくのは危険。安全な場所からすぐ通報しよう。"
        },
        {
          id: "a2",
          label: "「こら！やめろ！」と近づいて捕まえようとする",
          verdict: "danger",
          feedback: "きけん！相手が反撃してくるかもしれないから絶対に近づかないで！"
        },
        {
          id: "a3",
          label: "すぐそばの塀に隠れてずっとのぞき見する",
          verdict: "danger",
          feedback: "きけん！見つかったら危険だから、しっかり安全な場所へ離れよう。"
        }
      ],
      explanation: "空き巣や侵入などの事件を見たら、絶対に声をかけたり近づいたりせず、安全な場所から110番しましょう。"
    },
    {
      id: "crime_02",
      category: "crime",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "car_peering",
      title: "駐車中の車のドアを次々開けようとしている",
      sceneDesc: "住宅街に止まっているいくつもの車のドアノブを引っぱり、中をのぞき込んでいる人がいます。",
      correctNumber: "110",
      numberHint: "車上ねらいの疑いがある危険な行為は、警察の「110番」に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "駐車中の車のドアを次々開けようとのぞいている", required: true },
        { id: "r2", label: "住宅街の駐車場付近", required: true },
        { id: "r3", label: "けが人はいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "車のガソリンの残量を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "距離を保って安全な場所へ移動し、近くの大人や110番に知らせる",
          verdict: "safe",
          feedback: "正解！無理に止めず、安全な場所から具体的な行動を伝えよう。"
        },
        {
          id: "a2",
          label: "走って行って「何してるの！」と問い詰める",
          verdict: "danger",
          feedback: "きけん！相手に追いかけられる危険があるよ。"
        },
        {
          id: "a3",
          label: "車の陰に隠れてこっそり後をつける",
          verdict: "danger",
          feedback: "きけん！後をつけるのは危険。警察官にまかせよう。"
        }
      ],
      explanation: "見た目ではなく「他人の車のドアを次々開けようとしている」という具体的な危険行為を冷静に110番へ伝えましょう。"
    },
    {
      id: "crime_03",
      category: "crime",
      difficulty: "基本",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "shoplifting",
      title: "お店の商品を無断で持ち去ろうとしている",
      sceneDesc: "商店街のお店の前に並んだ商品を、会計せずに袋へ詰め込んで走り去ろうとしている人がいます。",
      correctNumber: "110",
      numberHint: "盗難（窃盗）を見つけたときは、警察の「110番」に通報しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "お店の商品を会計せず持ち去ろうとしている", required: true },
        { id: "r2", label: "商店街の西側のお店", required: true },
        { id: "r3", label: "けが人はいない、北の方へ逃げようとしている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "商品の味を説明する", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "追いかけず、お店の人に知らせて警察に通報する",
          verdict: "safe",
          feedback: "正解！自分で追いかけずに、お店の大人と警察にまかせよう。"
        },
        {
          id: "a2",
          label: "全力で追いかけて体当たりして止める",
          verdict: "danger",
          feedback: "きけん！突き飛ばされたりけがをするおそれがあるよ。"
        },
        {
          id: "a3",
          label: "袋を引っ張って取り返そうとする",
          verdict: "danger",
          feedback: "きけん！犯人に近づくのはとても危険だよ。"
        }
      ],
      explanation: "盗難を目撃しても自分で追いかけたり捕まえようとせず、お店の大人に知らせて110番するのが安全です。"
    },
    {
      id: "crime_04",
      category: "crime",
      difficulty: "基本",
      locationId: "station",
      locationName: "駅",
      visualType: "bike_theft",
      title: "駐輪場で自転車の鍵を工具で壊している",
      sceneDesc: "駅の駐輪場で、止めてある自転車の鍵を大きなペンチで無理やり切ろうとしている人がいます。",
      correctNumber: "110",
      numberHint: "自転車の鍵を壊して盗もうとしている行為は、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "駐輪場で自転車の鍵を工具で壊している人がいる", required: true },
        { id: "r2", label: "駅の横の駐輪場", required: true },
        { id: "r3", label: "けが人はいないが工具を持っている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "駅のお弁当の種類を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近づかずに駅員さんや大人に知らせ、警察へ通報する",
          verdict: "safe",
          feedback: "正解！工具を持っている人には特に近づいてはいけないよ。"
        },
        {
          id: "a2",
          label: "工具を取り上げようとする",
          verdict: "danger",
          feedback: "きけん！工具でけがをさせられるおそれがあり大変危険だよ。"
        },
        {
          id: "a3",
          label: "目の前に立ってにらみつける",
          verdict: "danger",
          feedback: "きけん！相手を刺激せず、すぐ安全な場所へ離れよう。"
        }
      ],
      explanation: "工具を持っている人には絶対に近づかず、駅員さんや大人に知らせて警察（110番）に対応してもらいましょう。"
    },
    {
      id: "crime_05",
      category: "crime",
      difficulty: "標準",
      locationId: "park",
      locationName: "公園",
      visualType: "bag_theft",
      title: "ベンチの置き引きをしようとしている",
      sceneDesc: "公園で遊んでいる人のカバンを、ベンチからこっそり持ち去ろうとしている人がいます。",
      correctNumber: "110",
      numberHint: "他人のカバンを盗もうとする置き引きは、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "ベンチの他人のカバンを持ち去ろうとしている", required: true },
        { id: "r2", label: "公園の広場わきのベンチ", required: true },
        { id: "r3", label: "けが人はいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "公園の噴水の高さだけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "安全な場所から周りの大人に知らせ、警察へ通報する",
          verdict: "safe",
          feedback: "正解！無理に止めに行かず、大人と警察に連絡しよう。"
        },
        {
          id: "a2",
          label: "カバンを奪い返そうとつかみかかる",
          verdict: "danger",
          feedback: "きけん！突き飛ばされて大けがをするおそれがあるよ。"
        },
        {
          id: "a3",
          label: "一人で遠くまで後をつけていく",
          verdict: "danger",
          feedback: "きけん！人通りの少ない場所へ行くととても危ないよ。"
        }
      ],
      explanation: "置き引きを見ても一人で立ち向かわず、安全な場所から大人に知らせて110番しましょう。"
    },
    {
      id: "crime_06",
      category: "crime",
      difficulty: "標準",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "dangerous_jaywalk",
      title: "赤信号の車道に何度も飛び出して車を止める危険行為",
      sceneDesc: "交差点で赤信号なのに何度も車道へ飛び出し、走ってくる車を急ブレーキさせていて大変危険です。",
      correctNumber: "110",
      numberHint: "大きな事故につながりそうな危険行為は、警察の「110番」へ連絡しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "赤信号の車道に何度も飛び出して危険", required: true },
        { id: "r2", label: "街の中心の交差点", required: true },
        { id: "r3", label: "まだけが人はいないが事故になりそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "信号機の高さを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "自分は安全な歩道にとどまり、大人と警察に知らせる",
          verdict: "safe",
          feedback: "正解！車道には絶対に出ず、警察官に安全に保護してもらおう。"
        },
        {
          id: "a2",
          label: "車道に飛び出して腕を引っぱって連れ戻す",
          verdict: "danger",
          feedback: "きけん！自分まで車にひかれる危険があるよ。"
        },
        {
          id: "a3",
          label: "面白がって近くで声をかけてからかう",
          verdict: "danger",
          feedback: "きけん！相手を驚かせるとさらに危ない行動につながるよ。"
        }
      ],
      explanation: "事故につながる危険な交通トラブルは110番！自分は安全な歩道から離れて通報しましょう。"
    },
    {
      id: "crime_07",
      category: "crime",
      difficulty: "標準",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "vandalism",
      title: "自動販売機を強く叩いて壊そうとしている",
      sceneDesc: "商店街の自動販売機を何度も強く叩いたり蹴ったりして、壊して中身を取ろうとしている人がいます。",
      correctNumber: "110",
      numberHint: "物を壊して盗もうとする行為は犯罪！警察の「110番」に通報しよう。",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "自動販売機を叩いて壊そうとしている人がいる", required: true },
        { id: "r2", label: "商店街の東側の通り", required: true },
        { id: "r3", label: "けが人はいないがガラスが割れそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "好きな飲み物の名前を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "安全な場所へ離れ、お店の大人や警察に知らせる",
          verdict: "safe",
          feedback: "正解！暴れている人には近づかず、安全な場所から通報しよう。"
        },
        {
          id: "a2",
          label: "「壊しちゃだめだよ！」とすぐ近くで注意する",
          verdict: "danger",
          feedback: "きけん！興奮している人に近づくのはとても危ないよ。"
        },
        {
          id: "a3",
          label: "すぐ隣で飲み物を買おうとする",
          verdict: "danger",
          feedback: "きけん！破片が飛んだり巻き込まれるおそれがあるよ。"
        }
      ],
      explanation: "物を壊している人を見たら絶対に近づかず、安全な距離をとって大人や110番に知らせましょう。"
    },
    {
      id: "crime_08",
      category: "crime",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "intruder",
      title: "他人の家のポストから手紙を抜き取っている",
      sceneDesc: "住宅街で、いくつもの家のポストに手を入れて手紙や郵便物を勝手に抜き取っている人がいます。",
      correctNumber: "110",
      numberHint: "他人の郵便物を勝手に抜き取る盗難は、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "家のポストから郵便物を勝手に抜き取っている", required: true },
        { id: "r2", label: "住宅街の北側の通り", required: true },
        { id: "r3", label: "けが人はいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "ポストの色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "気づかれないように安全な場所へ離れ、大人や警察に知らせる",
          verdict: "safe",
          feedback: "正解！無理に止めず、安全な場所から状況を伝えよう。"
        },
        {
          id: "a2",
          label: "「それぼくの近所の人の手紙だ！」と追いかける",
          verdict: "danger",
          feedback: "きけん！一人で追いかけると危ない目にあうかもしれないよ。"
        },
        {
          id: "a3",
          label: "目の前でスマホを向けて撮影し続ける",
          verdict: "danger",
          feedback: "きけん！相手を怒らせて襲われる危険があるよ。"
        }
      ],
      explanation: "郵便物の抜き取りは犯罪です。近づいて注意したり撮影しようとせず、安全な場所から110番しましょう。"
    },
    {
      id: "crime_09",
      category: "crime",
      difficulty: "応用",
      locationId: "school",
      locationName: "学校",
      visualType: "intruder",
      title: "学校の裏門のフェンスを乗り越えて侵入",
      sceneDesc: "閉まっている学校の裏門のフェンスを乗り越えて、敷地の中に侵入しようとしている人がいます。",
      correctNumber: "110",
      numberHint: "学校への不法侵入は、警察の「110番」と先生へすぐ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "学校の裏門のフェンスを乗り越えて侵入している", required: true },
        { id: "r2", label: "小学校の裏門付近", required: true },
        { id: "r3", label: "今のところけが人はいないが校内に子どもがいる", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "運動会の日程を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "裏門に近づかず、すぐ職員室の先生や大人に知らせて安全な場所へ避難する",
          verdict: "safe",
          feedback: "大正解！自分の安全を守りながらすぐ先生と警察に知らせよう。"
        },
        {
          id: "a2",
          label: "「だれですか！」と一人で近づいて確かめる",
          verdict: "danger",
          feedback: "きけん！不法侵入した人に子ども一人で近づくのは大変危険だよ。"
        },
        {
          id: "a3",
          label: "校庭でそのまま遊び続ける",
          verdict: "danger",
          feedback: "きけん！すぐ大人に知らせて安全な教室や場所へ避難しよう。"
        }
      ],
      explanation: "学校に勝手に入ろうとする人を見たら、近づかずにすぐ先生や近くの大人に知らせて110番しましょう。"
    },
    {
      id: "crime_10",
      category: "crime",
      difficulty: "応用",
      locationId: "station",
      locationName: "駅",
      visualType: "bike_theft",
      title: "駐輪場から鍵のついた自転車を無理やり持ち去ろうとしている",
      sceneDesc: "駅の駐輪場で、後輪に鍵がかかったままの自転車を持ち上げて軽トラックに積もうとしている人がいます。",
      correctNumber: "110",
      numberHint: "他人の自転車を無理やり持ち去る盗難の疑いは、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "鍵のかかった自転車を無理やり持ち去ろうとしている", required: true },
        { id: "r2", label: "駅の東側の駐輪場", required: true },
        { id: "r3", label: "けが人はいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "電車の車両数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近づかずに駅員さんや大人に知らせ、警察へ通報する",
          verdict: "safe",
          feedback: "正解！無理に止めに行かず、安全な場所から警察官に伝えよう。"
        },
        {
          id: "a2",
          label: "自転車のハンドルをつかんで引き止める",
          verdict: "danger",
          feedback: "きけん！車に引きずられたりけがをする危険があるよ。"
        },
        {
          id: "a3",
          label: "車の後ろに立って発進できないようにする",
          verdict: "danger",
          feedback: "きけん！車がバックしてひかれるおそれがあり絶対にだめだよ！"
        }
      ],
      explanation: "車を使った盗難現場では、車の前に立ったり止めようとするのは大変危険です。安全な場所から110番しましょう。"
    },
    {
      id: "crime_11",
      category: "crime",
      difficulty: "応用",
      locationId: "park",
      locationName: "公園",
      visualType: "stranger_lure",
      subtle: true,
      title: "公園で知らない人が子どもを車へ誘おうとしている",
      sceneDesc: "よく見ると、公園わきに止まった車のそばで、知らない人が子どもにお菓子を見せて腕を引き、車へ乗せようとしています！",
      correctNumber: "110",
      numberHint: "連れ去りや声かけの不審な行動を見たら、迷わず警察の「110番」と周りの大人へ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "知らない人が子どもを無理やり車に乗せようとしている", required: true },
        { id: "r2", label: "公園の入り口の道路わき", required: true },
        { id: "r3", label: "子どもが困っている様子で大変危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "お菓子の名前だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "自分一人で近づかず、すぐ近くの大人やお店に大声で助けを求める",
          verdict: "safe",
          feedback: "大正解！大人の力を借りてすぐ警察へ通報するのがいちばん安全だよ。"
        },
        {
          id: "a2",
          label: "一人で相手の服を引っ張って戦おうとする",
          verdict: "danger",
          feedback: "きけん！自分まで連れ去られたりけがをさせられる危険があるよ。"
        },
        {
          id: "a3",
          label: "きっと知り合いだろうと思って見過ごす",
          verdict: "danger",
          feedback: "きけん！腕を引かれて困っている様子なら、すぐ近くの大人に知らせよう！"
        }
      ],
      explanation: "子どもを無理やり車に乗せようとする不審な行動を見たら、一人で近づかず、すぐ周りの大人に知らせて110番しましょう。"
    },
    {
      id: "crime_12",
      category: "crime",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "vandalism",
      title: "駅の募金箱を工具でこじ開けようとしている",
      sceneDesc: "駅のコンコースのすみで、置かれている募金箱の鍵をバールのような工具でこじ開けようとしている人がいます！",
      correctNumber: "110",
      numberHint: "募金箱を壊して盗もうとするのは犯罪！警察の「110番」と駅員さんへ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "駅の募金箱を工具でこじ開けようとしている人がいる", required: true },
        { id: "r2", label: "駅の入り口のコンコース", required: true },
        { id: "r3", label: "けが人はいないが工具を持っている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "駅の切符売り場の色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近づかずに改札の駅員さんへ知らせ、警察へ通報する",
          verdict: "safe",
          feedback: "正解！工具を持っている人には絶対に近づかず、駅員さんと警察にまかせよう。"
        },
        {
          id: "a2",
          label: "「どろぼう！」と叫びながら飛びかかる",
          verdict: "danger",
          feedback: "きけん！工具でけがをさせられるおそれがあり大変危険だよ。"
        },
        {
          id: "a3",
          label: "すぐそばで顔をじっとのぞき込む",
          verdict: "danger",
          feedback: "きけん！相手を刺激しないよう、しっかり離れよう。"
        }
      ],
      explanation: "工具で物を壊している人には絶対に近づいてはいけません。安全な距離を保って駅員さんと110番に知らせましょう。"
    },
    {
      id: "crime_13",
      category: "crime",
      difficulty: "標準",
      locationId: "school",
      locationName: "学校",
      visualType: "fence_peering",
      subtle: true,
      title: "学校のフェンスの外から子どもをしつこく撮影している",
      sceneDesc: "よく見ると、学校のフェンスのすき間から、関係者ではなさそうな人が校庭の子どもにカメラを向け続けています。",
      correctNumber: "110",
      numberHint: "学校の外から子どもをしつこく撮影する不審な行為は、先生と警察の「110番」に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "学校のフェンスの外から子どもをしつこく撮影している人がいる", required: true },
        { id: "r2", label: "小学校の校庭わきのフェンス沿い", required: true },
        { id: "r3", label: "けが人はいないが子どもたちが不安そうにしている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "カメラの値段を予想して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "フェンスから離れ、すぐ先生や職員室の大人に知らせる",
          verdict: "safe",
          feedback: "正解！自分で問い詰めず、すぐ先生に知らせて安全に確認してもらおう。"
        },
        {
          id: "a2",
          label: "フェンスに近づいてカメラを手で払いのける",
          verdict: "danger",
          feedback: "きけん！つかまれたりトラブルに巻き込まれる危険があるよ。"
        },
        {
          id: "a3",
          label: "カメラに向かってピースして話しかける",
          verdict: "danger",
          feedback: "きけん！知らない人に近づいたり個人情報を話してはいけないよ。"
        }
      ],
      explanation: "学校のまわりで不審な撮影や待ち伏せを見かけたら、近づかずにすぐ先生や大人に知らせて警察へ連絡しましょう。"
    },
    {
      id: "crime_14",
      category: "crime",
      difficulty: "応用",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "store_argument",
      title: "商店街で大声で怒鳴り合い物を投げつけている",
      sceneDesc: "商店街のお店の前で、大声で怒鳴り合いながら看板や荷物を投げつけていて、通行人に当たりそうで危険です！",
      correctNumber: "110",
      numberHint: "物を投げたり暴れているトラブルは、警察の「110番」にすぐ連絡しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "お店の前で怒鳴り合い、物を投げつけて危険", required: true },
        { id: "r2", label: "商店街の中ほどのお店の前", required: true },
        { id: "r3", label: "今のところけが人は見えないが当たりそうで危ない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "ケンカの理由を予想して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ安全な場所へ大きく離れ、近くの大人やお店から通報する",
          verdict: "safe",
          feedback: "正解！物が飛んでくるかもしれないから、巻き込まれない場所へすぐ離れよう。"
        },
        {
          id: "a2",
          label: "2人の間に入って「ケンカはやめて！」と止める",
          verdict: "danger",
          feedback: "きけん！興奮している人の間に入ると大けがをするおそれがあるよ。"
        },
        {
          id: "a3",
          label: "すぐ近くで立ち止まってずっと見物する",
          verdict: "danger",
          feedback: "きけん！投げられた物が当たったり、巻き込まれる危険があるよ。"
        }
      ],
      explanation: "暴れている人や激しいケンカを見たら、絶対に間に入ったり見物せず、安全な場所へ離れて110番しましょう。"
    },
    {
      id: "crime_15",
      category: "crime",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "porch_theft",
      subtle: true,
      title: "玄関先の宅配荷物をこっそり持ち去ろうとしている",
      sceneDesc: "よく見ると、配達員ではない人がキョロキョロ辺りをうかがいながら、他人の家の玄関先に置かれた荷物を持ち去ろうとしています！",
      correctNumber: "110",
      numberHint: "他人の荷物を勝手に持ち去る盗難（置き配泥棒）は、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "玄関先に置かれた荷物を勝手に持ち去ろうとしている人がいる", required: true },
        { id: "r2", label: "住宅街の東側の家の玄関前", required: true },
        { id: "r3", label: "けが人はいない、キョロキョロして逃げようとしている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "荷物の中身が何か当てて伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近づかずに安全な場所から大人に知らせ、警察へ通報する",
          verdict: "safe",
          feedback: "正解！配達員さんとのちがいをよく観察できたね。安全な場所から通報しよう。"
        },
        {
          id: "a2",
          label: "走って行って荷物を引っ張って取り返す",
          verdict: "danger",
          feedback: "きけん！突き飛ばされてけがをするおそれがあるよ。"
        },
        {
          id: "a3",
          label: "一人で家までこっそり後をつける",
          verdict: "danger",
          feedback: "きけん！後をつけると気づかれて危険な目にあうよ。"
        }
      ],
      explanation: "配達員さんがインターホンを押して届ける姿とちがい、辺りをうかがいながら勝手に持ち去るのは盗難です。近づかず110番しましょう。"
    },
    {
      id: "crime_16",
      category: "crime",
      difficulty: "基本",
      locationId: "station",
      locationName: "駅",
      visualType: "suspicious_follow",
      title: "駅のまわりで子どものあとをしつこくついてくる人がいる",
      sceneDesc: "駅のロータリーから帰る子どものすぐ後ろを、知らない人が不自然な距離でじっと見ながら何度も後をつけています！",
      correctNumber: "110",
      numberHint: "後をつけられる不審な行動を見たら、すぐ大人のいる場所へ避難して警察の「110番」に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "子どものあとをしつこくつけている不審な人がいる", required: true },
        { id: "r2", label: "駅のロータリーから西へ向かう歩道", required: true },
        { id: "r3", label: "子どもが怖がって急ぎ足になっている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "駅の時計の針の色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "一人にならず、すぐ駅員さんや近くの「子ども110番の家」・お店の大人に知らせる",
          verdict: "safe",
          feedback: "大正解！大人のいる明るい場所へすぐ避難して助けを求めよう！"
        },
        {
          id: "a2",
          label: "振り向いて「ついてこないで！」と一人で怒鳴りつける",
          verdict: "danger",
          feedback: "きけん！相手を刺激するとつかまれるおそれがあるから、すぐ大人のいる場所へ逃げよう。"
        },
        {
          id: "a3",
          label: "人通りのない細い裏道に逃げ込む",
          verdict: "danger",
          feedback: "きけん！人目のない道はかえって危ないよ。お店や駅など人がたくさんいる場所へ行こう！"
        }
      ],
      explanation: "後ろをつけられていると感じたり見かけたりしたら、人通りの多いお店や駅員さんのところへ避難し、大人と一緒に110番しましょう。"
    },
    {
      id: "crime_17",
      category: "crime",
      difficulty: "標準",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "stranger_lure",
      title: "商店街の裏道で知らない人が子どもを誘っている",
      sceneDesc: "商店街のすみの人通りが少ない場所で、知らない人が子どもに「人気のおもちゃをあげるからこっちへおいで」と腕を引いています！",
      correctNumber: "110",
      numberHint: "知らない人が子どもを誘って連れて行こうとするのは大変危険！すぐ警察の「110番」と大人へ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "知らない人が子どもに声をかけて連れて行こうとしている", required: true },
        { id: "r2", label: "商店街の南側の細い路地", required: true },
        { id: "r3", label: "子どもが戸惑っていて危ない状況", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "おもちゃの値段を予想して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "自分だけで近づかず、すぐ近くのお店の大人に大声で知らせて警察を呼ぶ",
          verdict: "safe",
          feedback: "大正解！商店街のお店の大人にすぐ助けを求めて、みんなで守ろう！"
        },
        {
          id: "a2",
          label: "自分もおもちゃがほしいので近づいて話しかける",
          verdict: "danger",
          feedback: "きけん！知らない人の甘い誘いには絶対について行ってはいけないよ！"
        },
        {
          id: "a3",
          label: "怖くなったのでだれにも言わずに帰ってしまう",
          verdict: "danger",
          feedback: "きけん！すぐ近くのお店の大人に知らせれば、その子を助けることができるよ。"
        }
      ],
      explanation: "「いかのおすし（いかない・のらない・おおごえをだす・すぐ逃げる・しらせる）」を思い出そう！見かけたらすぐ大人と110番へ知らせよう。"
    },
    {
      id: "crime_18",
      category: "crime",
      difficulty: "標準",
      locationId: "park",
      locationName: "公園",
      visualType: "fence_peering",
      subtle: true,
      title: "公園のトイレのまわりをうろうろして中をのぞいている",
      sceneDesc: "よく見ると、公園の公衆トイレの入り口付近を、用事もなさそうな人が何度も行ったり来たりしながら中をのぞき込んでいます。",
      correctNumber: "110",
      numberHint: "公園のトイレをのぞき込む不審な行動を見たら、近づかずに警察の「110番」と周りの大人へ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "公園のトイレのまわりをうろうろして中をのぞいている人がいる", required: true },
        { id: "r2", label: "公園の北側のトイレ付近", required: true },
        { id: "r3", label: "けが人はいないが子どもが近くで遊んでいる", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "公園の木の本数を数えて伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "トイレに近づかず、明るく人の多い場所へ移動して大人や警察に知らせる",
          verdict: "safe",
          feedback: "正解！人目の少ないトイレ付近は一人で近づかず、すぐ大人に知らせよう。"
        },
        {
          id: "a2",
          label: "「何してるんですか？」と一人で近づいて話しかける",
          verdict: "danger",
          feedback: "きけん！不審な人に一人で話しかけるのはとても危ないよ。"
        },
        {
          id: "a3",
          label: "木の陰に隠れてずっと見張り続ける",
          verdict: "danger",
          feedback: "きけん！見つかったら逃げ遅れるかもしれないから、すぐ人の多い場所へ離れよう。"
        }
      ],
      explanation: "公園のトイレなど人目が少ない場所で不審な行動を見たら、一人で近づかずすぐ大人のいる場所へ離れて110番しましょう。"
    }
  ];

  // src/data/scenariosWaterComprehensive.ts
  var WATER_DISASTER_SCENARIOS = [
    {
      id: "water_01",
      category: "water_disaster",
      difficulty: "基本",
      locationId: "river",
      locationName: "川・橋",
      visualType: "drowning",
      title: "川で人がおぼれている！",
      sceneDesc: "川の中で人が流され、手をばたつかせて助けを呼んでいます！",
      correctNumber: "119",
      numberHint: "川でおぼれている人を救助するときは、消防・救助隊の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "川で人がおぼれて流されている", required: true },
        { id: "r2", label: "街の南東の川、橋の近く", required: true },
        { id: "r3", label: "おぼれているのは1人、助けを求めている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "橋を作った年を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "絶対に川へ飛び込まず、大声で大人を呼び、浮く物があれば岸から投げる",
          verdict: "safe",
          feedback: "大正解！自分で飛び込むと一緒に流されるから、岸の安全な場所から助けを呼ぼう！"
        },
        {
          id: "a2",
          label: "泳ぎが得意なので自分で川に飛び込んで助けに行く",
          verdict: "danger",
          feedback: "きけん！川の流れは見た目よりずっと強く、助けようとした人もおぼれてしまうよ！"
        },
        {
          id: "a3",
          label: "水辺ギリギリまで下りて手を伸ばす",
          verdict: "danger",
          feedback: "きけん！引っ張られて自分も川に落ちてしまう危険があるよ。"
        }
      ],
      explanation: "水の事故でいちばん大切なルールは「絶対に自分で川へ飛び込まないこと」。すぐ119番して大人を呼び、安全な岸から浮く物を投げよう。"
    },
    {
      id: "water_02",
      category: "water_disaster",
      difficulty: "基本",
      locationId: "river",
      locationName: "川・橋",
      visualType: "river_stranded",
      title: "川の増水で中洲に取り残された人",
      sceneDesc: "雨が降って川の水が急に増え、川の真ん中の中洲に人が取り残されています！",
      correctNumber: "119",
      numberHint: "増水で取り残された人の救助は、消防・救助隊の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "川が増水して中洲に人が取り残されている", required: true },
        { id: "r2", label: "川の橋より下流の中洲", required: true },
        { id: "r3", label: "1人が取り残されていて水が増えている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "昨日の降水量を予想して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "堤防の上の安全な場所から119番し、周りの大人に知らせる",
          verdict: "safe",
          feedback: "正解！増水した川には絶対に近づかず、救助隊を待とう。"
        },
        {
          id: "a2",
          label: "浅そうに見えるところを歩いて助けに行く",
          verdict: "danger",
          feedback: "きけん！増水した川はひざの高さでも足をとられて流されるよ。"
        },
        {
          id: "a3",
          label: "川辺まで下りてロープを届けに行く",
          verdict: "danger",
          feedback: "きけん！急に水位が上がると自分も逃げられなくなるよ。"
        }
      ],
      explanation: "増水した川は流れがとても速く危険です。自分では近づかず、安全な堤防の上から119番して救助隊にまかせましょう。"
    },
    {
      id: "water_03",
      category: "water_disaster",
      difficulty: "基本",
      locationId: "river",
      locationName: "川・橋",
      visualType: "drowning",
      title: "橋の近くで子どもが川に落ちた",
      sceneDesc: "橋のたもとの川辺で、子どもが足を滑らせて川に落ちてしまいました！",
      correctNumber: "119",
      numberHint: "川に落ちた人を助けるときは、すぐ消防・救急の「119番」を呼ぼう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "子どもが川に落ちておぼれそう", required: true },
        { id: "r2", label: "川にかかる橋のすぐ近く", required: true },
        { id: "r3", label: "落ちたのは子ども1人", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "川の色がきれいかどうか伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "川には入らず、すぐ大人を呼んで「浮いて待て」と岸から声をかける",
          verdict: "safe",
          feedback: "大正解！飛び込まずに大人と救助隊を呼び、安全な場所から見守ろう。"
        },
        {
          id: "a2",
          label: "すぐに川へ飛び込んで引き上げる",
          verdict: "danger",
          feedback: "きけん！子ども同士で助けようとして飛び込むのはとても危険だよ。"
        },
        {
          id: "a3",
          label: "怖くなってだれにも言わず帰ってしまう",
          verdict: "danger",
          feedback: "きけん！一秒でも早く大人と119番に知らせることが命を救うよ。"
        }
      ],
      explanation: "友だちが川に落ちても絶対に飛び込んではいけません。すぐ119番して近くの大人を呼び、ペットボトルなど浮く物を岸から投げよう。"
    },
    {
      id: "water_04",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "mountain",
      locationName: "裏山・林",
      visualType: "landslide",
      title: "裏山で土砂が崩れ始めている",
      sceneDesc: "大雨のあと、裏山の斜面から茶色い泥水と小石がパラパラと崩れ落ちています！",
      correctNumber: "119",
      numberHint: "土砂崩れの危険や災害の通報は「119番」（または110番）で急いで知らせよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "山の斜面から泥水と土砂が崩れ始めている", required: true },
        { id: "r2", label: "街の北西にある裏山のふもと", required: true },
        { id: "r3", label: "近くに人がいないか確認できないが大変危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "山の木の種類を説明する", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "山からすぐ離れて頑丈な建物や高い場所へ避難し、大人に知らせる",
          verdict: "safe",
          feedback: "正解！小石や泥水は土砂崩れの前ぶれ。すぐ離れて避難しよう！"
        },
        {
          id: "a2",
          label: "山のすぐそばまで行ってどれくらい崩れているか見る",
          verdict: "danger",
          feedback: "きけん！大きな土砂が一気に崩れて飲み込まれるおそれがあるよ。"
        },
        {
          id: "a3",
          label: "まだ小さいから大丈夫と思ってふもとで待つ",
          verdict: "danger",
          feedback: "きけん！土砂崩れは前ぶれのすぐあとに一気に起きることがあるよ。"
        }
      ],
      explanation: "斜面からの泥水・小石・地鳴りは土砂災害の前ぶれです。見たらすぐ山から離れて避難し、大人と119番へ知らせよう。"
    },
    {
      id: "water_05",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "school",
      locationName: "学校",
      visualType: "fallen_tree",
      title: "強風で大木が倒れて道をふさいだ",
      sceneDesc: "強い風で学校のわきの大きな木が倒れ、歩道と車道をふさいでいます。けが人はいません。",
      correctNumber: "110",
      numberHint: "けが人がおらず道路がふさがれて通行が危険なときは、警察の「110番」に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "大きな木が倒れて道路をふさいでいる", required: true },
        { id: "r2", label: "小学校の東側の道路", required: true },
        { id: "r3", label: "けが人はいないが車や人が通れず危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "木の年齢を予想して伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "倒れた木や近くの木の下から離れ、先生や大人に知らせる",
          verdict: "safe",
          feedback: "正解！電線を巻き込んでいたり別の枝が落ちてくることもあるから離れよう。"
        },
        {
          id: "a2",
          label: "倒れた木の上を乗り越えて通る",
          verdict: "danger",
          feedback: "きけん！木が動いたり、ちぎれた電線に触れて感電する危険があるよ。"
        },
        {
          id: "a3",
          label: "枝を引っ張って自分でどかそうとする",
          verdict: "danger",
          feedback: "きけん！重い木は動くと下敷きになる危険があるよ。"
        }
      ],
      explanation: "強風で倒れた木には電線が絡んでいることもあります。近づかず安全な場所から大人と110番に知らせましょう。"
    },
    {
      id: "water_06",
      category: "water_disaster",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "fallen_wire",
      title: "切れた電線が垂れ下がっている",
      sceneDesc: "強風のあと、公園のそばの電柱から電線が切れて地面近くまで垂れ下がっています！",
      correctNumber: "110",
      numberHint: "切れた電線で道路や公園が危険なときは警察（110番）や電力会社へすぐ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "電線が切れて地面近くに垂れ下がっている", required: true },
        { id: "r2", label: "公園の入り口の電柱のそば", required: true },
        { id: "r3", label: "まだけが人はいないが感電しそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "公園のベンチの色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "絶対に近づかず・触れず、周りの人にも離れるよう知らせる",
          verdict: "safe",
          feedback: "大正解！切れた電線には電気が流れていて、触れると命に関わるよ！"
        },
        {
          id: "a2",
          label: "木の棒で電線をはじいて端に寄せる",
          verdict: "danger",
          feedback: "きけん！棒を通して感電することがあるから絶対に触れないで！"
        },
        {
          id: "a3",
          label: "電線の下をかがんでくぐり抜ける",
          verdict: "danger",
          feedback: "きけん！風で揺れて体に当たると感電してしまうよ。"
        }
      ],
      explanation: "切れた電線には絶対に近づいたり触ったりしてはいけません。大きく離れて大人に知らせ、警察や電力会社へ連絡しよう。"
    },
    {
      id: "water_07",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "road_flood",
      title: "大雨で道路が冠水し車が立ち往生",
      sceneDesc: "激しい雨で交差点の低い場所に水がたまり、車が動かなくなって中に人がいます！",
      correctNumber: "119",
      numberHint: "水につかった車の中に人が閉じ込められそうなときは、救助の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "道路が冠水して車が動かなくなり人が乗っている", required: true },
        { id: "r2", label: "街の中心の交差点", required: true },
        { id: "r3", label: "車内に人がいて水位が上がっている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "雨の粒の大きさを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "水につかっていない高い場所へ避難し、大人に知らせる",
          verdict: "safe",
          feedback: "正解！冠水した道路はマンホールが見えず落ちる危険もあるから入らないでね。"
        },
        {
          id: "a2",
          label: "水の中をじゃぶじゃぶ歩いて車を押してあげる",
          verdict: "danger",
          feedback: "きけん！ふたの外れた側溝やマンホールに落ちる危険があるよ。"
        },
        {
          id: "a3",
          label: "冠水した道路で長靴で水遊びをする",
          verdict: "danger",
          feedback: "きけん！急に水深が深くなったり流されたりして大変危険だよ。"
        }
      ],
      explanation: "冠水した道路には側溝やマンホールが隠れていて大変危険です。高い場所へ避難し、人が閉じ込められていたらすぐ119番しよう。"
    },
    {
      id: "water_08",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "river",
      locationName: "川・橋",
      visualType: "river_flood",
      title: "川の水があふれそうになっている",
      sceneDesc: "大雨で茶色く濁った川の水が堤防の上ギリギリまで迫り、あふれそうです！",
      correctNumber: "119",
      numberHint: "川があふれそうな災害の危険は、すぐ大人と「119番」や役所に知らせよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "川の水が増え続けてあふれそうになっている", required: true },
        { id: "r2", label: "街の南東の川と橋のあたり", required: true },
        { id: "r3", label: "近くに人がいないか心配、すぐ避難が必要", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "橋の手すりの色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "川からすぐ離れて高い場所や安全な建物へ避難し、大人に知らせる",
          verdict: "safe",
          feedback: "正解！川の様子を見に行かず、すぐ高い安全な場所へ避難しよう。"
        },
        {
          id: "a2",
          label: "橋の上から川の水をのぞき込んで写真を撮る",
          verdict: "danger",
          feedback: "きけん！一気に水があふれたり橋が壊れる危険があるよ。"
        },
        {
          id: "a3",
          label: "川辺に置いてきたおもちゃを取りに行く",
          verdict: "danger",
          feedback: "きけん！増水した川辺には絶対に戻ってはいけないよ。"
        }
      ],
      explanation: "大雨のときは「川の様子を見に行かない」ことが鉄則！あふれそうならすぐ川から離れて高い場所へ避難しましょう。"
    },
    {
      id: "water_09",
      category: "water_disaster",
      difficulty: "応用",
      locationId: "river",
      locationName: "川・橋",
      visualType: "river_stranded",
      title: "増水に気づかず河川敷で遊んでいる人がいる",
      sceneDesc: "上流の雨で急に川の水が茶色く増えてきたのに、河川敷の人が気づかず遊んでいます。",
      correctNumber: "119",
      numberHint: "急な増水で流されそうな危険があるときは、すぐ大人と「119番」に知らせよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "川が急に増水しているのに河川敷に人がいる", required: true },
        { id: "r2", label: "橋の下流の河川敷", required: true },
        { id: "r3", label: "水かさが増えてきて逃げ遅れそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "河川敷の草の高さを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "堤防の上の安全な場所から大きな声で知らせ、大人を呼ぶ",
          verdict: "safe",
          feedback: "正解！自分は絶対に河川敷へ下りず、上から声をかけて大人を呼ぼう。"
        },
        {
          id: "a2",
          label: "河川敷まで走って下りて呼びに行く",
          verdict: "danger",
          feedback: "きけん！自分まで増水に巻き込まれて逃げられなくなるよ。"
        },
        {
          id: "a3",
          label: "自分のことではないのでそのまま帰る",
          verdict: "danger",
          feedback: "きけん！安全な場所から声をかけて大人に知らせれば命を救えるよ。"
        }
      ],
      explanation: "上流で雨が降ると、晴れていても川は急に増水します。自分は安全な堤防の上から知らせ、すぐ大人や119番へ連絡しよう。"
    },
    {
      id: "water_10",
      category: "water_disaster",
      difficulty: "応用",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "leaning_wall",
      title: "地震のあとブロック塀が大きく傾いている",
      sceneDesc: "強い揺れのあと、住宅街の通学路わきのブロック塀に大きなひびが入り、道路側へ傾いています！",
      correctNumber: "110",
      numberHint: "崩れそうな塀で道路が危険なときは、立ち入り禁止にしてくれる警察（110番）や大人へ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "ブロック塀にひびが入り道路側へ傾いて倒れそう", required: true },
        { id: "r2", label: "住宅街の通学路ぞい", required: true },
        { id: "r3", label: "まだけが人はいないが通ると危ない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "塀に貼られたポスターの内容を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "ブロック塀から大きく離れ、周りの人にも近づかないよう知らせる",
          verdict: "safe",
          feedback: "大正解！余震でいつ倒れてくるか分からないから、しっかり離れよう。"
        },
        {
          id: "a2",
          label: "どれくらいぐらつくか手で押してみる",
          verdict: "danger",
          feedback: "きけん！押した瞬間に崩れて下敷きになるおそれがあるよ！"
        },
        {
          id: "a3",
          label: "塀のすぐ横を急いで走り抜ける",
          verdict: "danger",
          feedback: "きけん！反対側の安全な道へ大きくよけて通ろう。"
        }
      ],
      explanation: "地震のあとは傾いたブロック塀や自動販売機が余震で倒れる危険があります。絶対に近づかず大人や110番に知らせましょう。"
    },
    {
      id: "water_11",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "park",
      locationName: "公園",
      visualType: "sinkhole_road",
      subtle: true,
      title: "公園の歩道にぽっかり穴（陥没）が開いている",
      sceneDesc: "よく見ると、大雨のあとの公園わきの歩道に丸い穴が開いていて、まわりの土も崩れそうになっています。けが人はいません。",
      correctNumber: "110",
      numberHint: "道路や歩道に大きな穴が開いて危険なときは、立ち入り規制をしてくれる警察の「110番」（や役所）に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "歩道にぽっかり穴が開いて崩れそうになっている", required: true },
        { id: "r2", label: "公園の入り口わきの歩道", required: true },
        { id: "r3", label: "けが人はいないが落ちそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "穴の底まで降りて測ったと伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "穴のふちに近づかず大きく離れ、周りの人にも気をつけるよう知らせる",
          verdict: "safe",
          feedback: "正解！陥没した穴のまわりは下が空洞になっていて急に崩れることがあるよ。"
        },
        {
          id: "a2",
          label: "穴のふちに立って中をのぞき込む",
          verdict: "danger",
          feedback: "きけん！足元が崩れて穴の中に落ちてしまうおそれがあるよ！"
        },
        {
          id: "a3",
          label: "穴をジャンプして飛び越えて遊ぶ",
          verdict: "danger",
          feedback: "きけん！着地した場所が崩れて大けがをするよ。"
        }
      ],
      explanation: "道路や歩道の陥没（穴）は、見えているより広く下がえぐれていることがあります。絶対に近づかず110番や大人に知らせよう。"
    },
    {
      id: "water_12",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "manhole_open",
      title: "大雨でマンホールのふたが外れて水が噴き出している",
      sceneDesc: "激しい雨で住宅街の道路のマンホールのふたが外れ、水がボコボコと噴き出していて大変危険です！",
      correctNumber: "110",
      numberHint: "マンホールのふたが外れて道路が危険なときは、警察の「110番」（や役所）に急いで知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "道路のマンホールのふたが外れて水が噴き出している", required: true },
        { id: "r2", label: "住宅街の真ん中の通り", required: true },
        { id: "r3", label: "けが人はいないが人や車が落ちそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "マンホールの模様を説明する", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "水たまりやマンホールに近づかず、高い安全な場所から大人に知らせる",
          verdict: "safe",
          feedback: "大正解！水で見えなくなったマンホールに落ちると命に関わるから離れよう。"
        },
        {
          id: "a2",
          label: "重いふたを自分で戻そうと近づく",
          verdict: "danger",
          feedback: "きけん！水の勢いに押されたり穴に落ちる危険があるよ。"
        },
        {
          id: "a3",
          label: "噴き出す水で長靴のまま遊ぶ",
          verdict: "danger",
          feedback: "きけん！下水に吸い込まれるおそれがあり絶対にだめだよ！"
        }
      ],
      explanation: "大雨のときにふたが外れたマンホールは大変危険です。絶対に近づかず、安全な場所から大人や110番へ知らせましょう。"
    },
    {
      id: "water_13",
      category: "water_disaster",
      difficulty: "応用",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "loose_sign",
      title: "強風でお店の大きな看板が今にも落ちそう",
      sceneDesc: "強い風で商店街のお店の大きな看板のねじが外れ、頭の上でグラグラ揺れて今にも落ちそうです！",
      correctNumber: "110",
      numberHint: "看板が落ちそうで通行人が危険なときは、立ち入り禁止にしてくれる警察（110番）やお店へ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "お店の大きな看板が外れかけて今にも落ちそう", required: true },
        { id: "r2", label: "商店街の東側のお店の前", required: true },
        { id: "r3", label: "まだけが人はいないが下に人が通ると危ない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "看板に書かれた値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "看板の下から大きく離れ、お店の人や周りの大人に知らせる",
          verdict: "safe",
          feedback: "正解！強風の日は頭上の看板やトタンが落ちてくるから、下を通らないでね。"
        },
        {
          id: "a2",
          label: "看板の真下に立って手で支えようとする",
          verdict: "danger",
          feedback: "きけん！重い看板が落ちてきたら大けがをしてしまうよ！"
        },
        {
          id: "a3",
          label: "落ちる前に急いで下を走り抜ける",
          verdict: "danger",
          feedback: "きけん！走っているちょうどその瞬間に落ちてくるかもしれないよ。"
        }
      ],
      explanation: "強風や台風のときは外れかけた看板や瓦に注意。真下には入らず大きく離れて、大人や110番へ知らせましょう。"
    },
    {
      id: "water_14",
      category: "water_disaster",
      difficulty: "応用",
      locationId: "mountain",
      locationName: "裏山・林",
      visualType: "landslide",
      subtle: true,
      title: "裏山のわき水が急に茶色く濁って土のにおいがする",
      sceneDesc: "よく見ると、裏山のふもとのわき水が急に茶色く濁り、木がミシミシと傾き始めています。土砂崩れのサインです！",
      correctNumber: "119",
      numberHint: "土砂崩れの前ぶれを見たら、すぐ避難して消防・災害通報の「119番」や大人に知らせよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "裏山のわき水が急に濁り、木が傾いて土砂崩れの前ぶれがある", required: true },
        { id: "r2", label: "街の北西の裏山のふもと", required: true },
        { id: "r3", label: "まだ崩れてはいないがすぐ避難が必要そう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "わき水の冷たさを触って確かめたと伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ山から離れて安全な建物へ避難し、周りの人にも知らせる",
          verdict: "safe",
          feedback: "すばらしい！土砂崩れの小さな前ぶれに気づいて早く避難できれば命を守れるよ！"
        },
        {
          id: "a2",
          label: "本当に崩れるか山の近くでしばらく観察する",
          verdict: "danger",
          feedback: "きけん！土砂崩れは一瞬で起きるから、前ぶれを見たらすぐ離れよう。"
        },
        {
          id: "a3",
          label: "濁った水をバケツにくんで見に行く",
          verdict: "danger",
          feedback: "きけん！斜面のそばに近づくのは絶対にだめだよ。"
        }
      ],
      explanation: "「わき水が急に濁る・止まる」「木が傾く」「土くさいにおいがする」は土砂災害の前ぶれです。すぐ山から離れて大人と119番に知らせよう。"
    },
    {
      id: "water_15",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "river",
      locationName: "川・橋",
      visualType: "broken_railing",
      subtle: true,
      title: "橋の手すりの一部が壊れて大きなすき間ができている",
      sceneDesc: "よく見ると、川にかかる橋の手すりが一部折れて外れ、小さな子どもなら川へ落ちてしまいそうなすき間ができています。",
      correctNumber: "110",
      numberHint: "けが人はいないけれど橋の手すりが壊れて転落の危険があるときは、警察の「110番」（や役所）に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "橋の手すりが壊れて川に落ちそうなすき間がある", required: true },
        { id: "r2", label: "川にかかる橋の歩道わき", required: true },
        { id: "r3", label: "けが人はいないが子どもが落ちそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "川にいる魚の種類を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "壊れた手すりのそばに寄らず、安全な場所から大人に知らせる",
          verdict: "safe",
          feedback: "正解！壊れた手すりはぐらついているから、絶対に近づかないでね。"
        },
        {
          id: "a2",
          label: "すき間から下をのぞき込んで川を見る",
          verdict: "danger",
          feedback: "きけん！バランスを崩して川に落ちてしまうよ！"
        },
        {
          id: "a3",
          label: "折れた手すりをひもで結んで自分で直す",
          verdict: "danger",
          feedback: "きけん！危険な場所での修理は専門の大人にまかせよう。"
        }
      ],
      explanation: "橋の手すりやガードレールが壊れていると転落の危険があります。近づかず、大人や警察（110番）へ早めに知らせましょう。"
    }
  ];
  var COMPREHENSIVE_SCENARIOS = [
    {
      id: "comp_01",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "signal_out",
      title: "交差点の信号機が全部消えている！",
      sceneDesc: "大きな交差点の信号機が停電で消えてしまい、車が行き交ってぶつかりそうです！",
      correctNumber: "110",
      numberHint: "信号機が消えて交通整理が必要なときは、警察の「110番」に通報しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "交差点の信号機が全部消えていて危険", required: true },
        { id: "r2", label: "街の中心の大きな交差点", required: true },
        { id: "r3", label: "まだ事故やけが人はいないが渋滞している", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "信号の色が赤が好きか青が好きか伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "無理に横断せず、歩道の安全な場所で大人や警察官の指示を待つ",
          verdict: "safe",
          feedback: "正解！信号が消えた交差点は車が止まらないことがあるから無理に渡らないでね。"
        },
        {
          id: "a2",
          label: "青も赤もないから急いで走って横断する",
          verdict: "danger",
          feedback: "きけん！車が止まらずに突っ込んでくるおそれがあるよ。"
        },
        {
          id: "a3",
          label: "車道に出て手を上げて車を止める",
          verdict: "danger",
          feedback: "きけん！交通整理は警察官にまかせて歩道にいよう。"
        }
      ],
      explanation: "信号機が消えているときは警察（110番）が交通整理を行います。無理に渡らず安全な歩道で待ちましょう。"
    },
    {
      id: "comp_02",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "lost_child",
      title: "小さな迷子の子どもが泣いている",
      sceneDesc: "商店街の真ん中で、3歳くらいの小さな子どもが1人で泣いて親を探しています。けがはありません。",
      correctNumber: "110",
      numberHint: "迷子の保護や親御さん探しは、警察（110番や交番）に連絡しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "小さな子どもが迷子になって1人で泣いている", required: true },
        { id: "r2", label: "商店街の真ん中あたり", required: true },
        { id: "r3", label: "けがはなく元気そう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "消防車を呼んでほしいと伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近くのお店の大人と一緒に安全な場所で待ち、警察に連絡する",
          verdict: "safe",
          feedback: "やさしい＆大正解！お店の人と一緒に安全な場所で待てば安心だね。"
        },
        {
          id: "a2",
          label: "迷子の子を連れて一人で街中を歩き回る",
          verdict: "danger",
          feedback: "きけん！親御さんとすれ違ったり、道路で危ない目にあうかもしれないよ。"
        },
        {
          id: "a3",
          label: "泣いているだけなので放っておく",
          verdict: "danger",
          feedback: "きけん！小さな子が1人で道路に飛び出すととても危ないよ。"
        }
      ],
      explanation: "迷子を見つけたら、近くのお店の大人と一緒に安全な場所で保護して警察（110番・交番）へ連絡しましょう。"
    },
    {
      id: "comp_03",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "gas_leak",
      title: "住宅街で強いガスのにおいがする",
      sceneDesc: "住宅街の家の外にあるガス管の近くからシューッと音がして、強いガスのにおいが立ちこめています！",
      correctNumber: "119",
      numberHint: "ガス漏れは爆発や火災の危険！すぐ消防の「119番」（とガス会社）へ連絡しよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "ガスのような強いにおいとシューッという音がする", required: true },
        { id: "r2", label: "住宅街の東側の通り", required: true },
        { id: "r3", label: "今のところけが人はいないが爆発しそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "今日の晩ごはんのにおいを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "火気厳禁！すぐにおいのしない離れた安全な場所へ移動し大人に知らせる",
          verdict: "safe",
          feedback: "大正解！ガスは小さな火花でも爆発するから、すぐ離れよう。"
        },
        {
          id: "a2",
          label: "ガス管を触ってどこから漏れているか確かめる",
          verdict: "danger",
          feedback: "きけん！ガスを吸い込んだり静電気で引火する危険があるよ。"
        },
        {
          id: "a3",
          label: "においがする場所で電気のスイッチをカチカチ押す",
          verdict: "danger",
          feedback: "きけん！電気のスイッチの小さな火花で爆発することがあるよ！"
        }
      ],
      explanation: "ガス漏れを感じたら火や電気スイッチに絶対触れず、風上の安全な場所へ離れて119番・大人に知らせましょう。"
    },
    {
      id: "comp_04",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "grass_fire",
      title: "公園で花火の火が草に燃え移った",
      sceneDesc: "公園のすみで遊んでいた花火の火が、乾いた草に燃え移って炎が広がり始めています！",
      correctNumber: "119",
      numberHint: "草に火が燃え移って広がっているときは、すぐ消防の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "公園の草に火が燃え移って広がっている", required: true },
        { id: "r2", label: "公園の南側の芝生わき", required: true },
        { id: "r3", label: "けが人はいないが木に燃え移りそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "花火の種類だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "火から離れて安全な場所へ逃げ、周りの大人に大きな声で知らせる",
          verdict: "safe",
          feedback: "正解！無理に自分で消そうとせず、すぐ大人と消防を呼ぼう。"
        },
        {
          id: "a2",
          label: "怒られるのが怖いのでだまって逃げ帰る",
          verdict: "danger",
          feedback: "きけん！知らせるのが遅れると大きな火事になってしまうよ。すぐ知らせよう！"
        },
        {
          id: "a3",
          label: "素手で草を引き抜いて火を止めようとする",
          verdict: "danger",
          feedback: "きけん！大やけどをするから絶対に火に近づかないで！"
        }
      ],
      explanation: "火が燃え移ってしまったら、こわがらずにすぐ大人と119番へ知らせることが何より大切です。"
    },
    {
      id: "comp_05",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "suspicious_box",
      title: "駅前に持ち主不明の箱が置かれて異臭がする",
      sceneDesc: "駅の入り口のベンチの下に持ち主のいない不審な箱が置かれ、変なにおいがしています。",
      correctNumber: "110",
      numberHint: "不審物を見つけたときは、絶対に触らず警察の「110番」と駅員さんに知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "持ち主不明の不審な箱があり変なにおいがする", required: true },
        { id: "r2", label: "駅の入り口のベンチの下", required: true },
        { id: "r3", label: "今のところけが人はいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "箱を開けて中身を見てから電話する", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "絶対に触らず大きく離れ、駅員さんと警察に知らせる",
          verdict: "safe",
          feedback: "大正解！不審な箱や袋には絶対触らず、すぐ離れよう。"
        },
        {
          id: "a2",
          label: "中身が気になるので箱を開けてみる",
          verdict: "danger",
          feedback: "きけん！危険物が入っているおそれがあるから絶対に開けないで！"
        },
        {
          id: "a3",
          label: "忘れ物だと思って交番まで運んであげる",
          verdict: "danger",
          feedback: "きけん！異臭や不審な点がある物は動かさずに警察に連絡しよう。"
        }
      ],
      explanation: "駅や人混みで異臭や不審な点がある荷物を見つけたら、絶対に触ったり開けたりせず、離れて駅員さんと110番に知らせましょう。"
    },
    {
      id: "comp_06",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "intruder",
      title: "空き巣に入られた直後で家の人が困っている",
      sceneDesc: "住宅街の家のガラスが割られて部屋が荒らされており、帰ってきた家の人が驚いています。犯人はもういません。",
      correctNumber: "110",
      numberHint: "空き巣の被害にあったときは、証拠を残すためにも警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "窓ガラスが割られて空き巣に入られた", required: true },
        { id: "r2", label: "住宅街の真ん中の家", required: true },
        { id: "r3", label: "けが人はおらず犯人も見当たらない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "部屋をきれいに片づけたと伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "家の中や割れたガラスに触らず、外の安全な場所で警察を待つ",
          verdict: "safe",
          feedback: "正解！犯人がまだ隠れているかもしれないし、証拠を消さないためにも外で待とう。"
        },
        {
          id: "a2",
          label: "親切で割れたガラスや荒らされた部屋を片づける",
          verdict: "danger",
          feedback: "きけん！ガラスでけがをするし、警察の調べる証拠も消えてしまうよ。"
        },
        {
          id: "a3",
          label: "一人で家の中の押し入れを探し回る",
          verdict: "danger",
          feedback: "きけん！もし犯人が隠れていたらとても危険だよ。"
        }
      ],
      explanation: "空き巣の被害に気づいたら、中に入ったり片づけたりせず、外の安全な場所から110番して警察官を待ちましょう。"
    },
    {
      id: "comp_07",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "river",
      locationName: "川・橋",
      visualType: "collapsed_person",
      title: "川沿いのベンチで意識のない人がいる",
      sceneDesc: "川沿いの遊歩道のベンチで、人が倒れていて声をかけてもまったく反応がありません。",
      correctNumber: "119",
      numberHint: "呼びかけても反応がない・意識がないときは、一刻も早く救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "人が倒れていて呼びかけても反応がない", required: true },
        { id: "r2", label: "川沿いの遊歩道のベンチ", required: true },
        { id: "r3", label: "倒れているのは1人、意識がない様子", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "川を泳いでいるカモの数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ近くの大人を呼んで119番し、救急車が来たら場所を案内する",
          verdict: "safe",
          feedback: "大正解！川沿いは場所が分かりにくいから、大人と一緒に案内できると助かるね。"
        },
        {
          id: "a2",
          label: "川の水をすくって顔にかける",
          verdict: "danger",
          feedback: "きけん！水をかけると気管に入って危険なうえ、自分も川に落ちるおそれがあるよ。"
        },
        {
          id: "a3",
          label: "昼寝だろうと思ってそのまま立ち去る",
          verdict: "danger",
          feedback: "きけん！命に関わる急病かもしれないから、大人と一緒に確かめよう。"
        }
      ],
      explanation: "呼びかけても反応がないときはすぐ119番！川沿いなど目印が少ない場所では、橋の名前などを伝えると救急車が早く着けます。"
    },
    {
      id: "comp_08",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "school",
      locationName: "学校",
      visualType: "reckless_car",
      title: "学校の前で車が大きく蛇行して危険運転",
      sceneDesc: "学校の前の通学路を、車がふらふらと大きく蛇行しながら走っていて大変危険です！",
      correctNumber: "110",
      numberHint: "危険な運転をしている車を止めるのは警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "車が大きく蛇行して危険な運転をしている", required: true },
        { id: "r2", label: "小学校の前の通学路", required: true },
        { id: "r3", label: "今のところけが人はいないがぶつかりそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "自分の好きな車の種類を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "ガードレールの内側や校門の中など安全な場所へすぐ退避し大人に知らせる",
          verdict: "safe",
          feedback: "正解！まずは自分が車にぶつからない安全な場所へ退避しよう！"
        },
        {
          id: "a2",
          label: "車道に出て大きく手を振って止める",
          verdict: "danger",
          feedback: "きけん！ふらついている車の前に出るのは命に関わるよ！"
        },
        {
          id: "a3",
          label: "車のナンバーを見ようと走って追いかける",
          verdict: "danger",
          feedback: "きけん！無理に追いかけず、安全第一で大人と警察に知らせよう。"
        }
      ],
      explanation: "危険な運転の車を見たら、まず自分が道路から離れた安全な場所へ避難し、大人と一緒に110番へ伝えましょう。"
    },
    {
      id: "comp_09",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "mountain",
      locationName: "裏山・林",
      visualType: "mountain_injury",
      title: "裏山でハイカーが足を滑らせて動けない",
      sceneDesc: "裏山のハイキングコースの入り口付近で、登山客が足をくじいて動けず助けを呼んでいます。",
      correctNumber: "119",
      numberHint: "山でけがをして動けない人の救助は、消防・救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "山道で足をけがして動けない人がいる", required: true },
        { id: "r2", label: "裏山のハイキングコース入り口付近", required: true },
        { id: "r3", label: "けが人は1人、意識はあるが歩けない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "山の頂上の景色を説明する", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "安全な場所から近くの大人を呼んで119番し、入り口で救助隊を案内する",
          verdict: "safe",
          feedback: "大正解！山の入り口で案内できれば、救助隊が迷わず早く到着できるね。"
        },
        {
          id: "a2",
          label: "一人で山道の斜面を降りて背負って運ぶ",
          verdict: "danger",
          feedback: "きけん！斜面でバランスを崩すと二人とも滑落して大けがをするよ。"
        },
        {
          id: "a3",
          label: "そのまま山道を奥へ進んで別の人を探す",
          verdict: "danger",
          feedback: "きけん！子どもだけで山の奥に入ると遭難するおそれがあるよ。"
        }
      ],
      explanation: "山や林でのけが人は119番！子どもだけで山奥へ入ったり無理に運んだりせず、大人を呼んで入り口から案内しましょう。"
    },
    {
      id: "comp_10",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "car_crash",
      title: "交差点で車と車が衝突・けが人あり＋煙も少し",
      sceneDesc: "交差点で大きな衝突事故が発生！けが人がいて、車の前からうっすら煙も出ています。",
      correctNumber: "119",
      numberHint: "けが人と煙がある事故は、救急車と消防車をすぐ呼べる「119番」が最優先だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "車同士が衝突し、けが人と車からの煙がある", required: true },
        { id: "r2", label: "街の中心の大きな交差点", required: true },
        { id: "r3", label: "車の中に動けない人がいる様子", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "煙があることは言わなくてよい", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "車道に出ず、交差点から少し離れた安全な歩道で大人に知らせる",
          verdict: "safe",
          feedback: "完璧！けが人も煙もある大きな事故では、自分の安全を守りつつすぐ119番しよう。"
        },
        {
          id: "a2",
          label: "煙が出ている車に近づいて中の人を引っ張り出す",
          verdict: "danger",
          feedback: "きけん！急に炎が上がったり他の車にひかれる危険があるよ。救助隊を呼ぼう！"
        },
        {
          id: "a3",
          label: "事故のそばに立って動画を撮る",
          verdict: "danger",
          feedback: "きけん！燃え上がったときに危ないし、救助のじゃまになるよ。"
        }
      ],
      explanation: "けが人と煙の両方がある事故は119番で両方を正確に伝えると、救急車と消防車が一緒に出動できます。安全に離れて見守ろう！"
    },
    {
      id: "comp_11",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "safe_chimney_smoke",
      subtle: true,
      title: "家のえんとつから細い白い煙が上がっている",
      sceneDesc: "よく拡大して見ると、住宅街の家の屋根の「えんとつ」から細く白い煙が静かに上がっています。炎や黒い煙、焦げくさいにおいや騒ぎはありません。",
      correctNumber: "none",
      numberHint: "よく観察しよう！窓からではなく「えんとつ」からの静かな白い煙で、炎や騒ぎもないよ。本当に110番や119番が必要かな？",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "薪ストーブやお風呂の安全な煙なので、通報せず安心して見守る",
          verdict: "safe",
          feedback: "大正解！火事の煙と日常のえんとつの煙をしっかり見分けられたね！"
        },
        {
          id: "a2",
          label: "念のため119番に電話して消防車を呼ぶ",
          verdict: "danger",
          feedback: "ちょっと待って！安全な日常の煙で消防車を呼ぶと、本当の火事に出動できなくなるよ。"
        },
        {
          id: "a3",
          label: "家の庭に勝手に入って屋根を調べる",
          verdict: "danger",
          feedback: "きけん＆マナー違反！よその家の敷地には勝手に入らないようにしよう。"
        }
      ],
      explanation: "えんとつから細く静かに出る白い煙は、ストーブやお風呂など日常の風景です。黒煙や炎、焦げ臭さがないかよく観察して見分けよう！"
    },
    {
      id: "comp_12",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "safe_roadwork",
      title: "商店街の入口で道路を掘っている人たちがいる",
      sceneDesc: "よく見ると、作業服とヘルメットをつけた作業員さんが「工事中」の看板と赤いカラーコーンを立てて安全に作業しています。誘導員さんもいます。",
      correctNumber: "none",
      numberHint: "よく確認しよう！ヘルメットや工事の看板、誘導員さんもいる安全な道路工事だよ。通報が必要か考えよう！",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "安全な工事なので通報せず、誘導員さんの案内にしたがって迂回して通る",
          verdict: "safe",
          feedback: "すばらしい！安全な工事と見分け、近づきすぎずルールを守って通れるね！"
        },
        {
          id: "a2",
          label: "カラーコーンの内側に入って機械を近くで見る",
          verdict: "danger",
          feedback: "きけん！安全な工事でも、カラーコーンの内側は危ないから絶対に入らないで！"
        },
        {
          id: "a3",
          label: "道路を壊していると思って110番する",
          verdict: "danger",
          feedback: "よく見よう！看板と制服・ヘルメットがある正式な工事だから通報は不要だよ。"
        }
      ],
      explanation: "看板やカラーコーン、誘導員がある工事は街を直す安全な作業です。通報は不要ですが、コーンの中には入らず案内どおりに通ろう。"
    },
    {
      id: "comp_13",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "park",
      locationName: "公園",
      visualType: "safe_tag_play",
      title: "公園で子どもたちが大声で追いかけっこしている",
      sceneDesc: "よく見ると、公園の広場で子どもたちが笑顔で鬼ごっこをして元気に走り回っています。泣いている子やけがをしている人はいません。",
      correctNumber: "none",
      numberHint: "よく観察しよう！みんな笑顔で鬼ごっこをしているだけだよ。事件やけがが起きているかな？",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "トラブルではないので通報せず、安心して街の見回りを続ける",
          verdict: "safe",
          feedback: "ナイス判断！本当に困っている人がいるか落ち着いて確認できたね！"
        },
        {
          id: "a2",
          label: "大声を出しているから110番に通報する",
          verdict: "danger",
          feedback: "ちょっと待って！公園で元気に遊んでいるだけなら110番は使わないよ。"
        },
        {
          id: "a3",
          label: "遊んでいる子の邪魔をして無理やり止める",
          verdict: "danger",
          feedback: "安全に遊んでいるだけだから、そのまま温かく見守ろう。"
        }
      ],
      explanation: "緊急通報（110番・119番）は本当に助けが必要なときのための大切な番号。日常の風景と異変を落ち着いて見分けよう！"
    },
    {
      id: "comp_14",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "station",
      locationName: "駅",
      visualType: "bench_slump",
      subtle: true,
      title: "駅のベンチで寝ているように見えるが呼吸が苦しそう",
      sceneDesc: "一見するとベンチで休んでいる人のようですが、よく見ると顔色が青白く、肩で息をしていて呼びかけてもほとんど反応がありません！",
      correctNumber: "119",
      numberHint: "ただの昼寝ではなく、顔色が青白くて呼吸が苦しそう！命に関わる急病だから「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "ベンチで顔色が青白く呼吸が苦しそうで反応が弱い人がいる", required: true },
        { id: "r2", label: "駅の改札近くのベンチ", required: true },
        { id: "r3", label: "1人で動けず呼びかけにほとんど応えない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "ただの昼寝かもしれないと言う", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ駅員さんや近くの大人を呼び、AEDの場所も確認してもらう",
          verdict: "safe",
          feedback: "すばらしい観察力！ただ休んでいる人と急病人のちがいを見抜けたね！"
        },
        {
          id: "a2",
          label: "寝ているだけだろうと思って放っておく",
          verdict: "danger",
          feedback: "きけん！顔色が青白く呼吸が苦しそうなのはとても危ないサインだよ。"
        },
        {
          id: "a3",
          label: "体を強くゆさぶって立たせようとする",
          verdict: "danger",
          feedback: "きけん！無理に動かさず、すぐ駅員さんと救急車を呼ぼう。"
        }
      ],
      explanation: "休んでいるように見えても「顔色が青白い・呼吸が苦しそう・反応がない」ときはすぐ119番！細かいサインを見逃さない観察力が命を救います。"
    },
    {
      id: "comp_15",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "river",
      locationName: "川・橋",
      visualType: "safe_bbq_smoke",
      title: "河川敷の許可エリアで家族がバーベキューをしている",
      sceneDesc: "よく見ると、河川敷のバーベキュー広場で大人が見守りながらコンロで料理をしています。消火用の水バケツもあり、草に火が移る様子はありません。",
      correctNumber: "none",
      numberHint: "よく観察しよう！火はコンロの中だけで水バケツも用意され、大人が見守っているよ。火事かな？安全な日常かな？",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "ルールを守った安全なバーベキューなので通報せず見守る",
          verdict: "safe",
          feedback: "完璧！危険な草むら火災と、安全なバーベキューの違いをしっかり見分けられたね！"
        },
        {
          id: "a2",
          label: "煙が出ているからすぐ119番で消防車を呼ぶ",
          verdict: "danger",
          feedback: "よく見よう！コンロの中だけで水も用意された安全なバーベキューだよ。"
        },
        {
          id: "a3",
          label: "勝手にコンロに川の水をかけに行く",
          verdict: "danger",
          feedback: "きけん！熱い蒸気が出てやけどするし、安全に楽しんでいる人の迷惑になるよ。"
        }
      ],
      explanation: "煙が出ていても、許可エリアでコンロを使い水バケツもある安全なバーベキューなら通報不要です。草に燃え移っていないかよく観察しよう！"
    },
    {
      id: "comp_16",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "station",
      locationName: "駅",
      visualType: "lost_child_station",
      title: "駅前の人ごみで小さな子どもが迷子になって泣いている",
      sceneDesc: "駅の改札の前で、小さなリュックを背負った4歳くらいの子どもが一人で涙を流しながら「お母さんどこ…」とキョロキョロしています。けがはありません。",
      correctNumber: "110",
      numberHint: "迷子の保護や家族へつなぐ対応は、駅員さんとあわせて警察の「110番」（または交番）だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "小さな子どもが一人で泣いて迷子になっている", required: true },
        { id: "r2", label: "駅の改札の前あたり", required: true },
        { id: "r3", label: "けがはなく、リュックを背負った4歳くらいの子", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "救急車で病院へ運んでほしいと言う", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "改札の駅員さんと一緒に安全な場所で付き添い、警察へ連絡する",
          verdict: "safe",
          feedback: "やさしい＆大正解！駅員さんと一緒に待てば、迷子の子も安心だね。"
        },
        {
          id: "a2",
          label: "迷子の子の手を引いて駅前ロータリーの車道わきを探し回る",
          verdict: "danger",
          feedback: "きけん！車道わきは危ないし、探しに来たお母さんとすれ違ってしまうよ。"
        },
        {
          id: "a3",
          label: "すぐお母さんが来るだろうと思って一人で放っておく",
          verdict: "danger",
          feedback: "きけん！人ごみで小さな子が一人きりだと、ホームや車道に出てしまうおそれがあるよ。"
        }
      ],
      explanation: "駅で迷子を見つけたら、移動させずに駅員さんへ知らせ、安全な場所で保護しながら警察（110番・交番）へ連絡しましょう。"
    },
    {
      id: "comp_17",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "lost_child",
      title: "公園の遊具のそばで小さな子どもが一人で泣いている",
      sceneDesc: "公園のすべり台の近くで、まわりに保護者の姿が見当たらず、小さな子どもが一人で座り込んで泣いています。けがはなさそうです。",
      correctNumber: "110",
      numberHint: "保護者が近くにいない迷子の保護は、警察（110番や交番）に連絡しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "公園で小さな子どもが一人で泣いて迷子になっている", required: true },
        { id: "r2", label: "公園のすべり台の近く", required: true },
        { id: "r3", label: "けがはなさそうだが保護者が近くにいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "すべり台の色だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "公園にいる近くの大人に声をかけ、安全な場所で一緒に警察を待つ",
          verdict: "safe",
          feedback: "大正解！周りの大人にも協力してもらい、安全な場所で待とう。"
        },
        {
          id: "a2",
          label: "自分の自転車の後ろに乗せて家まで送ろうとする",
          verdict: "danger",
          feedback: "きけん！子ども同士の二人乗りは危ないし、住所も分からないから大人と警察にまかせよう。"
        },
        {
          id: "a3",
          label: "泣きやむまでほっておいて遊びを続ける",
          verdict: "danger",
          feedback: "きけん！小さな子が道路や池のそばに行ってしまうと大変危険だよ。"
        }
      ],
      explanation: "公園で一人きりの迷子を見つけたら、近くの大人と一緒に安全な場所で寄り添い、警察（110番・交番）に保護をお願いしましょう。"
    },
    {
      id: "comp_18",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "wandering_elderly",
      title: "お年寄りがパジャマ姿で交差点の近くをふらふら歩いている",
      sceneDesc: "大きな交差点のそばで、パジャマとサンダル姿のお年寄りが「あれ、うちはどこだったかな…」と不安そうに車道ギリギリを歩いています！",
      correctNumber: "110",
      numberHint: "道に迷って危険な場所を歩いているお年寄りの保護は、警察の「110番」にすぐ連絡しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "お年寄りがパジャマ姿で道に迷い車道近くを歩いていて危険", required: true },
        { id: "r2", label: "街の中心の大きな交差点の歩道わき", required: true },
        { id: "r3", label: "けがはなさそうだが自分の家が分からず困っている様子", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "パジャマの柄の感想だけを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "車道に出ないよう気をつけながら近くの大人を呼び、警察に保護をお願いする",
          verdict: "safe",
          feedback: "とてもやさしい＆大正解！大人の人と一緒に安全な歩道へ見守りながら警察を呼ぼう。"
        },
        {
          id: "a2",
          label: "びっくりさせるように後ろから急に腕を強く引っ張る",
          verdict: "danger",
          feedback: "きけん！驚いて転んだり、かえって車道へ飛び出してしまうことがあるよ。やさしく大人と一緒に声をかけよう。"
        },
        {
          id: "a3",
          label: "そのうち思い出せるだろうと思って通り過ぎる",
          verdict: "danger",
          feedback: "きけん！交差点の車道に出ると大きな事故につながるおそれがあるよ。"
        }
      ],
      explanation: "季節に合わない服装やパジャマ姿で不安そうに歩いているお年寄りは、道に迷っているサインです。大人と一緒に安全な場所で見守り、110番へ連絡しよう。"
    },
    {
      id: "comp_19",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "wandering_elderly",
      subtle: true,
      title: "道に迷ったお年寄りが暑さでふらつき座り込んでいる",
      sceneDesc: "よく見ると、商店街のひなたで道に迷ったお年寄りが座り込み、顔が真っ赤で汗だくになって「みず…くらっとして…」とぼんやりしています！",
      correctNumber: "119",
      numberHint: "道に迷っているだけでなく、顔が赤くぼんやりして熱中症の危険があるよ！命を守る救急の「119番」を最優先しよう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "お年寄りが暑さでふらついて座り込み、ぼんやりしている", required: true },
        { id: "r2", label: "商店街の東側の通り", required: true },
        { id: "r3", label: "顔が赤く呼びかけへの返事が弱く熱中症の疑いがある", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "元気そうだから様子見でいいと言う", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐお店の人や近くの大人を呼び、涼しい日かげへ休ませるのを手伝ってもらう",
          verdict: "safe",
          feedback: "すばらしい観察と判断！迷子と熱中症のサインを見抜いて119番できたね！"
        },
        {
          id: "a2",
          label: "意識がぼんやりしている人の口に無理やり水を流し込む",
          verdict: "danger",
          feedback: "きけん！ぼんやりしている人に無理に水を飲ませると気管に入って危ないよ。すぐ大人と救急車を呼ぼう！"
        },
        {
          id: "a3",
          label: "ひなたに座らせたまま遠くから見ているだけにする",
          verdict: "danger",
          feedback: "きけん！熱中症はどんどん悪化するから、すぐ大人を呼んで119番しよう。"
        }
      ],
      explanation: "迷子のお年寄りでも「顔が赤い・ふらつく・返事がぼんやりしている」ときは熱中症や急病の危険！まず119番し、すぐ大人を呼びましょう。"
    },
    {
      id: "comp_20",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "park",
      locationName: "公園",
      visualType: "suspicious_box",
      subtle: true,
      title: "公園のベンチの下に持ち主不明のカバンが置かれ変な音がする",
      sceneDesc: "よく見ると、公園のベンチの下に誰も持ち主がいない不審なカバンが置かれ、中からカチカチと変な音がして少し焦げくさいにおいがしています！",
      correctNumber: "110",
      numberHint: "持ち主不明で変な音やにおいがする不審物は、絶対に触れずに警察の「110番」へ知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "持ち主不明のカバンが置かれ、変な音とにおいがする", required: true },
        { id: "r2", label: "公園の真ん中のベンチの下", required: true },
        { id: "r3", label: "今のところけが人はいないが近づくと危なそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "ファスナーを開けて中を確認したと言う", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "絶対に触らず大きく離れ、公園の大人や周りの人にも離れるよう知らせる",
          verdict: "safe",
          feedback: "大正解！不審なカバンや箱には絶対に触れず、すぐ離れて通報しよう！"
        },
        {
          id: "a2",
          label: "忘れ物かもしれないのでカバンを持ち上げて振ってみる",
          verdict: "danger",
          feedback: "きけん！振動で破裂したり中身が漏れ出すおそれがあるから絶対に触れないで！"
        },
        {
          id: "a3",
          label: "ベンチに座って音の正体を耳を近づけて聞く",
          verdict: "danger",
          feedback: "きけん！すぐ大きく離れて警察官に安全を確認してもらおう。"
        }
      ],
      explanation: "変な音やにおい、不自然な置かれ方をしている荷物を見たら、絶対に触れたり開けたりせず、離れて大人と110番へ連絡しましょう。"
    },
    {
      id: "comp_21",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "safe_parent_child",
      subtle: true,
      title: "駅の前で小さな子どもがキョロキョロしている",
      sceneDesc: "よく拡大して見ると、すぐ隣でお母さんとしっかり手をつなぎながら、にこにこ笑顔で改札から出てくるお父さんを探して手を振っています！",
      correctNumber: "none",
      numberHint: "よく観察しよう！一人で泣いている迷子ではなく、お母さんと手をつないで笑顔で待ち合わせをしているよ。通報は必要かな？",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "保護者と一緒の安全な待ち合わせなので、通報せず温かく見守る",
          verdict: "safe",
          feedback: "大正解！迷子と楽しい待ち合わせをしっかり見分けられたね！"
        },
        {
          id: "a2",
          label: "キョロキョロしているから念のため110番する",
          verdict: "danger",
          feedback: "よく見よう！お母さんと手をつないで笑顔で待っている安全な日常の風景だよ。"
        },
        {
          id: "a3",
          label: "走って近づいて「迷子ですか！」と大声で驚くほど叫ぶ",
          verdict: "danger",
          feedback: "保護者と一緒に楽しんでいるだけだから、びっくりさせずに見守ろう。"
        }
      ],
      explanation: "小さな子どもを見かけたら、近くに保護者がいるか、困ったり泣いたりしていないかを落ち着いて観察してから判断しましょう。"
    },
    {
      id: "comp_22",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "safe_elderly_walk",
      subtle: true,
      title: "住宅街の歩道をゆっくり歩くお年寄りがいる",
      sceneDesc: "よく拡大して見ると、帽子とスニーカーを履いたお年寄りが、しっかりした足取りでエコバッグを持ち、近所の人と笑顔であいさつしながら歩いています。",
      correctNumber: "none",
      numberHint: "よく観察しよう！パジャマや裸足で困っているのではなく、きちんとした服装で笑顔でお買い物のお散歩中だよ！",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "元気にお散歩している日常の風景なので、通報せず安心して見守る",
          verdict: "safe",
          feedback: "ナイス観察力！本当に困っている人と元気なお散歩の違いを見極められたね！"
        },
        {
          id: "a2",
          label: "ゆっくり歩いているから迷子だと思って110番する",
          verdict: "danger",
          feedback: "よく見よう！歩道の内側をしっかり歩いて笑顔であいさつしているよ。通報は不要だね。"
        },
        {
          id: "a3",
          label: "急に救急車（119番）を呼ぶ",
          verdict: "danger",
          feedback: "具合が悪そうなサインはないよ。本当に必要なときのために119番を使おう。"
        }
      ],
      explanation: "服装や表情、歩き方をよく観察することが大切！困っている様子がなければ、日常のやさしい風景として見守りましょう。"
    },
    {
      id: "comp_23",
      category: "comprehensive",
      difficulty: "応用",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "safe_street_performer",
      title: "商店街の広場で人だかりと大きな歓声が上がっている",
      sceneDesc: "よく拡大して見ると、おそろいのエプロンを着た商店街のイベント係の人が、カラフルな風船を配っていて、子どもたちが笑顔で拍手をしています。",
      correctNumber: "none",
      numberHint: "よく観察しよう！怒鳴り声やケンカではなく、風船を配るイベントでみんな笑顔で拍手しているよ！",
      dispatchUnit: "none",
      reportOptions: [],
      actionOptions: [
        {
          id: "a1",
          label: "安全な街のイベントなので通報せず、ほかの場所の見回りを続ける",
          verdict: "safe",
          feedback: "ばっちり！大きな声や人だかりの中身をしっかり観察できたね！"
        },
        {
          id: "a2",
          label: "人が集まっているから事件だと思って110番する",
          verdict: "danger",
          feedback: "よく見よう！みんな笑顔で風船を受け取っている楽しいイベントだよ。"
        },
        {
          id: "a3",
          label: "人だかりの中に勢いよく走り込んで押しのける",
          verdict: "danger",
          feedback: "きけん！人が集まっている場所では押したり走ったりせず安全に通ろう。"
        }
      ],
      explanation: "人だかりや大きな声に気づいたら、まずは拡大して「困っている人や危険があるか」を観察するクセをつけよう！"
    }
  ];

  // src/data/scenariosWeatherTime.ts
  var WEATHER_TIME_SCENARIOS = [
    {
      id: "wt_rain_river_swell",
      category: "water_disaster",
      difficulty: "基本",
      locationId: "river",
      locationName: "川・橋",
      visualType: "rain_river_swell",
      onlyWeathers: ["rainy"],
      title: "雨で増水した川辺に子どもが近づいている！",
      sceneDesc: "強い雨で川の水が茶色くにごり、水位が急に上がっています！それなのに川辺ギリギリで流れてきたボールを取ろうとしている子どもがいて、今にも足がすべりそうです。",
      correctNumber: "119",
      numberHint: "増水した川に落ちそうな緊急の救助は、消防・救助隊の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "雨で増水した川辺に子どもが近づいて危ない", required: true },
        { id: "r2", label: "街の南東の川、橋の近くの河川敷", required: true },
        { id: "r3", label: "川の水がにごって急に増えている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "ボールの色や値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "自分は川辺に下りず、安全な堤防の上から「危ないから戻って！」と声をかけ、大人を呼ぶ",
          verdict: "safe",
          feedback: "大正解！雨の日の川辺はとてもすべりやすく危険だから、安全な場所から助けを呼ぼう！"
        },
        {
          id: "a2",
          label: "代わりにボールを取ってあげるため、自分が川辺まで下りる",
          verdict: "danger",
          feedback: "きけん！雨でぬれた川辺はすべりやすく、急に増水すると流されてしまうよ。"
        },
        {
          id: "a3",
          label: "傘を差し出して川辺の子どもを引っ張ろうとする",
          verdict: "danger",
          feedback: "きけん！足をすべらせて一緒に川へ落ちてしまう危険があるよ。"
        }
      ],
      explanation: "雨の日は上流の雨で川が急に増水し、流れも速くなります。どんな大切な物が流れても絶対に川へ近づかず、安全な場所から大人や119番に知らせよう。"
    },
    {
      id: "wt_rain_slip_bike",
      category: "medical",
      difficulty: "基本",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "rain_slip_bike",
      onlyWeathers: ["rainy"],
      title: "雨ですべって自転車が転倒し、動けない人がいる",
      sceneDesc: "雨でぬれた交差点の白線とマンホールの上で自転車がスリップして転倒しました！乗っていた人が頭とひざを押さえてうずくまり、立ち上がれません。",
      correctNumber: "119",
      numberHint: "転倒して頭を打ち、動けないけが人がいるときは救急車の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "雨の道路で自転車が転倒し、人がけがをして動けない", required: true },
        { id: "r2", label: "街の中央の交差点の近く", required: true },
        { id: "r3", label: "1人が頭とひざを押さえてうずくまっている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "自転車のかごに入っていた買い物の内容を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "車に気をつけて安全な歩道から声をかけ、近くの大人にも助けを求める",
          verdict: "safe",
          feedback: "大正解！雨の日は車からも見えにくいので、自分の安全を確かめてから大人と協力しよう！"
        },
        {
          id: "a2",
          label: "車道の真ん中に飛び出して、ひとりで自転車と人を持ち上げる",
          verdict: "danger",
          feedback: "きけん！雨の日は車のブレーキも効きにくく、車道に飛び出すと二次事故になるよ。"
        },
        {
          id: "a3",
          label: "頭を打った人を無理に立たせて歩かせる",
          verdict: "danger",
          feedback: "きけん！頭を打っているときは無理に動かさず、救急隊の到着を待つことが大切だよ。"
        }
      ],
      explanation: "雨の日は道路の白線やマンホールがとてもすべりやすくなります。転んで頭を打った人がいたら、車に気をつけながらすぐ119番して大人を呼びましょう。"
    },
    {
      id: "wt_rain_road_flood",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "station",
      locationName: "駅",
      visualType: "road_flood",
      onlyWeathers: ["rainy"],
      title: "大雨で駅前道路が冠水し、車が水につかっている！",
      sceneDesc: "強い雨で排水溝から水があふれ、駅前の低い道路が大きな水たまりのように冠水しています！車が水の中でエンジンが止まり、中の人がドアを開けられず困っています。",
      correctNumber: "119",
      numberHint: "冠水した車に人が閉じ込められて助けが必要なときは、消防・救助隊の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "大雨で道路が冠水し、車の中に人が取り残されている", required: true },
        { id: "r2", label: "駅前の低い道路", required: true },
        { id: "r3", label: "タイヤが半分以上水につかり、ドアが開かない様子", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "電車の時刻表を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "水につかった道路には入らず、高い安全な場所から119番と大人に知らせる",
          verdict: "safe",
          feedback: "バッチリ！冠水した道路はフタの開いた側溝が見えず危険なので、高い場所から助けを呼ぼう。"
        },
        {
          id: "a2",
          label: "長ぐつをはいているので水の中を歩いて車のドアを引っぱりに行く",
          verdict: "danger",
          feedback: "きけん！にごった水の下には側溝やマンホールの穴が隠れていることがあるよ。"
        },
        {
          id: "a3",
          label: "水の中に入って車のうしろから押して動かす",
          verdict: "danger",
          feedback: "きけん！水圧で車はとても重く、足をとられて転ぶ危険もあるよ。"
        }
      ],
      explanation: "大雨で冠水した道路は深さや足元の穴がわからず大変危険です。絶対に水の中へ入らず、安全な高い場所から119番して救助を待ちましょう。"
    },
    {
      id: "wt_night_unlit_bike",
      category: "traffic",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "unlit_bike",
      onlyTimes: ["night"],
      title: "夜の暗い道で無灯火の自転車がふらふら暴走している！",
      sceneDesc: "夜になって真っ暗な住宅街の道路を、ライトもつけずに猛スピードでジグザグ走る自転車がいます！歩行者や車とぶつかりそうで大変危険です。",
      correctNumber: "110",
      numberHint: "危険な運転や交通トラブルを取りしまってもらうのは、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "無灯火の自転車が猛スピードで危険な運転をしている", required: true },
        { id: "r2", label: "街の南西の住宅街の道路", required: true },
        { id: "r3", label: "歩行者とぶつかりそうで危険な状況", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "自転車のベルの音色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "道路の端の安全な場所や明るいお店の前に退避して、大人と警察に知らせる",
          verdict: "safe",
          feedback: "大正解！夜の無灯火自転車はとても見えにくいので、まず安全な明るい場所へ退避しよう！"
        },
        {
          id: "a2",
          label: "道の真ん中に立ちふさがって「ライトをつけて！」と止める",
          verdict: "danger",
          feedback: "きけん！相手が気づかずそのままぶつかってくる危険があるよ。"
        },
        {
          id: "a3",
          label: "走って追いかけて自転車のハンドルをつかむ",
          verdict: "danger",
          feedback: "きけん！転倒して大けがをするおそれがあるよ。"
        }
      ],
      explanation: "夜の無灯火自転車は車や歩行者から見えず大変危険です。自分も夕方〜夜は必ずライトをつけ、危険な自転車を見たら安全な場所へ避けて大人や警察に知らせよう。"
    },
    {
      id: "wt_night_prowler",
      category: "crime",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "dark_prowler",
      onlyTimes: ["night"],
      title: "夜の暗い住宅街で家の窓をのぞき込む不審な人",
      sceneDesc: "夜になって明かりが消えている家のまわりを、黒い服を着た人が小さな懐中電灯で照らしながら、窓のカギが開いていないか確かめています！",
      correctNumber: "110",
      numberHint: "空き巣や不審な行動を見かけたときは、警察の「110番」に通報しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "暗い家のまわりを懐中電灯で照らし、窓を調べている不審者がいる", required: true },
        { id: "r2", label: "街の南西の住宅街", required: true },
        { id: "r3", label: "黒い服を着た1人がうろついている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "その家の表札の漢字の画数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "絶対に見つからないよう距離をとり、明るい場所や安全な家の中から110番する",
          verdict: "safe",
          feedback: "大正解！夜の不審者には近づかず、明るい安全な場所から警察にまかせよう！"
        },
        {
          id: "a2",
          label: "近くまで行って「どなたですか？」と大声で話しかける",
          verdict: "danger",
          feedback: "きけん！相手が逆上して襲ってくる危険があるよ。"
        },
        {
          id: "a3",
          label: "こっそり後ろをつけて顔をスマホで撮ろうとする",
          verdict: "danger",
          feedback: "きけん！暗い夜道で近づくのはとても危険。遠くの安全な場所から通報しよう。"
        }
      ],
      explanation: "夜の住宅街で留守の家の窓や玄関を調べる不審者を見たら、絶対に近づかず、安全な場所から特徴と場所を110番で伝えましょう。"
    },
    {
      id: "wt_night_lamp_hazard",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "school",
      locationName: "学校",
      visualType: "night_streetlamp_out",
      onlyTimes: ["night"],
      title: "夜の通学路で街灯が消え、ガードレールが倒れている！",
      sceneDesc: "学校の前の道で街灯がチカチカして消えて真っ暗になっています！しかもすぐ下に倒れたガードレールが道をふさいでいて、通る人や自転車がつまずきそうです。",
      correctNumber: "110",
      numberHint: "道路の危険な障害物で通行が危ないときは、安全確保のため警察の「110番」に知らせよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "街灯が消えて真っ暗な道にガードレールが倒れて危険", required: true },
        { id: "r2", label: "学校の前を通る道路", required: true },
        { id: "r3", label: "暗くて見えず、人や自転車がぶつかりそう", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "学校のチャイムの音を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "暗い場所には近づかず、明るい歩道から110番して周りの大人にも知らせる",
          verdict: "safe",
          feedback: "正解！暗がりの道路には飛び出さず、安全な場所から警察に安全確保をお願いしよう。"
        },
        {
          id: "a2",
          label: "暗い道路に入って自分でガードレールを持ち上げて直す",
          verdict: "danger",
          feedback: "きけん！重くてけがをするうえ、暗くて車から見えずはねられる危険があるよ。"
        },
        {
          id: "a3",
          label: "電柱をたたいて街灯がつくかためす",
          verdict: "danger",
          feedback: "きけん！故障した電柱や街灯にさわると感電のおそれがあるよ。"
        }
      ],
      explanation: "夜に街灯が消えて道路に障害物があると、歩行者も車も気づきにくく事故のもとになります。さわらず安全な場所から警察へ連絡しましょう。"
    },
    {
      id: "wt_evening_lost_child",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "evening_lost_child",
      onlyTimes: ["evening"],
      title: "夕暮れの公園でひとり泣いている小さな子ども",
      sceneDesc: "夕焼けでだんだん暗くなってきた公園に、小さな子どもがひとりぼっちでランドセルを背負ったまま泣いています。「おうちがわからない…」と困っている様子です。",
      correctNumber: "110",
      numberHint: "迷子になって保護が必要な子どもを見つけたときは、警察の「110番」に相談・通報しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "夕方の公園で小さな子どもが迷子になって泣いている", required: true },
        { id: "r2", label: "街の南側にある公園のベンチ付近", required: true },
        { id: "r3", label: "けがはないが、ひとりで家がわからず困っている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "公園のすべり台の色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近くの大人と一緒に明るい場所で付き添い、警察官が来るまで安心させて待つ",
          verdict: "safe",
          feedback: "大正解！夕方はすぐに暗くなるから、大人と一緒に安全な場所で警察を待とうね。"
        },
        {
          id: "a2",
          label: "子どもだけで家を探してあげようと、暗い裏道へ歩いて行く",
          verdict: "danger",
          feedback: "きけん！夕方から夜にかけて子どもだけで歩き回ると、さらに迷ったり危険に遭うよ。"
        },
        {
          id: "a3",
          label: "「そのうちお迎えが来るよ」と言ってそのまま帰ってしまう",
          verdict: "danger",
          feedback: "きけん！暗くなる公園に小さな子どもをひとりで残してはいけないよ。"
        }
      ],
      explanation: "夕方はあっという間に暗くなります。迷子の子どもを見つけたらひとりにせず、近くの大人と一緒に安全な場所で警察に引き継ぎましょう。"
    },
    {
      id: "wt_evening_elderly",
      category: "comprehensive",
      difficulty: "標準",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "wandering_elderly",
      onlyTimes: ["evening"],
      title: "夕暮れの商店街で帰り道がわからなくなったお年寄り",
      sceneDesc: "夕方で薄暗くなってきた商店街のはしで、お年寄りが「あれ、家はどっちだったかな…」と何度も同じ道を往復して不安そうに立ち止まっています。",
      correctNumber: "110",
      numberHint: "道に迷って保護が必要なお年寄りを見つけたときは、警察の「110番」に連絡しよう！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "帰り道がわからず困っているお年寄りがいる", required: true },
        { id: "r2", label: "商店街の入り口付近", required: true },
        { id: "r3", label: "けがはなさそうだが、夕方で暗くなり不安そうにしている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "商店街の特売セールの値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "お店の人に声をかけて一緒に明るい店先で休んでもらい、警察の到着を待つ",
          verdict: "safe",
          feedback: "すばらしい対応！大人やお店の人と協力して、安全で明るい場所で待てば安心だね。"
        },
        {
          id: "a2",
          label: "暗くなり始めた車道のそばをひとりで案内して歩く",
          verdict: "danger",
          feedback: "きけん！夕方は車から歩行者が見えにくく、事故の危険が高まるよ。"
        },
        {
          id: "a3",
          label: "少し様子を見てそのまま通りすぎる",
          verdict: "danger",
          feedback: "きけん！夜になるとさらに危険が増えるので、早めに大人や警察に知らせよう。"
        }
      ],
      explanation: "夕暮れ時に道に迷っているお年寄りを見かけたら、お店の人など近くの大人と一緒に声をかけ、安全に保護できるよう警察へ連絡しましょう。"
    },
    {
      id: "wt_morning_school_cross",
      category: "traffic",
      difficulty: "基本",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "reckless_car",
      onlyTimes: ["morning"],
      title: "朝の通学路で信号無視の車が暴走している！",
      sceneDesc: "朝の通学時間帯に、赤信号を無視してスピードを出した車が交差点へ突っ込み、横断歩道の近くで急ブレーキをかけながらジグザグ走っています！",
      correctNumber: "110",
      numberHint: "信号無視や危険な暴走車を見つけたときは、すぐ警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "信号無視をして危険な運転をしている車がある", required: true },
        { id: "r2", label: "街の中央の交差点（通学路）", required: true },
        { id: "r3", label: "車の色や向かった方向、まだけが人はいないこと", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "今日の給食のメニューを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "横断歩道から下がってガードレールの内側に入り、周りの人にも「危ない！」と知らせる",
          verdict: "safe",
          feedback: "大正解！まずは車から離れた安全な場所へ下がり、警察にすぐ通報しよう！"
        },
        {
          id: "a2",
          label: "車のナンバーを読むため、車道へ近づいて追いかける",
          verdict: "danger",
          feedback: "きけん！暴走車に近づくと巻き込まれて大けがをするよ。"
        },
        {
          id: "a3",
          label: "青信号だからと気にせずそのまま横断歩道を渡る",
          verdict: "danger",
          feedback: "きけん！青信号でも危険な車が来ているときは止まって安全を確かめよう。"
        }
      ],
      explanation: "朝の通学時間は急ぐ車も多くなります。青信号でも左右をよく確認し、危険な車を見たらすぐ安全な場所へ避難して110番しましょう。"
    },
    {
      id: "wt_morning_collapse",
      category: "medical",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "collapsed_person",
      onlyTimes: ["morning"],
      title: "朝の公園でジョギング中の人が急に倒れた！",
      sceneDesc: "朝の公園の遊歩道で、ジョギングをしていた人が急に胸を押さえてうずくまり、そのまま地面に倒れてしまいました！呼びかけても返事がありません。",
      correctNumber: "119",
      numberHint: "急に倒れて反応がない急病人を見たら、すぐ救急車の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "ジョギング中の人が急に倒れて意識がない", required: true },
        { id: "r2", label: "街の南側にある公園の遊歩道", required: true },
        { id: "r3", label: "呼びかけても返事がない状態", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "公園に咲いている花の名前を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ大声で周りの大人を呼び、AEDや救急車の誘導を手伝う",
          verdict: "safe",
          feedback: "大正解！1分1秒が大切なので、大人を呼んで119番とAEDの手配をしよう！"
        },
        {
          id: "a2",
          label: "疲れているだけと思い、水を飲ませようとする",
          verdict: "danger",
          feedback: "きけん！意識がない人に水を飲ませるとのどにつまって大変危険だよ。"
        },
        {
          id: "a3",
          label: "ベンチまでひとりで引きずって運ぼうとする",
          verdict: "danger",
          feedback: "きけん！倒れた人を無理に動かさず、すぐ大人と救急車を呼ぼう。"
        }
      ],
      explanation: "急に倒れて反応がないときは命にかかわる緊急事態です。すぐに119番し、大声で大人を呼んでAEDや応急手当につなげましょう。"
    }
  ];

  // src/data/scenariosSeasonal.ts
  var SEASONAL_SCENARIOS = [
    // ===================== 春 (Spring) =====================
    {
      id: "season_spring_hanami_fire",
      category: "fire",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "spring_hanami_fire",
      onlySeasons: ["spring"],
      title: "お花見のコンロから枯れ草に火が燃え移った！",
      sceneDesc: "春の強い風に吹かれて、お花見で使っていたコンロの火の粉が近くの枯れ草に飛び火し、オレンジ色の炎と煙が広がり始めています！",
      correctNumber: "119",
      numberHint: "火が広がって火事になりそうなときは、すぐ消防の「119番」に通報しよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "お花見のコンロから枯れ草に火が燃え移っている", required: true },
        { id: "r2", label: "街の南側にある公園の桜の木の下", required: true },
        { id: "r3", label: "風にあおられて炎と煙が広がりそう、けが人はまだいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "お花見のお弁当のおかずを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "風上（煙の来ない方）の安全な場所へ離れ、周りの人にも「火事だ！」と知らせる",
          verdict: "safe",
          feedback: "大正解！春は風が強くて火が広がりやすいから、まず安全な場所へ避難して助けを呼ぼう！"
        },
        {
          id: "a2",
          label: "自分の上着で燃えている枯れ草をたたいて消そうとする",
          verdict: "danger",
          feedback: "きけん！服に火が燃え移ったり、煙を吸い込んでしまうおそれがあるよ。"
        },
        {
          id: "a3",
          label: "桜の木の下にとどまって火が消えるまで見守る",
          verdict: "danger",
          feedback: "きけん！風向きが変わると急に炎や煙が近づいてくることがあるよ。"
        }
      ],
      explanation: "春は空気が乾燥して風が強い日が多く、小さな火の粉でも枯れ草へ一気に燃え広がります。火事を見つけたら近づかず、すぐ119番と周りの大人に知らせよう。"
    },
    {
      id: "season_spring_bee_sting",
      category: "medical",
      difficulty: "標準",
      locationId: "park",
      locationName: "公園",
      visualType: "spring_bee_sting",
      onlySeasons: ["spring"],
      title: "春の公園でハチに刺されて苦しそうに倒れた人",
      sceneDesc: "花壇の近くでハチに刺された人が、急に顔が赤く腫れて息苦しそうにしゃがみ込み、そのまま地面にぐったり倒れてしまいました！",
      correctNumber: "119",
      numberHint: "ハチに刺されて息苦しくなったり倒れたりしたときは、命にかかわるからすぐ救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "ハチに刺された人が息苦しそうに倒れてしまった", required: true },
        { id: "r2", label: "公園の花壇の近く", required: true },
        { id: "r3", label: "顔が赤くなり、ぐったりして苦しそうな様子", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "花壇に咲いているチューリップの色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "ハチがいないか気をつけながら大声で大人を呼び、救急車が来やすいように案内する",
          verdict: "safe",
          feedback: "バッチリ！ハチに刺されて体調が急変したときは1分1秒が大切。大人と救急隊にすぐつなごう！"
        },
        {
          id: "a2",
          label: "ハチを追い払うため、手でブンブン振り回しながら花壇に近づく",
          verdict: "danger",
          feedback: "きけん！手を振り回すとハチが怒って自分まで刺されてしまうよ。"
        },
        {
          id: "a3",
          label: "しばらく休めば治ると思って様子を見るだけにする",
          verdict: "danger",
          feedback: "きけん！強いアレルギー反応（アナフィラキシー）はすぐ救急車が必要だよ。"
        }
      ],
      explanation: "春から秋にかけてハチの活動が増えます。刺されたあとに息苦しさ・めまい・ぐったりする症状が出たら、急いで119番して大人を呼びましょう。"
    },
    {
      id: "season_spring_new_student_lost",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "school",
      locationName: "学校",
      visualType: "spring_new_student_lost",
      onlySeasons: ["spring"],
      title: "入学したばかりの新1年生が帰り道に迷って泣いている",
      sceneDesc: "学校の少し先で、ピカピカの黄色いカバーがついたランドセルを背負った新1年生が、ひとりぼっちで「おうちの道がわからないよ…」と泣いています。",
      correctNumber: "110",
      numberHint: "迷子になって帰れなくなった子どもを安全に保護してもらうには、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "新1年生の子どもが帰り道に迷って泣いている", required: true },
        { id: "r2", label: "学校の校門からすぐ近くの歩道", required: true },
        { id: "r3", label: "けがはないが、ひとりで困っている様子", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "自分の好きな給食のメニューを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "学校の先生や近くの大人を呼び、安全な場所で一緒に警察の到着を待つ",
          verdict: "safe",
          feedback: "大正解！先生や大人と一緒に安心させて待てば、迷子の子もほっとできるね！"
        },
        {
          id: "a2",
          label: "「こっちだよ」と子どもだけで知らない住宅街を探し回る",
          verdict: "danger",
          feedback: "きけん！子どもだけで歩き回ると、さらに迷ったり交通事故に遭う危険があるよ。"
        },
        {
          id: "a3",
          label: "そのうち思い出すだろうと声をかけずに通りすぎる",
          verdict: "danger",
          feedback: "きけん！小さな子どもがひとりでいると危険に巻き込まれるおそれがあるよ。"
        }
      ],
      explanation: "春の新学期は通学路に慣れていない1年生が道に迷いやすい時期です。迷子を見つけたらひとりにせず、先生や大人・警察に助けを求めよう。"
    },
    // ===================== 夏・夏祭り (Summer Festival) =====================
    {
      id: "season_summer_stall_oil_fire",
      category: "fire",
      difficulty: "基本",
      locationId: "shopping",
      locationName: "商店街",
      visualType: "summer_stall_oil_fire",
      onlySeasons: ["summer"],
      title: "夏祭りの屋台で揚げ物の油から炎が上がっている！",
      sceneDesc: "商店街の夏祭り屋台で、揚げ物をしていた大きな鍋の油に火がつき、高い炎と黒い煙が上がっています！周りの提灯やテントに燃え移りそうです！",
      correctNumber: "119",
      numberHint: "屋台の油火災はあっという間に広がるよ！すぐ消防の「119番」に通報しよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "夏祭りの屋台で油から火が出て炎が上がっている", required: true },
        { id: "r2", label: "商店街の夏祭り会場の屋台付近", required: true },
        { id: "r3", label: "周りのテントや提灯に燃え移りそうで人がたくさんいる", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "屋台の焼きそばの値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "屋台からすぐ離れて周りの人にも「火事だよ、離れて！」と伝え、安全な場所へ避難する",
          verdict: "safe",
          feedback: "大正解！油の火はとても危険だから、近づかずにすぐ避難して消防隊にまかせよう！"
        },
        {
          id: "a2",
          label: "バケツの水を燃えている油の鍋に勢いよくかける",
          verdict: "danger",
          feedback: "だいきけん！燃えている油に水をかけると爆発のように炎が飛び散ってしまうよ！"
        },
        {
          id: "a3",
          label: "屋台のすぐ前でスマホの写真を撮って見ている",
          verdict: "danger",
          feedback: "きけん！油がはねたり煙を吸ったり、避難のじゃまにもなるよ。"
        }
      ],
      explanation: "油火災に水をかけると炎が一気に大きく燃え上がって大変危険です。屋台で火事を見たら絶対に近づかず、すぐ避難して119番しよう。"
    },
    {
      id: "season_summer_festival_lost_child",
      category: "comprehensive",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "summer_festival_lost_child",
      onlySeasons: ["summer"],
      title: "夏祭りの人ごみではぐれて泣いている浴衣の迷子",
      sceneDesc: "公園の夏祭り会場で、浴衣を着た小さな子どもがお父さん・お母さんとはぐれてしまい、人ごみの中で不安そうに立ち尽くして泣いています。",
      correctNumber: "110",
      numberHint: "お祭りの人ごみで迷子になった子どもを安全に保護してもらうには、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "夏祭り会場で小さな子どもが迷子になって泣いている", required: true },
        { id: "r2", label: "公園の夏祭り会場（やぐらの近く）", required: true },
        { id: "r3", label: "浴衣を着ていてけがはないが、保護者とはぐれている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "会場で流れている太鼓の曲名を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "近くの大人やお祭りのスタッフと一緒に明るい場所で付き添い、警察の到着を待つ",
          verdict: "safe",
          feedback: "すばらしい！お祭りの人ごみでは場所を動かず、大人と一緒に警察や本部へつなごう！"
        },
        {
          id: "a2",
          label: "子どもだけで手をつないで人ごみの商店街まで探しに行く",
          verdict: "danger",
          feedback: "きけん！人ごみを動き回ると、探しているおうちの人とすれ違ったり自分も迷うよ。"
        },
        {
          id: "a3",
          label: "「お祭りを楽しんでいれば見つかるよ」とそのまま離れる",
          verdict: "danger",
          feedback: "きけん！人ごみの中に小さな子どもをひとりで残してはいけないよ。"
        }
      ],
      explanation: "夏祭りの人ごみではあっという間に家族とはぐれてしまいます。迷子を見つけたらむやみに移動せず、お祭りのスタッフや大人・警察にすぐ知らせよう。"
    },
    {
      id: "season_summer_heatstroke_park",
      category: "medical",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "summer_heatstroke_park",
      onlySeasons: ["summer"],
      title: "夏の公園で熱中症になりぐったり倒れている人",
      sceneDesc: "夏の強い日差しの下、公園で遊んでいた人が顔が真っ赤になって大量の汗をかき、ふらふらして地面に倒れてしまいました！呼びかけてもぼんやりして返事がはっきりしません。",
      correctNumber: "119",
      numberHint: "熱中症で倒れて返事がはっきりしないときは、すぐ救急車の「119番」を呼ぼう！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "熱中症のような症状で人が倒れ、返事がはっきりしない", required: true },
        { id: "r2", label: "街の南側にある公園の広場", required: true },
        { id: "r3", label: "顔が赤くぐったりしていて自分で水を飲めない状態", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "かき氷のシロップの味を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "すぐ大声で周りの大人を呼び、日陰へ移す手伝いやうちわであおぐなど大人と協力する",
          verdict: "safe",
          feedback: "大正解！熱中症で意識がぼんやりしているときはすぐ119番して、大人と一緒に涼しくしよう！"
        },
        {
          id: "a2",
          label: "ぼんやりしている人の口に無理やり冷たい水を流し込む",
          verdict: "danger",
          feedback: "きけん！意識がはっきりしない人に無理に水を飲ませるとのどにつまるおそれがあるよ。"
        },
        {
          id: "a3",
          label: "日なたに寝かせたまま「しばらく待とう」と何もしない",
          verdict: "danger",
          feedback: "きけん！暑い日なたに置いたままだと体温が上がり続けてとても危険だよ。"
        }
      ],
      explanation: "夏の熱中症は命にかかわることがあります。ふらつき・吐き気・返事がぼんやりしている人を見たら、迷わず119番して大人を呼びましょう。"
    },
    {
      id: "season_summer_fireworks_hazard",
      category: "fire",
      difficulty: "標準",
      locationId: "river",
      locationName: "川・橋",
      visualType: "summer_fireworks_hazard",
      onlySeasons: ["summer"],
      title: "河川敷で打ち上げ花火が倒れて草むらに火がついた！",
      sceneDesc: "河川敷で花火をしていたグループの花火筒が横倒しになり、火花が乾いた草むらに飛んでパチパチと炎が燃え広がり始めています！水バケツも近くにありません。",
      correctNumber: "119",
      numberHint: "花火の火が草むらに燃え移って火事になりそうなときは、すぐ消防の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "花火の火花が草むらに飛んで火が燃え広がっている", required: true },
        { id: "r2", label: "街の南東の川、橋の近くの河川敷", required: true },
        { id: "r3", label: "草むらが燃えて煙が出ている、けが人はまだいない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "花火セットの値段を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "まだ火がつくかもしれない花火や炎から十分離れ、堤防の上など安全な場所から通報する",
          verdict: "safe",
          feedback: "大正解！横倒しになった花火はまた飛び出すことがあるから、すぐ安全な距離をとろう！"
        },
        {
          id: "a2",
          label: "倒れた花火筒をのぞき込んで火が消えたか確かめる",
          verdict: "danger",
          feedback: "だいきけん！遅れて花火が飛び出して顔に当たると大けがをするよ！"
        },
        {
          id: "a3",
          label: "サンダルばきのまま燃えている草を足で踏み消す",
          verdict: "danger",
          feedback: "きけん！足にやけどをしたり、服に火が燃え移る危険があるよ。"
        }
      ],
      explanation: "花火をするときは必ず大人と一緒に行い、水の入ったバケツを用意します。もし草むらに燃え移ったり花火が暴発したら近づかず119番しよう。"
    },
    // ===================== 秋 (Autumn) =====================
    {
      id: "season_autumn_bonfire_hazard",
      category: "fire",
      difficulty: "基本",
      locationId: "mountain",
      locationName: "裏山・林",
      visualType: "autumn_bonfire_hazard",
      onlySeasons: ["autumn"],
      title: "裏山のそばで落ち葉のたき火が風に吹かれて広がりそう！",
      sceneDesc: "裏山のふもとで誰かが点けた落ち葉のたき火が、乾いた秋風にあおられて大きな火柱と煙になり、すぐ後ろの雑木林へ燃え移りそうです！近くに人は見えません。",
      correctNumber: "119",
      numberHint: "たき火が林に燃え移りそうな山火事の危険は、すぐ消防の「119番」に通報しよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "落ち葉のたき火が風で大きくなり林に燃え移りそう", required: true },
        { id: "r2", label: "街の北西にある裏山・林のふもと", required: true },
        { id: "r3", label: "近くに管理している人はおらず、煙と炎が広がっている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "紅葉している葉っぱの種類を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "裏山には入らず、道路側の安全な場所へ離れて大人と消防に知らせる",
          verdict: "safe",
          feedback: "バッチリ！秋の乾いた落ち葉は一気に山火事になるから、近づかずすぐ119番しよう！"
        },
        {
          id: "a2",
          label: "木の枝を拾って燃えている落ち葉をかき分ける",
          verdict: "danger",
          feedback: "きけん！火の粉が舞い上がって服や周りの落ち葉にさらに燃え移るよ。"
        },
        {
          id: "a3",
          label: "たき火だからそのうち消えると思ってそのままにする",
          verdict: "danger",
          feedback: "きけん！人のいないたき火を放置すると大きな山火事になってしまうよ。"
        }
      ],
      explanation: "秋は落ち葉がたくさん積もり、空気が乾燥して火がつきやすくなります。管理されていないたき火や煙を見たら近づかずすぐ119番しよう。"
    },
    {
      id: "season_autumn_mountain_slip",
      category: "medical",
      difficulty: "標準",
      locationId: "mountain",
      locationName: "裏山・林",
      visualType: "autumn_mountain_slip",
      onlySeasons: ["autumn"],
      title: "裏山で落ち葉に足をとられて転び、動けない人がいる",
      sceneDesc: "裏山のハイキングコースで、ぬれた落ち葉の上ですべって転んだ人が足首を押さえて動けなくなり、「助けて！」と手を振っています。",
      correctNumber: "119",
      numberHint: "山道でけがをして動けない人を助けてもらうのは、消防・救急の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "ハイキング中の人が落ち葉ですべって足をけがし動けない", required: true },
        { id: "r2", label: "街の北西の裏山・ハイキングコースの途中", required: true },
        { id: "r3", label: "意識はあって助けを呼んでいるが、自力で歩けない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "拾ったどんぐりの数を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "足元の安全な場所から「今すぐ助けを呼ぶからね！」と声をかけ、大人と119番につなぐ",
          verdict: "safe",
          feedback: "大正解！ぬれた落ち葉はとてもすべりやすいので、自分も転ばないように安全な場所から助けを呼ぼう！"
        },
        {
          id: "a2",
          label: "急な斜面を駆け下りて、ひとりでその人を背負って下ろそうとする",
          verdict: "danger",
          feedback: "きけん！落ち葉ですべって2人ともさらに大けがをしてしまうおそれがあるよ。"
        },
        {
          id: "a3",
          label: "暗くなるまで待って誰か通りかかるのを待つ",
          verdict: "danger",
          feedback: "きけん！秋は日が暮れるのが早く冷え込むので、すぐ119番して救助を呼ぼう。"
        }
      ],
      explanation: "秋の山道は落ち葉の下に石やぬかるみが隠れていてすべりやすくなります。けがをして動けない人を見つけたら、安全な場所からすぐ119番しよう。"
    },
    {
      id: "season_autumn_dusk_bike",
      category: "traffic",
      difficulty: "標準",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "autumn_dusk_bike",
      onlySeasons: ["autumn"],
      title: "秋の交差点で急に飛び出した自転車が車と接触しそう！",
      sceneDesc: "秋は日が傾くのが早く見通しが悪くなっています。交差点で一時停止を無視して飛び出した自転車が、車と接触しそうになって道路の真ん中で転びかけています！",
      correctNumber: "110",
      numberHint: "交差点での危険な飛び出しや交通トラブルの安全対応は、警察の「110番」だよ！",
      dispatchUnit: "police",
      reportOptions: [
        { id: "r1", label: "交差点で一時停止を無視した自転車と車が接触しそうで危険", required: true },
        { id: "r2", label: "街の中央の交差点", required: true },
        { id: "r3", label: "けが人はまだいないが、道路が危険な状態になっている", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "近くのお店の焼きいものにおいを伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "歩道の安全な場所にとどまり、周りの大人や警察に知らせて安全確保をまかせる",
          verdict: "safe",
          feedback: "正解！見通しの悪い交差点に飛び出さず、安全な歩道から大人や警察に知らせよう！"
        },
        {
          id: "a2",
          label: "車道に出て車を両手で止めようとする",
          verdict: "danger",
          feedback: "きけん！走ってくる車に気づかれずはねられてしまう危険があるよ。"
        },
        {
          id: "a3",
          label: "急いでいるからと信号を確認せず自分も走って渡る",
          verdict: "danger",
          feedback: "きけん！秋の夕方や見通しの悪い時間帯こそ、しっかり止まって左右を確認しよう。"
        }
      ],
      explanation: "秋は日没が早まり、交差点で車と自転車の事故が増える季節です。危険な状況を見たら車道に出ず、安全な場所から大人や警察に知らせよう。"
    },
    // ===================== 冬・雪景色 (Winter Snow) =====================
    {
      id: "season_winter_ice_slip",
      category: "medical",
      difficulty: "基本",
      locationId: "intersection",
      locationName: "交差点",
      visualType: "winter_ice_slip",
      onlySeasons: ["winter"],
      title: "凍った道ですべって転び、頭を打って動けない人！",
      sceneDesc: "冬の寒さでツルツルに凍った横断歩道のそばで、歩行者が足をすべらせて仰向けに転倒しました！頭を押さえてうずくまり、立ち上がれません。",
      correctNumber: "119",
      numberHint: "凍った道で転んで頭を打ち、動けないけが人がいるときは救急車の「119番」だよ！",
      dispatchUnit: "ambulance",
      reportOptions: [
        { id: "r1", label: "凍った道で人がすべって転び、頭を打って動けない", required: true },
        { id: "r2", label: "街の中央の交差点・横断歩道のそば", required: true },
        { id: "r3", label: "1人がうずくまって立ち上がれない状態", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "転んだ人のマフラーの色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "自分もすべらないよう気をつけながら安全な歩道から大人を呼び、救急車の到着を待つ",
          verdict: "safe",
          feedback: "大正解！凍った道は車も急に止まれないから、安全な歩道から大人と協力して助けよう！"
        },
        {
          id: "a2",
          label: "凍った車道へ走って飛び出し、ひとりで抱え上げようとする",
          verdict: "danger",
          feedback: "きけん！自分もすべって転んだり、スリップした車にぶつかる危険があるよ。"
        },
        {
          id: "a3",
          label: "寒いからと頭を打った人を無理に立たせて歩かせる",
          verdict: "danger",
          feedback: "きけん！頭や腰を打っているときは無理に動かさず、救急隊の到着を待とう。"
        }
      ],
      explanation: "冬の凍った道路（アイスバーン）は人も車もとてもすべりやすくなります。転んで動けない人を見たら、車と足元に気をつけながらすぐ119番しよう。"
    },
    {
      id: "season_winter_roof_snow_hazard",
      category: "water_disaster",
      difficulty: "標準",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "winter_roof_snow_hazard",
      onlySeasons: ["winter"],
      title: "屋根の大きな雪のかたまりが歩道へ落ちそう！",
      sceneDesc: "住宅の屋根に積もった分厚い雪のかたまりと大きなつららが今にもずり落ちそうになっています！しかも、すぐ下の軒先近くに気づかず人が立っていて大変危険です。",
      correctNumber: "119",
      numberHint: "落雪で人が下敷きになるおそれがある緊急の危険は、消防・救助隊の「119番」に知らせよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "屋根の大きな雪のかたまりが今にも落ちそうで下に人がいる", required: true },
        { id: "r2", label: "街の南西の住宅街の歩道沿い", required: true },
        { id: "r3", label: "大きなつららと雪がずり落ちてきている危険な状況", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "屋根瓦の色や形を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "屋根の下には絶対に入らず、離れた安全な場所から「上を見て！危ないよ！」と声をかける",
          verdict: "safe",
          feedback: "大正解！屋根からの落雪はとても重くて危険だから、離れた場所から知らせて助けを呼ぼう！"
        },
        {
          id: "a2",
          label: "屋根の真下まで走って行って、その人の手を引っ張る",
          verdict: "danger",
          feedback: "きけん！ちょうど雪が落ちてきて一緒に下敷きになる危険があるよ。"
        },
        {
          id: "a3",
          label: "雪玉を投げて屋根の雪を先に落とそうとする",
          verdict: "danger",
          feedback: "きけん！急に大量の雪が落ちてきて下の人に当たってしまうよ。"
        }
      ],
      explanation: "冬は屋根に積もった雪やつららが、少し暖かくなると一気にずり落ちてきます。軒先の下は歩かず、危険な落雪を見つけたら離れて知らせよう。"
    },
    {
      id: "season_winter_heater_fire",
      category: "fire",
      difficulty: "基本",
      locationId: "residential",
      locationName: "住宅街",
      visualType: "winter_heater_fire",
      onlySeasons: ["winter"],
      title: "ストーブから火が出た！？冬の住宅から黒い煙！",
      sceneDesc: "住宅の窓からモクモクと黒い煙と赤い炎が見えます！どうやら部屋で乾かしていた洗濯物がストーブの上に落ちて火がついたようです。",
      correctNumber: "119",
      numberHint: "家の中から黒い煙と炎が見えたら火事だよ！迷わず消防の「119番」に通報しよう！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "住宅の部屋から火が出て黒い煙と炎が上がっている", required: true },
        { id: "r2", label: "街の南西の住宅街", required: true },
        { id: "r3", label: "窓から炎が見えていて、家の中に人がいるかもしれない", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "ストーブのメーカー名を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "煙を吸わないよう風上の安全な場所へ離れ、大声で近所の大人に「火事だ！」と知らせる",
          verdict: "safe",
          feedback: "バッチリ！冬はストーブ火災が多い季節。近づかずすぐ119番と大人に知らせよう！"
        },
        {
          id: "a2",
          label: "家の玄関を開けて中に入り、自分でストーブを止めに行く",
          verdict: "danger",
          feedback: "だいきけん！家の中は有毒な煙が充満していて、息ができなくなってしまうよ！"
        },
        {
          id: "a3",
          label: "雪を両手ですくって窓から投げ入れる",
          verdict: "danger",
          feedback: "きけん！火の勢いにはまったく効かず、やけどや煙を吸う危険があるよ。"
        }
      ],
      explanation: "冬はストーブの近くに洗濯物や布団を置いたことが原因の火事がとても多くなります。煙や炎を見たら中に入らず、すぐ119番して避難しよう。"
    },
    {
      id: "season_winter_frozen_pond_child",
      category: "water_disaster",
      difficulty: "基本",
      locationId: "park",
      locationName: "公園",
      visualType: "winter_frozen_pond_child",
      onlySeasons: ["winter"],
      title: "凍った公園の池の上に子どもが乗って氷が割れそう！",
      sceneDesc: "冬の寒さで薄く凍った公園の池の上に、子どもが乗って歩いてしまい、足元の氷にミシミシとヒビが入って今にも冷たい水へ落ちそうです！",
      correctNumber: "119",
      numberHint: "凍った池に落ちそうな緊急の救助は、消防・救助隊の「119番」だよ！",
      dispatchUnit: "fire",
      reportOptions: [
        { id: "r1", label: "凍った池の上に子どもが乗って氷が割れそうになっている", required: true },
        { id: "r2", label: "街の南側にある公園の池", required: true },
        { id: "r3", label: "氷にヒビが入っており、冷たい水に落ちそうで危険", required: true },
        { id: "r4", label: "自分の名前と連絡先を伝える", required: true },
        { id: "r5", label: "雪だるまの帽子の色を伝える", required: false }
      ],
      actionOptions: [
        {
          id: "a1",
          label: "自分は絶対に氷の上に乗らず、池のふちから離れて「動かないで！」と声をかけ、大人と119番を呼ぶ",
          verdict: "safe",
          feedback: "大正解！助けようとして氷の上に乗ると2人とも落ちてしまうから、安全な陸から救助を呼ぼう！"
        },
        {
          id: "a2",
          label: "急いで自分も氷の上を歩いて行って手をつかむ",
          verdict: "danger",
          feedback: "だいきけん！体重が増えて一気に氷が割れ、一緒に冷たい池へ落ちてしまうよ！"
        },
        {
          id: "a3",
          label: "氷の強さを確かめるため、池のふちでジャンプしてみる",
          verdict: "danger",
          feedback: "きけん！振動で氷のヒビが広がって割れてしまうよ。"
        }
      ],
      explanation: "冬の池や川の氷は見た目よりずっと薄く、乗ると簡単に割れてしまいます。絶対に氷の上には乗らず、危ない人を見たらすぐ119番と大人を呼ぼう。"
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
    spring: { label: "春", shortLabel: "春", icon: "🌸" },
    summer: { label: "夏・夏祭り", shortLabel: "夏祭り", icon: "🏮" },
    autumn: { label: "秋", shortLabel: "秋", icon: "🍁" },
    winter: { label: "冬・雪景色", shortLabel: "冬・雪", icon: "❄️" }
  };
  var TIME_OF_DAY_LABELS = {
    morning: { label: "朝", icon: "🌅" },
    day: { label: "昼", icon: "☀️" },
    evening: { label: "夕方", icon: "🌇" },
    night: { label: "夜", icon: "🌙" }
  };
  var WEATHER_LABELS = {
    sunny: { label: "晴れ", icon: "☀️" },
    rainy: { label: "雨", icon: "☔" }
  };
  function formatEnvironmentBadge(env) {
    const s = SEASON_LABELS[env.season];
    const t = TIME_OF_DAY_LABELS[env.timeOfDay];
    const wIcon = env.weather === "rainy" ? env.season === "winter" ? "🌨️" : "☔" : env.timeOfDay === "night" ? "✨" : "🌤️";
    const wLabel = env.weather === "rainy" && env.season === "winter" ? "雪" : WEATHER_LABELS[env.weather].label;
    return `${s.icon} ${s.shortLabel}・${t.icon} ${t.label}・${wIcon} ${wLabel}`;
  }
  var CATEGORY_LABELS = {
    fire: "火災",
    medical: "救急",
    traffic: "交通事故",
    crime: "犯罪・防犯",
    water_disaster: "水・自然災害",
    comprehensive: "総合判断"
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
        rank: "街の安全マスター",
        badge: "★",
        nextGoalText: "最高ランク達成！これからも街を見守ろう",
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
        rank: "一人前の監視員",
        badge: "◆",
        nextGoalText: `「街の安全マスター」まで：任務8回・正しい通報15回・5分野以上クリア`,
        progressPct: pct2
      };
    }
    const pM = Math.min(1, save.missionsCleared / 3);
    const pR = Math.min(1, save.correctReports / 5);
    const pA = Math.min(1, save.safeActions / 5);
    const pct = Math.round((pM + pR + pA) / 3 * 100);
    return {
      rank: "見習い監視員",
      badge: "●",
      nextGoalText: `「一人前の監視員」まで：任務3回・正しい通報5回・安全行動5回`,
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
      if (save.missionsCleared === 0 && s.difficulty === "基本") {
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
      name: "裏山・林",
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
      name: "駅",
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
      name: "警察署",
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
      name: "消防署",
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
      name: "学校",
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
      name: "交差点",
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
      name: "商店街",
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
      name: "住宅街",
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
      name: "公園",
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
      name: "川・橋",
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
      const label = unit === "fire" ? "🚒 出動！" : unit === "ambulance" ? "🚑 出動！" : "🚓 出動！";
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
    spawnCelebration(x, y, text = "ありがとう！") {
      this.spawnResolutionEffect(x, y, "none", text);
    }
    spawnResolutionEffect(x, y, unit, text = "ありがとう！", vehicleX, vehicleY) {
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
          ctx.fillText("♪", hr.x, iy + 3);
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
          const label = "✓ あんしん";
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
        const label = "🔍 調べる";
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
        const label = "🔍 調べる";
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
      __publicField(this, "missionFoundTitles", []);
      __publicField(this, "missionSafeTitles", []);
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
      this.missionFoundTitles = [];
      this.missionSafeTitles = [];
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
        this.missionPillText.textContent = `拡大して観察しよう！ のこり確認：${remaining} / ${total}`;
      } else {
        this.missionPillText.textContent = `すべての確認が完了しました！`;
      }
    }
    updateMuteButtons() {
      const muted = this.sfx.isMuted();
      this.muteButtons.forEach((btn) => {
        btn.textContent = muted ? "🔇 消音" : "🔊 音あり";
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
          <div class="inv-card" role="dialog" aria-label="街の様子の確認">
            <div class="scene-visual-wrap ${envCls}">
              <img class="scene-visual-img" src="${artSrc2}" alt="${sc2.title}">
              <div class="scene-overlay-top">
                <span class="pill-cat">🔍 観察チェック</span>
                <span class="pill-loc">📍 ${sc2.locationName}</span>
                <button class="btn-close-sm" id="btn-inv-close" type="button" aria-label="閉じる">✕</button>
              </div>
              <div class="scene-caption-bar">${sc2.title}</div>
            </div>
            <p class="inv-desc">${sc2.sceneDesc}</p>
            <div class="inv-question">絵をよく見て考えよう！通報は必要かな？</div>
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
        <div class="inv-card inv-resolved" role="dialog" aria-label="観察チェック完了">
          <div class="scene-visual-wrap compact ${envCls}">
            <img class="scene-visual-img" src="${artSrc2}" alt="${sc2.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">✓ 安心確認！</span>
              <span class="pill-loc">📍 ${sc2.locationName}</span>
            </div>
          </div>
          <div class="resolved-hero-row">
            <img class="resolved-unit-img" src="${SPRITE_ART.iconSafeCheck}" alt="安心確認">
            <h2 class="inv-title">${sc2.safeFeedback}</h2>
          </div>
          <div class="explain-box">
            <div class="explain-label">観察のポイント</div>
            <p class="explain-text">${sc2.explanation}</p>
          </div>
          <button type="button" class="btn-primary btn-full" id="btn-decoy-done">街の見回りを続ける</button>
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
        const numLabel = sc.correctNumber === "110" ? "110番（警察）" : "119番（消防・救急）";
        const optionsHtml = this.currentReportOptions.map((opt) => {
          const checked = this.selectedReportIds.has(opt.id);
          return `
            <button type="button" class="report-opt ${checked ? "selected" : ""}" data-opt-id="${opt.id}" aria-pressed="${checked}">
              <span class="check-box">${checked ? "✓" : ""}</span>
              <span class="opt-text">${opt.label}</span>
            </button>
          `;
        }).join("");
        this.panelSlot.innerHTML = `
        <div class="inv-card" role="dialog" aria-label="模擬通報">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-num ${sc.correctNumber === "110" ? "p110" : "p119"}">📞 ${numLabel}</span>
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
        const badgeText = sc.correctNumber === "none" ? "✓ 通報不要を見抜いた！" : "✓ 通報完了！";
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
        const nextLabel = remaining > 0 ? "次の場所をさがす" : "任務の結果を見る";
        const unitArt = getUnitSpritePath(sc.dispatchUnit);
        const titleText = sc.dispatchUnit === "none" ? "安全な日常をしっかり見極められたよ！" : `${sc.dispatchUnit === "fire" ? "消防隊" : sc.dispatchUnit === "ambulance" ? "救急隊" : "警察官"}が到着し、安全を守れたよ！`;
        this.panelSlot.innerHTML = `
        <div class="inv-card inv-resolved" role="dialog" aria-label="解決レポート">
          <div class="scene-visual-wrap compact">
            <img class="scene-visual-img" src="${artSrc}" alt="${sc.title}">
            <div class="scene-overlay-top">
              <span class="pill-good">${sc.dispatchUnit === "none" ? "★ 安心確認！" : "★ 解決！"}</span>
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
        this.missionSafeTitles.push(decoy.scene.title);
        this.score += 30;
        this.renderer.spawnCelebration(decoy.x, decoy.y, "あんしん！");
        this.step = "decoy_resolved";
        this.feedbackMsg = "";
        this.renderInvestigationCard();
        this.syncWindowState();
      } else {
        this.sfx.play("wrong");
        this.feedbackKind = "warn";
        this.feedbackMsg = `ヒント：${decoy.scene.wrongCallHint}`;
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
        this.feedbackMsg = `ヒント：${sc.numberHint}`;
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
          this.feedbackMsg = "いらない情報が混ざっていて、まだ足りない情報もあるよ！もう一度よく見よう。";
        } else if (wrongSelected.length > 0) {
          this.feedbackMsg = `「${wrongSelected[0].label}」は通報に必要ない情報だよ。はずして選ぼう！`;
        } else {
          this.feedbackMsg = `まだ伝え忘れている大事な情報が ${missingRequired.length} つあるよ！（何が・どこで・けが人/状況・名前や連絡先）`;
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
        this.feedbackMsg = `⚠️ ${opt.feedback}`;
        this.renderInvestigationCard();
      }
    }
    resolveIncidentImmediately(incidentIndex) {
      const inc = this.incidents[incidentIndex];
      if (!inc) return;
      this.finalizeIncident(inc, "あんしん！");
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
      const bannerLabel = sc.dispatchUnit === "fire" ? "🚒 消防車が出動しました！現場へ向かっています…" : sc.dispatchUnit === "ambulance" ? "🚑 救急車が出動しました！現場へ向かっています…" : "🚓 パトカーが出動しました！現場へ向かっています…";
      this.dispatchBanner.textContent = bannerLabel;
      this.dispatchBanner.classList.remove("hidden");
      this.sfx.play("dispatch");
      this.renderer.resetCamera(false);
      this.syncWindowState();
    }
    onDispatchArrived(v) {
      const inc = this.incidents[v.incidentIndex];
      if (!inc) return;
      const bubbleText = v.unit === "fire" ? inc.scenario.category === "fire" ? "火が消えたよ！ありがとう！" : "助かったよ！ありがとう！" : v.unit === "ambulance" ? "ほっとしたよ！ありがとう！" : "安心したよ！ありがとう！";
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
      this.missionFoundTitles.push(
        sc.correctNumber === "none" ? `${sc.title}（通報しない）` : `${sc.title}（${sc.correctNumber}番）`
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
      const reviewItems = [
        ...this.missionFoundTitles.map((title) => `<li>見つけた異変：${title}</li>`),
        ...this.missionSafeTitles.map(
          (title) => `<li>安全な日常と見極めた：${title}</li>`
        )
      ].join("");
      this.modalSlot.classList.remove("hidden");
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
      const unlearnedText = unlearned.length > 0 ? unlearned.map((c) => CATEGORY_LABELS[c]).join("・") : "すべての分野をしっかり学習中！";
      const catRows = ALL_CATEGORIES.map((cat) => {
        const st = this.save.categoryStats[cat];
        return `
        <div class="cat-row">
          <span class="cat-name">${CATEGORY_LABELS[cat]}</span>
          <span class="cat-val">解決 ${st.clears}回</span>
        </div>
      `;
      }).join("");
      this.modalSlot.classList.remove("hidden");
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
          rank: "見習い監視員",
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
