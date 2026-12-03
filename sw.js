/* 万象天账 · 离线册 */
'use strict';

const CACHE_NAME = 'wxtz-app-v1.74.0';
const SHELL = [
  './index.html',
  './site.webmanifest',
  './assets/style.css?v=217',
  './assets/fonts/lxgwwenkailite-regular.css',
  './assets/app.js?v=217',
  './data/core.js?v=217',
  './data/cities.js?v=217',
  './data/places.js?v=217',
  './data/beings.js?v=217',
  './data/timeline.js?v=217',
  './data/suiling.js?v=217',
  './data/organs.js?v=217',
  './data/arcs.js?v=217',
  './data/docs.js?v=217',
  './data/lexicon.js?v=217',
  './data/sayings.js?v=217',
  './data/goods.js?v=217',
  './data/stakes.js?v=217',
  './data/stories.js?v=217',
  './data/characters.js?v=217',
  './data/relations.js?v=217',
  './data/updates.js?v=217',
  './data/trials.js?v=217',
  './data/granaries.js?v=217',
  './data/relay.js?v=217',
  './data/daily.js?v=217',
  './data/observatory.js?v=217',
  './data/artifacts.js?v=217',
  './assets/ledger-atmosphere.webp',
  './assets/ledger-cover.jpg',
  './assets/stories/01-hook-needle.webp',
  './assets/stories/08-slow-clock.webp',
  './assets/stories/15-missing-page.webp',
  './assets/stories/25-willing-watch.webp',
  './assets/stories/33-leave-open.webp',
  './assets/stories/s35.webp',
  './assets/stories/s36.webp',
  './assets/stories/s37.webp',
  './assets/stories/s38.webp',
  './assets/stories/s40.webp',
  './assets/stories/s41.webp',
  './assets/stories/s42.webp',
  './assets/stories/s43.webp',
  './assets/stories/s44.webp',
  './assets/stories/s45.webp',
  './assets/stories/52-golden-gutter.webp',
  './assets/stories/06-waterfront-market.webp',
  './assets/stories/80-copytower.webp',
  './assets/stories/93-empty-grid.webp',
  './assets/stories/100-same-name.webp',
  './assets/stories/02-night-bell.webp',
  './assets/stories/03-floating-ledgers.webp',
  './assets/stories/05-hanging-grace.webp',
  './assets/stories/09-funeral-columns.webp',
  './assets/stories/11-hearth-paper.webp',
  './assets/stories/17-copytower-pages.webp',
  './assets/stories/21-returned-daylight.webp',
  './assets/stories/24-unnamed-field.webp',
  './assets/stories/39-river-measure.webp',
  './assets/stories/47-shallow-mark.webp',
  './assets/stories/04-wordless-guest.webp',
  './assets/stories/07-empty-pot.webp',
  './assets/stories/10-closing-gate.webp',
  './assets/stories/12-nameless-blade.webp',
  './assets/stories/13-watching-the-year.webp',
  './assets/stories/14-ash-corridor.webp',
  './assets/stories/16-held-in-doubt.webp',
  './assets/stories/18-grinding-sword.webp',
  './assets/stories/19-driving-stakes.webp',
  './assets/stories/20-warm-characters.webp',
  './assets/stories/22-lamp-snuffer.webp',
  './assets/stories/23-half-sentence.webp',
  './assets/stories/26-half-name.webp',
  './assets/stories/27-ledger-balanced.webp',
  './assets/stories/28-river-debt.webp',
  './assets/stories/29-stake-retreats.webp',
  './assets/stories/30-cold-tea.webp',
  './assets/stories/31-singing-ledger.webp',
  './assets/stories/32-three-rings.webp',
  './assets/stories/34-porters-fee.webp',
  './assets/beings/01-grey-clerk.webp',
  './assets/beings/02-plain-mender.webp',
  './assets/beings/03-balance-cultivator.webp',
  './assets/beings/04-inkmarked-citizen.webp',
  './assets/beings/05-seal-spirit.webp',
  './assets/beings/06-white-remnant.webp',
  './assets/beings/07-between-periods.webp',
  './assets/beings/08-altered-record.webp',
  './assets/beings/09-night-eraser.webp',
  './assets/beings/10-boundary-post-spirit.webp',
  './assets/places/ash-corridor.webp',
  './assets/places/cancellation-pit.webp',
  './assets/places/debtless-sea.webp',
  './assets/places/heavenly-ledger-court.webp',
  './assets/places/copytower-interior.webp',
  './assets/places/central-ledger-thirteenth-floor.webp',
  './assets/places/hanging-sun-tower-interior.webp',
  './assets/places/golden-gutter-binding-line.webp',
  './assets/places/ashen-corridor-outpost.webp',
  './assets/places/nether-capital-ticket-vault.webp',
  './assets/places/tide-pier.webp',
  './assets/places/rain-bell-court.webp',
  './assets/places/beacon-wall-watch.webp',
  './assets/places/frost-prism-vault.webp',
  './assets/places/quench-register-floor.webp',
  './assets/places/cloud-tea-pavilion.webp',
  './assets/goods/sun-dial-record.webp',
  './assets/goods/granary-transfer-tag.webp',
  './assets/goods/remembered-iron.webp',
  './assets/goods/star-plate.webp',
  './assets/goods/waterway-pass.webp',
  './assets/goods/twelve-tone-bell.webp',
  './assets/goods/official-dispatch-seal.webp',
  './assets/goods/cloud-ridge-tea.webp',
  './assets/goods/day-alum.webp',
  './assets/goods/return-ticket.webp',
  './assets/organs/kitchen-hearth-office.webp',
  './assets/organs/verification-balance-hall.webp',
  './assets/organs/ink-order-office.webp',
  './assets/organs/joyful-stage-office.webp',
  './assets/organs/coin-furnace-workshop.webp',
  './assets/docs/heaven-court-order.webp',
  './assets/docs/frost-day-register.webp',
  './assets/docs/five-questions-board.webp',
  './assets/docs/three-witness-slip.webp',
  './assets/docs/keep-open-petition.webp',
  './assets/map-scenes/bridge-upper.webp',
  './assets/map-scenes/bridge-middle.webp',
  './assets/map-scenes/bridge-lower.webp',
  './assets/map-scenes/route-harvest.webp',
  './assets/map-scenes/route-forge.webp',
  './assets/map-scenes/route-river.webp',
  './assets/map-scenes/route-north.webp',
  './assets/map-scenes/route-mountain.webp',
  './assets/map-scenes/route-boundary.webp',
  './assets/map-scenes/route-scale-road.webp',
  './assets/map-scenes/route-hidden-pass.webp',
  './assets/map-scenes/route-snow-ledger.webp',
  './assets/map-scenes/route-calendar-forge.webp',
  './assets/map-scenes/route-herb-expiry.webp',
  './assets/map-scenes/route-return-ticket.webp',
  './assets/map-scenes/stake-riverbank.webp',
  './assets/map-scenes/stake-erased-pass.webp',
  './assets/map-scenes/stake-blank-page.webp',
  './assets/map-scenes/stake-ward-road.webp',
  './assets/map-scenes/stake-newyear-bell.webp',
  './assets/map-scenes/route-sound-water.webp',
  './assets/map-scenes/route-dayfile.webp',
  './assets/map-scenes/route-frontier-report.webp',
  './assets/map-scenes/stake-observatory-steps.webp',
  './assets/map-scenes/stake-quench-register.webp',
  './assets/map-scenes/route-calendar-art.webp',
  './assets/levels/lv0-dust.webp',
  './assets/levels/lv1-clerk-lamp.webp',
  './assets/levels/lv2-brush-stroke.webp',
  './assets/levels/lv3-double-clear.webp',
  './assets/levels/lv4-ward-gate.webp',
  './assets/levels/lv5-pillar-city.webp',
  './assets/levels/lv6-treasury-mountain.webp',
  './assets/levels/lv7-region-mist.webp',
  './assets/levels/lv8-void-ring.webp',
  './assets/beings/11-patrol-stake-soldier.webp',
  './assets/beings/12-terrace-keeper.webp',
  './assets/beings/13-ticket-clerk.webp',
  './assets/beings/14-character-fisher.webp',
  './assets/portraits/si-ye-ren.webp',
  './assets/portraits/wuming-shaonian.webp',
  './assets/portraits/tufang-huashou.webp',
  './assets/three-seal-observatory.webp',
  './assets/cities/zhao.webp',
  './assets/cities/yan.webp',
  './assets/cities/chi.webp',
  './assets/cities/xuan.webp',
  './assets/cities/lan.webp',
  './assets/cities/zhong.webp',
  './assets/cities/shu.webp',
  './assets/cities/xiu.webp',
  './assets/cities/bai.webp',
  './assets/cities/ming.webp',
  './assets/cities/wen.webp',
  './assets/cities/ye.webp',
  './assets/cities/wuzi.webp',
  './assets/artifacts/missing-page-binder.webp',
  './assets/artifacts/four-pillar-tray.webp',
  './assets/artifacts/map-square-ruler.webp',
  './assets/artifacts/sealed-tide-letter.webp',
  './assets/artifacts/neighborhood-grain-measure.webp',
  './assets/artifacts/three-witness-slip.webp',
  './assets/artifacts/fog-boundary-stake.webp',
  './assets/artifacts/day-storage-box.webp',
  './assets/artifacts/returned-ticket-vault.webp',
  './assets/artifacts/ash-corridor-needle.webp',
  './assets/icons/app-192.png',
  './assets/icons/app-512.png',
  './assets/icons/app-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/portraits/bai-xihe.webp',
  './assets/portraits/hong-sigu.webp',
  './assets/portraits/jiang-keqing.webp',
  './assets/portraits/liang-zhaohe.webp',
  './assets/portraits/mei-busao.webp',
  './assets/portraits/mi-shouchang.webp',
  './assets/portraits/qiao-zhongren.webp',
  './assets/portraits/su-jiuting.webp',
  './assets/portraits/tie-wuming.webp',
  './assets/portraits/wenren-heng.webp',
  './assets/portraits/gu-cun.webp',
  './assets/portraits/su-mo.webp',
  './assets/portraits/tuo-qingzhi.webp',
  './assets/portraits/wu-zhongren.webp',
  './assets/portraits/xiao-lushi.webp',
  './assets/portraits/xu-liubai.webp',
  './assets/portraits/xue-housheng.webp',
  './assets/portraits/cheng-yicha.webp',
  './assets/portraits/zheng-wu.webp',
  './assets/portraits/bai-wenjin.webp',
  './assets/portraits/kong-guolao.webp',
  './assets/portraits/jia-sifang.webp',
  './assets/portraits/sha-jingyi.webp',
  './assets/portraits/li-yuanbu.webp',
  './assets/portraits/chen-xuan.webp',
  './assets/portraits/lu-qingjian.webp',
  './assets/portraits/lao-piaoli.webp',
  './assets/portraits/a-shi.webp',
  './assets/portraits/honglu-po.webp',
  './assets/portraits/qi-cuoniang.webp',
  './assets/portraits/lou-yan.webp',
  './assets/portraits/san-qian.webp',
  './assets/portraits/yan-busou.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(async cache => {
    await cache.addAll(SHELL);
    const fontCssUrl = new URL('./assets/fonts/lxgwwenkailite-regular.css', self.registration.scope);
    const fontCss = await cache.match(fontCssUrl);
    if (fontCss) {
      const css = await fontCss.text();
      const fonts = Array.from(css.matchAll(/url\((['"]?)([^)'"]+)\1\)/g))
        .map(match => new URL(match[2], fontCssUrl).href)
        .filter(url => new URL(url).origin === self.location.origin);
      for (let i = 0; i < fonts.length; i += 16) await cache.addAll(fonts.slice(i, i + 16));
    }
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('wxtz-app-') && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  if (!new URL(request.url).pathname.startsWith(scope.pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch (error) {
        return await cache.match(request) || await cache.match(new URL('index.html', scope).href) || await cache.match(new URL('./', scope).href);
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') await cache.put(request, response.clone());
    return response;
  })());
});
