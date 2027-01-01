/*
 * 明日将至 · 美术资源加载器（v5.4.2 性能版）
 * 大图已从内嵌 Base64 拆为 assets/art-*.webp：脚本本身只有几 KB，
 * 浏览器可以并行下载、独立缓存并渐进解码图片，不再阻塞首屏交互。
 * 资源均来自原内嵌 WebP，仅做尺寸/体积优化，画面内容不变。
 */
window.__DSH_ART__ = {
  body: 'assets/art-body.webp',
  icon: 'assets/art-icon.webp',
  face: 'assets/art-face.webp',
  atlas: 'assets/art-atlas.webp',
  cover: 'assets/art-cover.webp',
  glyphs: 'assets/art-glyphs.webp'
};
(function () {
  var a = window.__DSH_ART__;
  var style = document.querySelector('style');
  if (style) {
    var css = style.textContent;
    css = css.split('@@DSH_ART_BODY_v233@@').join(a.body);
    css = css.split('@@DSH_ART_ICON_v233@@').join(a.icon);
    css = css.split('@@DSH_ART_FACE_v233@@').join(a.face);
    style.textContent = css;
  }
  var atlas = document.getElementById('atlas');
  if (atlas) atlas.setAttribute('href', a.atlas);
  ['cover', 'glyphs'].forEach(function (k) {
    if (a[k]) document.documentElement.style.setProperty('--vista-' + k, 'url("' + a[k] + '")');
  });
  /* 异变/进化场景图仍只在空闲时登记样式变量；浏览器到真正显示时再请求对应图片 */
  const load = () => { const s = document.createElement('script'); s.src = 'art5.js'; document.head.appendChild(s); };
  const schedule = () => { if (window.requestIdleCallback) requestIdleCallback(load, { timeout: 1200 }); else setTimeout(load, 0); };
  if (document.readyState === 'complete') schedule(); else addEventListener('load', schedule, { once: true });
})();
