/*
 * 异变/进化场景图 · 外链加载器（v5.4.2）
 * 图片已拆为 assets/art-*.webp，按需下载并由浏览器独立缓存；
 * 本文件只登记 CSS 变量，不内嵌图片数据。
 */
Object.assign(window.__DSH_ART__, {
  xiuxian: 'assets/art-xiuxian.webp',
  jixie: 'assets/art-jixie.webp',
  yibian: 'assets/art-yibian.webp',
  waste: 'assets/art-waste.webp'
});
(function () {
  var a = window.__DSH_ART__;
  ['xiuxian', 'jixie', 'yibian', 'waste'].forEach(function (k) {
    if (a[k]) document.documentElement.style.setProperty('--vista-' + k, 'url("' + a[k] + '")');
  });
})();
