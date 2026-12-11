/* boost.js - the things people expect from a search home page, done Chausima's way:
   suggestions while you type, recent searches, instant answers (sums, definitions, weather, time),
   a command bar (Ctrl+K or /), and a bottom tab bar on phones.
   Needs home.js (it calls ChzBoost.answer) and lang.js. Nothing leaves the browser except the lookups
   themselves (Wikipedia, the free dictionary, Open-Meteo), and recent searches stay on this device. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var SAFE = document.body.getAttribute("data-mode") === "safe";
  var T = function (k, v) { return window.ChzLang ? ChzLang.t(k, v) : k; };
  var ic = function (n, s) { return window.SKI ? SKI(n, s) : ""; };
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var RKEY = SAFE ? "chz.recent.safe" : "chz.recent";
  function recent() { return store.get(RKEY, []); }
  function remember(q) {
    q = q.trim(); if (!q || q.length > 120) return;
    var r = recent().filter(function (x) { return x.toLowerCase() !== q.toLowerCase(); });
    r.unshift(q); store.set(RKEY, r.slice(0, 20));
  }
  function forget(q) { store.set(RKEY, recent().filter(function (x) { return x !== q; })); }

  /* ---------- the apps, for suggestions and the command bar ---------- */
  var APPS = [
    ["Mail", "https://mail.chausima.com/", "mail", "#E0432E", "email inbox write"],
    ["Suite", "https://suite.chausima.com/", "note", "#3554D1", "documents write grid present notebook office"],
    ["Design", "https://design.chausima.com/", "palette", "#F2A33A", "photo vector video audio draw"],
    ["CTube", "/ctube/", "play", "#9B3B6E", "videos youtube watch"],
    ["HWL AI", "https://hwlai.civilinitiatives.org/", "sparkle", "#8B3F9E", "ask chat ai help"],
    ["Send", "https://send.chausima.com/", "arrow", "#16916B", "files transfer share big"],
    ["Board", "https://board.chausima.com/", "brush", "#A8502F", "whiteboard draw together"],
    ["SK Code", "https://games.civilinitiatives.org/editor/", "rabbit", "#3F7FA6", "scratch games make code blocks"],
    ["Spire OS", "/os/", "window", "#111113", "download operating system linux windows"],
    ["Homework Launchpad", "https://civilinitiatives.org/", "rocket", "#3554D1", "school homework launchpad"],
    ["Safe Search", "/s-web/", "shield", "#16916B", "children kids safe"],
    ["Chausima Account", "/account/", "user", "#5D6B4E", "sign in settings profile password"]
  ];
  function appMatches(q) {
    q = q.toLowerCase(); if (q.length < 2) return [];
    return APPS.filter(function (a) { return a[0].toLowerCase().indexOf(q) === 0 || (" " + a[4]).indexOf(" " + q) >= 0; }).slice(0, 2);
  }

  /* ---------- suggestions under the search box ---------- */
  var form = $("sb"), input = $("q");
  if (!form || !input) return;
  var box = document.createElement("div"); box.className = "sugg"; box.id = "sugg"; box.setAttribute("role", "listbox"); box.hidden = true;
  form.parentNode.insertBefore(box, form.nextSibling);
  input.setAttribute("role", "combobox"); input.setAttribute("aria-autocomplete", "list"); input.setAttribute("aria-controls", "sugg"); input.setAttribute("aria-expanded", "false");
  var items = [], sel = -1, timer = 0, ask = 0;
  function close() { box.hidden = true; input.setAttribute("aria-expanded", "false"); sel = -1; }
  function go(q) { input.value = q; close(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true })); }
  function draw(list) {
    items = list; sel = -1;
    if (!list.length) return close();
    box.innerHTML = list.map(function (it, i) {
      return '<div class="sg" role="option" id="sg' + i + '" data-i="' + i + '">' +
        '<span class="sg-i"' + (it.bg ? ' style="background:' + it.bg + ';color:#fff"' : "") + ">" + ic(it.icon) + "</span>" +
        '<span class="sg-t">' + it.html + "</span>" + (it.kind === "recent" ? '<button type="button" class="sg-x" data-x="' + i + '" aria-label="Remove from recent searches">' + ic("cross", "1em") + "</button>" : "") +
        (it.kind === "app" ? '<span class="sg-k">' + esc(T("openApp")) + "</span>" : "") + "</div>";
    }).join("");
    box.hidden = false; input.setAttribute("aria-expanded", "true");
  }
  function hl(text, q) {
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    return i < 0 ? esc(text) : esc(text.slice(0, i)) + "<b>" + esc(text.slice(i, i + q.length)) + "</b>" + esc(text.slice(i + q.length));
  }
  function suggest() {
    var q = input.value.trim(), mine = ++ask;
    var rec = recent().filter(function (r) { return !q || r.toLowerCase().indexOf(q.toLowerCase()) >= 0; }).slice(0, q ? 3 : 6)
      .map(function (r) { return { kind: "recent", icon: "clock", q: r, html: hl(r, q) }; });
    var apps = SAFE ? [] : appMatches(q).map(function (a) { return { kind: "app", icon: a[2], bg: a[3], url: a[1], html: "<b>" + esc(a[0]) + "</b>" }; });
    draw(apps.concat(rec));
    if (q.length < 2) return;
    var w = window.ChzLang ? ChzLang.wiki() : "en"; if (SAFE && w === "en") w = "simple";
    fetch("https://" + w + ".wikipedia.org/w/api.php?action=opensearch&limit=6&namespace=0&format=json&origin=*&search=" + encodeURIComponent(q))
      .then(function (r) { return r.json(); }).then(function (j) {
        if (mine !== ask) return;
        var seen = {}; rec.forEach(function (r) { seen[r.q.toLowerCase()] = 1; });
        var more = (j[1] || []).filter(function (s) { return !seen[s.toLowerCase()]; }).slice(0, 7 - rec.length - apps.length)
          .map(function (s) { return { kind: "suggest", icon: "search", q: s, html: hl(s, q) }; });
        draw(apps.concat(rec, more));
      }).catch(function () {});
  }
  function move(d) {
    if (box.hidden || !items.length) return;
    var n = items.length; sel = ((sel + 1 + d + n + 1) % (n + 1)) - 1;
    [].forEach.call(box.children, function (c, i) { c.classList.toggle("on", i === sel); });
    if (sel >= 0) { input.setAttribute("aria-activedescendant", "sg" + sel); if (items[sel].q) input.value = items[sel].q; }
    else input.removeAttribute("aria-activedescendant");
  }
  function pick(i) {
    var it = items[i]; if (!it) return;
    if (it.kind === "app") { location.href = it.url; return; }
    go(it.q);
  }
  input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(suggest, 110); });
  input.addEventListener("focus", function () { if (!document.body.classList.contains("found") || !input.value) suggest(); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); if (box.hidden) suggest(); else move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Escape") { if (!box.hidden) { e.preventDefault(); close(); } }
    else if (e.key === "Enter" && sel >= 0) { e.preventDefault(); pick(sel); }
  });
  box.addEventListener("mousedown", function (e) { e.preventDefault(); });
  box.addEventListener("click", function (e) {
    var x = e.target.closest("[data-x]");
    if (x) { forget(items[+x.dataset.x].q); suggest(); input.focus(); return; }
    var r = e.target.closest("[data-i]"); if (r) pick(+r.dataset.i);
  });
  input.addEventListener("blur", function () { setTimeout(close, 120); });
  form.addEventListener("submit", function () { remember(input.value); close(); }, true);

  /* ---------- instant answers ---------- */
  /* a careful little calculator: + - * / ^ % brackets, no eval */
  function calc(src) {
    if (/\d\s+[\d.(]/.test(src)) return null;
    var s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/,/g, "").replace(/\s+/g, "");
    if (!/^[\d.+\-*/^%()]+$/.test(s) || !/\d/.test(s) || !/[+\-*/^%]/.test(s.replace(/^-/, ""))) return null;
    var pos = 0;
    function peek() { return s[pos]; }
    function num() { var m = /^\d*\.?\d+/.exec(s.slice(pos)); if (!m) throw 0; pos += m[0].length; return parseFloat(m[0]); }
    function atom() {
      if (peek() === "-") { pos++; return -atom(); }
      if (peek() === "(") { pos++; var v = expr(); if (peek() !== ")") throw 0; pos++; return v; }
      var n = num(); if (peek() === "%") { pos++; n /= 100; } return n;
    }
    function power() { var b = atom(); if (peek() === "^") { pos++; return Math.pow(b, power()); } return b; }
    function term() { var v = power(); while (peek() === "*" || peek() === "/") { var o = s[pos++], r = power(); v = o === "*" ? v * r : v / r; } return v; }
    function expr() { var v = term(); while (peek() === "+" || peek() === "-") { var o = s[pos++], r = term(); v = o === "+" ? v + r : v - r; } return v; }
    try { var v = expr(); if (pos !== s.length || !isFinite(v)) return null; return Math.round(v * 1e10) / 1e10; } catch (e) { return null; }
  }
  var WX = { 0: ["Clear sky", "sun"], 1: ["Mostly clear", "sun"], 2: ["Partly cloudy", "cloud"], 3: ["Cloudy", "cloud"], 45: ["Fog", "cloud"], 48: ["Fog", "cloud"],
    51: ["Light drizzle", "rain"], 53: ["Drizzle", "rain"], 55: ["Heavy drizzle", "rain"], 61: ["Light rain", "rain"], 63: ["Rain", "rain"], 65: ["Heavy rain", "rain"],
    71: ["Light snow", "snow"], 73: ["Snow", "snow"], 75: ["Heavy snow", "snow"], 80: ["Showers", "rain"], 81: ["Showers", "rain"], 82: ["Heavy showers", "rain"], 95: ["Thunderstorm", "storm"], 96: ["Thunderstorm", "storm"], 99: ["Thunderstorm", "storm"] };
  function card(html) { var c = document.createElement("div"); c.className = "answer"; c.innerHTML = html; return c; }
  function answer(q, res) {
    var place = res.querySelector(".rgrid"); if (!place) return;
    var put = function (el) { res.insertBefore(el, res.firstChild); };
    var m, low = q.toLowerCase().trim();
    var sum = calc(low.replace(/^(what is|what's|calculate|work out)\s+/, "").replace(/[=?]+$/, ""));
    if (sum !== null) {
      put(card('<p class="a-k">' + ic("calc") + " " + esc(T("calculator")) + '</p><p class="a-q">' + esc(q.replace(/[=?]+$/, "")) + ' =</p><p class="a-big">' + esc(String(sum)) + "</p>"));
      return;
    }
    if (/^(time|what time is it|the time)\??$/.test(low)) {
      put(card('<p class="a-k">' + ic("clock") + " " + esc(T("timeNow")) + '</p><p class="a-big">' + esc(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })) + '</p><p class="a-q">' + esc(new Date().toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" })) + "</p>"));
      return;
    }
    if ((m = /^(?:define|definition of|meaning of|what does)\s+([a-z' -]{2,40}?)(?:\s+mean)?\??$/.exec(low))) {
      var word = m[1].trim();
      fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word)).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j || !j[0]) return;
        var e = j[0], defs = [];
        (e.meanings || []).slice(0, 3).forEach(function (mm) { var d = (mm.definitions || [])[0]; if (d) defs.push("<li><i>" + esc(mm.partOfSpeech) + "</i> " + esc(d.definition) + "</li>"); });
        put(card('<p class="a-k">' + ic("book") + " " + esc(T("dictionary")) + '</p><p class="a-big serif">' + esc(e.word) + (e.phonetic ? ' <span class="a-ph">' + esc(e.phonetic) + "</span>" : "") + "</p><ol>" + defs.join("") + "</ol>"));
      }).catch(function () {});
      return;
    }
    if ((m = /^(?:weather|forecast)(?:\s+(?:in|for|at))?\s*(.*?)\??$/.exec(low)) || (m = /^(.+?)\s+weather\??$/.exec(low))) {
      var town = (m[1] || "").trim() || "London";
      fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&name=" + encodeURIComponent(town)).then(function (r) { return r.json(); }).then(function (g) {
        var p = (g.results || [])[0]; if (!p) return;
        return fetch("https://api.open-meteo.com/v1/forecast?latitude=" + p.latitude + "&longitude=" + p.longitude + "&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4")
          .then(function (r) { return r.json(); }).then(function (w) {
            var c = w.current || {}, d = w.daily || {}, k = WX[c.weather_code] || ["", "sun"];
            var days = (d.time || []).map(function (t, i) {
              var kk = WX[d.weather_code[i]] || ["", "sun"];
              return '<div class="a-day"><b>' + esc(i ? new Date(t).toLocaleDateString([], { weekday: "short" }) : T("today2")) + "</b>" + ic(kk[1], "1.4em") + "<span>" + Math.round(d.temperature_2m_max[i]) + "° <small>" + Math.round(d.temperature_2m_min[i]) + "°</small></span></div>";
            }).join("");
            put(card('<p class="a-k">' + ic("pin") + " " + esc(p.name + (p.country ? ", " + p.country : "")) + '</p><div class="a-wx"><p class="a-big">' + Math.round(c.temperature_2m) + '°C</p><p class="a-q">' + ic(k[1]) + " " + esc(k[0]) + " · " + esc(T("wind", { n: Math.round(c.wind_speed_10m) })) + '</p></div><div class="a-days">' + days + '</div><p class="a-src">Open-Meteo</p>'));
          });
      }).catch(function () {});
    }
  }

  /* ---------- command bar: Ctrl+K, or / to jump to search ---------- */
  var pal = null;
  function palette() {
    if (pal) { pal.hidden = false; pal.querySelector("input").value = ""; window.__palRender(""); pal.querySelector("input").focus(); return; }
    pal = document.createElement("div"); pal.className = "pal"; pal.setAttribute("role", "dialog"); pal.setAttribute("aria-modal", "true"); pal.setAttribute("aria-label", T("cmdTitle"));
    pal.innerHTML = '<div class="pal-box"><div class="pal-in">' + ic("search") + '<input type="text" autocomplete="off" aria-label="' + esc(T("cmdTitle")) + '" placeholder="' + esc(T("cmdPh")) + '"><kbd>Esc</kbd></div><div class="pal-list" role="listbox"></div></div>';
    document.body.appendChild(pal);
    var inp = pal.querySelector("input"), list = pal.querySelector(".pal-list"), rows = [], at = 0;
    window.__palRender = render;
    function render(q) {
      q = q.toLowerCase().trim();
      var acts = APPS.map(function (a) { return { t: a[0], s: a[4], icon: a[2], bg: a[3], run: function () { location.href = a[1]; } }; });
      acts.push({ t: T("cmdSearch"), s: "search find web", icon: "search", run: function () { close2(); input.focus(); } });
      if (window.ChzLang) ["en", "hi", "gu", "bho"].forEach(function (l) { acts.push({ t: T("cmdLang") + ": " + { en: "English", hi: "हिन्दी", gu: "ગુજરાતી", bho: "भोजपुरी" }[l], s: "language " + l, icon: "globe", run: function () { ChzLang.set(l); close2(); } }); });
      acts.push({ t: T("cmdClear"), s: "history recent clear forget", icon: "trash", run: function () { store.set(RKEY, []); close2(); } });
      rows = acts.filter(function (a) { return !q || (a.t + " " + a.s).toLowerCase().indexOf(q) >= 0; });
      if (q && !rows.length) rows = [{ t: T("cmdWeb", { q: q }), icon: "search", run: function () { close2(); go(q); } }];
      at = 0; paint();
    }
    function paint() {
      list.innerHTML = rows.map(function (r, i) { return '<div class="pal-r' + (i === at ? " on" : "") + '" data-r="' + i + '" role="option"><span class="sg-i"' + (r.bg ? ' style="background:' + r.bg + ';color:#fff"' : "") + ">" + ic(r.icon) + "</span>" + esc(r.t) + "</div>"; }).join("");
      var on = list.querySelector(".on"); if (on) on.scrollIntoView({ block: "nearest" });
    }
    function close2() { pal.hidden = true; }
    inp.addEventListener("input", function () { render(inp.value); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); at = Math.min(rows.length - 1, at + 1); paint(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); at = Math.max(0, at - 1); paint(); }
      else if (e.key === "Enter") { e.preventDefault(); if (rows[at]) rows[at].run(); }
      else if (e.key === "Escape") { e.preventDefault(); close2(); }
    });
    list.addEventListener("click", function (e) { var r = e.target.closest("[data-r]"); if (r) rows[+r.dataset.r].run(); });
    pal.addEventListener("mousedown", function (e) { if (e.target === pal) close2(); });
    render(""); inp.focus();
  }
  document.addEventListener("keydown", function (e) {
    var typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "") || (document.activeElement && document.activeElement.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette(); }
    else if (e.key === "/" && !typing) { e.preventDefault(); input.focus(); input.select(); }
  });

  /* ---------- phones: a bottom tab bar, like an app ---------- */
  var tabs = document.createElement("nav"); tabs.className = "tabbar"; tabs.setAttribute("aria-label", T("tabs"));
  var TAB = [["home", T("tabHome"), SAFE ? "/s-web/" : "/"], ["search", T("search"), "#search"], ["box", T("tabApps"), "#apps"], ["play", "CTube", "/ctube/"], ["user", T("account"), "/account/"]];
  tabs.innerHTML = TAB.map(function (t, i) { return '<a href="' + t[2] + '"' + (i === 0 ? ' aria-current="page"' : "") + ">" + ic(t[0], "1.45em") + "<span>" + esc(t[1]) + "</span></a>"; }).join("");
  document.body.appendChild(tabs);
  tabs.addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    var h = a.getAttribute("href");
    if (h === "#search") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); input.focus(); }
    else if (h === "#apps") { e.preventDefault(); palette(); }
    else if (h === (SAFE ? "/s-web/" : "/") && location.search) { e.preventDefault(); history.pushState(null, "", h); dispatchEvent(new PopStateEvent("popstate")); window.scrollTo(0, 0); }
  });
  document.addEventListener("chz-lang", function () {
    [].forEach.call(tabs.querySelectorAll("span"), function (s, i) { s.textContent = TAB[i][1] = [T("tabHome"), T("search"), T("tabApps"), "CTube", T("account")][i]; });
  });

  window.ChzBoost = { answer: answer, palette: palette, remember: remember };
})();
