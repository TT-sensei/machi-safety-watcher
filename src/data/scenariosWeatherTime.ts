import { Scenario } from '../types';

/**
 * 時間帯（朝・夕方・夜）や天候（雨）ならではの異変シナリオ集。
 * 既存の全シナリオと合わせて出題され、その時の空模様・時間帯にぴったりの監視任務を楽しめる。
 */
export const WEATHER_TIME_SCENARIOS: Scenario[] = [
  {
    id: 'wt_rain_river_swell',
    category: 'water_disaster',
    difficulty: '基本',
    locationId: 'river',
    locationName: '川・橋',
    visualType: 'rain_river_swell',
    onlyWeathers: ['rainy'],
    title: '雨で増水した川辺に子どもが近づいている！',
    sceneDesc:
      '強い雨で川の水が茶色くにごり、水位が急に上がっています！それなのに川辺ギリギリで流れてきたボールを取ろうとしている子どもがいて、今にも足がすべりそうです。',
    correctNumber: '119',
    numberHint:
      '増水した川に落ちそうな緊急の救助は、消防・救助隊の「119番」だよ！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '雨で増水した川辺に子どもが近づいて危ない', required: true },
      { id: 'r2', label: '街の南東の川、橋の近くの河川敷', required: true },
      { id: 'r3', label: '川の水がにごって急に増えている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: 'ボールの色や値段を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '自分は川辺に下りず、安全な堤防の上から「危ないから戻って！」と声をかけ、大人を呼ぶ',
        verdict: 'safe',
        feedback: '大正解！雨の日の川辺はとてもすべりやすく危険だから、安全な場所から助けを呼ぼう！',
      },
      {
        id: 'a2',
        label: '代わりにボールを取ってあげるため、自分が川辺まで下りる',
        verdict: 'danger',
        feedback: 'きけん！雨でぬれた川辺はすべりやすく、急に増水すると流されてしまうよ。',
      },
      {
        id: 'a3',
        label: '傘を差し出して川辺の子どもを引っ張ろうとする',
        verdict: 'danger',
        feedback: 'きけん！足をすべらせて一緒に川へ落ちてしまう危険があるよ。',
      },
    ],
    explanation:
      '雨の日は上流の雨で川が急に増水し、流れも速くなります。どんな大切な物が流れても絶対に川へ近づかず、安全な場所から大人や119番に知らせよう。',
  },
  {
    id: 'wt_rain_slip_bike',
    category: 'medical',
    difficulty: '基本',
    locationId: 'intersection',
    locationName: '交差点',
    visualType: 'rain_slip_bike',
    onlyWeathers: ['rainy'],
    title: '雨ですべって自転車が転倒し、動けない人がいる',
    sceneDesc:
      '雨でぬれた交差点の白線とマンホールの上で自転車がスリップして転倒しました！乗っていた人が頭とひざを押さえてうずくまり、立ち上がれません。',
    correctNumber: '119',
    numberHint:
      '転倒して頭を打ち、動けないけが人がいるときは救急車の「119番」だよ！',
    dispatchUnit: 'ambulance',
    reportOptions: [
      { id: 'r1', label: '雨の道路で自転車が転倒し、人がけがをして動けない', required: true },
      { id: 'r2', label: '街の中央の交差点の近く', required: true },
      { id: 'r3', label: '1人が頭とひざを押さえてうずくまっている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '自転車のかごに入っていた買い物の内容を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '車に気をつけて安全な歩道から声をかけ、近くの大人にも助けを求める',
        verdict: 'safe',
        feedback: '大正解！雨の日は車からも見えにくいので、自分の安全を確かめてから大人と協力しよう！',
      },
      {
        id: 'a2',
        label: '車道の真ん中に飛び出して、ひとりで自転車と人を持ち上げる',
        verdict: 'danger',
        feedback: 'きけん！雨の日は車のブレーキも効きにくく、車道に飛び出すと二次事故になるよ。',
      },
      {
        id: 'a3',
        label: '頭を打った人を無理に立たせて歩かせる',
        verdict: 'danger',
        feedback: 'きけん！頭を打っているときは無理に動かさず、救急隊の到着を待つことが大切だよ。',
      },
    ],
    explanation:
      '雨の日は道路の白線やマンホールがとてもすべりやすくなります。転んで頭を打った人がいたら、車に気をつけながらすぐ119番して大人を呼びましょう。',
  },
  {
    id: 'wt_rain_road_flood',
    category: 'water_disaster',
    difficulty: '標準',
    locationId: 'station',
    locationName: '駅',
    visualType: 'road_flood',
    onlyWeathers: ['rainy'],
    title: '大雨で駅前道路が冠水し、車が水につかっている！',
    sceneDesc:
      '強い雨で排水溝から水があふれ、駅前の低い道路が大きな水たまりのように冠水しています！車が水の中でエンジンが止まり、中の人がドアを開けられず困っています。',
    correctNumber: '119',
    numberHint:
      '冠水した車に人が閉じ込められて助けが必要なときは、消防・救助隊の「119番」だよ！',
    dispatchUnit: 'fire',
    reportOptions: [
      { id: 'r1', label: '大雨で道路が冠水し、車の中に人が取り残されている', required: true },
      { id: 'r2', label: '駅前の低い道路', required: true },
      { id: 'r3', label: 'タイヤが半分以上水につかり、ドアが開かない様子', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '電車の時刻表を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '水につかった道路には入らず、高い安全な場所から119番と大人に知らせる',
        verdict: 'safe',
        feedback: 'バッチリ！冠水した道路はフタの開いた側溝が見えず危険なので、高い場所から助けを呼ぼう。',
      },
      {
        id: 'a2',
        label: '長ぐつをはいているので水の中を歩いて車のドアを引っぱりに行く',
        verdict: 'danger',
        feedback: 'きけん！にごった水の下には側溝やマンホールの穴が隠れていることがあるよ。',
      },
      {
        id: 'a3',
        label: '水の中に入って車のうしろから押して動かす',
        verdict: 'danger',
        feedback: 'きけん！水圧で車はとても重く、足をとられて転ぶ危険もあるよ。',
      },
    ],
    explanation:
      '大雨で冠水した道路は深さや足元の穴がわからず大変危険です。絶対に水の中へ入らず、安全な高い場所から119番して救助を待ちましょう。',
  },
  {
    id: 'wt_night_unlit_bike',
    category: 'traffic',
    difficulty: '基本',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'unlit_bike',
    onlyTimes: ['night'],
    title: '夜の暗い道で無灯火の自転車がふらふら暴走している！',
    sceneDesc:
      '夜になって真っ暗な住宅街の道路を、ライトもつけずに猛スピードでジグザグ走る自転車がいます！歩行者や車とぶつかりそうで大変危険です。',
    correctNumber: '110',
    numberHint:
      '危険な運転や交通トラブルを取りしまってもらうのは、警察の「110番」だよ！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '無灯火の自転車が猛スピードで危険な運転をしている', required: true },
      { id: 'r2', label: '街の南西の住宅街の道路', required: true },
      { id: 'r3', label: '歩行者とぶつかりそうで危険な状況', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '自転車のベルの音色を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '道路の端の安全な場所や明るいお店の前に退避して、大人と警察に知らせる',
        verdict: 'safe',
        feedback: '大正解！夜の無灯火自転車はとても見えにくいので、まず安全な明るい場所へ退避しよう！',
      },
      {
        id: 'a2',
        label: '道の真ん中に立ちふさがって「ライトをつけて！」と止める',
        verdict: 'danger',
        feedback: 'きけん！相手が気づかずそのままぶつかってくる危険があるよ。',
      },
      {
        id: 'a3',
        label: '走って追いかけて自転車のハンドルをつかむ',
        verdict: 'danger',
        feedback: 'きけん！転倒して大けがをするおそれがあるよ。',
      },
    ],
    explanation:
      '夜の無灯火自転車は車や歩行者から見えず大変危険です。自分も夕方〜夜は必ずライトをつけ、危険な自転車を見たら安全な場所へ避けて大人や警察に知らせよう。',
  },
  {
    id: 'wt_night_prowler',
    category: 'crime',
    difficulty: '基本',
    locationId: 'residential',
    locationName: '住宅街',
    visualType: 'dark_prowler',
    onlyTimes: ['night'],
    title: '夜の暗い住宅街で家の窓をのぞき込む不審な人',
    sceneDesc:
      '夜になって明かりが消えている家のまわりを、黒い服を着た人が小さな懐中電灯で照らしながら、窓のカギが開いていないか確かめています！',
    correctNumber: '110',
    numberHint:
      '空き巣や不審な行動を見かけたときは、警察の「110番」に通報しよう！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '暗い家のまわりを懐中電灯で照らし、窓を調べている不審者がいる', required: true },
      { id: 'r2', label: '街の南西の住宅街', required: true },
      { id: 'r3', label: '黒い服を着た1人がうろついている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: 'その家の表札の漢字の画数を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '絶対に見つからないよう距離をとり、明るい場所や安全な家の中から110番する',
        verdict: 'safe',
        feedback: '大正解！夜の不審者には近づかず、明るい安全な場所から警察にまかせよう！',
      },
      {
        id: 'a2',
        label: '近くまで行って「どなたですか？」と大声で話しかける',
        verdict: 'danger',
        feedback: 'きけん！相手が逆上して襲ってくる危険があるよ。',
      },
      {
        id: 'a3',
        label: 'こっそり後ろをつけて顔をスマホで撮ろうとする',
        verdict: 'danger',
        feedback: 'きけん！暗い夜道で近づくのはとても危険。遠くの安全な場所から通報しよう。',
      },
    ],
    explanation:
      '夜の住宅街で留守の家の窓や玄関を調べる不審者を見たら、絶対に近づかず、安全な場所から特徴と場所を110番で伝えましょう。',
  },
  {
    id: 'wt_night_lamp_hazard',
    category: 'comprehensive',
    difficulty: '標準',
    locationId: 'school',
    locationName: '学校',
    visualType: 'night_streetlamp_out',
    onlyTimes: ['night'],
    title: '夜の通学路で街灯が消え、ガードレールが倒れている！',
    sceneDesc:
      '学校の前の道で街灯がチカチカして消えて真っ暗になっています！しかもすぐ下に倒れたガードレールが道をふさいでいて、通る人や自転車がつまずきそうです。',
    correctNumber: '110',
    numberHint:
      '道路の危険な障害物で通行が危ないときは、安全確保のため警察の「110番」に知らせよう！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '街灯が消えて真っ暗な道にガードレールが倒れて危険', required: true },
      { id: 'r2', label: '学校の前を通る道路', required: true },
      { id: 'r3', label: '暗くて見えず、人や自転車がぶつかりそう', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '学校のチャイムの音を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '暗い場所には近づかず、明るい歩道から110番して周りの大人にも知らせる',
        verdict: 'safe',
        feedback: '正解！暗がりの道路には飛び出さず、安全な場所から警察に安全確保をお願いしよう。',
      },
      {
        id: 'a2',
        label: '暗い道路に入って自分でガードレールを持ち上げて直す',
        verdict: 'danger',
        feedback: 'きけん！重くてけがをするうえ、暗くて車から見えずはねられる危険があるよ。',
      },
      {
        id: 'a3',
        label: '電柱をたたいて街灯がつくかためす',
        verdict: 'danger',
        feedback: 'きけん！故障した電柱や街灯にさわると感電のおそれがあるよ。',
      },
    ],
    explanation:
      '夜に街灯が消えて道路に障害物があると、歩行者も車も気づきにくく事故のもとになります。さわらず安全な場所から警察へ連絡しましょう。',
  },
  {
    id: 'wt_evening_lost_child',
    category: 'comprehensive',
    difficulty: '基本',
    locationId: 'park',
    locationName: '公園',
    visualType: 'evening_lost_child',
    onlyTimes: ['evening'],
    title: '夕暮れの公園でひとり泣いている小さな子ども',
    sceneDesc:
      '夕焼けでだんだん暗くなってきた公園に、小さな子どもがひとりぼっちでランドセルを背負ったまま泣いています。「おうちがわからない…」と困っている様子です。',
    correctNumber: '110',
    numberHint:
      '迷子になって保護が必要な子どもを見つけたときは、警察の「110番」に相談・通報しよう！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '夕方の公園で小さな子どもが迷子になって泣いている', required: true },
      { id: 'r2', label: '街の南側にある公園のベンチ付近', required: true },
      { id: 'r3', label: 'けがはないが、ひとりで家がわからず困っている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '公園のすべり台の色を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '近くの大人と一緒に明るい場所で付き添い、警察官が来るまで安心させて待つ',
        verdict: 'safe',
        feedback: '大正解！夕方はすぐに暗くなるから、大人と一緒に安全な場所で警察を待とうね。',
      },
      {
        id: 'a2',
        label: '子どもだけで家を探してあげようと、暗い裏道へ歩いて行く',
        verdict: 'danger',
        feedback: 'きけん！夕方から夜にかけて子どもだけで歩き回ると、さらに迷ったり危険に遭うよ。',
      },
      {
        id: 'a3',
        label: '「そのうちお迎えが来るよ」と言ってそのまま帰ってしまう',
        verdict: 'danger',
        feedback: 'きけん！暗くなる公園に小さな子どもをひとりで残してはいけないよ。',
      },
    ],
    explanation:
      '夕方はあっという間に暗くなります。迷子の子どもを見つけたらひとりにせず、近くの大人と一緒に安全な場所で警察に引き継ぎましょう。',
  },
  {
    id: 'wt_evening_elderly',
    category: 'comprehensive',
    difficulty: '標準',
    locationId: 'shopping',
    locationName: '商店街',
    visualType: 'wandering_elderly',
    onlyTimes: ['evening'],
    title: '夕暮れの商店街で帰り道がわからなくなったお年寄り',
    sceneDesc:
      '夕方で薄暗くなってきた商店街のはしで、お年寄りが「あれ、家はどっちだったかな…」と何度も同じ道を往復して不安そうに立ち止まっています。',
    correctNumber: '110',
    numberHint:
      '道に迷って保護が必要なお年寄りを見つけたときは、警察の「110番」に連絡しよう！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '帰り道がわからず困っているお年寄りがいる', required: true },
      { id: 'r2', label: '商店街の入り口付近', required: true },
      { id: 'r3', label: 'けがはなさそうだが、夕方で暗くなり不安そうにしている', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '商店街の特売セールの値段を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'お店の人に声をかけて一緒に明るい店先で休んでもらい、警察の到着を待つ',
        verdict: 'safe',
        feedback: 'すばらしい対応！大人やお店の人と協力して、安全で明るい場所で待てば安心だね。',
      },
      {
        id: 'a2',
        label: '暗くなり始めた車道のそばをひとりで案内して歩く',
        verdict: 'danger',
        feedback: 'きけん！夕方は車から歩行者が見えにくく、事故の危険が高まるよ。',
      },
      {
        id: 'a3',
        label: '少し様子を見てそのまま通りすぎる',
        verdict: 'danger',
        feedback: 'きけん！夜になるとさらに危険が増えるので、早めに大人や警察に知らせよう。',
      },
    ],
    explanation:
      '夕暮れ時に道に迷っているお年寄りを見かけたら、お店の人など近くの大人と一緒に声をかけ、安全に保護できるよう警察へ連絡しましょう。',
  },
  {
    id: 'wt_morning_school_cross',
    category: 'traffic',
    difficulty: '基本',
    locationId: 'intersection',
    locationName: '交差点',
    visualType: 'reckless_car',
    onlyTimes: ['morning'],
    title: '朝の通学路で信号無視の車が暴走している！',
    sceneDesc:
      '朝の通学時間帯に、赤信号を無視してスピードを出した車が交差点へ突っ込み、横断歩道の近くで急ブレーキをかけながらジグザグ走っています！',
    correctNumber: '110',
    numberHint:
      '信号無視や危険な暴走車を見つけたときは、すぐ警察の「110番」だよ！',
    dispatchUnit: 'police',
    reportOptions: [
      { id: 'r1', label: '信号無視をして危険な運転をしている車がある', required: true },
      { id: 'r2', label: '街の中央の交差点（通学路）', required: true },
      { id: 'r3', label: '車の色や向かった方向、まだけが人はいないこと', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '今日の給食のメニューを伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: '横断歩道から下がってガードレールの内側に入り、周りの人にも「危ない！」と知らせる',
        verdict: 'safe',
        feedback: '大正解！まずは車から離れた安全な場所へ下がり、警察にすぐ通報しよう！',
      },
      {
        id: 'a2',
        label: '車のナンバーを読むため、車道へ近づいて追いかける',
        verdict: 'danger',
        feedback: 'きけん！暴走車に近づくと巻き込まれて大けがをするよ。',
      },
      {
        id: 'a3',
        label: '青信号だからと気にせずそのまま横断歩道を渡る',
        verdict: 'danger',
        feedback: 'きけん！青信号でも危険な車が来ているときは止まって安全を確かめよう。',
      },
    ],
    explanation:
      '朝の通学時間は急ぐ車も多くなります。青信号でも左右をよく確認し、危険な車を見たらすぐ安全な場所へ避難して110番しましょう。',
  },
  {
    id: 'wt_morning_collapse',
    category: 'medical',
    difficulty: '基本',
    locationId: 'park',
    locationName: '公園',
    visualType: 'collapsed_person',
    onlyTimes: ['morning'],
    title: '朝の公園でジョギング中の人が急に倒れた！',
    sceneDesc:
      '朝の公園の遊歩道で、ジョギングをしていた人が急に胸を押さえてうずくまり、そのまま地面に倒れてしまいました！呼びかけても返事がありません。',
    correctNumber: '119',
    numberHint:
      '急に倒れて反応がない急病人を見たら、すぐ救急車の「119番」だよ！',
    dispatchUnit: 'ambulance',
    reportOptions: [
      { id: 'r1', label: 'ジョギング中の人が急に倒れて意識がない', required: true },
      { id: 'r2', label: '街の南側にある公園の遊歩道', required: true },
      { id: 'r3', label: '呼びかけても返事がない状態', required: true },
      { id: 'r4', label: '自分の名前と連絡先を伝える', required: true },
      { id: 'r5', label: '公園に咲いている花の名前を伝える', required: false },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'すぐ大声で周りの大人を呼び、AEDや救急車の誘導を手伝う',
        verdict: 'safe',
        feedback: '大正解！1分1秒が大切なので、大人を呼んで119番とAEDの手配をしよう！',
      },
      {
        id: 'a2',
        label: '疲れているだけと思い、水を飲ませようとする',
        verdict: 'danger',
        feedback: 'きけん！意識がない人に水を飲ませるとのどにつまって大変危険だよ。',
      },
      {
        id: 'a3',
        label: 'ベンチまでひとりで引きずって運ぼうとする',
        verdict: 'danger',
        feedback: 'きけん！倒れた人を無理に動かさず、すぐ大人と救急車を呼ぼう。',
      },
    ],
    explanation:
      '急に倒れて反応がないときは命にかかわる緊急事態です。すぐに119番し、大声で大人を呼んでAEDや応急手当につなげましょう。',
  },
];
