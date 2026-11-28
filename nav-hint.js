/* 竹 Digital · 新标签页提示（共用）：外部链接加 ↗；第一次点击时轻轻提示“关掉标签页就回来” */
(function () {
  var zh = (document.documentElement.lang || '').toLowerCase().indexOf('zh') === 0;
  var MSG = zh
    ? '已在新标签页打开。看完点那个标签页上的 ✕ 关掉（电脑按 Ctrl+W），就回到这里继续。'
    : 'Opened in a new tab. When you’re done, click the ✕ on that tab (Ctrl+W on a computer) to come back here and carry on.';
  var CLOSE = zh ? '知道了' : 'Got it';
  var st = document.createElement('style');
  st.textContent =
    'a[target="_blank"]:not(.no-arrow)::after{content:" \\2197";font-size:.8em;opacity:.65;text-decoration:none;display:inline-block}' +
    '@media(max-width:520px){nav.nav .nav-brand span{display:none}nav.nav .nav-back{white-space:nowrap;padding-left:10px;padding-right:10px}nav.nav{gap:6px}}' +
    '#zdNavHint{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9999;' +
    'max-width:min(92vw,460px);background:var(--surface,#152233);color:var(--fg,#F1F5F9);border:1px solid var(--border2,rgba(59,130,246,.3));' +
    'border-radius:12px;padding:12px 14px;font:14px/1.5 var(--sans,system-ui,sans-serif);box-shadow:0 8px 28px rgba(0,0,0,.35);display:flex;gap:12px;align-items:center}' +
    '#zdNavHint button{flex:none;border:1px solid var(--border2,rgba(59,130,246,.3));background:transparent;color:var(--accent,#60A5FA);border-radius:8px;padding:4px 10px;font:inherit;cursor:pointer}';
  document.head.appendChild(st);
  var timer = null;
  function show() {
    var old = document.getElementById('zdNavHint');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (timer) clearTimeout(timer);
    var box = document.createElement('div');
    box.id = 'zdNavHint'; box.setAttribute('role', 'status');
    var t = document.createElement('span'); t.textContent = MSG;
    var b = document.createElement('button'); b.type = 'button'; b.textContent = CLOSE;
    function gone() { if (box.parentNode) box.parentNode.removeChild(box); }
    b.addEventListener('click', gone);
    box.appendChild(t); box.appendChild(b); document.body.appendChild(box);
    timer = setTimeout(gone, 9000);
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[target="_blank"]') : null;
    if (a) show();
  }, true);
  /* 导航栏自动加“名词解释”入口（解释池页本身除外） */
  try {
    var nav = document.querySelector('nav.nav');
    var onGloss = /glossary/.test(location.pathname);
    if (nav && !onGloss && !nav.querySelector('a[href*="glossary"]')) {
      var g = document.createElement('a');
      g.href = zh ? 'glossary.html' : 'glossary-en.html';
      g.className = 'nav-back nav-gloss no-arrow';
      g.textContent = zh ? '\uD83D\uDCD6 名词' : '\uD83D\uDCD6 Terms';
      g.title = zh ? '名词解释：看不懂的词在这里查' : 'Glossary: look up words you don\u2019t know';
      var last = nav.lastElementChild;
      nav.insertBefore(g, last);
    }
    var onTool = /toolbox/.test(location.pathname);
    if (nav && !onTool && !nav.querySelector('a[href*="toolbox"]')) {
      var tl = document.createElement('a');
      tl.href = zh ? 'toolbox.html' : 'toolbox-en.html';
      tl.className = 'nav-back nav-tools no-arrow';
      tl.textContent = zh ? '\uD83E\uDDF0 工具' : '\uD83E\uDDF0 Tools';
      tl.title = zh ? '工具箱：ATO 的计算器和小工具' : 'Toolbox: ATO calculators and quick tools';
      nav.insertBefore(tl, nav.lastElementChild);
    }
  } catch (e) {}
  /* 从聊天点进解释池：记住回去的地址；子页面左下角出现“回到小竹”按钮 */
  try {
    var home = zh ? 'consultant_cn.html' : 'consultant_en.html';
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a.gl') : null;
      if (a && document.getElementById('chatMessages')) {
        try { sessionStorage.setItem('zdReturn', location.pathname.split('/').pop() + '#chat'); } catch (e) {}
      }
    }, true);
    if (!document.getElementById('chatMessages')) {
      var ret = null;
      try { ret = sessionStorage.getItem('zdReturn'); } catch (e) {}
      if (ret) {
        var st2 = document.createElement('style');
        st2.textContent = '#zdBack{position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));z-index:9998;' +
          'background:var(--accent,#60A5FA);color:var(--bg,#0D1B2A);border-radius:999px;padding:10px 16px;font:600 14px/1 var(--sans,system-ui,sans-serif);text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.35)}';
        document.head.appendChild(st2);
        var back = document.createElement('a');
        back.id = 'zdBack'; back.href = ret; back.className = 'no-arrow';
        back.textContent = zh ? '\u2190 回到小竹' : '\u2190 Return to Xiao Zhu';
        document.body.appendChild(back);
      }
    }
  } catch (e) {}
})();
