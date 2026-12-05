/* ============================================================
   万象天账 · 货殖（三十八物）
   十二京之特产，每京三物，一物一句账；无字京两物自捞字而来，物性待核。
   新增：往 WXGOODS 数组末尾加 { n, city, d }。
   ============================================================ */
'use strict';

var WXGOODS = [
  { n: '定墨', city: '昭京', d: '书成三日，字不可改。写错的账，用它写，只能烧。', image: 'assets/goods/setting-ink-cake.webp', imageAlt: '案上一枚定墨与笔，摊开的账册旁一页错字向着小火苗——写下的，只能烧。' },
  { n: '昭纸', city: '昭京', d: '可存三百年不蠹。只忌一物：谎言。', image: 'assets/goods/three-century-paper.webp', imageAlt: '干燥库中三百年旧纸成捆，一张散页立着；纸不蠹不黄，只忌谎言一物。' },
  { n: '日表', city: '昭京', d: '悬日楼所出，背刻校时原线，误差不涂、复核留签。慢一息的旧表价比千金——贵在历年校录仍可复验，旧数从不因难解便涂改。', image: 'assets/goods/sun-dial-record.webp', imageAlt: '一具刻有校时刻线的黄铜日表立在案上，旁边是观测签与校准砝码。' },
  { n: '仓帖', city: '晏京', d: '丰仓交割之凭。一帖一仓，仓满帖红。图房另有一本脚本册，记的是脚走的路，不是尺量的路；修路先翻这一本。', image: 'assets/goods/granary-transfer-tag.webp', imageAlt: '一张空白仓帖以朱绳系在量粮铜斗旁，几粒黍米落在木仓案上。' },
  { n: '五色黍', city: '晏京', d: '五色入五账：青记借，红记贷，黄记欠，白记平，黑记愁。', image: 'assets/goods/five-grain-ledger.webp', imageAlt: '五堆极淡色的黍子排在五条账栏上：青记借、红记贷、黄记欠、白记平、黑记愁——黑堆最暗。' },
  { n: '秤砣酒', city: '晏京', d: '沉秤砣入酒方熟。饮者先问一句：「那头今年如何。」', image: 'assets/goods/weight-sunk-wine.webp', imageAlt: '酒坛开着，秤砣沉在坛底，酒面刚静；桌上一盏斟好的杯，对着对面空凳。' },
  { n: '赤金', city: '赤京', d: '炉火九转方成。购者不问价，只问出炉时淬火簿上写着谁的名字。', image: 'assets/goods/nine-turn-gold.webp', imageAlt: '刚出炉的金锭在炉光边冷着，旁边摊开的淬火簿名字一行还空着，笔搁在簿缘。' },
  { n: '掌中炉', city: '赤京', d: '托于掌心之炉，点得起夜，煅得动字。炉坊烧的是听火炭，烧起来声音干净，不混刀刃入水的那一声。', image: 'assets/goods/palm-furnace.webp', imageAlt: '暗处一具掌心大的小炉点着，几块听火炭在炉中烧得干净，不混刀刃入水的一声。' },
  { n: '记名铁', city: '赤京', d: '软如泥，冷如霜。落名之后，再难改一笔。', image: 'assets/goods/remembered-iron.webp', imageAlt: '一段未刻名字的深色记名铁置于陶盘，炉钳与冷却水盏映着微红火光。' },
  { n: '星盘', city: '玄京', d: '推步台上量天之物；盘转三百六十度，命运只差一度。', image: 'assets/goods/star-plate.webp', imageAlt: '一具由同心铜环构成的推步星盘立在观测台上，屋顶外可见夜空。' },
  { n: '时芝', city: '玄京', d: '与岫京同产。食者一日如十年，亦有反者。', image: 'assets/goods/time-lichen.webp', imageAlt: '两株时芝：一株发着淡光，食者一日如十年；另一株已暗枯——反者也是一账。' },
  { n: '推背帖', city: '玄京', d: '星图拓本。看破即泄，买者自担泄账税。', image: 'assets/goods/star-chart-rubbing.webp', imageAlt: '推背帖星图拓本摊开，一线星脉裂开，光从裂处泄出——看破即泄。' },
  { n: '水引', city: '澜京', d: '漕运路票。水引千帆，帆帆有账。', image: 'assets/goods/waterway-pass.webp', imageAlt: '封在半透明蜡套中的空白水引搁在船舷，背后是泊船与江面水光。' },
  { n: '澜帖', city: '澜京', d: '平流坊庄票，见票即付。防伪处压着一条会自己改账的活页。另有留行簿，每年抄一遍旧账，抄录不改原字，原簿所无之签名不补。', image: 'assets/goods/living-leaf-note.webp', imageAlt: '澜帖摊平，防伪的活页压在票上，叶上一行自己挪了位留下淡痕；旁是留行簿，抄录不改原字。' },
  { n: '江心砚', city: '澜京', d: '取江心石而琢。磨出的墨，写在水上不散，写在账上不认。', image: 'assets/goods/river-heart-inkstone.webp', imageAlt: '江心砚墨迹新磨；旁是水上一团墨持形不散，账页上墨珠滚着不认。' },
  { n: '律钟', city: '钟京', d: '声可入账，合律抵税。', image: 'assets/goods/twelve-tone-bell.webp', imageAlt: '一口掌中铜律钟置于浅水碗旁，水面泛起一圈圈涟漪。' },
  { n: '心鼓', city: '钟京', d: '一拍一息。军中拿它齐步，账房里拿它听谎。', image: 'assets/goods/heart-drum.webp', imageAlt: '案上一面小鼓，旁边摊开一帖册——一拍一息，账房拿它听谎。' },
  { n: '听雨伞', city: '钟京', d: '撑开接雨，雨落耳里成调；不合律的雨声，抵不了税。街口另有一只公用水桶，问人家事的财物都搁在桶下，归本片修沟之用，取者自记。', image: 'assets/goods/hear-rain-umbrella.webp', imageAlt: '雨中一柄纸伞斜撑，雨落成圈；伞旁一只公用水桶，搁下的物件都在桶下。' },
  { n: '官牒', city: '枢京', d: '公门通行之证。朱印一落，人便算「入册」。', image: 'assets/goods/official-dispatch-seal.webp', imageAlt: '空白官牒以朱绳束起，旁置无字朱印与整齐的公文匣。' },
  { n: '乌纱玉', city: '枢京', d: '嵌于冠上的冷玉。乌纱越黑，玉越凉——官做大了，心别跟着凉。', image: 'assets/goods/black-gauze-jade.webp', imageAlt: '一顶黑乌纱折叠冠，前嵌一枚冷玉，泛着微凉的光。' },
  { n: '鸽符', city: '枢京', d: '传书之符，一放千里。符到人不认，账房只认符。', image: 'assets/goods/pigeon-tally.webp', imageAlt: '角落一只鸽形符，一条极细路线从符引向天边——一放千里，不认人只认符。' },
  { n: '云岫茶', city: '岫京', d: '山上采，云里焙。一盏入喉，山中一息，山外一日。', image: 'assets/goods/cloud-ridge-tea.webp', imageAlt: '云亭木案上有一壶一盏山茶，茶烟从窗边升入云海，霜晶落在茶盘上。' },
  { n: '山须', city: '岫京', d: '附崖而生的细藤，可缚风，可系影。', image: 'assets/goods/mountain-tendril.webp', imageAlt: '崖壁上生着一株细藤，须蔓伸向虚空——可缚风，可系影。' },
  { n: '时芝', city: '岫京', d: '本京正产。守针人说：摘时芝如借时，摘一株，欠山一息。', image: 'assets/goods/borrowed-time-lichen.webp', imageAlt: '山脊上一株时芝发着淡光，旁一根守针人的针——摘一株，欠山一息。' },
  { n: '昼矾', city: '白京', d: '存昼入夜，燃之如昼。冬半年贵如灯油。', image: 'assets/goods/day-alum.webp', imageAlt: '一枚昼矾在霜玻璃灯罩里散出柔和暖光，雪窗外是冬日城景。' },
  { n: '白狐火', city: '白京', d: '白狐尾间之火，遇账自明；假账近之，火就暗。', image: 'assets/goods/white-fox-fire.webp', imageAlt: '黑暗中一点白狐火，火光绕成几缕尾形——遇账自明，假账近之火就暗。' },
  { n: '雪筹', city: '白京', d: '霜棱阁所发日数签筹。一签一昼，夜里当钱使。', image: 'assets/goods/snow-tally.webp', imageAlt: '一只杯子里立满日数签，一根抽出立在杯旁——一签一昼，夜里当钱使。' },
  { n: '归票', city: '冥京', d: '凭票出边归账。活人不许拿，白面拿不动。', image: 'assets/goods/return-ticket.webp', imageAlt: '一张无字折叠归票与渡河小牌并置在石埠，灯影消融于灰色水雾。' },
  { n: '净灰', city: '冥京', d: '注销之物烧剩的灰。新灰净，陈灰怨。湿件另摊在捞账船的晾纸板上：摊一夜，墨不再走了才读；板缝里夹的全是空白页。', image: 'assets/goods/pure-ash.webp', imageAlt: '一碟分作两半的灰：一半新灰净，一半陈灰怨；旁是晾纸竹板。' },
  { n: '桐伞', city: '冥京', d: '出殡开道之纸伞。伞下有影，影里走完最后一程。', image: 'assets/goods/funeral-paper-umbrella.webp', imageAlt: '暗路上一柄纸伞独立，影落在路上——伞下有影，影里走完最后一程。' },
  { n: '墨帖', city: '闻京', d: '史馆用墨。墨帖过处，字比事慢半拍。巷口人家挂的纸屏纸是空白的，写完揭下另存；也有替别家把空屏写满的——那叫出事。', image: 'assets/goods/ink-post.webp', imageAlt: '暗巷里一面空白纸屏立在墙前，地上一瓶墨一支笔；墨帖过处，字比事慢半拍。' },
  { n: '异闻录', city: '闻京', d: '司录处散页装册。莫问真伪——异闻只问有没有味。', image: 'assets/goods/strange-records.webp', imageAlt: '案上散页装订成册，几页扬起半空——司录处的册子，只问有没有味。' },
  { n: '防潮香', city: '闻京', d: '驱的不是潮，是字里的水汽。金沟客人进门前，先递一支。', image: 'assets/goods/moisture-incense.webp', imageAlt: '香筒插几支香、一支燃着，烟一缕缕弯向上方；门槛上横搁一支——金沟客来前先递一支。' },
  { n: '界桩石', city: '野京', d: '凿自桩外的雾里。桩内人供它，桩外物怕它。', image: 'assets/goods/boundary-stone.webp', imageAlt: '雾里一根界桩立在山脊，刻着横竖符纹——桩内人供它，桩外物怕它。' },
  { n: '烟火账', city: '野京', d: '边地货簿，记的不是货，是走货的人。', image: 'assets/goods/smoke-fire-ledger.webp', imageAlt: '雾里一队商旅沿山路前行，眼前一本翻开的货簿摊在石面，满页都是走货人的名字。' },
  { n: '走桩绳', city: '野京', d: '丈量界桩用。三步一结，结结都有数。', image: 'assets/goods/stake-measuring-rope.webp', imageAlt: '地面一卷盘绳、一段直绳上隔三步便有一结——丈量界桩，结结都有数。' },
  /* —— v1.52.0 货殖补八物 —— */
  { n: '残字罐', city: '无字京', d: '捞字童盛残字的陶罐。倒出来容易，倒回去就不是原来的那一罐了。', image: 'assets/goods/broken-script-jar.webp', imageAlt: '陶罐倾侧，碎残的字片洒落一地——倒出来容易，倒回去就不是原来那一罐了。' },
  { n: '未定纸', city: '无字京', d: '捞上来的空白页。是被水泡掉了字，还是本来就没写——捞上来的时候看不出分别。', image: 'assets/goods/undecided-paper.webp', imageAlt: '一艘旧船，渔网罩着几张空白页——是被水泡掉了字，还是本来就没写，分不出。' }

];