// Two small presses. Everything they draw sits on the same 2px pixel, so nothing shimmers.
// 1. xerox(): prints a headline as chewed 1-bit type, stretched to fill its box.
// 2. dither(): turns a screenshot into black and bone. Hover or focus shows the real thing.
(() => {
  const PX = 2, BONE = [240, 236, 226];
  const small = () => innerWidth < 620;
  // selector, letter height on desktop, on phones
  const HEADS = [[".hx-title h1", 196, 104], [".legacy .section-head h2, .extensions .section-head h2, #software .section-head h2, .void-head h2", 128, 76], [".legacy h3", 44, 34], [".void-body h3", 40, 34], [".product-copy h3", 84, 68],
    [".plugin-hero h1", 116, 80], [".cta-strip h2", 104, 68], [".about h2, .update-card h2", 78, 56], [".features-section h2, .specs-section h2, .device-section h2, .setup-section h2, .commands-section h2", 80, 58]];

  const rnd = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) ^ (s << 7)), ((s ^ (s >>> 13)) >>> 0) / 4294967296);
  const M = document.createElement("canvas").getContext("2d");
  const wide = (t) => t.replace(/ /g, "  "); // roomier word gaps, or small names run together
  function measure(t) { t = wide(t); M.font = "200px Tall"; const m = M.measureText(t); return { w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, l: m.actualBoundingBoxLeft, a: M.measureText("H").actualBoundingBoxAscent }; }
  // Break into as few lines as possible without squashing the letters thinner than MIN.
  const MIN = .74;
  function breakUp(words, W, lh) {
    const fits = (t) => { const m = measure(t); return W / m.w >= MIN * (lh / m.a); };
    const out = [];
    for (const w of words) { const t = out.length ? out.at(-1) + " " + w : w; if (out.length && fits(t)) out[out.length - 1] = t; else out.push(w); }
    return out;
  }
  function xerox(el, tall, phone) {
    if (!el._t) {
      el._t = el.innerHTML.split(/<br\s*\/?>/i).map((x) => { const d = document.createElement("i"); d.innerHTML = x; return d.textContent.trim().toUpperCase().replace("BOOKMARK", "BOOkMARK"); }).filter(Boolean);
      const s = document.createElement("span"); s.className = "sr"; s.textContent = el.textContent.replace(/\s+/g, " ").trim() || el._t.join(" ");
      if (el.innerHTML.match(/<br/i)) s.textContent = el.innerHTML.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
      el._c = document.createElement("canvas"); el._c.className = "xerox"; el._c.setAttribute("aria-hidden", "true"); el.replaceChildren(s, el._c);
    }
    const st = getComputedStyle(el), W = Math.floor((el.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight)) / PX), lh = Math.round((small() ? phone : tall) / PX);
    if (W < 20 || (el._w === W && el._h === lh)) return; el._w = W; el._h = lh;
    const lines = el._t.flatMap((t) => breakUp(t.split(/\s+/), W, lh)), gap = Math.max(4, Math.round(lh * .1)), H = lines.length * lh + (lines.length - 1) * gap + 2, c = el._c;
    c.width = W; c.height = H; c.style.width = W * PX + "px"; c.style.height = H * PX + "px";
    const x = c.getContext("2d", { willReadFrequently: true }); x.fillStyle = "#000"; x.font = "200px Tall";
    lines.forEach((t, i) => { const m = measure(t), sy = lh / m.a, sx = Math.min((W - 6) / m.w, sy * 1.25); x.setTransform(sx, 0, 0, sy, m.l * sx + 1, i * (lh + gap) + lh); x.fillText(wide(t), 0, 0); });
    const d = x.getImageData(0, 0, W, H), p = d.data, col = st.color.match(/\d+/g).map(Number), r = rnd(el._t.join("").length * 7919 + W), wear = new Float32Array(Math.ceil(W / 9) * Math.ceil(H / 7) + 1).map(r), ww = Math.ceil(W / 9);
    // Small type gets thicker hairlines and gentler wear, so it can still be read.
    const big = lh > 70, src = p.slice(), tiny = lh < 26, cut = big ? .5 : tiny ? .36 : .3;
    for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
      const i = (yy * W + xx) * 4, a = Math.max(src[i + 3], !big && xx ? src[i - 1] * (tiny ? .4 : .8) : 0) / 255, w = wear[Math.floor(yy / 7) * ww + Math.floor(xx / 9)], on = a + (r() - .5) * (big ? .5 : .16) - (!tiny && w > (big ? .9 : .95) && r() > (big ? .55 : .7) && lh > 30 ? .8 : 0) > cut;
      p[i] = col[0]; p[i + 1] = col[1]; p[i + 2] = col[2]; p[i + 3] = on && a > .08 ? 255 : 0;
    }
    x.setTransform(1, 0, 0, 1, 0, 0); x.putImageData(d, 0, 0);
    if (lh > 26) for (let n = (big ? 3 : 2) * lines.length; n--;) { const y = Math.floor(r() * (H - 4)), h = 1 + Math.floor(r() * lh / 10), o = Math.round((r() - .5) * (big ? 8 : 4.5)), s = x.getImageData(0, y, W, h); x.clearRect(0, y, W, h); x.putImageData(s, o, y); }
  }

  const B = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  function dither(img) {
    const w = img.clientWidth, h = img.clientHeight, W = Math.round(w / PX), H = Math.round(h / PX);
    if (!img.naturalWidth || W < 10 || H < 10) return;
    if (!img._d) { img._d = document.createElement("canvas"); img._d.className = "dither"; img._d.setAttribute("aria-hidden", "true"); img.after(img._d); }
    const c = img._d; c.style.left = Math.round(img.offsetLeft) + "px"; c.style.top = Math.round(img.offsetTop) + "px";
    if (c.width === W && c.height === H && img._s === img.src) return; img._s = img.src;
    c.width = W; c.height = H; c.style.width = W * PX + "px"; c.style.height = H * PX + "px";
    const x = c.getContext("2d", { willReadFrequently: true }), st = getComputedStyle(img), nw = img.naturalWidth, nh = img.naturalHeight;
    let dw = W, dh = H, dx = 0, dy = 0;
    if (st.objectFit === "cover" || st.objectFit === "contain") { const k = Math[st.objectFit === "cover" ? "max" : "min"](W / nw, H / nh), pos = st.objectPosition.split(" ").map((v) => parseFloat(v) / 100); dw = nw * k; dh = nh * k; dx = (W - dw) * pos[0]; dy = (H - dh) * pos[1]; }
    x.imageSmoothingQuality = "high"; x.drawImage(img, dx, dy, dw, dh);
    let d; try { d = x.getImageData(0, 0, W, H); } catch { c.remove(); img._d = null; return; }
    const p = d.data, L = new Float32Array(W * H), hist = [];
    for (let i = 0; i < L.length; i++) { L[i] = (.3 * p[i * 4] + .59 * p[i * 4 + 1] + .11 * p[i * 4 + 2]) / 255; if (i % 7 === 0 && p[i * 4 + 3] > 200) hist.push(L[i]); }
    hist.sort((a, b) => a - b); const dark = hist[hist.length >> 1] < .4, lo = (hist[Math.floor(hist.length * (dark ? .5 : .04))] || 0) + (dark ? .015 : 0), hi = Math.max(lo + .2, hist[Math.floor(hist.length * .985)] || 1);
    // (a dark interface's background prints as solid black)
    const at = (X, Y) => L[Math.min(H - 1, Math.max(0, Y)) * W + Math.min(W - 1, Math.max(0, X))];
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const i = Y * W + X, edge = L[i] * 4 - at(X - 1, Y) - at(X + 1, Y) - at(X, Y - 1) - at(X, Y + 1); // sharpen, so small text survives
      const v = Math.pow(Math.min(1, Math.max(0, (L[i] + edge * .55 - lo) / (hi - lo))), .85), on = v > (B[(Y & 7) * 8 + (X & 7)] + .5) / 64;
      const k = i * 4, clear = p[k + 3] < 128; p[k] = on ? BONE[0] : 0; p[k + 1] = on ? BONE[1] : 0; p[k + 2] = on ? BONE[2] : 0; p[k + 3] = clear ? 0 : 255;
    }
    x.putImageData(d, 0, 0);
  }

  const shots = [...document.querySelectorAll(".product-image img, .void-image img, .ext-icon")].filter((i) => !/Wavehoard|BOOkMark/.test(i.getAttribute("src"))); // those two are already 1-bit
  const all = () => { for (const [q, a, b] of HEADS) for (const el of document.querySelectorAll(q)) if (!el.closest(".xdone") || el._t) xerox(el, el._a ??= a, el._b ??= b); shots.forEach(dither); };
  const ready = () => { all(); shots.forEach((i) => { if (!i.complete) i.addEventListener("load", () => dither(i), { once: true }); }); };
  document.fonts.load("200px Tall").then(ready, ready); addEventListener("load", all);
  let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(all, 120); }).observe(document.body);

  // No hover on a touchscreen, so whatever is in the middle of the screen lights up instead.
  if (matchMedia("(hover: none)").matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("lit", e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" });
    document.querySelectorAll(".product-image, .void-image").forEach((e) => io.observe(e));
  }

  // The hand. Four fingers, four rows: sixteen poses in one strip.
  const hc = document.getElementById("hand");
  if (hc) {
    const x = hc.getContext("2d"), im = new Image(); let mask = 0; const off = [0, 0, 0, 0];
    const draw = () => { x.clearRect(0, 0, 260, 230); x.drawImage(im, 0, mask * 230, 260, 230, 0, 0, 260, 230); };
    im.onload = draw; im.src = "bones/hand.png";
    window.fingers = (rows) => rows.forEach((r) => { mask |= 1 << r; draw(); clearTimeout(off[r]); off[r] = setTimeout(() => { mask &= ~(1 << r); draw(); }, 95); });
  }
})();
