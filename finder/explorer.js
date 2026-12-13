/* π Explorer (chausima.com/finder). Free and open source, GNU GPL v3 or later. Chausima Systems.
   Digits come from our server (made each night by hwl-pi, served from auth.chausima.com/pi/) or are worked out in
   this browser by pi-worker.js. Three ways of writing π are searched:
     dec  ordinary digits after "3."            dec-NNN.txt   dec.json    {done, digits, chunks, per}
     let  π in base 26, A=0 … Z=25             let-NNN.txt   let.json    {done, letters, chunks, per}
     bin  binary digits after "11."            bin-NNN.bin   status.json {done, bits, chunks, per}   (per = bits) */
"use strict";
const SRC = new URLSearchParams(location.search).get("src") || "https://auth.chausima.com/pi/";
const $ = (id) => document.getElementById(id), $$ = (s) => [...document.querySelectorAll(s)];
const fmt = (n) => Number(n).toLocaleString("en-GB");
const IMGW = 960;                                     // pixels per row when π's binary digits are drawn as a picture
const NAMES = { dec: "digits", let: "letters", bin: "binary digits" };

/* ---------------- where the digits come from ---------------- */
const meta = { dec: null, let: null, bin: null };    // the server's json for each
const local = { dec: null, let: null, bin: null };   // worked out in this browser
let useLocal = false;
const cache = { dec: new Map(), let: new Map(), bin: new Map() };
function remember(kind, n, data) {                    // keep the first piece and the last few (phones have little memory)
  const m = cache[kind]; m.delete(n); m.set(n, data);
  for (const k of m.keys()) { if (m.size <= 4) break; if (k !== 0) m.delete(k); }
}
function stream(kind) {
  if (useLocal) {
    const d = local[kind]; if (!d) return null;
    const total = kind === "bin" ? d.length * 8 : d.length;
    return { total, per: total, chunks: 1, get: async () => d, local: true };
  }
  const m = meta[kind]; if (!m || !m.done || !m.chunks) return null;
  return { total: m.chunks * m.per, per: m.per, chunks: m.chunks, get: (n, onP) => piece(kind, n, onP) };
}
async function piece(kind, n, onP) {
  if (cache[kind].has(n)) { const d = cache[kind].get(n); remember(kind, n, d); return d; }
  const name = `${kind}-${String(n).padStart(3, "0")}.${kind === "bin" ? "bin" : "txt"}`;
  const r = await fetch(SRC + name);
  if (!r.ok) throw new Error("Couldn't load π's digits from our server (" + r.status + ").");
  const total = +r.headers.get("content-length") || 0, rd = r.body.getReader(), parts = []; let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onP && total && onP(got / total); }
  const buf = new Uint8Array(got); let o = 0; for (const p of parts) { buf.set(p, o); o += p.length; }
  const data = kind === "bin" ? buf : new TextDecoder("latin1").decode(buf);
  remember(kind, n, data); return data;
}
const windows = { dec: null, let: null };           // digits around a match, sent by the server's search
function charAt(kind, k) {                            // kind dec/let, k from 0 (the first digit after "3.")
  const w = !useLocal && windows[kind]; if (w && k >= w.start && k < w.start + w.text.length) return w.text[k - w.start];
  const s = stream(kind); if (!s || k < 0 || k >= s.total) return "";
  const d = s.local ? local[kind] : cache[kind].get(Math.floor(k / s.per)); return d ? d[k % s.per] : "";
}
function bitAt(g) {
  const s = stream("bin"); if (!s || g < 0 || g >= s.total) return -1;
  const d = s.local ? local.bin : cache.bin.get(Math.floor(g / s.per)); if (!d) return -1;
  const k = g % s.per; return (d[k >> 3] >> (7 - (k & 7))) & 1;
}
async function ensure(kind, from, to) {               // load the pieces covering positions from..to
  const s = stream(kind); if (!s || s.local) return;
  const a = Math.max(0, Math.floor(from / s.per)), b = Math.min(s.chunks - 1, Math.floor(Math.max(0, to) / s.per));
  for (let n = a; n <= b; n++) await s.get(n);
}

