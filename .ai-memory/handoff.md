## Handoff Checkpoint

**更新时间**: 2026-12-04（v1.70.2 收尾）
**当前目标**: v1.70.2「异景留白 · 同景留图」——非人物配图复用审查完成，撤七处错图改留白，待提交。
**当前阶段**: 已交付 / 已推送
**完成度**: 100%（v1.70.1 main@1588b2e；v1.70.2 本轮已提交推送）

### 已完成（相对 528cf5e，全部在 0d9ddcc 推送到 origin/main）

- P0：条目级地址路由（`parseEntryHash`/`applyEntryRoute`/`PAGE_HOOKS`，覆盖异闻卷/线、人物、词库、岁令、公门、界桩、信路、更新志、天地图京/道/地物/地标、关系网）；弹窗纳入历史（返回先关画像/看像）；索引十一源命中落原条目并同步地址，单字可查；卷号真链接；跳卷自动解开卷线+我架并提示；非法地址归正提示；减少动态下不平滑滚动。
- P1：手机正文 16px、阅读文字 ≥12px（剩余仅印章 8px 与英文小标 9.5–10.5px 装饰）、触控 40–44px；天地图单页减负（里程入卷宗、脊道名不全者不显、界桩字 14）；关系网一人一账节点名 18/20/24 单位、四字名 textLength 压入盘、找不到人留在当前视图；详传画像 `<img>` 原比例；配图不裁切（去固定比例 + `WX_IMAGE_SIZES` 175 项真实像素留位）；图志卡出处行两行；打印 `.wx-reveal` 强制显示、图志缩略不印、`beforeprint` 转 eager。
- P2：京谚改 `{city|place, text, source}` 并厘正五条归属；除夜钟统一街口口径；闻京十六线→十九线；三签与大钟分工；十三层送饭并存；白京多昼补「起初」；卷玖开除补典宅偿药钱；试账两案（灯刻换算、废账海 placeId、补写余账）；城市物产由 `WXGOODS` 派生（岫京顺序同步、无字京两物）；捞字童撤图；灰廊口同址；病句与弯引号；文件头计数。
- 工程：`tools/audit.js` 新增「七之二 派生与路由」（物产派生、PAGES 集合、索引 goto、卷线数、版本三处同号）与京谚结构/出处检查；`volCn` 通用化、`syncFolio`/目录脚注/初见笺由 `PAGES.length` 生成；更新志 v1.70.0、页脚版本、资源戳 v=211（index.html 与 sw.js 各 25 处）、`CACHE_NAME wxtz-app-v1.70.0`；README 补 v1.68–v1.70。
- 验证：`node tools/audit.js` 全部通过；浏览器复验 verify.js 79 项 + verify2.js 15 项（P2 派生）通过；320/390/768/1440/1920 零横向溢出；打印人物志 36 人 4 页无空白页，地图 3 页。

### 未完成

- v1.70.2 非人物配图去重：待提交（本轮）。全站 16 组复用图按「同处多视图 / 不同实体套同图」分流，撤甲二、甲九、甲十一三桩与野史道、律水道、昼闻道、历术道四道共七处，改 `imageBlank`；保留同处同景复用并由 `sceneUsers()` 的「此图亦用于」标注（顺修城景 `c.image`→`c.scene` 漏计）；审计过滤留白道路、留白断言扩至六桩三人四道共十三处；版本三处同号 v1.70.2、资源戳 v=213。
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

- 无。
