## Handoff Checkpoint

**更新时间**: 2026-12-10（v1.90.0 收尾）
**当前目标**: v1.90.0「全册通校·账面归位」已交付并推送（main@5429f97）——按外部审查清单订正全册错字、衍字、标点与病句，修正单卷硬错（雪终、议息、捞字、早钱、小像与梆子字数）与跨卷勾稽（卷线长短、更夫规矩否定词倒置、听火附条防跳读、关系网人物错配、历纪与故纸错引卷号、人物小传出处、公门自相矛盾与串署），界面账面归位（人物志导语、四柱验算器判语、捞账船归入「民间与页外」、拾句与巷约导语），更新志与溯源簿净言；版本三处同号 v1.90.0、资源戳 v=233；图集无缺状态不变。
**当前阶段**: 已交付 / 已推送
**完成度**: 100%（v1.90.0 main@5429f97 已推送 origin/main）

### 已完成（相对 528cf5e，全部在 0d9ddcc 推送到 origin/main）

- P0：条目级地址路由（`parseEntryHash`/`applyEntryRoute`/`PAGE_HOOKS`，覆盖异闻卷/线、人物、词库、岁令、公门、界桩、信路、更新志、天地图京/道/地物/地标、关系网）；弹窗纳入历史（返回先关画像/看像）；索引十一源命中落原条目并同步地址，单字可查；卷号真链接；跳卷自动解开卷线+我架并提示；非法地址归正提示；减少动态下不平滑滚动。
- P1：手机正文 16px、阅读文字 ≥12px（剩余仅印章 8px 与英文小标 9.5–10.5px 装饰）、触控 40–44px；天地图单页减负（里程入卷宗、脊道名不全者不显、界桩字 14）；关系网一人一账节点名 18/20/24 单位、四字名 textLength 压入盘、找不到人留在当前视图；详传画像 `<img>` 原比例；配图不裁切（去固定比例 + `WX_IMAGE_SIZES` 175 项真实像素留位）；图志卡出处行两行；打印 `.wx-reveal` 强制显示、图志缩略不印、`beforeprint` 转 eager。
- P2：京谚改 `{city|place, text, source}` 并厘正五条归属；除夜钟统一街口口径；闻京十六线→十九线；三签与大钟分工；十三层送饭并存；白京多昼补「起初」；卷玖开除补典宅偿药钱；试账两案（灯刻换算、废账海 placeId、补写余账）；城市物产由 `WXGOODS` 派生（岫京顺序同步、无字京两物）；捞字童撤图；灰廊口同址；病句与弯引号；文件头计数。
- 工程：`tools/audit.js` 新增「七之二 派生与路由」（物产派生、PAGES 集合、索引 goto、卷线数、版本三处同号）与京谚结构/出处检查；`volCn` 通用化、`syncFolio`/目录脚注/初见笺由 `PAGES.length` 生成；更新志 v1.70.0、页脚版本、资源戳 v=211（index.html 与 sw.js 各 25 处）、`CACHE_NAME wxtz-app-v1.70.0`；README 补 v1.68–v1.70。
- 验证：`node tools/audit.js` 全部通过；浏览器复验 verify.js 79 项 + verify2.js 15 项（P2 派生）通过；320/390/768/1440/1920 零横向溢出；打印人物志 36 人 4 页无空白页，地图 3 页。

### 未完成