/* ---------------- how much has been worked out ---------------- */
function showStats() {
  const one = (m, key) => !m ? "…" : m.done ? fmt(m[key]) : "working…";
  $("sDec").textContent = one(meta.dec, "digits"); $("sBin").textContent = one(meta.bin, "bits"); $("sLet").textContent = one(meta.let, "letters");
  const next = [];
  for (const [k, key] of [["dec", "digits"], ["bin", "bits"], ["let", "letters"]]) {
    const m = meta[k]; if (!m) continue;
    if (m.next) next.push(`${fmt(m.next)} ${NAMES[k]}`); else if (m.final) next.push(`${NAMES[k]}: as many as our server can hold`);
  }
  let t = next.length ? "Tonight our server is working out " + next.join(", ") + "." : "Our server works out more of π every night.";
  if (local.dec) t += `  Worked out on this device: ${fmt(local.dec.length)} digits.`;
  $("sNext").textContent = t;
}
async function loadMeta() {
  const get = (f) => fetch(SRC + f, { cache: "no-store" }).then((r) => r.ok ? r.json() : null).catch(() => null);
  [meta.dec, meta.let, meta.bin] = await Promise.all([get("dec.json"), get("let.json"), get("status.json")]);
  if (meta.bin && meta.bin.done && !meta.bin.bits) meta.bin.bits = meta.bin.chunks * meta.bin.per;
  showStats();
}
function setSource(localMode) {
  useLocal = localMode;
  $("srcServer").classList.toggle("on", !localMode); $("srcLocal").classList.toggle("on", localMode);
  $("computeCard").hidden = !localMode;
  idle(localMode
    ? (local.dec ? `${fmt(local.dec.length)} digits worked out on this device. Search away!` : "Press COMPUTE to work out π on this device, from nothing.")
    : (meta.dec && meta.dec.done ? `Searching our server's ${fmt(meta.dec.digits)} digits of π.` : "Our server is still working out π (it does that at night). Press “Work it out here” to make your own."));
  if (mode === "look") look.draw();
}
$("srcServer").onclick = () => setSource(false); $("srcLocal").onclick = () => setSource(true);

/* ---------------- working π out on this device ---------------- */
// Safari caps whole numbers at about a million binary digits, which allows about 100,000 digits of π here
const MAXD = (() => { try { return (1n << 4000000n) > 0n ? 5000000 : 100000; } catch (e) { return 100000; } })();
for (const o of [...$("nDigits").options]) if (+o.value > MAXD) o.remove();
if (MAXD < 1000000) { $("nDigits").value = "100000";
  $("nDigits").insertAdjacentHTML("afterend", '<div class="hint" style="width:100%">This browser can work out about 100,000 digits. Chrome can do millions, and our server has far more.</div>'); }
let worker = null;
$("compute").onclick = () => compute(+$("nDigits").value);
function compute(D, then) {
  if (worker) return;
  const logEl = $("log"), bar = $("cbar").firstChild;
  logEl.innerHTML = ""; bar.style.width = "0";
  const line = (t) => { const d = document.createElement("div"); d.innerHTML = t.replace(/… ok$/, '… <span class="ok">ok</span>'); logEl.appendChild(d); logEl.scrollTop = 1e9; };
  line(`computing π to ${fmt(D)} digits…`); $("compute").disabled = true;
  worker = new Worker("pi-worker.js?v=2");
  worker.onmessage = (e) => {
    const m = e.data;
    if (m.log) line(m.log);
    if (m.progress) bar.style.width = (m.progress * 100).toFixed(1) + "%";
    if (m.error) { line("stopped: " + (/too big|memory/i.test(m.error) ? "that's more than this browser can handle. Try a smaller amount, or search our server's digits." : m.error)); done(); }
    if (m.done) { local.dec = m.dec; local.bin = m.bin; local.let = m.let; bar.style.width = "100%"; done(); setSource(true); showStats(); if (then) then(); }
  };
  function done() { worker.terminate(); worker = null; $("compute").disabled = false; }
  worker.postMessage({ digits: D });
}
/* not found in what this device has worked out? work out ten times more (up to 5 million) and look again */
function workOutMore(kind) {
  const have = local.dec ? local.dec.length : 0, next = [100000, 1000000, 5000000].filter((n) => n <= MAXD).find((n) => n > have);
  if (!useLocal || !next) return false;
  $("nDigits").value = String(next);
  idle(`Not in the first ${fmt(have)} digits yet. Working out ${fmt(next)} digits of π on this device…`);
  compute(next, () => go(kind));
  return true;
}

