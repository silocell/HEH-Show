/* π Explorer: the BBP formula (Bailey–Borwein–Plouffe, 1995) works out π's binary/hexadecimal digits at any position
   WITHOUT working out the ones before it, and with almost no memory. Used to check our server's digits independently.
     π = Σ 1/16^k · ( 4/(8k+1) − 2/(8k+4) − 1/(8k+5) − 1/(8k+6) )
   Message in: { n, j }  n = hex position (0 = the first hex digit after "3."), j = 1, 4, 5 or 6
   Messages out: { progress }, { done, j, s }, { error }
   Free and open source, GNU GPL v3 or later. Chausima Systems. */
"use strict";
// 16^e mod m, exact for m < 2^31. JavaScript's % on fractions is slow: divide by multiplying with 1/m, then correct.
function pow16(e, m) {
  if (m === 1) return 0;
  const inv = 1 / m;
  let r = 1, b = 16 % m, p, q;
  if (m < 67108864) {                            // below 2^26 a product fits in 53 bits as it is
    while (e > 0) {
      if (e & 1) { p = r * b; r = p - Math.floor(p * inv) * m; if (r < 0) r += m; else if (r >= m) r -= m; }
      p = b * b; b = p - Math.floor(p * inv) * m; if (b < 0) b += m; else if (b >= m) b -= m;
      e = Math.floor(e / 2);
    }
    return r;
  }
  while (e > 0) {                                // bigger m: split the second number in two halves
    if (e & 1) r = mulBig(r, b, m, inv);
    b = mulBig(b, b, m, inv); e = Math.floor(e / 2);
  }
  return r;
}
function mulBig(x, y, m, inv) {
  const hi = Math.floor(y / 65536), lo = y - hi * 65536;
  let t = x * hi; t -= Math.floor(t * inv) * m; if (t < 0) t += m; else if (t >= m) t -= m;
  let p = t * 65536 + x * lo; p -= Math.floor(p * inv) * m; if (p < 0) p += m; else if (p >= m) p -= m;
  return p;
}
let done = 0, total = 1, lastPost = 0;
function series(j, n) {                          // fractional part of Σ 16^(n−k)/(8k+j)
  let s = 0;
  for (let k = 0; k <= n; k++) {
    const m = 8 * k + j; s += pow16(n - k, m) / m; s -= Math.floor(s);
    if (++done - lastPost > 2000000) { lastPost = done; postMessage({ progress: done / total }); }
  }
  for (let k = n + 1; k <= n + 60; k++) { const t = Math.pow(16, n - k) / (8 * k + j); if (t < 1e-17) break; s += t; }
  return s - Math.floor(s);
}
onmessage = (e) => {                             // { n, j }: one of the four series, so the page can run all four at once
  try {
    const { n, j } = e.data; total = n + 1;
    if (!(n >= 0) || 8 * n + 6 >= 2147483648) throw new Error("that position is too far for this checker");
    postMessage({ done: true, j, s: series(j, n) });
  } catch (err) { postMessage({ error: String(err.message || err) }); }
};
