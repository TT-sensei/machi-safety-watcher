import { Scenario } from '../types';

/**
 * 四季（春・夏祭り・秋・冬/雪景色）ならではの特別な異変シナリオ集。
 * 小学生にもわかりやすく、季節ごとの身近な危険と正しい通報・安全行動を学べる。
 */
export const SEASONAL_SCENARIOS: Scenario[] = [
  // ===================== 春 (Spring) =====================
  {
    id: 'season_spring_hanami_fire',
    category: 'fire',
    difficulty: '基本',
    locationId: 'park',
    locationName: '公園',
    visualType: 'spring_hanami_fire',
    onlySeasons: ['spring'],
    title: 'お花見のコンロから枯れ草に火が燃え移った！',
    sceneDesc:
      '春の強い風に吹かれて、お花見で使っていたコンロの火の粉が近くの枯れ草に飛び火し、オレンジ色の炎と煙が広がり始めています！',
    correctNumber: '119',
    numberHint:
      '火が広がって火事になりそうなときは、すぐ消防の「119番」に通報しよう！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: 'お花見のコンロから枯れ草に火が燃え移っている', required: true },
      { id: 'r2', label: '街の南側にある公園の桜の木の下', required: true },
      { id: 'r3', label: '風にあおられて炎と煙が広がりそう、けが人はまだいない', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: 'お花見のお弁当のおかずを伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '風上（煙の来ない方）の安全な場所へ離れ、周りの人にも「火事だ！」と知らせる',
        verdict: 'safe',
        feedback: '大正解！春は風が強くて火が広がりやすいから、まず安全な場所へ避難して助けを呼ぼう！',
      },
      {
        id: 'a2',
        label: '自分の上着で燃えている枯れ草をたたいて消そうとする',
        verdict: 'danger',
        feedback: 'きけん！服に火が燃え移ったり、煙を吸い込んでしまうおそれがあるよ。',
      },
      {
        id: 'a3',
        label: '桜の木の下にとどまって火が消えるまで見守る',
        verdict: 'danger',
        feedback: 'きけん！風向きが変わると急に炎や煙が近づいてくることがあるよ。',
      },
    ],
    explanation:
      '春は空気が乾燥して風が強い日が多く、小さな火の粉でも枯れ草へ一気に燃え広がります。火事を見つけたら近づかず、すぐ119番と周りの大人に知らせよう。',
  },
  {
    id: 'season_spring_bee_sting',
    category: 'medical',
    difficulty: '標準',
    locationId: 'park',
    locationName: '公園',
    visualType: 'spring_bee_sting',
    onlySeasons: ['spring'],
    title: '春の公園でハチに刺されて苦しそうに倒れた人',
    sceneDesc:
      '花壇の近くでハチに刺された人が、急に顔が赤く腫れて息苦しそうにしゃがみ込み、そのまま地面にぐったり倒れてしまいました！',
    correctNumber: '119',
    numberHint:
      'ハチに刺されて息苦しくなったり倒れたりしたときは、命にかかわるからすぐ救急の「119番」だよ！',
    dispatchUnit: 'ambulance',
    reportOptions: [
      { id: 'r1', label: 'ハチに刺された人が息苦しそうに倒れてしまった', required: true },
      { id: 'r2', label: '公園の花壇の近く', required: true },
      { id: 'r3', label: '顔が赤くなり、ぐったりして苦しそうな様子', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '花壇に咲いているチューリップの色を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'ハチがいないか気をつけながら大声で大人を呼び、救急車が来やすいように案内する',
        verdict: 'safe',
        feedback: 'バッチリ！ハチに刺されて体調が急変したときは1分1秒が大切。大人と救急隊にすぐつなごう！',
      },
      {
        id: 'a2',
        label: 'ハチを追い払うため、手でブンブン振り回しながら花壇に近づく',
        verdict: 'danger',
        feedback: 'きけん！手を振り回すとハチが怒って自分まで刺されてしまうよ。',
      },
      {
        id: 'a3',
        label: 'しばらく休めば治ると思って様子を見るだけにする',
        verdict: 'danger',
        feedback: 'きけん！強いアレルギー反応（アナフィラキシー）はすぐ救急車が必要だよ。',
      },
    ],
    explanation:
      '春から秋にかけてハチの活動が増えます。刺されたあとに息苦しさ・めまい・ぐったりする症状が出たら、急いで119番して大人を呼びましょう。',
  },
  {
    id: 'season_spring_new_student_lost',
    category: 'comprehensive',
    difficulty: '基本',
    locationId: 'school',
    locationName: '学校',
    visualType: 'spring_new_student_lost',
    onlySeasons: ['spring'],
    title: '入学したばかりの新1年生が帰り道に迷って泣いている',
    sceneDesc:
      '学校の少し先で、ピカピカの黄色いカバーがついたランドセルを背負った新1年生が、ひとりぼっちで「おうちの道がわからないよ…」と泣いています。',
    correctNumber: '110',
    numberHint:
      '迷子になって帰れなくなった子どもを安全に保護してもらうには、警察の「110番」だよ！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '新1年生の子どもが帰り道に迷って泣いている', required: true },
      { id: 'r2', label: '学校の校門からすぐ近くの歩道', required: true },
      { id: 'r3', label: 'けがはないが、ひとりで困っている様子', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '自分の好きな給食のメニューを伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '学校の先生や近くの大人を呼び、安全な場所で一緒に警察の到着を待つ',
        verdict: 'safe',
        feedback: '大正解！先生や大人と一緒に安心させて待てば、迷子の子もほっとできるね！',
      },
      {
        id: 'a2',
        label: '「こっちだよ」と子どもだけで知らない住宅街を探し回る',
        verdict: 'danger',
        feedback: 'きけん！子どもだけで歩き回ると、さらに迷ったり交通事故に遭う危険があるよ。',
      },
      {
        id: 'a3',
        label: 'そのうち思い出すだろうと声をかけずに通りすぎる',
        verdict: 'danger',
        feedback: 'きけん！小さな子どもがひとりでいると危険に巻き込まれるおそれがあるよ。',
      },
    ],
    explanation:
      '春の新学期は通学路に慣れていない1年生が道に迷いやすい時期です。迷子を見つけたらひとりにせず、先生や大人・警察に助けを求めよう。',
  },

  // ===================== 夏・夏祭り (Summer Festival) =====================
  {
    id: 'season_summer_stall_oil_fire',
    category: 'fire',
    difficulty: '基本',
    locationId: 'shopping',
    locationName: '商店街',
    visualType: 'summer_stall_oil_fire',
    onlySeasons: ['summer'],
    title: '夏祭りの屋台で揚げ物の油から炎が上がっている！',
    sceneDesc:
      '商店街の夏祭り屋台で、揚げ物をしていた大きな鍋の油に火がつき、高い炎と黒い煙が上がっています！周りの提灯やテントに燃え移りそうです！',
    correctNumber: '119',
    numberHint:
      '屋台の油火災はあっという間に広がるよ！すぐ消防の「119番」に通報しよう！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '夏祭りの屋台で油から火が出て炎が上がっている', required: true },
      { id: 'r2', label: '商店街の夏祭り会場の屋台付近', required: true },
      { id: 'r3', label: '周りのテントや提灯に燃え移りそうで人がたくさんいる', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '屋台の焼きそばの値段を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '屋台からすぐ離れて周りの人にも「火事だよ、離れて！」と伝え、安全な場所へ避難する',
        verdict: 'safe',
        feedback: '大正解！油の火はとても危険だから、近づかずにすぐ避難して消防隊にまかせよう！',
      },
      {
        id: 'a2',
        label: 'バケツの水を燃えている油の鍋に勢いよくかける',
        verdict: 'danger',
        feedback: 'だいきけん！燃えている油に水をかけると爆発のように炎が飛び散ってしまうよ！',
      },
      {
        id: 'a3',
        label: '屋台のすぐ前でスマホの写真を撮って見ている',
        verdict: 'danger',
        feedback: 'きけん！油がはねたり煙を吸ったり、避難のじゃまにもなるよ。',
      },
    ],
    explanation:
      '油火災に水をかけると炎が一気に大きく燃え上がって大変危険です。屋台で火事を見たら絶対に近づかず、すぐ避難して119番しよう。',
  },
  {
    id: 'season_summer_festival_lost_child',
    category: 'comprehensive',
    difficulty: '基本',
    locationId: 'park',
    locationName: '公園',
    visualType: 'summer_festival_lost_child',
    onlySeasons: ['summer'],
    title: '夏祭りの人ごみではぐれて泣いている浴衣の迷子',
    sceneDesc:
      '公園の夏祭り会場で、浴衣を着た小さな子どもがお父さん・お母さんとはぐれてしまい、人ごみの中で不安そうに立ち尽くして泣いています。',
    correctNumber: '110',
    numberHint:
      'お祭りの人ごみで迷子になった子どもを安全に保護してもらうには、警察の「110番」だよ！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '夏祭り会場で小さな子どもが迷子になって泣いている', required: true },
      { id: 'r2', label: '公園の夏祭り会場（やぐらの近く）', required: true },
      { id: 'r3', label: '浴衣を着ていてけがはないが、保護者とはぐれている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '会場で流れている太鼓の曲名を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '近くの大人やお祭りのスタッフと一緒に明るい場所で付き添い、警察の到着を待つ',
        verdict: 'safe',
        feedback: 'すばらしい！お祭りの人ごみでは場所を動かず、大人と一緒に警察や本部へつなごう！',
      },
      {
        id: 'a2',
        label: '子どもだけで手をつないで人ごみの商店街まで探しに行く',
        verdict: 'danger',
        feedback: 'きけん！人ごみを動き回ると、探しているおうちの人とすれ違ったり自分も迷うよ。',
      },
      {
        id: 'a3',
        label: '「お祭りを楽しんでいれば見つかるよ」とそのまま離れる',
        verdict: 'danger',
        feedback: 'きけん！人ごみの中に小さな子どもをひとりで残してはいけないよ。',
      },
    ],
    explanation:
      '夏祭りの人ごみではあっという間に家族とはぐれてしまいます。迷子を見つけたらむやみに移動せず、お祭りのスタッフや大人・警察にすぐ知らせよう。',
  },
  {
    id: 'season_summer_heatstroke_park',
    category: 'medical',
    difficulty: '基本',
    locationId: 'park',
    locationName: '公園',
    visualType: 'summer_heatstroke_park',
    onlySeasons: ['summer'],
    title: '夏の公園で熱中症になりぐったり倒れている人',
    sceneDesc:
      '夏の強い日差しの下、公園で遊んでいた人が顔が真っ赤になって大量の汗をかき、ふらふらして地面に倒れてしまいました！呼びかけてもぼんやりして返事がはっきりしません。',
    correctNumber: '119',
    numberHint:
      '熱中症で倒れて返事がはっきりしないときは、すぐ救急車の「119番」を呼ぼう！',
    dispatchUnit: 'ambulance',
    reportOptions: [
      { id: 'r1', label: '熱中症のような症状で人が倒れ、返事がはっきりしない', required: true },
      { id: 'r2', label: '街の南側にある公園の広場', required: true },
      { id: 'r3', label: '顔が赤くぐったりしていて自分で水を飲めない状態', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: 'かき氷のシロップの味を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'すぐ大声で周りの大人を呼び、日陰へ移す手伝いやうちわであおぐなど大人と協力する',
        verdict: 'safe',
        feedback: '大正解！熱中症で意識がぼんやりしているときはすぐ119番して、大人と一緒に涼しくしよう！',
      },
      {
        id: 'a2',
        label: 'ぼんやりしている人の口に無理やり冷たい水を流し込む',
        verdict: 'danger',
        feedback: 'きけん！意識がはっきりしない人に無理に水を飲ませるとのどにつまるおそれがあるよ。',
      },
      {
        id: 'a3',
        label: '日なたに寝かせたまま「しばらく待とう」と何もしない',
        verdict: 'danger',
        feedback: 'きけん！暑い日なたに置いたままだと体温が上がり続けてとても危険だよ。',
      },
    ],
    explanation:
      '夏の熱中症は命にかかわることがあります。ふらつき・吐き気・返事がぼんやりしている人を見たら、迷わず119番して大人を呼びましょう。',
  },
  {
    id: 'season_summer_fireworks_hazard',
    category: 'fire',
    difficulty: '標準',
    locationId: 'river',
    locationName: '川・橋',
    visualType: 'summer_fireworks_hazard',
    onlySeasons: ['summer'],
    title: '河川敷で打ち上げ花火が倒れて草むらに火がついた！',
    sceneDesc:
      '河川敷で花火をしていたグループの花火筒が横倒しになり、火花が乾いた草むらに飛んでパチパチと炎が燃え広がり始めています！水バケツも近くにありません。',
    correctNumber: '119',
    numberHint:
      '花火の火が草むらに燃え移って火事になりそうなときは、すぐ消防の「119番」だよ！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '花火の火花が草むらに飛んで火が燃え広がっている', required: true },
      { id: 'r2', label: '街の南東の川、橋の近くの河川敷', required: true },
      { id: 'r3', label: '草むらが燃えて煙が出ている、けが人はまだいない', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '花火セットの値段を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'まだ火がつくかもしれない花火や炎から十分離れ、堤防の上など安全な場所から通報する',
        verdict: 'safe',
        feedback: '大正解！横倒しになった花火はまた飛び出すことがあるから、すぐ安全な距離をとろう！',
      },
      {
        id: 'a2',
        label: '倒れた花火筒をのぞき込んで火が消えたか確かめる',
        verdict: 'danger',
        feedback: 'だいきけん！遅れて花火が飛び出して顔に当たると大けがをするよ！',
      },
      {
        id: 'a3',
        label: 'サンダルばきのまま燃えている草を足で踏み消す',
        verdict: 'danger',
        feedback: 'きけん！足にやけどをしたり、服に火が燃え移る危険があるよ。',
      },
    ],
    explanation:
      '花火をするときは必ず大人と一緒に行い、水の入ったバケツを用意します。もし草むらに燃え移ったり花火が暴発したら近づかず119番しよう。',
  },

  // ===================== 秋 (Autumn) =====================
  {
    id: 'season_autumn_bonfire_hazard',
    category: 'fire',
    difficulty: '基本',
    locationId: 'mountain',
    locationName: '裏山・林',
    visualType: 'autumn_bonfire_hazard',
    onlySeasons: ['autumn'],
    title: '裏山のそばで落ち葉のたき火が風に吹かれて広がりそう！',
    sceneDesc:
      '裏山のふもとで誰かが点けた落ち葉のたき火が、乾いた秋風にあおられて大きな火柱と煙になり、すぐ後ろの雑木林へ燃え移りそうです！近くに人は見えません。',
    correctNumber: '119',
    numberHint:
      'たき火が林に燃え移りそうな山火事の危険は、すぐ消防の「119番」に通報しよう！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '落ち葉のたき火が風で大きくなり林に燃え移りそう', required: true },
      { id: 'r2', label: '街の北西にある裏山・林のふもと', required: true },
      { id: 'r3', label: '近くに管理している人はおらず、煙と炎が広がっている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '紅葉している葉っぱの種類を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '裏山には入らず、道路側の安全な場所へ離れて大人と消防に知らせる',
        verdict: 'safe',
        feedback: 'バッチリ！秋の乾いた落ち葉は一気に山火事になるから、近づかずすぐ119番しよう！',
      },
      {
        id: 'a2',
        label: '木の枝を拾って燃えている落ち葉をかき分ける',
        verdict: 'danger',
        feedback: 'きけん！火の粉が舞い上がって服や周りの落ち葉にさらに燃え移るよ。',
      },
      {
        id: 'a3',
        label: 'たき火だからそのうち消えると思ってそのままにする',
        verdict: 'danger',
        feedback: 'きけん！人のいないたき火を放置すると大きな山火事になってしまうよ。',
      },
    ],
    explanation:
      '秋は落ち葉がたくさん積もり、空気が乾燥して火がつきやすくなります。管理されていないたき火や煙を見たら近づかずすぐ119番しよう。',
  },
  {
    id: 'season_autumn_mountain_slip',
    category: 'medical',
    difficulty: '標準',
    locationId: 'mountain',
    locationName: '裏山・林',
    visualType: 'autumn_mountain_slip',
    onlySeasons: ['autumn'],
    title: '裏山で落ち葉に足をとられて転び、動けない人がいる',
    sceneDesc:
      '裏山のハイキングコースで、ぬれた落ち葉の上ですべって転んだ人が足首を押さえて動けなくなり、「助けて！」と手を振っています。',
    correctNumber: '119',
    numberHint:
      '山道でけがをして動けない人を助けてもらうのは、消防・救急の「119番」だよ！',
    dispatchUnit: 'ambulance',
    reportOptions: [
      { id: 'r1', label: 'ハイキング中の人が落ち葉ですべって足をけがし動けない', required: true },
      { id: 'r2', label: '街の北西の裏山・ハイキングコースの途中', required: true },
      { id: 'r3', label: '意識はあって助けを呼んでいるが、自力で歩けない', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '拾ったどんぐりの数を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '足元の安全な場所から「今すぐ助けを呼ぶからね！」と声をかけ、大人と119番につなぐ',
        verdict: 'safe',
        feedback: '大正解！ぬれた落ち葉はとてもすべりやすいので、自分も転ばないように安全な場所から助けを呼ぼう！',
      },
      {
        id: 'a2',
        label: '急な斜面を駆け下りて、ひとりでその人を背負って下ろそうとする',
        verdict: 'danger',
        feedback: 'きけん！落ち葉ですべって2人ともさらに大けがをしてしまうおそれがあるよ。',
      },
      {
        id: 'a3',
        label: '暗くなるまで待って誰か通りかかるのを待つ',
        verdict: 'danger',
        feedback: 'きけん！秋は日が暮れるのが早く冷え込むので、すぐ119番して救助を呼ぼう。',
      },
    ],
    explanation:
      '秋の山道は落ち葉の下に石やぬかるみが隠れていてすべりやすくなります。けがをして動けない人を見つけたら、安全な場所からすぐ119番しよう。',
  },
  {
    id: 'season_autumn_dusk_bike',
    category: 'traffic',
    difficulty: '標準',
    locationId: 'intersection',
    locationName: '交差点',
    visualType: 'autumn_dusk_bike',
    onlySeasons: ['autumn'],
    title: '秋の交差点で急に飛び出した自転車が車と接触しそう！',
    sceneDesc:
      '秋は日が傾くのが早く見通しが悪くなっています。交差点で一時停止を無視して飛び出した自転車が、車と接触しそうになって道路の真ん中で転びかけています！',
    correctNumber: '110',
    numberHint:
      '交差点での危険な飛び出しや交通トラブルの安全対応は、警察の「110番」だよ！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '交差点で一時停止を無視した自転車と車が接触しそうで危険', required: true },
      { id: 'r2', label: '街の中央の交差点', required: true },
      { id: 'r3', label: 'けが人はまだいないが、道路が危険な状態になっている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '近くのお店の焼きいものにおいを伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '歩道の安全な場所にとどまり、周りの大人や警察に知らせて安全確保をまかせる',
        verdict: 'safe',
        feedback: '正解！見通しの悪い交差点に飛び出さず、安全な歩道から大人や警察に知らせよう！',
      },
      {
        id: 'a2',
        label: '車道に出て車を両手で止めようとする',
        verdict: 'danger',
        feedback: 'きけん！走ってくる車に気づかれずはねられてしまう危険があるよ。',
      },
      {
        id: 'a3',
        label: '急いでいるからと信号を確認せず自分も走って渡る',
        verdict: 'danger',
        feedback: 'きけん！秋の夕方や見通しの悪い時間帯こそ、しっかり止まって左右を確認しよう。',
      },
    ],
    explanation:
      '秋は日没が早まり、交差点で車と自転車の事故が増える季節です。危険な状況を見たら車道に出ず、安全な場所から大人や警察に知らせよう。',
  },

  // ===================== 冬・雪景色 (Winter Snow) =====================
  {
    id: 'season_winter_ice_slip',
    category: 'medical',
    difficulty: '基本',
    locationId: 'intersection',
    locationName: '交差点',
    visualType: 'winter_ice_slip',
    onlySeasons: ['winter'],
    title: '凍った道ですべって転び、頭を打って動けない人！',
    sceneDesc:
      '冬の寒さでツルツルに凍った横断歩道のそばで、歩行者が足をすべらせて仰向けに転倒しました！頭を押さえてうずくまり、立ち上がれません。',
    correctNumber: '119',
    numberHint:
      '凍った道で転んで頭を打ち、動けないけが人がいるときは救急車の「119番」だよ！',
    dispatchUnit: 'ambulance',
    reportOptions: [
      { id: 'r1', label: '凍った道で人がすべって転び、頭を打って動けない', required: true },
      { id: 'r2', label: '街の中央の交差点・横断歩道のそば', required: true },
      { id: 'r3', label: '1人がうずくまって立ち上がれない状態', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '転んだ人のマフラーの色を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '自分もすべらないよう気をつけながら安全な歩道から大人を呼び、救急車の到着を待つ',
        verdict: 'safe',
        feedback: '大正解！凍った道は車も急に止まれないから、安全な歩道から大人と協力して助けよう！',
      },
      {
        id: 'a2',
        label: '凍った車道へ走って飛び出し、ひとりで抱え上げようとする',
        verdict: 'danger',
        feedback: 'きけん！自分もすべって転んだり、スリップした車にぶつかる危険があるよ。',
      },
      {
        id: 'a3',
        label: '寒いからと頭を打った人を無理に立たせて歩かせる',
        verdict: 'danger',
        feedback: 'きけん！頭や腰を打っているときは無理に動かさず、救急隊の到着を待とう。',
      },
    ],
    explanation:
      '冬の凍った道路（アイスバーン）は人も車もとてもすべりやすくなります。転んで動けない人を見たら、車と足元に気をつけながらすぐ119番しよう。',
  },
  {
    id: 'season_winter_roof_snow_hazard',
    category: 'water_disaster',
    difficulty: '標準',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'winter_roof_snow_hazard',
    onlySeasons: ['winter'],
    title: '屋根の大きな雪のかたまりが歩道へ落ちそう！',
    sceneDesc:
      '住宅の屋根に積もった分厚い雪のかたまりと大きなつららが今にもずり落ちそうになっています！しかも、すぐ下の軒先近くに気づかず人が立っていて大変危険です。',
    correctNumber: '119',
    numberHint:
      '落雪で人が下敷きになるおそれがある緊急の危険は、消防・救助隊の「119番」に知らせよう！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '屋根の大きな雪のかたまりが今にも落ちそうで下に人がいる', required: true },
      { id: 'r2', label: '街の南西の住宅街の歩道沿い', required: true },
      { id: 'r3', label: '大きなつららと雪がずり落ちてきている危険な状況', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '屋根瓦の色や形を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '屋根の下には絶対に入らず、離れた安全な場所から「上を見て！危ないよ！」と声をかける',
        verdict: 'safe',
        feedback: '大正解！屋根からの落雪はとても重くて危険だから、離れた場所から知らせて助けを呼ぼう！',
      },
      {
        id: 'a2',
        label: '屋根の真下まで走って行って、その人の手を引っ張る',
        verdict: 'danger',
        feedback: 'きけん！ちょうど雪が落ちてきて一緒に下敷きになる危険があるよ。',
      },
      {
        id: 'a3',
        label: '雪玉を投げて屋根の雪を先に落とそうとする',
        verdict: 'danger',
        feedback: 'きけん！急に大量の雪が落ちてきて下の人に当たってしまうよ。',
      },
    ],
    explanation:
      '冬は屋根に積もった雪やつららが、少し暖かくなると一気にずり落ちてきます。軒先の下は歩かず、危険な落雪を見つけたら離れて知らせよう。',
  },
  {
    id: 'season_winter_heater_fire',
    category: 'fire',
    difficulty: '基本',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'winter_heater_fire',
    onlySeasons: ['winter'],
    title: 'ストーブから火が出た！？冬の住宅から黒い煙！',
    sceneDesc:
      '住宅の窓からモクモクと黒い煙と赤い炎が見えます！どうやら部屋で乾かしていた洗濯物がストーブの上に落ちて火がついたようです。',
    correctNumber: '119',
    numberHint:
      '家の中から黒い煙と炎が見えたら火事だよ！迷わず消防の「119番」に通報しよう！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '住宅の部屋から火が出て黒い煙と炎が上がっている', required: true },
      { id: 'r2', label: '街の南西の住宅街', required: true },
      { id: 'r3', label: '窓から炎が見えていて、家の中に人がいるかもしれない', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: 'ストーブのメーカー名を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '煙を吸わないよう風上の安全な場所へ離れ、大声で近所の大人に「火事だ！」と知らせる',
        verdict: 'safe',
        feedback: 'バッチリ！冬はストーブ火災が多い季節。近づかずすぐ119番と大人に知らせよう！',
      },
      {
        id: 'a2',
        label: '家の玄関を開けて中に入り、自分でストーブを止めに行く',
        verdict: 'danger',
        feedback: 'だいきけん！家の中は有毒な煙が充満していて、息ができなくなってしまうよ！',
      },
      {
        id: 'a3',
        label: '雪を両手ですくって窓から投げ入れる',
        verdict: 'danger',
        feedback: 'きけん！火の勢いにはまったく効かず、やけどや煙を吸う危険があるよ。',
      },
    ],
    explanation:
      '冬はストーブの近くに洗濯物や布団を置いたことが原因の火事がとても多くなります。煙や炎を見たら中に入らず、すぐ119番して避難しよう。',
  },
  {
    id: 'season_winter_frozen_pond_child',
    category: 'water_disaster',
    difficulty: '基本',
    locationId: 'park',
    locationName: '公園',
    visualType: 'winter_frozen_pond_child',
    onlySeasons: ['winter'],
    title: '凍った公園の池の上に子どもが乗って氷が割れそう！',
    sceneDesc:
      '冬の寒さで薄く凍った公園の池の上に、子どもが乗って歩いてしまい、足元の氷にミシミシとヒビが入って今にも冷たい水へ落ちそうです！',
    correctNumber: '119',
    numberHint:
      '凍った池に落ちそうな緊急の救助は、消防・救助隊の「119番」だよ！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '凍った池の上に子どもが乗って氷が割れそうになっている', required: true },
      { id: 'r2', label: '街の南側にある公園の池', required: true },
      { id: 'r3', label: '氷にヒビが入っており、冷たい水に落ちそうで危険', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '雪だるまの帽子の色を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '自分は絶対に氷の上に乗らず、池のふちから離れて「動かないで！」と声をかけ、大人と119番を呼ぶ',
        verdict: 'safe',
        feedback: '大正解！助けようとして氷の上に乗ると2人とも落ちてしまうから、安全な陸から救助を呼ぼう！',
      },
      {
        id: 'a2',
        label: '急いで自分も氷の上を歩いて行って手をつかむ',
        verdict: 'danger',
        feedback: 'だいきけん！体重が増えて一気に氷が割れ、一緒に冷たい池へ落ちてしまうよ！',
      },
      {
        id: 'a3',
        label: '氷の強さを確かめるため、池のふちでジャンプしてみる',
        verdict: 'danger',
        feedback: 'きけん！振動で氷のヒビが広がって割れてしまうよ。',
      },
    ],
    explanation:
      '冬の池や川の氷は見た目よりずっと薄く、乗ると簡単に割れてしまいます。絶対に氷の上には乗らず、危ない人を見たらすぐ119番と大人を呼ぼう。',
  },
];
