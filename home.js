/* Chausima Search, shared by chausima.com (open search, for everyone) and chausima.com/s-web (Safe Search:
   only results from websites checked for children). <body data-mode="open|safe">. Needs lang.js first. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var body = document.body, SAFE_MODE = body.getAttribute("data-mode") === "safe";
  var T = function (k, v) { return window.ChzLang ? ChzLang.t(k, v) : k; };
  var API = "https://auth.chausima.com";
  function brand() { return window.ChzLang && ChzLang.lang !== "en" ? ChzLang.name() : "Chausima"; }

  /* Safe Search keeps a result only when its address is on this list (a site, or a part of one) */
  var SAFE = ["bbc.co.uk/bitesize", "bbc.co.uk/newsround", "bbc.co.uk/teach", "britannica.com", "britishmuseum.org", "cam.ac.uk", "chausima.com", "chemguide.co.uk", "civilinitiatives.org", "codecademy.com/resources", "coolgeography.co.uk", "corbettmaths.com", "developer.mozilla.org/en-US", "docs.python.org/3", "dogonews.com", "ducksters.com", "en.scratch-wiki.info", "esa.int/kids", "gov.uk", "gutenberg.org", "historic-uk.com", "historyextra.com", "internetgeography.net", "khanacademy.org", "kiddle.co", "kids.kiddle.co", "kids.nationalgeographic.com", "mathsgenie.co.uk", "mathsisfun.com", "metmuseum.org", "metoffice.gov.uk/weather", "mrbartonmaths.com", "nasa.gov", "nasa.gov/learning-resources", "natgeokids.com/uk", "nationalgallery.org.uk", "nationalgeographic.com", "nhm.ac.uk", "nhm.ac.uk/discover", "nhs.uk", "ox.ac.uk", "parliament.uk/education", "physicsandmathstutor.com", "physicsclassroom.com", "revisionworld.com", "rmg.co.uk", "rmg.co.uk/stories", "rspb.org.uk", "s-cool.co.uk", "savemyexams.com", "sciencekids.co.nz", "sciencemuseum.org.uk", "scratch.mit.edu/ideas", "simple.wikipedia.org", "spaceplace.nasa.gov", "tate.org.uk/kids", "tutor2u.net", "un.org/en", "w3schools.com", "who.int", "worldbank.org/en", "wwf.org.uk"];
  function safeUrl(u) {
    try {
      var x = new URL(u), h = x.hostname.replace(/^www\./, ""), p = x.pathname;
      return SAFE.some(function (s) {
        var i = s.indexOf("/"), d = i < 0 ? s : s.slice(0, i), path = i < 0 ? "" : s.slice(i);
        return (h === d || h.slice(-d.length - 1) === "." + d) && (!path || p.indexOf(path) === 0);
      });
    } catch (e) { return false; }
  }

  var APPS = [
    ["Mail", "https://mail.chausima.com/", "#E0432E", '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M4.5 7l7.5 6 7.5-6"/>'],
    ["Suite", "https://suite.chausima.com/", "#3554D1", '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4M9.5 12h6M9.5 15h6M9.5 18h4"/>'],
    ["Design", "https://design.chausima.com/", "#F2A33A", '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.9 1.8-1.8 0-1.2-1-1.6-1-2.6 0-1 .8-1.6 1.8-1.6h2.1a3.8 3.8 0 0 0 3.8-3.8C20.5 6.9 16.7 3.5 12 3.5z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="10" r="1"/>'],
    ["HWL AI", "https://hwlai.civilinitiatives.org/", "#8B3F9E", '<path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/>'],
    ["Send", "https://send.chausima.com/", "#16916B", '<path d="M4 12l15.5-7.5L16 20l-4-6z"/><path d="M12 14l7.5-9.5"/>'],
    ["Board", "https://board.chausima.com/", "#A8502F", '<rect x="3.5" y="4.5" width="17" height="12" rx="1.5"/><path d="M7 13l3-3 2.5 2L16 8.5M9 20l3-3.5 3 3.5"/>'],
    ["SK Code", "https://games.civilinitiatives.org/editor/", "#3F7FA6", '<path d="M8.5 9C7 6 7 3 8.3 2.5S10.8 4 11 8.5M15.5 9C17 6 17 3 15.7 2.5S13.2 4 13 8.5"/><ellipse cx="12" cy="15" rx="6.5" ry="6.5"/><path d="M9.5 15.5l-1.5 1.5 1.5 1.5M14.5 15.5l1.5 1.5-1.5 1.5"/>'],
    ["π Explorer", "/finder/", "#F5A524", '<circle cx="12" cy="12" r="8.5"/><path d="M7.5 9h9M10 9v7M14 9v5.5c0 1 .6 1.5 1.5 1.5"/>'],
    ["CTube", "/ctube/", "#9B3B6E", '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/>'],
    ["HWL Browser", "https://net.chausima.com/", "#B86A2E", '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5S14.5 17.9 12 20.5C9.5 17.9 8.4 15.1 8.4 12S9.5 6.1 12 3.5z"/>'],
    ["Launchpad", "https://civilinitiatives.org/", "#111113", '<path d="M12 3c3 2.5 4 6 3.6 9.5H8.4C8 9 9 5.5 12 3z"/><path d="M8.6 12.5L6 16l3-.8M15.4 12.5L18 16l-3-.8"/>'],
    ["@account", "/account/", "#5D6B4E", '<circle cx="12" cy="9" r="3.5"/><path d="M5 19.5c1.2-3.4 4-5 7-5s5.8 1.6 7 5"/>']
  ];
  function drawApps() {
    var nav = $("apps"); if (!nav) return;
    nav.innerHTML = APPS.map(function (a, i) {
      var name = a[0].charAt(0) === "@" ? T(a[0].slice(1)) : a[0];
      var about = T("app" + a[0].replace(/[^A-Za-z]/g, ""));
      if (about.indexOf("app") === 0) about = "";
      return '<a href="' + a[1] + '"' + (i === 0 ? ' class="wide"' : "") + '><i style="background:' + a[2] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + a[3] + "</svg></i>" +
        "<span><b>" + esc(name) + "</b>" + (about ? "<small>" + esc(about) + "</small>" : "") + "</span>" + (i === 0 ? '<span class="btn main small">' + esc(T("open")) + "</span>" : "") + "</a>";
    }).join("");
  }

  /* signed in with a Chausima Account? show their name */
  var tok = null; try { tok = localStorage.getItem("chz.session"); } catch (e) {}
  if (tok) fetch(API + "/chausima-id/me", { method: "POST", headers: { Authorization: "Chausima " + tok, "content-type": "application/json" }, body: "{}" })
    .then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) return; var w = $("who"), n = j.user.name || j.user.username;
      w.className = "who"; w.removeAttribute("data-t"); w.innerHTML = "<i></i>"; w.firstChild.textContent = n.charAt(0).toUpperCase(); w.appendChild(document.createTextNode(n.split(" ")[0])); firstName = n.split(" ")[0]; greet();
    }).catch(function () {});

  var SPARK = '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" style="vertical-align:-.17em;margin-right:6px" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/></svg>';
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function strip(h) { var d = document.createElement("div"); d.innerHTML = String(h || ""); return d.textContent; }
  function aiUrl(q) { return "https://hwlai.civilinitiatives.org/" + (q ? "#q=" + encodeURIComponent(q.slice(0, 500)) : ""); }
  var home = SAFE_MODE ? "/s-web/" : "/";
  var current = "";

  function search(q) {
    current = q;
    body.classList.add("found"); body.classList.remove("intro");
    document.title = q + " - " + (SAFE_MODE ? T("safeTitle") + " - " + brand() : brand());
    var res = $("res");
    res.innerHTML = '<div class="aibox"><p>' + esc(T("explained")) + '</p><a class="ai" style="text-decoration:none" href="' + esc(aiUrl(q)) + '">' + SPARK + esc(T("askAi")) + '</a></div><div class="rgrid"><div class="rmain"><p class="rh">' + esc(T("searching")) + '</p><div id="rw"></div></div><aside class="rside"><div id="rk"></div><div id="rv"></div></aside></div>';
    if (window.ChzBoost) ChzBoost.answer(q, res);
    var found = 0, done = 0;
    var site = !SAFE_MODE && siteOf(q);
    if (site) {
      var go = document.createElement("a"); go.className = "hit gohit"; found++; go.href = "https://" + site + "/";
      go.innerHTML = "<b>" + esc(T("goTo", { h: site })) + "</b><small>https://" + esc(site) + "/</small>";
      $("rw").parentNode.insertBefore(go, $("rw"));
      addSite(site);
    }
    function fin() { if (++done < 3 || q !== current) return; res.querySelector(".rh").textContent = found ? T("results", { q: q }) : T("nothing", { q: q }); }
    function sec(id, name) { var s = $(id); s.innerHTML = '<p class="sec">' + esc(name) + "</p>"; return s; }
    function hit(s, title, url, shown, about) { found++; var a = document.createElement("a"); a.className = "hit"; a.href = url;
      a.innerHTML = "<b>" + esc(title) + "</b><small>" + esc(shown) + "</small><span>" + esc(about) + "</span>"; s.appendChild(a); }
    // the web: our own index (Safe Search asks for more and keeps only checked sites)
    fetch(API + "/search/v1?query=" + encodeURIComponent(q) + "&maximumRecords=" + (SAFE_MODE ? 60 : 12)).then(function (r) { return r.json(); }).then(function (j) {
      if (q !== current) return;
      var items = ((j.channels || [])[0] || {}).items || [];
      if (SAFE_MODE) items = items.filter(function (it) { return safeUrl(it.link); }).slice(0, 10);
      if (items.length) { var s = sec("rw", T("fromWeb")); items.forEach(function (it) { var sh = it.link.replace(/^https?:\/\//, "").slice(0, 70); hit(s, strip(it.title) || sh, it.link, sh, strip(it.description).slice(0, 200)); }); }
      else if (!SAFE_MODE && !site) addBox();
    }).catch(function () {}).then(fin);
    // videos: CTube's list of channels
    fetch("/ctube/feed.json").then(function (r) { return r.json(); }).then(function (f) {
      if (q !== current) return;
      var words = q.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 2; }), ch = {};
      (f.channels || []).forEach(function (c) { ch[c.id] = c.name; });
      var v = (f.videos || []).map(function (x) { var t = (x.t + " " + x.d).toLowerCase(), sc = 0; words.forEach(function (w) { if (t.indexOf(w) >= 0) sc += x.t.toLowerCase().indexOf(w) >= 0 ? 3 : 1; }); return [sc, x]; })
        .filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 4);
      if (v.length) { var s = sec("rv", T("videos")); v.forEach(function (x) { hit(s, x[1].t, "https://www.youtube-nocookie.com/embed/" + x[1].id, (ch[x[1].c] || "YouTube") + " · YouTube", (x[1].d || "").slice(0, 140)); }); }
    }).catch(function () {}).then(fin);
    // Wikipedia in the chosen language (Safe Search in English uses Simple English Wikipedia)
    var w = window.ChzLang ? ChzLang.wiki() : "en";
    if (SAFE_MODE && w === "en") w = "simple";
    wiki(w, q).then(function (h) { return h.length >= 2 || w === "en" || w === "simple" ? [w, h] : wiki("en", q).then(function (e) { return [e.length ? "en" : w, e.length ? e : h]; }); })
      .then(function (r) {
        if (q !== current) return;
        var lw = r[0], h = r[1];
        if (h.length) { var s = sec("rk", T("wikipedia")); h.forEach(function (x) { var path = encodeURIComponent(x.title.replace(/ /g, "_")); hit(s, x.title, "https://" + lw + ".m.wikipedia.org/wiki/" + path, lw + ".wikipedia.org/wiki/" + x.title.replace(/ /g, "_"), strip(x.snippet) + "…"); }); }
      }).catch(function () {}).then(fin);
  }
  /* "flipkart.com", "https://www.bbc.co.uk/news" -> the site's name; anything else -> null */
  function siteOf(q) {
    if (/\s/.test(q) || q.indexOf(".") < 0) return null;
    try {
      var u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(q) ? q : "https://" + q);
      var h = u.hostname.toLowerCase();
      return /^([a-z0-9\u0900-\u0aff-]+\.)+([a-z]{2,24}|xn--[a-z0-9-]+|[\u0900-\u0aff]+)$/.test(h) ? h.replace(/^www\./, "www.") : null;
    } catch (e) { return null; }
  }
  /* ask Chausima Search to read a website (it's crawled within hours) */
  function addSite(h, done) {
    return fetch(API + "/search/v1/add", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url: h }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (done) done(j); }).catch(function () { if (done) done({ ok: false, error: "network" }); });
  }
  function addBox() {
    var box = document.createElement("form"); box.className = "addbox";
    box.innerHTML = "<b>" + esc(T("addTitle")) + "</b><p>" + esc(T("addHint")) + '</p><div><input type="text" inputmode="url" autocomplete="off" placeholder="' + esc(T("addPh")) + '" aria-label="' + esc(T("addTitle")) + '"><button type="submit">' + esc(T("addBtn")) + '</button></div><p class="msg" aria-live="polite"></p>';
    box.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = box.querySelector("input").value.trim(), msg = box.querySelector(".msg");
      var h = siteOf(v); if (!h) { msg.textContent = T("addFail", { e: v || "?" }); return; }
      box.querySelector("button").disabled = true;
      addSite(h, function (j) {
        box.querySelector("button").disabled = false;
        msg.textContent = j.ok ? T("added", { h: j.host || h }) : T("addFail", { e: j.error || "?" });
      });
    });
    $("rw").appendChild(box);
  }
  function wiki(w, q) {
    return fetch("https://" + w + ".wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=6&srsearch=" + encodeURIComponent(q))
      .then(function (r) { return r.json(); }).then(function (j) { return (j.query && j.query.search) || []; }).catch(function () { return []; });
  }

  $("sb").addEventListener("submit", function (e) {
    e.preventDefault(); var q = $("q").value.trim(); if (!q) return;
    try { history.pushState(null, "", home + "?q=" + encodeURIComponent(q)); } catch (x) {}
    search(q);
  });
  $("ai").addEventListener("click", function () { location.href = aiUrl($("q").value.trim()); });
  function fromUrl() {
    var q = new URLSearchParams(location.search).get("q");
    if (q) { $("q").value = q; search(q); } else { current = ""; body.classList.remove("found"); $("res").innerHTML = ""; document.title = SAFE_MODE ? T("safeTitle") + " - " + brand() : brand(); }
  }
  addEventListener("popstate", fromUrl);
  document.addEventListener("chz-lang", function () { drawApps(); if (current) search(current); else fromUrl(); });
  /* "Good evening, Shiv" */
  var firstName = "";
  function greet() {
    var g = $("greet"); if (!g || SAFE_MODE) return;
    var h = new Date().getHours(), k = h < 12 ? "morning" : h < 18 ? "afternoon" : "evening";
    g.textContent = T(k) + (firstName ? ", " + firstName : "");
  }
  /* Today on Chausima: real things only (Spire OS's build, what's popular on CTube, what's new) */
  var IC = {
    os: '<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8 20h8M12 16.5V20"/>',
    tube: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/>',
    mail: '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M4.5 7l7.5 6 7.5-6"/><path d="M15 15.5l2 2 3-3.5"/>'
  };
  function row(href, bg, icon, title, sub, extra) {
    return '<a class="trow" href="' + esc(href) + '"><span class="tdot" style="background:' + bg + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + icon + "</svg></span><span style=\"min-width:0;flex:1\"><b>" + esc(title) + "</b><small>" + esc(sub) + "</small>" + (extra || "") + "</span></a>";
  }
  var todayData = { os: null, tube: null };
  function drawToday() {
    var box = $("todayRows"); if (!box) return;
    var os = todayData.os, v = todayData.tube, html = "";
    if (os && os.state === "ready") html += row("/os/", "var(--indigo)", IC.os, T("osReady"), T("osReadySub", { s: (os.size / 1073741824).toFixed(1) }));
    else if (os && os.state === "building") html += row("/os/", "var(--indigo)", IC.os, T("osBuilding"), os.eta ? T("osEta", { t: new Date(os.eta).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }) : os.stage || "");
    else html += row("/os/", "var(--indigo)", IC.os, "Spire OS", T("osAbout"));
    if (v) html += row("/ctube/#v=" + v.id, "var(--plum)", IC.tube, T("popularCtube"), v.t);
    html += row("https://mail.chausima.com/", "var(--kumkum)", IC.mail, T("mailNew"), T("mailNewSub"));
    box.innerHTML = html;
  }
  if ($("todayRows")) {
    drawToday();
    fetch(API + "/sk-os/status.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) { todayData.os = j; drawToday(); }).catch(function () {});
    fetch(API + "/ctube-api/popular").then(function (r) { return r.json(); }).then(function (j) { todayData.tube = (j.items || [])[0] || null; drawToday(); }).catch(function () {});
  }
  document.addEventListener("chz-lang", function () { greet(); drawToday(); });
  greet();
  drawApps(); fromUrl();
})();