/* ---------------- the left-hand modes ---------------- */
let mode = "num";
function setMode(m) {
  mode = m;
  $$(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.m === m));
  $$("[data-p]").forEach((p) => { p.hidden = p.dataset.p !== m; });
  if (m === "look") look.draw(); else stopLook();
}
$$(".tabs button").forEach((b) => { b.onclick = () => setMode(b.dataset.m); });
$("qNum").addEventListener("input", () => { $("qNum").value = $("qNum").value.replace(/\D/g, "").slice(0, 12); });
$("qLet").addEventListener("input", () => { $("qLet").value = $("qLet").value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 8); });
$("bday").addEventListener("change", () => { const v = $("bday").value; if (!v) return; const [y, m, d] = v.split("-"); $("qNum").value = d + m + y.slice(2); });
for (const [id, list, input] of [["numEx", ["12", "123", "1234", "12345", "999999"], "qNum"], ["letEx", ["PI", "CAT", "MATH", "LOVE", "PIZZA"], "qLet"]]) {
  for (const x of list) { const b = document.createElement("button"); b.textContent = x; b.onclick = () => { $(input).value = x; go(input === "qNum" ? "num" : "let"); }; $(id).appendChild(b); }
}
$$("[data-clear]").forEach((b) => { b.onclick = () => { $(b.dataset.clear).value = ""; $(b.dataset.clear).focus(); }; });
$("qNum").addEventListener("keydown", (e) => { if (e.key === "Enter") go("num"); });
$("qLet").addEventListener("keydown", (e) => { if (e.key === "Enter") go("let"); });
$$("[data-go]").forEach((b) => { b.onclick = () => go(b.dataset.go); });

/* drawing grid */
let W = 6, H = 6, cells = [];
const SHAPES = {
  π: [6, 6, "000000111111010010010010010010110011"], Heart: [5, 5, "0101011111111110111000100"],
  Smile: [5, 5, "0101001010000001000101110"], Invader: [6, 6, "001100011110110110111111010010100001"], L: [4, 4, "1000100010001111"],
};
function build(w, h, bits) {
  W = w; H = h; cells = bits ? bits.split("").map(Number) : new Array(w * h).fill(0);
  $("shapeLbl").textContent = `DRAW A SHAPE · ${w}×${h}`;
  const g = $("grid"); g.innerHTML = ""; g.style.gridTemplateColumns = `repeat(${w}, 1fr)`; g.style.maxWidth = w * 50 + "px";
  cells.forEach((v, i) => { const c = document.createElement("i"); c.dataset.i = i; if (v) c.className = "on"; g.appendChild(c); });
  $("sizes").innerHTML = "";
  for (const [a, b] of [[4, 4], [5, 5], [6, 6]]) { const s = document.createElement("button"); s.textContent = `${a}×${b}`; if (a === w && b === h) s.className = "on"; s.onclick = () => build(a, b); $("sizes").appendChild(s); }
  for (const [n, [a, b, bitsP]] of Object.entries(SHAPES)) { const s = document.createElement("button"); s.textContent = n; s.onclick = () => build(a, b, bitsP); $("sizes").appendChild(s); }
}
let paint = null;
$("grid").addEventListener("pointerdown", (e) => { const c = e.target.closest("i"); if (!c) return; e.preventDefault(); paint = cells[c.dataset.i] ? 0 : 1; set(c); $("grid").setPointerCapture(e.pointerId); });
$("grid").addEventListener("pointermove", (e) => { if (paint === null) return; const c = document.elementFromPoint(e.clientX, e.clientY); if (c && c.parentNode === $("grid")) set(c); });
addEventListener("pointerup", () => { paint = null; });
function set(c) { cells[c.dataset.i] = paint; c.classList.toggle("on", !!paint); }
$("clearGrid").onclick = () => build(W, H);

