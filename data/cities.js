/* ============================================================
   万象天账 · 十三京
   摊开的账册：阴页六京（左）、阳页六京（右）、无字京（脊）
   pos = [x, y]，SVG viewBox 1000 x 760 内的坐标。
   ============================================================ */
'use strict';

var WX_CITY_NUM = ['一','二','三','四','五','六','七','八','九','十','十一','十二','十三'];

var WXCITIES = [
  { id: 'zhao', nu: 1, name: '昭京', page: '左页 · 首', pos: [150, 150], tag: '历法·书院', goods3: '定墨 / 昭纸 / 日表',
    tower: '悬日楼', motto: '日月经行，最先照临。',
    scene: 'assets/cities/zhao.webp', sceneAlt: '昭京晨光穿过悬日楼的铜晷，书院屋脊与层叠山雾一同铺开。', sceneCaption: '晨光照过悬日楼铜晷，书院屋顶隐入层叠山雾。',
    text: '左页首京，书院林立，掌历法、司晨昏。悬日楼顶置铜晷与大钟：晷影校时，钟声报时，昼夜相继。此京人最重「时效」：许人之期，刻不容缓；过时不至，视同赖账。城西常乐坊，账戏三回一轮；城东钱炉，日出铸钱日落熔——两桩热闹，都是账的热闹。',
    goods: ['定墨', '昭纸', '日表'],
    hook: '悬日楼的大钟每日慢一息，报时人遍布全城，却无人擅自拨针。校时簿只分栏记下慢差、复核与目击；原因仍待核。后来钟针一度回正，城人仍愿守钟，但时差只记在钟上。' },
  { id: 'yan', nu: 2, name: '晏京', page: '左页 · 粮', pos: [350, 150], tag: '粮仓·秤法', goods3: '仓帖 / 五色黍 / 秤砣酒',
    tower: '丰仓秤', motto: '河清海晏，丰俭有账。',
    scene: 'assets/cities/yan.webp', sceneAlt: '晏京的丰仓秤塔俯看河渠、粮仓与运粮舟，雨后远仓像金色稻穗。', sceneCaption: '丰仓秤塔俯视粮仓、河渠与粮舟，远处稻垛映着雨后金光。',
    text: '粮仓重镇。丰仓秤不称谷，称「账」：一城之丰，必与某处之歉相符。故晏人庆丰年如临大敌，宴席上第一杯敬的不是天，是「那头的无名者」。城西有图房，专画鱼鳞册——田动，册先动；晏京之算三样当家：丰仓秤、衡人楼五问榜、图房岁丈。汛报另记所见刻与抵达刻，不能把迟到误作迟涨。',
    goods: ['仓帖', '五色黍', '秤砣酒'],
    hook: '新秤砣运到城外，过金沟桥时桥塌了。打捞三日，独缺秤砣。晏人说：不是丢了，是那头今年太饿。' },
  { id: 'chi', nu: 3, name: '赤京', page: '左页 · 冶', pos: [150, 300], tag: '冶铸·名刃', goods3: '赤金 / 掌中炉 / 记名铁',
    tower: '淬火簿', motto: '一刃一账，落名方出。',
    scene: 'assets/cities/chi.webp', sceneAlt: '赤京黑石炉坊之间，红金色淬火水道绕向高塔，远山升起薄烟。', sceneCaption: '黑石炉坊间赤金熔流绕行，淬火高塔立在远山薄烟前。',
    text: '冶铸之都。兵刃出炉，须在淬火簿上落名入账；无名之刃，不许出城。簿既记刃，亦记刃之因果——杀过谁的剑，剑穗上会多一道纶。',
    goods: ['赤金', '掌中炉', '记名铁'],
    hook: '簿上有七柄无名刃。器成而名空，从未出库，也从未被查。守簿老人只说：它们在等害它们的人把名字签了。' },
  { id: 'xuan', nu: 4, name: '玄京', page: '左页 · 术', pos: [350, 300], tag: '术数·推步', goods3: '星盘 / 时芝 / 推背帖',
    tower: '推步台', motto: '算得尽天，算不尽账。',
    scene: 'assets/cities/xuan.webp', sceneAlt: '玄京观星台与铜制浑仪立于高山脊线，暮色初落，星点渐明。', sceneCaption: '铜制浑仪守在山脊观星台上，暮色和初现的星点铺满天际。',
    text: '术数之城，观星推步。此京最忌「泄账」：预言也在账上，说破的命数须缴重税，谓之泄账税。故城中最贵的不是仙机，是沉默。台顶一灯不熄——给人看，也给天看。',
    goods: ['星盘', '时芝', '推背帖'],
    hook: '去年推步台算出一行无人能读的分录，只见末句：「明年今日，账平。」城中年迈的术士开始烧旧籍。没有一个人承认是自己写的。' },
  { id: 'lan', nu: 5, name: '澜京', page: '左页 · 水', pos: [150, 450], tag: '漕运·票号', goods3: '水引 / 澜帖 / 江心砚',
    tower: '平流坊', motto: '水引千帆，利平万流。',
    scene: 'assets/cities/lan.webp', sceneAlt: '澜京石桥、泊船与水尺立在宽阔江港之间，雨雾把远处帆影收拢。', sceneCaption: '水尺与泊船沿石桥港口排开，雨雾深处只剩帆影。',
    text: '水陆通衢，票号总汇。时辰与钱财在此流转最快，码头昼夜不歇。平流坊柜上贴着祖训：「宁平一江水，不平一行假账。」水尺越刻，先报见水之时；船票记哪队承递，绝不把「送到」写成「查实」。',
    goods: ['水引', '澜帖', '江心砚'],
    hook: '坊中修地窖，挖出一条活着的账页——它认得字，会自己改账。坊主当夜把它锁进铁柜。次日柜底多了一行新字：「你的馆子，也在我账上。」' },
  { id: 'zhong', nu: 6, name: '钟京', page: '左页 · 律', pos: [350, 450], tag: '音律·声税', goods3: '律钟 / 心鼓 / 听雨伞',
    tower: '十二律楼', motto: '声以入账，弦以抵税。',
    scene: 'assets/cities/zhong.webp', sceneAlt: '钟京十二律楼层层悬钟，瓦檐雨池映出一圈圈细密涟漪。', sceneCaption: '十二律楼的铜钟层层悬列，檐下雨池映出细密水纹。',
    text: '音律之城。钟声、歌声、雨声皆可抵税——只要合律。城中日夜有律，乐户受俸。人说在此城，连讨债都要先起个调。',
    goods: ['律钟', '心鼓', '听雨伞'],
    hook: '每年除夜，街口会响起一声不属于任何乐谱的钟——十二律楼里无钟，楼上只是听见；敲钟的人名不可考。听见的人，次日会忘掉一件最想忘的事。于是年年有人守到天明，就为「忘一件事」，却总在钟响前一刻立起誓来。' },
  { id: 'shu', nu: 7, name: '枢京', page: '右页 · 枢', pos: [650, 150], tag: '公议·律令', goods3: '官牒 / 乌纱玉 / 鸽符',
    tower: '中枢大账房', motto: '律令所出，天下分录归此。',
    scene: 'assets/cities/shu.webp', sceneAlt: '枢京官署与高层大账房由数条长路汇向中央院落，晨雾中朱门如印。', sceneCaption: '道路与廊桥汇向中央大账房，层层官署在晨雾里展开。',
    text: '中界之枢，十三京公议所在。乌纱如林，官牒如山。大账房十三层，楼道里的更鼓声从不断。守更人说：那不是鼓，是账页自己翻页。',
    goods: ['官牒', '乌纱玉', '鸽符'],
    hook: '大账房第十三层从不点灯，从无账目往来之记，杂役却日日送饭到门前；每月初一，闻人衡另亲自端一碗豆腐上去（卷贰拾贰）。清点饭箸的杂役总说多出一双——那「人」吃得不多，只动豆腐。' },
  { id: 'xiu', nu: 8, name: '岫京', page: '右页 · 山', pos: [850, 150], tag: '灵药·隐修', goods3: '云岫茶 / 山须 / 时芝',
    tower: '藏针栈', motto: '山中一息，山外一日。',
    scene: 'assets/cities/xiu.webp', sceneAlt: '岫京山阶穿过药圃与云海，一侧新绿一侧薄霜，山顶茶亭独立。', sceneCaption: '盘山石阶通向云间茶亭，药圃与山脊霜线隔出两重季候。',
    text: '群山之城，灵药与隐修之地。此地时间流速异于他处：怒者入山，再出已皓首；倦者入山，一梦而花期过。藏针栈守的是「定界之针」，针斜一分，山外就要乱一日。',
    goods: ['云岫茶', '山须', '时芝'],
    hook: '定界之针已斜了三年，斜而不断。守栈人照旧扫阶、烹茶，对前来报信的弟子只说：「针斜了，天还没斜。」' },
  { id: 'bai', nu: 9, name: '白京', page: '右页 · 雪', pos: [650, 300], tag: '极北·昼贷', goods3: '昼矾 / 白狐火 / 雪筹',
    tower: '霜棱阁', motto: '半年昼，半年夜，昼皆借来。',
    scene: 'assets/cities/bai.webp', sceneAlt: '白京霜棱阁在雪城高处收取日光，暖金光线穿过晶棱落入库室。', sceneCaption: '霜棱阁的晶棱把微暖日光折入雪城库室，远空泛起极光。',
    text: '极北之城。夏半年攒下的日照入账，兑付冬半年。北风起时，霜棱阁点灯盘账：今年攒了几昼，便供几夜。年年恰好，分毫不差——恰得令人心寒。',
    goods: ['昼矾', '白狐火', '雪筹'],
    hook: '今年冬半年比往年多出整整一月。那多出来的一昼，起初没有贷方——后来有人来认领，认领的人没有名字；直到那本无名簿自己长出了字，阁里才把多出的月记成「实在」。无人认领的贷方，稽查见得多了；自己长主的，谁也不知道该怎么查。' },
  { id: 'ming', nu: 10, name: '冥京', page: '右页 · 终', pos: [850, 300], tag: '司终·注销', goods3: '归票 / 净灰 / 桐伞',
    tower: '息壤坊', motto: '生者记，亡者销。',
    scene: 'assets/cities/ming.webp', sceneAlt: '冥京石阶一层层下沉，息壤坊与无字票库隔着灰河相望，灯火安静。', sceneCaption: '石阶沉向息壤坊与地下票库，灰河只映着沿岸几盏安静灯火。',
    text: '司终之城。寿尽之人、损毁之物，皆运此注销归账。城中无喜乐，亦无哀恸，只有一笔一笔划去的名字，写得端方。城南有票库，九层皆向下：来认领票的，票不认名——退钱的时候，名字不退。',
    goods: ['归票', '净灰', '桐伞'],
    hook: '一具无主灵柩在城外道旁停了七年，棺上无籍，坊中无账。守路老人每年给它上一炷香。有人问为何，答：「总得有人替它记着。」' },
  { id: 'wen', nu: 11, name: '闻京', page: '右页 · 书', pos: [650, 450], tag: '史馆·异闻', goods3: '墨帖 / 异闻录 / 防潮香',
    tower: '抄本楼', motto: '抄错一字，便生一事。',
    scene: 'assets/cities/wen.webp', sceneAlt: '雨后闻京的抄本楼与覆瓦街巷层层铺展，楼中无字纸屏映着暖灯。', sceneCaption: '抄本楼高踞覆瓦街巷，雨水照见满城无字纸屏。', sceneWidth: 1672, sceneHeight: 941,
    text: '档案史馆之城，天下事皆在此入录。抄本楼的行规：错抄之字，不许改回——改了，便有两本账。故闻京人常说，城中故事比世上故事多几倍，都是抄错的。楼上账图悬红线：卷玖拾柒时小录事牵出十六条，此后续牵三签（听火、捞字、更梆），今十九线；线头仍不系——风大的夜里，线有声。',
    goods: ['墨帖', '异闻录', '防潮香'],
    hook: '最新一卷《异闻录》比旧卷多出三千字，所记之事尚未发生。司录大人彻夜比对，天一亮，把卷子原样锁回柜中，只说：「许是抄得太快，抄到了前头。」' },
  { id: 'ye', nu: 12, name: '野京', page: '右页 · 边', pos: [850, 450], tag: '边地·界桩', goods3: '界桩石 / 烟火账 / 走桩绳',
    tower: '界桩堂', motto: '桩内是账，桩外是雾。',
    scene: 'assets/cities/ye.webp', sceneAlt: '野京边墙与一列界桩沿荒原伸向浓雾，烽火台守着仍可辨认的疆线。', sceneCaption: '界桩沿边墙逐根伸入荒原，隐入浓雾。', sceneWidth: 1672, sceneHeight: 941,
    text: '边地之京，拓荒流人与镖客的天下。界桩圈地，桩内有账可依，桩外灰雾弥漫。野人敬桩如神：桩往里挪三步，他们就让出三步——账在缩，人退。',
    goods: ['界桩石', '烟火账', '走桩绳'],
    hook: '北三七里那根界桩，上个月自己往里挪了三步，桩面多出一个红勾——「查讫」的勾。界桩堂查遍文簿：那根桩本该在去年年结时注销。它没销，倒像人一样，站了回来。' },
  { id: 'wuzi', nu: 13, name: '无字京', page: '两页之间 · 方位存疑', pos: [500, 640], blank: true, tag: '冲销中', goods3: '残字罐 / 未定纸',
    tower: '无名之塔', motto: '有借无贷，正在冲销。',
    scene: 'assets/cities/wuzi.webp', sceneAlt: '无字京若隐若现的城影浮在摊开的空白账页之间，金色装订线穿过雾中，不标道路与方位。', sceneCaption: '城影浮于空白页脊之间，金线从雾中穿过。', sceneWidth: 1672, sceneHeight: 941,
    text: '第十三京。账页上有其位置，一切记载却都是空白。史家落笔「其京曰——」，墨干字消。每逢年结前夜，空中会浮起一行字，人人皆「认得」，醒来却无一人记得。护城河名墨池：水恒淡灰——没人认领的字、没人记起的名，都沉在池底。',
    goods: ['残字罐', '未定纸'],
    hook: '偶有自金沟里走上来的人，浑身湿透，说不出自己的来历。闻京司录处给他们一碗汤，听他们开口的第一句话。十有八九是同一句：账要平，别记我。' }
];

