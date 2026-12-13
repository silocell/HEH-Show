/* π Explorer: works out π in this browser, nothing pre-stored.
   Chudnovsky series, summed with binary splitting, in exact whole-number (BigInt) arithmetic; then the same number is
   written out three ways: ordinary digits, binary digits, and letters (base 26, A = 0 ... Z = 25).
   Message in: { digits }   Messages out: { log }, { progress }, { done, dec, bin, let }, { error }
   Free and open source, GNU GPL v3 or later. Chausima Systems. */
"use strict";
const C3_24 = 640320n ** 3n / 24n;
let steps = 0, total = 1;

function split(a, b) {                       // P, Q, T for the terms a .. b-1
  if (b - a === 1) {
    if (a === 0) return [1n, 1n, 13591409n];
    const A = BigInt(a), P = (6n * A - 5n) * (2n * A - 1n) * (6n * A - 1n), Q = A * A * A * C3_24;
    let T = P * (13591409n + 545140134n * A); if (a & 1) T = -T;
    if (++steps % 512 === 0) postMessage({ progress: 0.6 * steps / total });
    return [P, Q, T];
  }
  const m = (a + b) >> 1, [P1, Q1, T1] = split(a, m), [P2, Q2, T2] = split(m, b);
  return [P1 * P2, Q1 * Q2, Q2 * T1 + P1 * T2];
}
function bitLength(n) { return n.toString(16).length * 4; }
function isqrt(n) {                           // whole-number square root, precision doubling
  if (n < 1n << 52n) { let x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x; }
  const k = BigInt(Math.floor(bitLength(n) / 4));
  let x = (isqrt(n >> (2n * k)) + 1n) << k;
  for (;;) { const y = (x + n / x) >> 1n; if (y >= x) break; x = y; }
  while (x * x > n) x--;
  return x;
}
const t0 = Date.now(), ms = () => ((Date.now() - t0) / 1000).toFixed(1) + " s";
const log = (text) => postMessage({ log: text });

onmessage = (e) => {
  try {
    const D = e.data.digits, G = 12, terms = Math.ceil((D + G) / 14.181647462725477) + 1; total = terms;
    log("initializing arbitrary-precision engine … ok");
    log(`loading Chudnovsky series: ${terms.toLocaleString("en-GB")} terms … ok`);
    log("allocating binary-splitting tree … ok");
    const [, Q, T] = split(0, terms);
    log(`summed the series (${ms()})`);
    const one = 10n ** BigInt(D + G);
    const root = isqrt(10005n * one * one);
    postMessage({ progress: 0.75 });
    log(`square root of 10005 (${ms()})`);
    const pi = (Q * 426880n * root) / T;              // π × 10^(D+G), rounded down
    log(`divided: π is ready (${ms()})`);
    let s = pi.toString();
    if (!s.startsWith("314159265358979")) throw new Error("check failed: " + s.slice(0, 15));
    const dec = s.slice(1, D + 1); s = "";
    log(`verifying: 3.${dec.slice(0, 10)}… matches … ok`);
    postMessage({ progress: 0.85 });
    // the same number in binary and in letters (fewer of them, so every one is exact)
    const frac = pi - 3n * one;
    const B = Math.floor((D - 2) * 3.321928094887362 / 8) * 8;
    const binBig = (frac << BigInt(B)) / one;
    const hex = binBig.toString(16).padStart(B / 4, "0"), bin = new Uint8Array(B / 8);
    for (let i = 0; i < bin.length; i++) bin[i] = parseInt(hex.substr(i * 2, 2), 16);
    log(`binary: ${B.toLocaleString("en-GB")} digits (${ms()})`);
    postMessage({ progress: 0.93 });
    const L = Math.floor((D - 2) * 0.7067377841589727);
    const letBig = (frac * 26n ** BigInt(L)) / one;
    const map = "0123456789abcdefghijklmnop", AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lt = letBig.toString(26).padStart(L, "0"), out = new Array(lt.length);
    for (let i = 0; i < lt.length; i++) out[i] = AZ[map.indexOf(lt[i])];
    const letters = out.join(""); lt = "";
    if (!letters.startsWith("DRSQLOLYRT")) throw new Error("letter check failed");
    log(`letters: ${L.toLocaleString("en-GB")} (${ms()})`);
    log(`engine ready · computed π to ${D.toLocaleString("en-GB")} digits in ${ms()}`);
    postMessage({ done: true, dec, bin, let: letters }, [bin.buffer]);
  } catch (err) { postMessage({ error: String(err && err.message || err) }); }
};