/* ---------------- searching ---------------- */
let busy = false, last = null;
function idle(text) { stopAnim(); $("over").hidden = false; $("status").textContent = text; $("bar").hidden = true; $("con").hidden = true; $("tools").hidden = true; $("deep").classList.remove("show"); clearCanvas(); }
function progress(p) { $("bar").hidden = false; $("bar").firstChild.style.width = (p * 100).toFixed(1) + "%"; }

async function go(kind) {
  if (busy) return;
  if (mode === "look") setMode(kind === "shape" ? "shape" : kind);
  const dk = { num: "dec", let: "let", shape: "bin" }[kind];       // which way of writing π this searches
  const s = stream(dk);
  if (!s) { idle(useLocal ? "Press COMPUTE first to work out π on this device." : "Our server hasn't finished working these out yet. Press “Work it out here” to make your own."); return; }
  let q = "";
  if (kind === "num") q = $("qNum").value; else if (kind === "let") q = $("qLet").value;
  if (kind !== "shape" && !q) { idle(kind === "num" ? "Type a number first." : "Type a word first."); return; }
  if (kind === "shape" && !cells.some(Boolean)) { idle("Colour in a few squares first."); return; }
  busy = true; $$("[data-go]").forEach((b) => { b.disabled = true; }); idle(`Searching ${fmt(s.total)} ${NAMES[dk]} of π…`); progress(0);
  try {
    if (kind === "shape") {
      const r = await searchShape(s);
      if (r.found < 0 && workOutMore(kind)) return;
      if (r.found < 0) { idle(`Not found in the first ${fmt(r.scanned)} binary digits. Try fewer squares${$("exact").checked ? ", or untick “empty squares must be black”" : ""}.`); return; }
      const top = Math.floor(r.found / IMGW);
      await ensure("bin", (top - 320) * IMGW, (top + H + 320) * IMGW);
      last = { kind, pos: r.found, w: W, h: H, cells: cells.slice(), exact: $("exact").checked };
      history.replaceState(null, "", `#s=${W}x${H}-${cells.join("")}${last.exact ? "e" : ""}`);
    } else {
      let r = null;
      if (!s.local) {                                 // ask the server to search its own digits: fast, and nothing big to download
        $("status").textContent = `Our server is searching its ${fmt(s.total)} ${NAMES[dk]}…`;
        try {
          const a = await fetch(`${SRC}search?kind=${dk}&q=${encodeURIComponent(q)}`, { cache: "no-store" });
          if (a.ok) { const j = await a.json(); if (j.found !== undefined && !j.error) { r = { found: j.found ? j.pos : -1, count: j.count, scanned: j.scanned }; if (j.found) windows[dk] = { start: j.start, text: j.window }; } }
        } catch (e) { /* no search service yet: read the digits here instead */ }
      }
      if (!r) r = await searchText(s, dk, q);
      if (r.found < 0 && workOutMore(kind)) return;
      if (r.found < 0) { idle(`${q} isn't in the first ${fmt(r.scanned)} ${NAMES[dk]} of π${useLocal ? ". Work out more, or search our server's digits." : " yet. Our server works out more every night."}`); return; }
      const w = windows[dk];
      if (s.local || !w || r.found < w.start || r.found >= w.start + w.text.length) await ensure(dk, r.found - 12000, r.found + 12000);
      last = { kind, dk, q, pos: r.found, count: r.count, scanned: r.scanned };
      history.replaceState(null, "", (kind === "num" ? "#n=" : "#w=") + q);
    }
    reveal(last);
  } catch (e) { idle(String(e.message || e)); }
  finally { busy = false; $$("[data-go]").forEach((b) => { b.disabled = false; }); }
}

