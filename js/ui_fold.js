// ui_fold.js — 하단 기능 버튼 접기 (2026-11-30)
// 문제: v17~v34 패치가 하단 바에 버튼을 계속 덧붙여 98개가 한 줄로 늘어서고(가로 스크롤),
//       같은 기능(문명·무기·지형·전략·퀴즈 v25~v34 …)이 버전마다 중복됐다.
// 해결: PC(폭 761px 이상)에서만 — 바에는 핵심 버튼과 '더 보기'만 남기고, 나머지는 '더 보기' 창 안으로 옮긴다.
//       같은 기능은 가장 최신 하나만 앞에 두고, 옛 버전 것은 '이전 버전과 겹치는 기능' 안으로 접는다.
//       버튼을 지우지 않고 그대로 옮기므로(onclick 유지) 기능은 모두 살아 있다. 폰(≤760px)은 기존 '⋯' 서랍이 담당한다.
(function () {
  'use strict';
  var mq = window.matchMedia ? window.matchMedia('(min-width: 761px)') : { matches: true };
  var KEEP_ON_BAR = 8;          // 바에 그대로 남길 원래(v21) 핵심 버튼 수
  var ALIAS = { '국력비교': '국력', '첩보전': '첩보', '방어망': '방어' };
  var moreBtn = null, panel = null, secMain = null, secDup = null, dupBody = null, dupCount = null;
  var timer = null, applying = false, rankSeq = 0, coreSaved = null, obs = null;

  function css() {
    if (document.getElementById('ui-fold-css')) return;
    var st = document.createElement('style'); st.id = 'ui-fold-css';
    st.textContent =
      '#ui-fold-panel{position:fixed;left:8px;right:8px;bottom:58px;max-height:64vh;overflow:auto;z-index:300;display:none;' +
      'background:rgba(10,6,8,.97);border:1px solid #5a3a2a;border-radius:10px;padding:10px 12px;box-shadow:0 8px 32px rgba(0,0,0,.6)}' +
      '#ui-fold-panel.on{display:block}' +
      '#ui-fold-panel h3{font-size:12px;color:#c4956a;margin:4px 0 8px;font-weight:600}' +
      '#ui-fold-panel .uf-grid{display:flex;flex-wrap:wrap;gap:6px}' +
      '#ui-fold-panel .uf-grid button{min-height:34px;padding:6px 12px!important;font-size:12px!important;white-space:nowrap}' +
      '#ui-fold-panel details{margin-top:12px}' +
      '#ui-fold-panel summary{cursor:pointer;font-size:12px;color:#8a7a6a;padding:6px 0}' +
      '#ui-fold-more{flex-shrink:0;min-height:34px;padding:6px 14px;border:1px solid #c4956a;border-radius:6px;background:#2a1a10;color:#ffd700;font-size:12px;font-family:inherit;cursor:pointer;white-space:nowrap;margin-left:auto}' +
      '#ui-fold-more[aria-expanded="true"]{background:#5a3a1a}' +
      '.ui-fold-bar{overflow-x:hidden!important;flex-wrap:nowrap}';
    document.head.appendChild(st);
  }

  function keyOf(btn) {
    var t = (btn.textContent || '').replace(/v\d+(\.\d+)?/gi, '').replace(/[^가-힣A-Za-z]/g, '');
    return ALIAS[t] || t;
  }
  function quizVer(btn) {
    var m = (btn.textContent || '').match(/퀴즈\s*v(\d+)/i);
    return m ? parseInt(m[1], 10) : -1;
  }

  // 하단에 고정된 가로 기능 바들(v17~v21 …)
  function findBars() {
    var bars = [];
    var kids = document.body.children;
    for (var i = 0; i < kids.length; i++) {
      var d = kids[i];
      if (d.tagName !== 'DIV' || d.id === 'ui-fold-panel') continue;
      var s = d.style;
      if (s.position !== 'fixed' || s.left !== '0px' || s.right !== '0px') continue;
      var n = 0;
      for (var j = 0; j < d.children.length; j++) if (d.children[j].tagName === 'BUTTON') n++;
      if (n >= 5) bars.push(d);
    }
    return bars;
  }

  function apply() {
    if (applying) return;
    if (!mq.matches) return;
    var bars = findBars();
    if (!bars.length) return;
    applying = true;
    try {
      css();
      // 가장 버튼이 많은 바 = 주 바(v21 바에 이후 패치들이 덧붙임)
      var main = bars[0];
      bars.forEach(function (b) { if (b.children.length > main.children.length) main = b; });
      var aux = bars.filter(function (b) { return b !== main; });
      main.classList.add('ui-fold-bar');

      if (!panel) {
        panel = document.createElement('div'); panel.id = 'ui-fold-panel';
        panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', '기능 더 보기');
        secMain = document.createElement('div');
        var h1 = document.createElement('h3'); h1.id = 'uf-h-main'; secMain.appendChild(h1);
        var g1 = document.createElement('div'); g1.className = 'uf-grid'; secMain.appendChild(g1);
        secDup = document.createElement('details');
        var sm = document.createElement('summary'); dupCount = sm; secDup.appendChild(sm);
        dupBody = document.createElement('div'); dupBody.className = 'uf-grid'; secDup.appendChild(dupBody);
        panel.appendChild(secMain); panel.appendChild(secDup);
        panel.addEventListener('click', function (e) {
          if (e.target && e.target.closest && e.target.closest('button')) setTimeout(function () { setOpen(false); }, 0);
        });
        document.body.appendChild(panel);
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('on')) setOpen(false); }, true);
        document.addEventListener('pointerdown', function (e) {
          if (!panel.classList.contains('on')) return;
          if (panel.contains(e.target) || (moreBtn && moreBtn.contains(e.target))) return;
          setOpen(false);
        }, true);
      }
      var gridMain = secMain.querySelector('.uf-grid');

      // 버튼 수집: 옛 바(v17~v20) → 주 바 순서 (뒤에 있을수록 최신으로 본다)
      var all = [];
      aux.forEach(function (b) { all.push.apply(all, [].filter.call(b.children, function (c) { return c.tagName === 'BUTTON'; })); });
      var mainBtns = [].filter.call(main.children, function (c) { return c.tagName === 'BUTTON' && c.id !== 'ui-fold-more'; });
      // 이미 패널로 옮겨 둔 버튼도 다시 판정에 포함
      var moved = [].slice.call(panel.querySelectorAll('button'));
      var pool = moved.concat(all, mainBtns);
      // 처음 본 순서(옛 바 → 주 바)를 버튼에 새겨 두고, 이후 정리에서도 같은 순서로 '최신'을 판정한다
      pool.forEach(function (b) { if (!b.dataset.ufRank) b.dataset.ufRank = String(++rankSeq); });
      pool.sort(function (a, b) { return (+a.dataset.ufRank) - (+b.dataset.ufRank); });
      mainBtns = mainBtns.slice().sort(function (a, b) { return (+a.dataset.ufRank) - (+b.dataset.ufRank); });
      // 원래 순서가 필요한 '핵심 8개'는 처음 정리 때 저장해 둔다
      if (!coreSaved) { coreSaved = mainBtns.slice(0, KEEP_ON_BAR); }

      // 같은 기능 묶음 → 최신 하나
      var groups = {}, order = [];
      pool.forEach(function (b, idx) {
        var k = keyOf(b); if (!k) k = '#' + idx;
        if (!groups[k]) { groups[k] = []; order.push(k); }
        groups[k].push(b);
      });
      var keepOnBar = coreSaved;
      var keepSet = {};
      keepOnBar.forEach(function (b) { keepSet[keyOf(b)] = b; });

      var primary = [], dupes = [];
      order.forEach(function (k) {
        var g = groups[k], latest = g[g.length - 1];
        if (k === '퀴즈') {
          g.forEach(function (b) { if (quizVer(b) > quizVer(latest)) latest = b; });
        }
        g.forEach(function (b) { if (b !== latest) dupes.push(b); });
        primary.push(latest);
      });

      // 바에 남길 것: 핵심 8개 + 가장 최신 퀴즈. 단, 그 기능의 최신 버튼이 따로 있으면 그쪽이 바에 있어야 하므로 아래에서 정리.
      var barSet = [];
      keepOnBar.forEach(function (b) {
        var k = keyOf(b), g = groups[k], latest = g[g.length - 1];
        barSet.push(b === latest || g.length === 1 ? b : latest);
      });
      var quizLatest = null;
      (groups['퀴즈'] || []).forEach(function (b) { if (!quizLatest || quizVer(b) > quizVer(quizLatest)) quizLatest = b; });
      if (quizLatest && barSet.indexOf(quizLatest) < 0) barSet.push(quizLatest);

      // 바 정리: 주 바에는 barSet 만, 나머지는 패널로
      var frag = document.createDocumentFragment();
      barSet.forEach(function (b) { frag.appendChild(b); });
      if (!moreBtn) {
        moreBtn = document.createElement('button'); moreBtn.id = 'ui-fold-more'; moreBtn.type = 'button';
        moreBtn.setAttribute('aria-expanded', 'false'); moreBtn.setAttribute('aria-controls', 'ui-fold-panel');
        moreBtn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!panel.classList.contains('on')); });
      }
      frag.appendChild(moreBtn);

      // 패널: 최신(바에 없는 것) → 위, 중복 → details 안
      while (gridMain.firstChild) gridMain.removeChild(gridMain.firstChild);
      while (dupBody.firstChild) dupBody.removeChild(dupBody.firstChild);
      var nMain = 0;
      primary.forEach(function (b) { if (barSet.indexOf(b) < 0) { gridMain.appendChild(b); nMain++; } });
      var nDup = 0;
      dupes.forEach(function (b) { if (barSet.indexOf(b) < 0) { dupBody.appendChild(b); nDup++; } });
      // 바에 올린 핵심 버튼과 같은 기능인 옛 버튼은 중복 쪽에 이미 들어 있다.

      // 비게 된 옛 바(v17~v20)는 숨긴다 — 버튼은 모두 패널로 옮겨졌다
      aux.forEach(function (b) { if (!b.querySelector('button')) b.style.display = 'none'; });

      while (main.firstChild) main.removeChild(main.firstChild);
      main.appendChild(frag);

      secMain.querySelector('#uf-h-main').textContent = '기능 ' + (nMain + barSet.length) + '개 (바에 없는 ' + nMain + '개)';
      dupCount.textContent = '이전 버전과 겹치는 기능 ' + nDup + '개 보기';
      secDup.style.display = nDup ? '' : 'none';
      moreBtn.textContent = '⋯ 더 보기 (' + (nMain + nDup) + ')';
    } finally {
      applying = false;
      if (obs) obs.takeRecords();   // 방금 우리가 한 DOM 이동은 다시 정리를 부르지 않게 비운다
    }
  }

  function setOpen(on) {
    if (!panel || !moreBtn) return;
    panel.classList.toggle('on', !!on);
    moreBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(apply, 250);
  }

  function boot() {
    apply();
    // 일부 패치(v25~v27 등)는 나중에 버튼을 덧붙이므로 몇 번 더 정리한다
    [800, 2000, 4500].forEach(function (ms) { setTimeout(apply, ms); });
    if (window.MutationObserver) {
      obs = new MutationObserver(function (muts) {
        if (applying) return;
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.target === document.body || (m.target.style && m.target.style.position === 'fixed')) { schedule(); break; }
        }
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
    if (mq.addEventListener) mq.addEventListener('change', schedule);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