- 已交付 v1.90.0 全册通校·账面归位：只执行审查清单「可执行修改」一组（E-01～E-38），共 166 处精确替换，16 个文件；清单「需作者拍板」一组（D-01～D-11）与「刻意设计勿改」一组（K-01～K-05）未动；锚点唯一性预检 166 处全部命中，审计十六科全绿，320/390/768/1440/1920 五档零横向溢出。
- 已交付 v1.89.0 故纸全册·二十六件：`assets/docs/grain-transit-ticket.webp`（此前 v1.88.0 余此一件）；至此图集不再有缺。
- 已交付 v1.88.0 故纸九件入景·余一：`assets/docs/copy-tower-thread-register.webp`、`red-deed-check-slip.webp`、`star-terrace-tag.webp`、`quench-ledger-slip.webp`、`map-two-volumes.webp`、`street-bell-rule.webp`、`paper-drying-instruction.webp`、`old-ledger-line-keeper.webp`、`bell-pass-slip.webp`；故纸 25/26，余「在途粮报单·转脚式」。
- 已交付 v1.87.0 公门十六署齐·故纸七件入景：`assets/organs/flat-current-quay.webp`（平流坊）、`salvaging-barge.webp`（捞账船）；`assets/docs/stake-contract.webp`、`lamplighter-house-rules.webp`、`nine-tier-rule.webp`、`stage-facing-rule.webp`、`morning-mint-rule.webp`、`stake-four-tag.webp`、`kitchen-god-report.webp`；公门十六署全有图，故纸 16/26。
- 已交付 v1.86.0 公门九处·天账庭至街口更棚：`assets/organs/heaven-ledger-court.webp`（天账庭）、`registry-office`、`sun-hanging-hall`、`frost-edge-pavilion`、`star-step-terrace`、`nether-ticket-vault`、`hundred-stakes-hall`、`flat-current-ledger-room`、`night-watch-shed`，1200×800；公门十四署有图，余平流坊与捞账船两处。
- 已交付 v1.85.0 异闻终八卷·玖拾八至壹佰零六：`assets/stories/s98.webp`（鳞）、`s99`（两刻）、`s101`（空手）、`s102`（听火）、`s103`（不许销）、`s104`（绕路）、`s105`（梆）、`s106`（晾纸），1200×800；**异闻全册一百零六卷有图**。
- 已交付 v1.84.0 异闻九卷·捌拾捌至玖拾七：`assets/stories/s88.webp`（桥影）、`s89`（打更）、`s90`（雪终）、`s91`（守台）、`s92`（票吏）、`s94`（悬日）、`s95`（墨池）、`s96`（衙门）、`s97`（线），1200×800；s93 沿用 `93-empty-grid.webp`；异闻九十八卷有图余八卷（卷玖拾捌至壹佰零陆：s98、s99、s101–s106），下一卷卷玖拾捌（鳞）。
- 已交付 v1.83.0 异闻九卷·柒拾玖至捌拾柒：`assets/stories/s79.webp`/`s81`（廊下雾灯）/`s82`（灯芯）/`s83`（捞字）/`s84`（剪帆）/`s85`（存话）/`s86`（先响）/`s87`（票根），1200×800；s80 沿用既有 `80-copytower.webp`；异闻九十卷有图余十六卷，下一卷卷捌拾捌（桥影）。
- 已交付 v1.82.0 仓衡三制仓务卡底图：`assets/granary/move-tide-port.webp`（潮签仓·埠尺水位验封签粟船）、`move-balance-loft.webp`（候平仓·棚架湿粮+霉粮一垫）、`move-hearth-village.webp`（邻灶仓·雪天村头灶膛三印即贴）；只作用于 `.gp-move` 卡面层（渐层压暗 92%→55-60%→92% 保正文可读），`.granary-hero` 与首页 `ledger-atmosphere` 两张大底图不动；三季卡复用同图。
- 已交付 v1.81.0 仓衡三制底图与异闻九卷：`assets/granary/granary-port-dawn.webp`（1900×706，仓埠晨景，`.granary-hero` 整节包裹，渐层压暗保正文可读）；`assets/stories/` s70–s78（s70–s78，1200×800）；异闻八十一卷有图余二十五卷，下一卷卷柒拾玖（司秤）；公门 11 处待后续。
- 已交付 v1.80.0 异闻十卷连补：`assets/stories/` s60–s69（s60/s61/s62/s63/s64/s65/s66/s67/s68/s69，1200×800）；s60 雾账界桩、s61 半江船票、s62 存·纸船灯、s63 赊·留格空白、s64 早钱·炉火听铜、s65 门神·斜账桃枝、s66 灯匠·里层字、s67 第五问·待、s68 待归·独白沐光、s69 补页人·墨尚未干；异闻七十二卷有图余三十四卷；用户已确认 v1.77/78 黑金线稿九批**不再重画**（维持现状）。
- 已交付 v1.79.0 异闻十卷入册：`assets/stories/` s49–s59（s49/s50/s51/s53/s54/s55/s56/s57/s58/s59，1200×800，sNN.webp 命名）；s49 衡人立雨、s50 鉴真司一桌一鼓、s51 锈铜秤砣、s53 雪夜檐灯挂空牌、s54 墨序司雾裹纸山、s55 白雪空院日镜认领、s56 玄京夜市星命档口、s57 对台账戏、s58 灶前纸角三钱、s59 老槐破路；**风格改用电影质感写实概念绘**，不再沿用黑金线稿（用户明确提点：原有图都不是这种风格）；异闻六十二卷有图余四十四卷，下一卷卷陆拾；公门 11 处待后续。
- 已交付 v1.78.0 货殖收官与异闻起补：`assets/goods/` 末批八张（ink-post/strange-records/moisture-incense/boundary-stone/smoke-fire-ledger/stake-measuring-rope/broken-script-jar/undecided-paper）；`assets/stories/` 两张按最新 sNN.webp 规范命名（s46 收昼、s48 老居民，1200×800）；异闻尚余 54 卷未配图，按卷序推进；公门实况 11 处无图（审计「五处公门」是硬编码五件，不禁超额；字笺清零后公门是次大待补区）。
- 已交付 v1.77.0 货殖字笺第二批：`assets/goods/` 十张 1200×800（heart-drum/hear-rain-umbrella/black-gauze-jade/pigeon-tally/mountain-tendril/borrowed-time-lichen/white-fox-fire/snow-tally/pure-ash/funeral-paper-umbrella，注意借名岫京时芝用 borrowed-time-lichen 与玄京 time-lichen 区分）；余 8 处字笺待末批。
- 已交付 v1.76.0 货殖字笺首批：`assets/goods/` 十张 1200×800（setting-ink-cake/three-century-paper/five-grain-ledger/weight-sunk-wine/nine-turn-gold/palm-furnace/time-lichen/star-chart-rubbing/living-leaf-note/river-heart-inkstone）；goods 渲染器本有 goods-figure 钩子，字笺占位按条目 image 字段自动让位。
- 已交付 v1.75.0 岁令底图与庭审故纸补像：`assets/suiling/m01–m12`（800×800 十二月令底图）、`assets/trials/` 四张、`assets/docs/` 四张（1200×800）；庭审渲染器首有图栏（仿 organ-card）；岁令卡以 `.bg-s01–12` 三层半透明挂底图，重心随母题偏移。
- 已交付 v1.74.0 人物补像：`assets/portraits/si-ye-ren.webp`、`wuming-shaonian.webp`、`tufang-huashou.webp`（单幅 <250 KiB，画像红线比众生更严）；邪路不露脸、修士写下山、公门写案头。
- 已交付 v1.73.0 众生补图：`assets/beings/11-*.webp`～`14-*.webp` 四众意象（1536×1024），众生谱十四众全有像、留白清零；捞字童补图时保留 v1.70 撤图旧注并加 v1.73 重绘注。
- 已交付 v1.72.0 境界底图：`assets/levels/lv0-*.webp`～`lv8-*.webp` 九幅近黑墨纸极淡线描母题，`.lv.bg-lv*` 三层背景（墨纱＋图＋卡底色），窄屏按母题重心 `background-position` 裁切；九图入离线册。
- 已交付 v1.71.0 留白归图：十三处错配留白归位十处——六桩（枢野销桩、无字京桩、道旁桩、推步台桩、淬火簿桩、除夜桩）与四道（历术道、律水道、昼闻道、野史道）补绘入图；三人留白保留。画脉约定：桩近景承暗调写实、道远途承写意、北雪道承水墨；新图一律无可辨文字、1200×800 轻量 WebP（≤400KB）入离线册与 `WX_IMAGE_SIZES` 像素表，图注含撤图/存疑缘由。审计留白断言桩道清零、三人断言保留；版本三处同号 v1.71.0、资源戳 v=214。
- 沙箱 git 无 GitHub 凭据，推送走 `github-connector` 技能的 `get_token.sh` + 一次性 `http.extraheader`，token 不写入 `.git/config`、不回显。
- 两个待定设定已按默认推荐执行并写入更新志：灰廊口两簿互记为同一处；首页信息架构不动（保留式改造）。