async function searchText(s, kind, q) {
  let carry = "", found = -1, count = 0, scanned = 0;
  for (let n = 0; n < s.chunks; n++) {
    $("status").textContent = `Reading ${NAMES[kind]} ${fmt(n * s.per)} to ${fmt(Math.min(s.total, (n + 1) * s.per))} of π…`;
    const d = await s.get(n, (p) => progress((n + p) / s.chunks));
    const hay = carry + d;
    for (let i = hay.indexOf(q); i >= 0; i = hay.indexOf(q, i + 1)) { if (found < 0) found = n * s.per - carry.length + i; count++; }
    scanned = Math.min(s.total, (n + 1) * s.per);
    carry = q.length > 1 ? d.slice(-(q.length - 1)) : "";
    progress((n + 1) / s.chunks);
    if (found >= 0) break;
    await new Promise((r) => setTimeout(r, 0));
  }
  return { found, count, scanned };
}

async function searchShape(s) {
  const exact = $("exact").checked, off = [], want = [];
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const v = cells[r * W + c]; if (v || exact) { off.push(r * IMGW + c); want.push(v); } }
  // check the white squares first: most spots fail on the first one
  const order = off.map((o, i) => i).sort((a, b) => want[b] - want[a]), O = Int32Array.from(order.map((i) => off[i])), V = Uint8Array.from(order.map((i) => want[i]));
  const span = (H - 1) * IMGW + W;
  for (let n = 0; n < s.chunks; n++) {
    $("status").textContent = `Reading binary digits ${fmt(n * s.per)} to ${fmt(Math.min(s.total, (n + 1) * s.per))} of π…`;
    const cur = await s.get(n, (p) => progress((n + p * 0.5) / s.chunks));
    const nxt = n + 1 < s.chunks ? await s.get(n + 1) : null;
    const base = n * s.per, curBits = cur.length * 8;
    const bit = (k) => k < curBits ? (cur[k >> 3] >> (7 - (k & 7))) & 1 : nxt ? (nxt[(k - curBits) >> 3] >> (7 - ((k - curBits) & 7))) & 1 : 0;
    const lim = Math.min(s.per, s.total - base - span);
    let col = base % IMGW;
    for (let p = 0; p < lim; p++, col = col + 1 === IMGW ? 0 : col + 1) {
      if (col > IMGW - W) continue;
      let ok = true;
      for (let j = 0; j < O.length; j++) if (bit(p + O[j]) !== V[j]) { ok = false; break; }
      if (ok) return { found: base + p, scanned: base + p };
      if ((p & 0xFFFFF) === 0) { progress((n + 0.5 + 0.5 * p / lim) / s.chunks); await new Promise((r) => setTimeout(r, 0)); }
    }
  }
  return { found: -1, scanned: s.total };
}