var WXMAP = {
  subtitle: '中界 · 世界账图',
  left: '阴页', right: '阳页',
  spine: '金沟 · 装订线',
  spineNote: '两页之间的装订线，宽百丈，水色如熔金。传言沟底有路，直通灰廊。',
  /* 计里画方：图上每方五十度，折地二十里（一里 = 二点五度）。
     十二京算位皆为五十度之倍数，故京正落格点，格线才可当真拿去量。
     无字京 pos y=640 故意偏出格点四十度 —— 这是「方位存疑」的实状，
     点开其卷宗即有画方核验之语；勿当疏漏改圆。
     各 roads[].li 由该道弧长换算取整而来，改 pos 或 r 后须重算，勿手填。 */
  grid: { cell: 50, li: 20, note: '每方折地二十里' },
  bridges: [150, 300, 450],
  landmarks: [
    { x: 500, y: 236, t: '金沟三桥', s: '三桥连阴阳 · 民概不得渡', id: 'golden-gutter-bridges', image: 'assets/map-scenes/bridge-middle.webp', imageAlt: '金沟三桥之一横跨两页之间的金色水脉，雾中可见桥身与远处页城。', imageCaption: '金沟三桥 · 三处渡口各有独立桥簿。', note: '三桥连阴阳，通行须凭渡牒；桥影只作意象，不补造桥上行程。' },
    { x: 250, y: 520, dy: 30, t: '澜江', s: '一江分六京 · 帆影即账影', id: 'lan-river', image: 'assets/map-scenes/stake-riverbank.webp', imageAlt: '澜江水尺立在涨水的堤岸，旧界桩与泊船在雨线后隐约可见。', imageCaption: '澜江 · 先记水位，再记时刻。', note: '江水、报汛与抵达分开留记；此处图景不表示洪水已至。' },
    { x: 752, y: 540, dy: 44, t: '北屏山', s: '山脉入雾处 · 即界桩之外', id: 'north-screen-range', image: 'assets/map-scenes/route-mountain.webp', imageAlt: '北屏山云壁间的石道蜿蜒至雾外，山口界石只标出已核实的一段。', imageCaption: '北屏山 · 山脉入雾处。', note: '山外方位留白；此图不把雾外绘成已知疆界。' }
  ],
  roads: [
    { a: 'zhao', b: 'yan', kind: '道', road: '历仓道', r: 0, li: 80, note: '昭京定历，晏京凭历以征', scene: 'assets/map-scenes/route-harvest.webp', sceneAlt: '昭京的历法路标穿过层叠稻田，粮车沿着堤道驶向晏京仓廪。', sceneCaption: '历仓道 · 先定节候，再核收成。' },
    { a: 'zhao', b: 'chi', kind: '道', road: '墨铁道', r: 0, li: 60, note: '昭纸须砑，赤京为制印版', scene: 'assets/map-scenes/route-forge.webp', sceneAlt: '黑石道路由昭京纸作坊通向赤京炉场，远处山脊上烟火与铜色观星台相望。', sceneCaption: '墨铁道 · 纸纹与铁脉在此相接。' },
    { a: 'zhao', b: 'xuan', kind: '道', road: '历术道', r: 0, li: 100, note: '观星须先授时', scene: 'assets/map-scenes/route-calendar-art.webp', sceneAlt: '暮色里石道自梯田间上行，路旁日表座与望桩皆素面无字，山脊观星台一点灯先亮起，初星已现于天。', sceneCaption: '历术道 · 观星须先授时；道上的表不刻字，只认影。' },
    { a: 'yan', b: 'xuan', kind: '道', road: '秤算道', r: 0, li: 60, note: '晏京的秤，末了要交玄京去算', scene: 'assets/map-scenes/route-scale-road.webp', sceneAlt: '金色梯田间的石道通向远山城楼，路旁立着双盘衡器与未刻字的里牌。', sceneCaption: '秤算道 · 丰歉并记，差数留给复核。' },
    { a: 'chi', b: 'xuan', kind: '道', road: '炉历道', r: 0, li: 80, note: '赤京择日起炉，历出自推步台', scene: 'assets/map-scenes/route-calendar-forge.webp', sceneAlt: '封盖铁车从炉渠边驶向山脊推步台，棚下书吏分记起运时刻与到台时刻。', sceneCaption: '炉历道 · 起炉择日，去程与抵达各记一笔。' },
    { a: 'chi', b: 'lan', kind: '道', road: '铁漕道', r: 0, li: 60, note: '记名铁下水，须泊平流坊', scene: 'assets/map-scenes/route-river.webp', sceneAlt: '记名铁随漕船驶离赤京，澜京石埠与水尺在雨雾中显现。', sceneCaption: '铁漕道 · 铁入水路，票随船行。' },
    { a: 'lan', b: 'zhong', kind: '道', road: '律水道', r: 0, li: 80, note: '声价随船走', scene: 'assets/map-scenes/route-sound-water.webp', sceneAlt: '雨雾中一艘挂灯的漕船沿宽阔水道行进，船头悬一具铜铃，对岸泊船与水尺成列，钟京的钟楼在雾中微亮。', sceneCaption: '律水道 · 声价随船走；铃声过水，各记一笔。' },
    { a: 'shu', b: 'bai', kind: '道', road: '北册道', r: 0, li: 60, note: '极北分册，岁末亲缴中枢', scene: 'assets/map-scenes/route-north.webp', sceneAlt: '雪地驿路从中枢官署直达北方库城，途中每隔一程立有遮雪的空白路亭。', sceneCaption: '北册道 · 分册向北，回执仍须核验。' },
    { a: 'shu', b: 'xiu', kind: '道', road: '令隐道', r: 0, li: 80, note: '山中无历，律令不入岫京', scene: 'assets/map-scenes/route-hidden-pass.webp', sceneAlt: '山间石阶在层云中通向隐修茶亭，远方宫阙与近处山径各在云海一侧。', sceneCaption: '令隐道 · 山中无历，来往各守边界。' },
    { a: 'xiu', b: 'ming', kind: '道', road: '药终道', r: 0, li: 60, note: '食时芝者，注销须缓', scene: 'assets/map-scenes/route-herb-expiry.webp', sceneAlt: '采药山路穿过云海与药圃，下行至安静石门；路亭两块簿板分别记来与去。', sceneCaption: '药终道 · 留下或继续，各有自择；来去分记。' },
    { a: 'bai', b: 'ming', kind: '道', road: '雪终道', r: 0, li: 80, note: '白京借昼，实抵冥京', scene: 'assets/map-scenes/route-snow-ledger.webp', sceneAlt: '雪夜山脊上，载着封存账匣的小雪橇沿灯标走向雾中的石门，界桩外仍留白。', sceneCaption: '雪终道 · 借来的昼有去处，归票也有来路。' },
    { a: 'bai', b: 'wen', kind: '道', road: '昼闻道', r: 0, li: 60, note: '无人认领的贷方，归史馆立档', scene: 'assets/map-scenes/route-dayfile.webp', sceneAlt: '墨色雪原上，路旁木桩间系着一排无名白账笺随风翻动，一笺被灯影照亮，雪路蜿蜒通向雾中闻京的楼群影。', sceneCaption: '昼闻道 · 无人认领的贷方悬在路旁，候史馆立档。' },
    { a: 'wen', b: 'ye', kind: '道', road: '野史道', r: 0, li: 80, note: '边报入史馆，一字一赏', scene: 'assets/map-scenes/route-frontier-report.webp', sceneAlt: '边地土路自闻京城楼通向野地，背负竹筒文管的驿卒先行，路旁望桩带铜签，末桩之外灰雾与拓荒栅栏隐约。', sceneCaption: '野史道 · 边报入史馆，一字一赏；路有尽而报无终。' },
    { a: 'ming', b: 'ye', kind: '道', road: '票边道', r: 0, li: 60, note: '无籍者出边，凭归票', scene: 'assets/map-scenes/route-return-ticket.webp', sceneAlt: '灰雾边路沿界桩延伸，旅人持折叠归票，亭吏将票据核验与身份核验分开办理。', sceneCaption: '票边道 · 票说去处，不替人认名。' },
    { a: 'yan', b: 'shu', kind: '桥', road: '上桥', r: 0, li: 120, note: '仓帖赴枢京请印 · 民概不得渡', scene: 'assets/map-scenes/bridge-upper.webp', sceneAlt: '上桥的白石拱跨过金沟，桥心能望见两页账册各自延伸的山脊。', sceneCaption: '上桥 · 仓帖赴枢，请印须凭牒。' },
    { a: 'xuan', b: 'bai', kind: '桥', road: '中桥', r: 0, li: 120, note: '算学与昼贷互通 · 官凭方许渡', scene: 'assets/map-scenes/bridge-middle.webp', sceneAlt: '中桥横在金沟最窄处，铜链与灯笼在雨雾间勾出通行的边界。', sceneCaption: '中桥 · 官凭方渡，桥不替凭据作真。' },
    { a: 'zhong', b: 'wen', kind: '桥', road: '下桥', r: 0, li: 120, note: '声教与实录 · 许渡不许留', scene: 'assets/map-scenes/bridge-lower.webp', sceneAlt: '下桥贴着金色水脉落在两页街巷之间，桥下泊着等待回执的小舟。', sceneCaption: '下桥 · 许渡不许留，交接另记一笔。' },
    { a: 'yan', b: 'wuzi', kind: '脊', road: '脊道西', r: -40, li: 210, note: '晏京秤砣坠沟处', scene: 'assets/places/golden-gutter-binding-line.webp', sceneAlt: '金沟装订线在西侧收窄，纸页峭壁下的金色水脉绕过一列旧界桩。', sceneCaption: '脊道西 · 秤砣坠沟之处，位置仅据图上计里。' },
    { a: 'bai', b: 'wuzi', kind: '脊', road: '脊道东', r: 0, li: 150, note: '无人认领之贷，终归无字', scene: 'assets/places/golden-gutter-binding-line.webp', sceneAlt: '金沟东侧的薄雾将无字京方向遮去，水脉只留下可见的短短一段。', sceneCaption: '脊道东 · 无人认领的贷方，去向仍未定。' }
  ],
  extras: [
    { id: 'keng', name: '冲销坑', type: 'pit', pos: [215, 620], placeId: 'cancellation-pit' },
    { id: 'hai', name: '废账海', type: 'sea', pos: [785, 620], placeId: 'debtless-sea' },
    { id: 'lang', name: '灰廊', type: 'line', placeId: 'ash-corridor' }
  ],
  ghost: { id: 'court', name: '天账庭', pos: [500, 0], text: '存疑', placeId: 'heavenly-ledger-court' }
};
