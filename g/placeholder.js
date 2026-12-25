/* Listing without a photo. No image files: draws from the sprite icons.svg (must be inlined in the DOM once)
   in the bazaar colours (--accent, --accent2, --accent-soft).
   bzNoPhoto({icon:'i-sofa', kind:'goods'|'svc'|'job' (or MM.kind(p): 'product'|'service'|'request'|'vacancy'), lang:'uz'|'ru'})  -> HTML for the .pic box (position:relative).
   icon = icon-map.json categories[bazaar][categoryId]. 'request' listings look like 'svc' with their own chip. */
(function () {
  var CSS = '.noph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background-color:var(--accent-soft)}'
    + '.noph i{position:relative;width:50%;max-width:120px;aspect-ratio:1;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;color:var(--accent2)}'
    + '.noph svg{width:56%;height:56%;stroke-width:1.5}'
    + '.noph.goods{background-image:radial-gradient(color-mix(in srgb,var(--accent) 20%,transparent) 1.5px,transparent 2px);background-size:16px 16px}'
    + '.noph.svc{background-image:repeating-linear-gradient(135deg,transparent 0 11px,color-mix(in srgb,var(--accent) 10%,transparent) 11px 12px)}'
    + '.noph.svc i{background:var(--accent);color:#fff}'
    + '.noph.job{background:var(--accent2)}.noph.job i{background:rgba(255,255,255,.16);color:#fff}'
    + '.noph b{position:absolute;left:7px;top:7px;background:#fff;color:var(--accent2);font:800 12px/16px Manrope,system-ui,sans-serif;padding:3px 8px;border-radius:8px}';
  var T = { svc: { uz: 'Xizmat', ru: 'Услуга' }, job: { uz: 'Vakansiya', ru: 'Вакансия' }, request: { uz: 'So‘rov', ru: 'Заявка' } };
  var done = false;
  window.bzNoPhoto = function (o) {
    if (!done) {
      var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); done = true;
    }
    var l = o.kind === 'product' ? 'goods' : o.kind === 'service' ? 'svc' : o.kind === 'vacancy' ? 'job' : o.kind;
    var k = l === 'job' || l === 'svc' ? l : l === 'request' ? 'svc' : 'goods';
    var icon = String(o.icon || 'i-package').replace(/[^\w-]/g, '');
    return '<span class="noph ' + k + '"><i><svg aria-hidden="true"><use href="#' + icon + '"/></svg></i>'
      + (Object.prototype.hasOwnProperty.call(T, l) ? '<b>' + T[l][o.lang === 'ru' ? 'ru' : 'uz'] + '</b>' : '') + '</span>';
  };
})();
