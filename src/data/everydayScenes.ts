import { EverydayScene } from '../types';

/**
 * 異変が起きていない「紛らわしい日常の風景」データ。
 * 街の観察に奥深さを与え、よく見て「通報が必要かどうか」を見極める体験を提供する。
 */
export const EVERYDAY_SCENES: EverydayScene[] = [
  {
    id: 'decoy_shop_steam',
    locationId: 'shopping',
    locationName: '商店街',
    visualType: 'safe_shop_steam',
    title: 'お店の前から白い湯気が出ている',
    sceneDesc:
      'よく見ると、商店街の肉まん屋さん・焼き鳥屋さんの軒先から白い湯気がふわふわ出ています。焦げたにおいや炎はなく、お客さんが笑顔で買っています。',
    safeFeedback:
      'よく観察できたね！これはお店のおいしい料理の湯気だから、火事ではないよ。',
    wrongCallHint:
      'ちょっと待って！よく見ると炎も焦げくさいにおいもなく、お店でふつうに料理をしている湯気だよ。通報はいらないね！',
    explanation:
      '煙のように見えても、お店から出る白い湯気やいいにおいは日常の風景です。炎や黒煙、騒ぎがないか落ち着いて見極めよう！',
  },
  {
    id: 'decoy_roadwork',
    locationId: 'intersection',
    locationName: '交差点',
    visualType: 'safe_roadwork',
    title: '道路にカラーコーンと作業員がいる',
    sceneDesc:
      'よく見ると、ヘルメットをかぶった作業員さんが「工事中」の看板と赤いコーンを立てて、安全に道路を直しています。誘導員さんもいます。',
    safeFeedback:
      'バッチリ見極めたね！看板や誘導員さんがいる安全な道路工事だから、通報は不要だよ。',
    wrongCallHint:
      'よく見てみよう！事故や落し物ではなく、看板とカラーコーンで安全に区切られたふつうの道路工事だよ。通報はいらないね！',
    explanation:
      'カラーコーンや看板、誘導員がいる工事は安全な作業です。工事現場には近づきすぎず、案内にしたがって通ろう。',
  },
  {
    id: 'decoy_bbq',
    locationId: 'river',
    locationName: '川・橋',
    visualType: 'safe_bbq_smoke',
    title: '河川敷から白い煙が上がっている',
    sceneDesc:
      'よく見ると、河川敷のバーベキュー広場で家族がコンロを使って料理しています。そばに水の入ったバケツもあり、大人の人がしっかり見守っています。',
    safeFeedback:
      'すばらしい観察力！水バケツもあって安全に管理されたバーベキューだから大丈夫だね。',
    wrongCallHint:
      'よく見てみよう！草に燃え移ってはおらず、コンロの中で大人が見守りながら安全にバーベキューをしているよ。通報はいらないね！',
    explanation:
      '許可された場所で大人が見守り、消火用の水も用意しているバーベキューは安全です。草に燃え移るなど危険な広がりがないか確認しよう。',
  },
  {
    id: 'decoy_tag_play',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_tag_play',
    title: '公園で大声を出して走り回っている',
    sceneDesc:
      'よく見ると、子どもたちがにこにこ笑いながら鬼ごっこをして元気に走り回っています。けがをしている子や困っている人はいません。',
    safeFeedback:
      'よく見極めたね！ケンカや事件ではなく、元気に遊んでいるだけだったね。',
    wrongCallHint:
      'よく見てみよう！みんな笑顔で鬼ごっこをしていて、けが人もケンカも起きていないよ。通報はいらないね！',
    explanation:
      '大きな声や走る姿を見ても、慌てて通報する前に「本当に困っている人がいるか・危険があるか」を落ち着いて観察しよう。',
  },
  {
    id: 'decoy_delivery',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'safe_delivery',
    title: '家の玄関前で荷物を持っている人がいる',
    sceneDesc:
      'よく見ると、制服を着た宅配便の配達員さんが、トラックを止めてインターホンを押し、家の人に荷物を渡しています。',
    safeFeedback:
      'しっかり観察できたね！制服を着た配達員さんのお仕事中だったね。',
    wrongCallHint:
      'よく見てみよう！こっそり盗んでいるのではなく、制服を着た配達員さんがインターホンを押して荷物を届けているよ。通報はいらないね！',
    explanation:
      '見た目だけで決めつけず、どんな行動をしているか（インターホンを押している、制服を着ているなど）をよく観察することが大切です。',
  },
  {
    id: 'decoy_cleaning',
    locationId: 'school',
    locationName: '学校',
    visualType: 'safe_cleaning',
    title: '学校の校門のあたりに大勢集まっている',
    sceneDesc:
      'よく見ると、先生と子どもたちがほうきとちりとりを持って、仲良く落ち葉そうじをしています。',
    safeFeedback:
      '安心したね！みんなで学校のそうじをしているところだったね。',
    wrongCallHint:
      'よく見てみよう！トラブルではなく、先生と子どもたちがほうきで落ち葉を掃いているだけだよ。通報はいらないね！',
    explanation:
      '人が集まっているときは、けが人やトラブルがないか拡大して確認してみよう。日常の活動なら安心して見守ろう。',
  },
  {
    id: 'decoy_bench_rest',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_bench_rest',
    title: '公園のベンチで動かない人がいる',
    sceneDesc:
      'よく見ると、ベンチに座って気持ちよさそうに本を読みながらひと休みしている人です。顔色もよく、ページをめくっています。',
    safeFeedback:
      'よく気づいたね！具合が悪いのではなく、のんびり読書をしているところだったね。',
    wrongCallHint:
      'よく見てみよう！倒れたり苦しんだりしてはおらず、ベンチで元気に本を読んで休んでいるよ。通報はいらないね！',
    explanation:
      'ベンチで休んでいる人と、ぐったり倒れている人では様子が大きくちがいます。顔色や動きをよく観察して見分けよう。',
  },
  {
    id: 'decoy_station_staff',
    locationId: 'station',
    locationName: '駅',
    visualType: 'safe_station_staff',
    title: '駅の設備をのぞき込んでいる人がいる',
    sceneDesc:
      'よく見ると、駅の制服と帽子をかぶった駅員さんが、メモを見ながら券売機や案内板の安全点検をしています。',
    safeFeedback:
      'ナイス観察！駅員さんの大切な安全点検だったね。',
    wrongCallHint:
      'よく見てみよう！壊そうとしているのではなく、制服を着た駅員さんが安全点検をしているよ。通報はいらないね！',
    explanation:
      '制服を着て点検や作業をしているスタッフを見分けるのも、立派な街の観察力です。',
  },
  {
    id: 'decoy_parent_child',
    locationId: 'station',
    locationName: '駅',
    visualType: 'safe_parent_child',
    title: '駅前で小さな子どもがキョロキョロしている',
    sceneDesc:
      'よく見ると、すぐ隣にいるお母さんとしっかり手をつないで、笑顔で改札の方を見ながら家族の到着を待っています。',
    safeFeedback:
      'よく観察できたね！保護者と一緒で楽しそうに待ち合わせをしていたんだね。',
    wrongCallHint:
      'よく見てみよう！一人ぼっちではなく、すぐ隣のお母さんと手をつないで笑顔で待っているよ。迷子ではないから通報はいらないね！',
    explanation:
      '小さな子どもがキョロキョロしていても、すぐそばに保護者がいて楽しそうなら安心です。まわりの人も一緒に観察しよう！',
  },
  {
    id: 'decoy_elderly_walk',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_elderly_walk',
    title: '公園の歩道をゆっくり歩くお年寄りがいる',
    sceneDesc:
      'よく見ると、帽子と運動靴を身につけたお年寄りが、しっかりした足取りで笑顔で公園のウォーキングを楽しんでいます。',
    safeFeedback:
      'ばっちり見極めたね！道に迷っているのではなく、元気にお散歩をしていたんだね。',
    wrongCallHint:
      'よく見てみよう！ふらついたり困ったりしてはおらず、帽子と運動靴で元気にお散歩しているよ。通報はいらないね！',
    explanation:
      'ゆっくり歩いていても、安全な服装で落ち着いてお散歩しているなら大丈夫。困っている様子や危険がないかよく観察しよう。',
  },
  {
    id: 'decoy_street_performer',
    locationId: 'shopping',
    locationName: '商店街',
    visualType: 'safe_street_performer',
    title: '商店街で人だかりができて大きな声がする',
    sceneDesc:
      'よく見ると、カラフルな衣装の大道芸人さんが風船で動物を作って見せており、まわりの子どもたちや大人が拍手して笑っています。',
    safeFeedback:
      'よく気づいたね！ケンカや事故ではなく、楽しい街のイベントだったんだね。',
    wrongCallHint:
      'よく見てみよう！みんな笑顔で拍手をして風船を見ているよ。トラブルではないから通報はいらないね！',
    explanation:
      '人だかりや大きな声を見ても、まずは「みんな笑っているか、困っている人がいないか」を拡大して確かめよう。',
  },
  {
    id: 'decoy_rain_umbrella',
    locationId: 'shopping',
    locationName: '商店街',
    visualType: 'safe_rain_umbrella',
    onlyWeathers: ['rainy'],
    title: '雨の日に色とりどりの傘をさして歩く人たち',
    sceneDesc:
      'よく見ると、雨の商店街で親子がカラフルな傘をさし、水たまりをよけながら笑顔で仲良く歩いています。転んだり困ったりしている人はいません。',
    safeFeedback:
      'よく観察できたね！雨の日を安全に気をつけて歩いている仲良し親子だったね。',
    wrongCallHint:
      'よく見てみよう！けが人やトラブルではなく、親子が傘をさして安全にお買い物へ歩いているところだよ。通報はいらないね！',
    explanation:
      '雨の日は傘で周りが少し見えにくくなりますが、落ち着いて歩いている日常の風景なら安心です。すべりやすい場所がないか見守ろう。',
  },
  {
    id: 'decoy_night_patrol',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'safe_night_patrol',
    onlyTimes: ['night', 'evening'],
    title: '暗い住宅街を懐中電灯で照らして歩く人たち',
    sceneDesc:
      'よく見ると、光る「防犯パトロール」ベストと帽子を身につけた地域の大人が2人で、懐中電灯を持ちながら道路や街灯の安全を見回っています。',
    safeFeedback:
      'すごい観察力！不審者ではなく、街を守ってくれている地域の防犯パトロール隊だったね。',
    wrongCallHint:
      'よく見てみよう！家の窓をのぞく不審者ではなく、「防犯パトロール」のベストを着て街を見回っている地域の人たちだよ。通報はいらないね！',
    explanation:
      '夜に懐中電灯を持っている人を見ても、防犯ベストを着て道路を堂々と見回っている地域パトロール隊なら安心です。服装や行動をよく見分けよう。',
  },
  {
    id: 'decoy_morning_walk',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_morning_walk',
    onlyTimes: ['morning'],
    title: '朝の公園に集まって腕を大きく動かしている人たち',
    sceneDesc:
      'よく見ると、さわやかな朝の公園で近所の人たちが輪になって、にこにこしながら元気に朝のラジオ体操をしています。',
    safeFeedback:
      'よく気づいたね！助けを呼んでいるのではなく、元気な朝の体操だったんだね。',
    wrongCallHint:
      'よく見てみよう！みんな笑顔でそろって腕を伸ばして、朝のラジオ体操をしているだけだよ。通報はいらないね！',
    explanation:
      '朝の公園で人が集まって腕を動かしていても、みんな楽しそうに体操しているなら安全な日常の風景です。様子をよく見て見極めよう。',
  },
  {
    id: 'decoy_evening_home',
    locationId: 'school',
    locationName: '学校',
    visualType: 'safe_evening_home',
    onlyTimes: ['evening'],
    title: '夕方の通学路をぞろぞろ歩く子どもたちと大人',
    sceneDesc:
      'よく見ると、夕方に旗を持った見守りボランティアの大人と一緒に、子どもたちが一列になって安全に下校しています。',
    safeFeedback:
      'ばっちり見極めたね！見守りの大人と一緒に安全に帰っているところだったね。',
    wrongCallHint:
      'よく見てみよう！迷子やトラブルではなく、見守りの大人と子どもたちが仲良く安全に下校しているよ。通報はいらないね！',
    explanation:
      '夕方は暗くなる前に大人と一緒に帰るのが安全です。見守り隊の人と歩いている様子を確認できたら安心して見守ろう。',
  },
  // ===================== 季節の安全な日常シーン =====================
  {
    id: 'decoy_spring_hanami',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_spring_hanami',
    onlySeasons: ['spring'],
    title: '桜の木の下にシートを広げて集まっている人たち',
    sceneDesc:
      'よく見ると、桜の木の下にレジャーシートを広げて、家族が笑顔でお弁当を食べながらお花見ピクニックを楽しんでいます。火や煙もなく安全です。',
    safeFeedback:
      'よく観察できたね！みんなで楽しくお花見ピクニックをしている安全な風景だったね。',
    wrongCallHint:
      'よく見てみよう！火事やトラブルではなく、家族が桜の下でお弁当を食べて楽しくお花見をしているよ。通報はいらないね！',
    explanation:
      '春の公園は人が多く集まります。火の気や困っている人がいないか拡大して確かめ、楽しいお花見なら安心して見守ろう。',
  },
  {
    id: 'decoy_spring_planting',
    locationId: 'shopping',
    locationName: '商店街',
    visualType: 'safe_spring_planting',
    onlySeasons: ['spring'],
    title: '商店街の歩道わきでしゃがみ込んでいる人たち',
    sceneDesc:
      'よく見ると、商店街の人と子どもたちがスコップとじょうろを持って、花壇に色とりどりの春の花を仲良く植えています。',
    safeFeedback:
      'ナイス観察！具合が悪いのではなく、みんなでお花を植えているところだったね。',
    wrongCallHint:
      'よく見てみよう！倒れているのではなく、スコップとじょうろで花壇にお花を植えているよ。通報はいらないね！',
    explanation:
      'しゃがみ込んでいる人を見ても、道具や表情をよく観察すれば安全な作業かどうか見分けることができます。',
  },
  {
    id: 'decoy_summer_bon_odori',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_summer_bon_odori',
    onlySeasons: ['summer'],
    title: '夏祭りのやぐらの周りで大勢が手を上げて輪になっている',
    sceneDesc:
      'よく見ると、浴衣を着た街のみんなが太鼓の音に合わせて笑顔で手を振り、楽しく盆踊りを踊っています。けが人やトラブルはありません。',
    safeFeedback:
      'バッチリ見極めたね！みんな笑顔で夏祭りの盆踊りを楽しんでいるところだったね。',
    wrongCallHint:
      'よく見てみよう！助けを呼んだりケンカをしているのではなく、やぐらの周りで楽しく盆踊りを踊っているよ。通報はいらないね！',
    explanation:
      'お祭りの会場はにぎやかで人の動きも大きくなります。笑顔で楽しんでいるか、本当に困っている人がいないか落ち着いて見極めよう。',
  },
  {
    id: 'decoy_summer_stalls',
    locationId: 'shopping',
    locationName: '商店街',
    visualType: 'safe_summer_stalls',
    onlySeasons: ['summer'],
    title: '夏祭りの屋台の前から白い湯気と大きな声がする',
    sceneDesc:
      'よく見ると、綿あめ屋さんや焼きとうもろこし屋さんの前でお客さんが笑顔で並んでいて、おいしい湯気が出ているだけです。炎や焦げた煙はありません。',
    safeFeedback:
      'よく気づいたね！火事ではなく、おいしい屋台の湯気とにぎやかな呼び込みの声だったね。',
    wrongCallHint:
      'よく見てみよう！炎や黒い煙は出ておらず、親子が楽しそうに夏祭りの屋台でお買い物をしているよ。通報はいらないね！',
    explanation:
      '屋台の白い湯気と、火事の炎や黒い煙は大きくちがいます。よく拡大して危険がないか確認する目が大切だよ。',
  },
  {
    id: 'decoy_autumn_leaves_play',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_autumn_leaves_play',
    onlySeasons: ['autumn'],
    title: '公園で赤や黄色の落ち葉の山に人が集まっている',
    sceneDesc:
      'よく見ると、子どもたちが赤や黄色のきれいな落ち葉を集めて、にこにこ笑いながら落ち葉アートを作って遊んでいます。火は使っていません。',
    safeFeedback:
      'よく観察できたね！たき火ではなく、きれいな落ち葉で楽しく遊んでいるところだったね。',
    wrongCallHint:
      'よく見てみよう！煙も火も出ておらず、子どもたちが落ち葉を集めて笑顔で遊んでいるよ。通報はいらないね！',
    explanation:
      '落ち葉が集まっていても、煙や火がなく子どもたちが安全に遊んでいるなら安心です。火の気がないか確認できたら見守ろう。',
  },
  {
    id: 'decoy_autumn_harvest',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'safe_autumn_harvest',
    onlySeasons: ['autumn'],
    title: '家の庭先で長い棒を持って上を見上げている人たち',
    sceneDesc:
      'よく見ると、そのおうちの家族が庭の柿の木から実を収穫して、かごに仲良く入れています。みんな笑顔で安全に作業しています。',
    safeFeedback:
      'すごい観察力！不審者ではなく、おうちの庭で秋の柿を収穫している家族だったね。',
    wrongCallHint:
      'よく見てみよう！不審な行動ではなく、おうちの家族が庭の木から柿をとってかごに入れているよ。通報はいらないね！',
    explanation:
      '一見ふしぎな動きに見えても、家の人と一緒に行っている日常の作業なら安全です。表情や持ち物をよく観察しよう。',
  },
  {
    id: 'decoy_winter_snowman',
    locationId: 'park',
    locationName: '公園',
    visualType: 'safe_winter_snowman',
    onlySeasons: ['winter'],
    title: '雪の公園で子どもたちが大きな丸いかたまりを転がしている',
    sceneDesc:
      'よく見ると、暖かい手袋とマフラーをした子どもたちが、安全な広場で楽しそうに雪だるまを作っています。池の氷には近づいていません。',
    safeFeedback:
      'よく見極めたね！安全な広場で楽しく雪だるまを作っているところだったね。',
    wrongCallHint:
      'よく見てみよう！けが人や危険な場所ではなく、子どもたちが公園の広場で楽しく雪だるまを作っているよ。通報はいらないね！',
    explanation:
      '冬は池の氷や道路から離れた安全な広場で雪遊びをするのがルールです。安全に遊んでいる様子を確認できたら見守ろう。',
  },
  {
    id: 'decoy_winter_snow_shovel',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'safe_winter_snow_shovel',
    onlySeasons: ['winter'],
    title: '雪の住宅街でスコップを持って道路わきに集まる大人たち',
    sceneDesc:
      'よく見ると、近所の大人が数人で協力して、みんながすべらないように歩道の雪かきをしています。屋根の雪が落ちない場所を選んで安全に作業しています。',
    safeFeedback:
      'ナイス観察！みんなが安全に歩けるように雪かきをしてくれていたんだね。',
    wrongCallHint:
      'よく見てみよう！事故やトラブルではなく、地域の大人が歩道の雪かきをして安全にしてくれているよ。通報はいらないね！',
    explanation:
      '雪の日は地域の人が協力して歩道をきれいにします。作業の邪魔にならないよう気をつけて感謝しよう。',
  },
];
