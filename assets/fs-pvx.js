/* 凡是与美 · 补充模块自愈：客户端路由切换后用同页 HTML 补回两个模块 */
(function () {
  var COST = 'fs-pvx-cost', MORE = 'fs-pvx-morefaq';
  var busy = false, lastPath = '';

  function missing() {
    return !document.getElementById(COST) && document.getElementById('faq');
  }

  function place(doc) {
    var cost = doc.getElementById(COST), more = doc.getElementById(MORE);
    var target = document.getElementById('faq');
    if (!cost || !target) return false;
    var anchor = target.closest('section') || target;
    var parent = anchor.parentNode;
    if (!parent) return false;
    parent.insertBefore(cost, anchor);
    if (more) parent.insertBefore(more, anchor.nextSibling);
    return true;
  }

  function heal() {
    if (busy || !missing()) return;
    var url = location.pathname + location.search;
    if (url === lastPath) return;
    busy = true; lastPath = url;
    fetch(url, { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (html) {
        if (!html) return;
        var doc = new DOMParser().parseFromString(html, 'text/html');
        if (!place(doc)) lastPath = '';
      })
      .catch(function () { lastPath = ''; })
      .then(function () { busy = false; });
  }

  window.addEventListener('load', heal);
  setInterval(heal, 1800);
})();
