/* ============================================================
   万象天账 · 公门表（十六署）
   天不设衙门——天只年结。中界的分寸，是一座座衙门替天看着的。
   city = 所在之京（null 者座无京：天账庭在装订线上，墨序司在雾中）；
   ref  = 本署有卷者，卷号以、相隔，点之回卷。
   新增：往 WXORGANS 数组末尾加 { n, city, seat, role, head, law, ref }。
   ============================================================ */
'use strict';

var WXORGANS = [
  { n: '天账庭', city: null, seat: '中界 · 装订线上', role: '名与年结；收未决之行', head: '庭不设长——年结之夜，天自来坐', law: '存疑之行不拿来冲销；余账照结，庭不判清白。', ref: '卷叁拾叁、卷玖拾叁、卷壹佰' , image: 'assets/organs/heaven-ledger-court.webp', imageAlt: '中界装订线上，万卷白页拱成一座空殿，尽头一席空案、一架衡——庭不设长，年结之夜天自己来坐。', imageCaption: '天账庭 · 空案空衡，年结之夜自来一位谁都认' },
  { n: '墨序司', city: null, seat: '雾中 · 不可至', role: '烧掉的', head: '照灯人——不问来处', law: '字自己会亮，司里不点灯。', ref: '卷伍拾肆', image: 'assets/organs/ink-order-office.webp', imageAlt: '雾海纸页间一座半隐的灯阁，空架、未点的灯与敞开的门廊都没有字迹。', imageCaption: '墨序司 · 司里不点灯，字自己会亮。' },
  { n: '司录处', city: '闻京', seat: '闻京 · 抄本楼', role: '抄传、回执、同名覆籍与留格收牒', head: '司录', law: '同名先分栏；争账只收具体一行，付申者一联，原记不涂，原录者不得独核。', ref: '卷捌拾、卷壹佰' , image: 'assets/organs/registry-office.webp', imageAlt: '闻京抄本楼下写房，两张长桌面对而立、各有空白簿页与收牒槽，高挂成串的回执空隙——两席分核，始终不对写。', imageCaption: '司录处 · 两席分核，原录者不得独核' },
  { n: '鉴真司', city: '晏京', seat: '晏京 · 衡人楼', role: '真伪与五问', head: '楼中无主——秤面即判词', law: '落账先上秤：贷方何在？', ref: '卷伍拾、卷陆拾柒', image: 'assets/organs/verification-balance-hall.webp', imageAlt: '衡人楼内空着的铜衡居中，两张分开的核验桌各自留有空白簿页。', imageCaption: '鉴真司 · 两席分核，不以秤替人判词。' },
  { n: '悬日楼', city: '昭京', seat: '昭京', role: '时辰', head: '报时人——岁选一任，不世袭', law: '慢一息，先复核；轮值自愿，时差不转记于人。', ref: '卷叁拾伍、卷玖拾肆' , image: 'assets/organs/sun-hanging-hall.webp', imageAlt: '昭京之巅临云而立的悬日楼，檐口并悬日盘与空框，云海之上金光破曙——太阳一年挂一日，空框候百年不缺。', imageCaption: '悬日楼 · 日盘是住的人，空框是位' },
  { n: '霜棱阁', city: '白京', seat: '白京', role: '昼', head: '雪厚生', law: '昼皆有账，夜皆有凭。', ref: '卷伍拾伍' , image: 'assets/organs/frost-edge-pavilion.webp', imageAlt: '白京大雪深夜霜棱阁檐下只剩门缝一线炉火，风雪里一张封固的白纸贴在槛外——昼皆有账，冻封不解。', imageCaption: '霜棱阁 · 雪厚生的昼，还在封冻里' },
  { n: '推步台', city: '玄京', seat: '玄京', role: '天信与岁名', head: '观星者——记星不记人', law: '说破天机者，缴泄账税。', ref: '卷贰拾柒、卷伍拾陆、卷玖拾壹' , image: 'assets/organs/star-step-terrace.webp', imageAlt: '玄京推步台之巅，浑天铜仪旁孤灯不熄，一把空椅候而不坐——星有信，守台的是人，目光留给星。', imageCaption: '推步台 · 灯不灭——人和天互相看着的那盏' },
  { n: '冥京票库', city: '冥京', seat: '冥京 · 地下九层', role: '票根与忘', head: '票吏——四十年一任', law: '退钱的时候，名字退不了。', ref: '卷捌拾柒、卷玖拾贰' , image: 'assets/organs/nether-ticket-vault.webp', imageAlt: '冥京雨巷尽头，圆门后九层台阶沉入黑暗，铜牌吊铃悬于空灯笼架——最底层一格留空，给下一位「忘」。', imageCaption: '冥京票库 · 钱可退，名字退不了' },
  { n: '界桩堂', city: '野京', seat: '野京', role: '一百零八桩', head: '堂不设主事——桩自己站着', law: '桩内是账，桩外是雾。', ref: '卷柒拾' , image: 'assets/organs/hundred-stakes-hall.webp', imageAlt: '野京界桩堂前，一百零八根界桩延向白雾，红布结结在桩上，堂空而门开，门口长凳无主——桩自己站着。', imageCaption: '界桩堂 · 桩内是账，桩外是雾' },
  { n: '平流坊', city: '澜京', seat: '澜京', role: '江上债', head: '坊主', law: '江上的账，不收利，只认桨。', ref: '卷陆拾壹' , image: 'assets/organs/flat-current-quay.webp', imageAlt: '澜江雨夜，平流坊埠头小站灯下，舷外依一桨相靠，铜尺斜立——江上的账，不收利，只认桨。', imageCaption: '平流坊 · 江上的账，不收利，只认桨' },
  { n: '常乐坊', city: '昭京', seat: '昭京', role: '戏与账戏', head: '不设坊主——对台自裁', law: '台上可以绕圈子，账上不行。', ref: '卷伍拾柒', image: 'assets/organs/joyful-stage-office.webp', imageAlt: '昭京木台上空着圆心，侧席置着鼓与戏面，边缘灯火未照成围观审判。', imageCaption: '常乐坊 · 台上绕圈，账上仍须落口。' },
  { n: '钱炉', city: '昭京', seat: '昭京', role: '早钱', head: '炉头', law: '过午的钱回炉。', ref: '卷陆拾肆', image: 'assets/organs/coin-furnace-workshop.webp', imageAlt: '日暮钱炉旁，匠人只铸一小批无字铜钱，旁边是回收铜料的冷却架。', imageCaption: '钱炉 · 过午的钱回炉，铜料另记去处。' },
  { n: '灶', city: null, seat: '家家户户', role: '香火与糖瓜', head: '三十年了，顶班的还是一页白纸', law: '案角永远空一小块——给没来供灶的人家留着。', ref: '卷伍拾捌', image: 'assets/organs/kitchen-hearth-office.webp', imageAlt: '家人围着灶火备餐，桌边放着一本合起的簿子，日常烟火并未变成公门仪式。', imageCaption: '灶 · 留白仍在家中，烟火不作公门凭证。' },
  /* —— v1.52.0 公门补三署 —— */
  { n: '平流坊账房', city: '澜京', seat: '澜京 · 平流坊', role: '坊账与旧行', head: '戚措娘——做了二十六年，旧账一行没销', law: '销了是替人认债，不销是替坊里留一句。', ref: '卷壹佰零叁' , image: 'assets/organs/flat-current-ledger-room.webp', imageAlt: '澜京平流坊账房灯下，老账房与小录事各坐一案，面对同一部老账平分读写，坊货成排于后——销一行不认一债，留着。', imageCaption: '平流坊账房 · 留着，便是留一句还没问出口的话' },
  { n: '街口更棚', city: '钟京', seat: '钟京 · 街口', role: '报更不报人', head: '三千——敲了三十年梆，不记谁家灯亮', law: '只报更次，不报人家；问人家事的财物入公用水桶。', ref: '卷壹佰零伍' , image: 'assets/organs/night-watch-shed.webp', imageAlt: '钟京街口更棚，空椅挂草鞋、半桶雨水、公用水桶与两块散银相伴，檐下木牌记更次——只报更次，不报人家。', imageCaption: '街口更棚 · 报时与报人只隔一层纸' },
  { n: '捞账船', city: null, seat: '废账海 · 不定所', role: '捞获纸页并晾验', head: '燕不收——捞上来先晾一夜', law: '未经晾验而读者，其读法不算数；空白之页题「未定有无」。', ref: '卷壹佰零陆' , image: 'assets/organs/salvaging-barge.webp', imageAlt: '废账海退潮，捞账船满载失传之纸晾于船板，燕不收举竿挑起一页，细看水痕——空白处题「未定有无」。', imageCaption: '捞账船 · 未经晾验而读者，其读法不算数' }

];