/* ---------------- the reveals ---------------- */
const cv = $("cv"), cx = cv.getContext("2d"); let anim = 0, Wd = 0, Hd = 0;
function fit() { const dpr = devicePixelRatio || 1; Wd = cv.clientWidth; Hd = cv.clientHeight; cv.width = Wd * dpr; cv.height = Hd * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function clearCanvas() { fit(); cx.fillStyle = "#07070B"; cx.fillRect(0, 0, Wd, Hd); }
function stopAnim() { cancelAnimationFrame(anim); anim = 0; }
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function reveal(r) {
  stopAnim(); stopLook(); fit(); $("over").hidden = true; $("tools").hidden = false; $("con").hidden = true; $("deep").classList.remove("show");
  if (r.kind === "shape") revealShape(r); else revealText(r);
}
$("replay").onclick = () => last && reveal(last);
$("share").onclick = () => navigator.clipboard && navigator.clipboard.writeText(location.href).then(() => { $("share").textContent = "COPIED"; setTimeout(() => { $("share").textContent = "COPY LINK"; }, 1500); });

function revealText({ kind, dk, q, pos, count, scanned }) {
  const COLS = 26, ABOVE = 160, start0 = pos - Math.floor((COLS - q.length) / 2) - ABOVE * COLS, t0 = performance.now(), D = 3400;
  const unit = kind === "num" ? "digit" : "letter";
  function frame(now) {
    const t = Math.min(1, (now - t0) / D), e = ease(t);
    const showRows = Math.exp(Math.log(ABOVE * 2) * (1 - e) + Math.log(4.2) * e);   // from hundreds of rows to just a few
    const ch = Hd / showRows, cw = ch * 0.64, x0 = Wd / 2 - (COLS * cw) / 2, y0 = Hd / 2 - (ABOVE + 0.5) * ch;
    cx.fillStyle = "#07070B"; cx.fillRect(0, 0, Wd, Hd);
    const r0 = Math.max(0, Math.floor(-y0 / ch)), r1 = Math.min(ABOVE * 2, Math.ceil((Hd - y0) / ch));
    const text = ch >= 7;
    if (text) { cx.font = `700 ${ch * 0.8}px ${getComputedStyle(document.body).getPropertyValue("--mono")}`; cx.textAlign = "center"; cx.textBaseline = "middle"; }
    for (let r = r0; r < r1; r++) for (let c = 0; c < COLS; c++) {
      const k = start0 + r * COLS + c; if (k < 0) continue;
      const d = charAt(dk, k); if (!d) continue;
      const x = x0 + c * cw, y = y0 + r * ch; if (x + cw < 0 || x > Wd) continue;
      const hit = k >= pos && k < pos + q.length;
      if (!text) { cx.fillStyle = hit ? "#FFC85A" : "rgba(122,124,240,.35)"; cx.fillRect(x, y + ch * 0.15, cw * 0.7, ch * 0.7); continue; }
      if (hit) { cx.shadowColor = "#FFB733"; cx.shadowBlur = ch * 0.5; cx.fillStyle = "#FFE3A1"; }
      else { cx.shadowBlur = 0; cx.fillStyle = `rgba(122,124,240,${0.45 + 0.4 * e})`; }
      cx.fillText(d, x + cw / 2, y + ch / 2);
    }
    cx.shadowBlur = 0;
    if (t > 0.55) { $("deepT").textContent = `${fmt(pos + 1)} ${unit}s deep`; $("deep").classList.add("show"); }
    if (t < 1) anim = requestAnimationFrame(frame);
    else {
      $("conT").innerHTML = `<b>FOUND — POSITION ${fmt(pos + 1)}</b><br><span class="y">${q}</span> (${q.length} ${unit}${q.length > 1 ? "s" : ""}) · ${fmt(count)} occurrence${count === 1 ? "" : "s"} in the first ${fmt(scanned)} ${NAMES[dk]}`;
      $("con").hidden = false;
    }
  }
  anim = requestAnimationFrame(frame);
}

function revealShape({ pos, w, h, cells: cl, exact }) {
  const top = Math.floor(pos / IMGW), left = pos % IMGW, R = 300, r0 = Math.max(0, top - R), rows = top + h + R - r0;
  const img = document.createElement("canvas"); img.width = IMGW; img.height = rows;
  const ix = img.getContext("2d"), id = ix.createImageData(IMGW, rows), px = id.data;
  for (let r = 0; r < rows; r++) for (let c = 0; c < IMGW; c++) {
    const b = bitAt((r0 + r) * IMGW + c), o = (r * IMGW + c) * 4;
    const inside = r0 + r >= top && r0 + r < top + h && c >= left && c < left + w, drawn = inside && cl[(r0 + r - top) * w + (c - left)];
    const v = b === 1 ? 232 : b === 0 ? 14 : 40;
    if (drawn) { px[o] = 245; px[o + 1] = 165; px[o + 2] = 36; } else { px[o] = px[o + 1] = px[o + 2] = v; }
    px[o + 3] = 255;
  }
  ix.putImageData(id, 0, 0);
  const t0 = performance.now(), D = 3600;
  const s0 = Math.max(Wd / IMGW, Hd / rows) * 1.02, s1 = Math.min((Wd * 0.42) / w, (Hd * 0.42) / h);
  const cxA = IMGW / 2, cyA = rows / 2, cxB = left + w / 2, cyB = top - r0 + h / 2;
  function frame(now) {
    const t = Math.min(1, (now - t0) / D), e = ease(t), sc = Math.exp(Math.log(s0) * (1 - e) + Math.log(s1) * e);
    const ux = cxA + (cxB - cxA) * Math.min(1, e * 1.6), uy = cyA + (cyB - cyA) * Math.min(1, e * 1.6);
    cx.fillStyle = "#07070B"; cx.fillRect(0, 0, Wd, Hd);
    cx.imageSmoothingEnabled = sc < 1;
    cx.drawImage(img, Wd / 2 - ux * sc, Hd / 2 - uy * sc, IMGW * sc, rows * sc);
    if (sc > 3) {                                    // a frame round the spot, and a fine grid once the pixels are big
      const bx = Wd / 2 - (ux - left) * sc, by = Hd / 2 - (uy - (top - r0)) * sc;
      cx.strokeStyle = "rgba(255,200,90,.95)"; cx.lineWidth = 2; cx.strokeRect(bx - 4, by - 4, w * sc + 8, h * sc + 8);
      if (sc > 14) { cx.strokeStyle = "rgba(7,7,11,.6)"; cx.lineWidth = 1; cx.beginPath();
        for (let i = -8; i <= w + 8; i++) { cx.moveTo(bx + i * sc, by - 8 * sc); cx.lineTo(bx + i * sc, by + (h + 8) * sc); }
        for (let j = -8; j <= h + 8; j++) { cx.moveTo(bx - 8 * sc, by + j * sc); cx.lineTo(bx + (w + 8) * sc, by + j * sc); } cx.stroke(); }
    }
    if (t > 0.6) { $("deepT").textContent = `${fmt(pos + 1)} binary digits deep`; $("deep").classList.add("show"); }
    if (t < 1) anim = requestAnimationFrame(frame);
    else { $("conT").innerHTML = `<b>SHAPE FOUND · DIGIT ${fmt(pos + 1)}</b><br>row ${fmt(top + 1)}, column ${left + 1} of π drawn ${IMGW} pixels wide${exact ? " · every square matches" : " · your squares are all white here"}`; $("con").hidden = false; }
  }
  anim = requestAnimationFrame(frame);
}

/* ---------------- Look: travel through π ---------------- */
const PAL = ["#111827", "#E0432E", "#F2A33A", "#F5D90A", "#16916B", "#14B8C4", "#3554D1", "#8B3F9E", "#E85A9C", "#F5F5F7"];
const look = {
  fmt: "num", at: 0, drawing: false,
  kind() { return this.fmt === "let" ? "let" : this.fmt === "bw" ? "bin" : "dec"; },
  async draw() {
    stopAnim(); fit(); $("over").hidden = true; $("tools").hidden = true; $("deep").classList.remove("show");
    const kind = this.kind(), s = stream(kind);
    if (!s) { idle(useLocal ? "Press COMPUTE first." : "Our server hasn't worked these out yet."); $("over").hidden = false; return; }
    const z = +$("zoom").value, text = this.fmt === "num" || this.fmt === "let";
    const cw = text ? Math.max(2, z * 0.64) : Math.max(1, z / 2.4), ch = text ? Math.max(3, z) : cw;
    const cols = Math.max(1, Math.floor(Wd / cw)), rows = Math.ceil(Hd / ch) + 1;
    this.at = Math.max(0, Math.min(this.at, s.total - cols * rows)); this.cols = cols; this.rows = rows;
    await ensure(kind, this.at, this.at + cols * rows);
    cx.fillStyle = "#07070B"; cx.fillRect(0, 0, Wd, Hd);
    if (text && ch >= 7) { cx.font = `600 ${ch * 0.78}px ${getComputedStyle(document.body).getPropertyValue("--mono")}`; cx.textAlign = "center"; cx.textBaseline = "middle"; }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const k = this.at + r * cols + c, x = (Wd - cols * cw) / 2 + c * cw, y = r * ch;
      if (this.fmt === "bw") { const b = bitAt(k); if (b < 0) continue; cx.fillStyle = b ? "#E8E8EC" : "#0E0E12"; cx.fillRect(x, y, cw + 0.3, ch + 0.3); continue; }
      const d = charAt(kind, k); if (!d) continue;
      if (this.fmt === "col") { cx.fillStyle = PAL[+d]; cx.fillRect(x, y, cw + 0.3, ch + 0.3); continue; }
      if (ch < 7) { cx.fillStyle = `rgba(122,124,240,${0.2 + (kind === "dec" ? +d / 18 : (d.charCodeAt(0) - 65) / 45)})`; cx.fillRect(x, y, cw * 0.8, ch * 0.8); continue; }
      cx.fillStyle = "rgba(150,152,245,.9)"; cx.fillText(d, x + cw / 2, y + ch / 2);
    }
    $("conT").innerHTML = `<b>${this.fmt === "bw" ? "π AS BLACK AND WHITE PIXELS" : this.fmt === "col" ? "π AS COLOURS" : this.fmt === "let" ? "π AS LETTERS" : "π AS NUMBERS"}</b><br>${NAMES[kind]} ${fmt(this.at + 1)} to ${fmt(this.at + cols * rows)}`;
    $("con").hidden = false; $("lookAt").value = this.at + 1;
  },
};
function stopLook() {}
$$("#fmt button").forEach((b) => { b.onclick = () => { $$("#fmt button").forEach((x) => x.classList.toggle("on", x === b)); look.fmt = b.dataset.f; look.draw(); }; });
$("zoom").addEventListener("input", () => look.draw());
$("lookAt").addEventListener("change", () => { look.at = Math.max(0, (+$("lookAt").value || 1) - 1); look.draw(); });
let dragY = null, dragAt = 0, queued = false;
function redrawSoon() { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; look.draw(); }); }
cv.addEventListener("wheel", (e) => { if (mode !== "look") return; e.preventDefault(); look.at += Math.round(e.deltaY / 20) * (look.cols || 1); redrawSoon(); }, { passive: false });
cv.addEventListener("pointerdown", (e) => { if (mode !== "look") return; dragY = e.clientY; dragAt = look.at; cv.setPointerCapture(e.pointerId); });
cv.addEventListener("pointermove", (e) => { if (dragY === null) return; const z = +$("zoom").value, ch = look.fmt === "num" || look.fmt === "let" ? Math.max(3, z) : Math.max(1, z / 2.4);
  look.at = Math.max(0, dragAt - Math.round((e.clientY - dragY) / ch) * (look.cols || 1)); redrawSoon(); });
addEventListener("pointerup", () => { dragY = null; });
addEventListener("resize", () => { if (mode === "look") redrawSoon(); });

/* ---------------- start ---------------- */
(async function start() {
  build(6, 6, SHAPES["π"][2]);
  clearCanvas();
  await loadMeta();
  const serverReady = meta.dec && meta.dec.done;
  setSource(!serverReady);
  const h = location.hash;
  let m;
  if ((m = h.match(/^#n=(\d{1,12})$/))) { $("qNum").value = m[1]; setMode("num"); if (serverReady) go("num"); }
  else if ((m = h.match(/^#w=([A-Z]{1,8})$/))) { $("qLet").value = m[1]; setMode("let"); if (meta.let && meta.let.done) { setSource(false); go("let"); } }
  else if ((m = h.match(/^#s=(\d)x(\d)-([01]+)(e?)$/)) && +m[1] * +m[2] === m[3].length) { build(+m[1], +m[2], m[3]); $("exact").checked = !!m[4]; setMode("shape"); if (meta.bin && meta.bin.done) { setSource(false); go("shape"); } }
})();