### 关键决策

- 保留式改造，不改二十一篇信息架构，不引入框架，不改本地存储键。
- 图片：缩略按原比例与题材焦点，详看 contain；不在 img 上写 `aspect-ratio:auto`（会取消占位）。
- 京谚归属以出处为准，无固定京者挂页外地物（废账海）。
- 城市卷宗物产以货殖册为唯一来源，卷宗 `goods/goods3` 由审计保证同步。

### 恢复入口

- 首读文件：`assets/app.js`、`assets/style.css`、`data/sayings.js`、`tools/audit.js`、`data/updates.js` 首条。
- 关键命令：`node tools/audit.js`；`python3.11 -m http.server 8080 --directory /workspace/wxtz`。
- 验证脚本（任务临时目录）：`verify.js`（79 项）、`verify2.js`（15 项）、`shots.js`、`small-diag.js`；日志 `verify-run9.log`、`verify2-run4.log`；截图 `shots/`、`browser-final/`、`print/`。

### 阻塞项

- 审查清单 D-01～D-11 待作者拍板，其中 D-03（地图南北方位与道里尺度）会反向影响 v1.90.0 的两处：卷叁拾捌《议息》的东西岸改法与卷玖拾《雪终》的桩退三步解法——若选「重调坐标」方案，这两处须回头复核。
