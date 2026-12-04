/* Nội dung nằm trong content.json (sửa qua Pages CMS, xem .pages.yml) — không cần đụng vào file này. */
fetch("content.json", { cache: "no-cache" }).then((r) => r.json()).then((S) => {
  const COLORS = ["#a8cdf2", "#c8b5ec", "#f2b5d4", "#f8c9a6"];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = localStorage.getItem("kc-lang") || "vi";
  const t = (o) => (o == null ? "" : typeof o === "object" && !Array.isArray(o) ? o[lang] || o.vi || "" : o);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const f = (n) => n.toFixed(1);

  /* Flowers cut from the artwork (flowers/*.png, white strokes tinted by the page gradient).
     in / out = where the vine enters (top) and leaves (bottom) the picture, in its own pixels. */
  const FLOWERS = {
    rosebud:      { w: 99,  h: 134, in: [56.5, 0], out: [56, 134] },
    lily:         { w: 125, h: 253, in: [46, 0],   out: [62.5, 253] },
    poppies:      { w: 107, h: 243, in: [52.5, 0], out: [69, 243] },
    bud:          { w: 61,  h: 141, in: [37, 0],   out: [33, 141] },
    roses:        { w: 157, h: 194, in: [62.5, 0], out: [65, 194] },
    rose:         { w: 111, h: 151, in: [55.5, 0], out: [43.5, 151] },
    butterflower: { w: 203, h: 305, base: [155, 300] } // the vine ends in this flower's stem
  };

  /* the butterfly on the cover draws itself in, stroke by stroke */
  const heroButterfly = () => {
    const B = window.FLOWER_ART.butterfly;
    const pts = (a) => { const o = []; for (let k = 0; k < a.length; k += 2) o.push({ x: a[k], y: a[k + 1] }); return o; };
    return `<svg class="butterfly" viewBox="-2 -2 ${B.w + 4} ${B.h + 4}" aria-hidden="true">${B.s.map((a, i) =>
      `<path pathLength="1" style="animation-delay:${(0.25 + i * 0.32).toFixed(2)}s" d="${smoothPath(pts(a))}"/>`).join("")}</svg>`;
  };

  /* ---------------- render ---------------- */
  const O = S.overview;
  const MARKS = Object.fromEntries([...O.traits, ...O.values].map((x) => [x.id, x]));
  const linksHtml = (ids) => ids && ids.length
    ? `<div class="links">${ids.filter((id) => MARKS[id]).map((id) => `<span><b>${MARKS[id].mark}</b>${esc(t(MARKS[id].name))}</span>`).join("")}</div>` : "";

  function render() {
    document.documentElement.lang = lang;
    const h = S.hero;
    document.getElementById("hero").innerHTML = `
      ${heroButterfly()}
      <h1 class="script">${esc(h.script)}</h1>
      <p class="name">${esc(t(h.name))}</p>
      <p class="tagline">${esc(t(h.tagline))}</p>
      <div class="scroll">${esc(t(h.scroll))}</div>`;

    // overview: who I am, traits, values, numbers, and a map of the whole portfolio
    let n = 0;
    const map = S.chapters.map((ch, ci) => `
      <li style="--accent:${COLORS[ci]}">
        <span class="mmark">${ch.mark}</span>
        <span class="mtitle">${esc(t(ch.title))}</span>
        <span class="msteps">${ch.steps.map((st) => `<a href="#m${++n}">${n}. ${esc(t(st.title))}</a>`).join("")}</span>
      </li>`).join("");
    const card = (x) => `<div class="ov-item"><span class="ov-mark">${x.mark}</span><div><h4>${esc(t(x.name))}</h4><p>${esc(t(x.desc))}</p></div></div>`;
    document.getElementById("overview").innerHTML = `
      <div class="ov-script">${esc(O.script)}</div>
      <p class="ov-intro">${esc(t(O.intro))}</p>
      <p class="ov-thread">${esc(t(O.thread))}</p>
      <h3 class="ov-h">${esc(t(O.traitsTitle))}</h3>
      <div class="ov-grid">${O.traits.map(card).join("")}</div>
      <h3 class="ov-h">${esc(t(O.valuesTitle))}</h3>
      <div class="ov-grid">${O.values.map(card).join("")}</div>
      <div class="ov-numbers">${O.numbers.map((x) => `<div><b>${esc(x.n)}</b><span>${esc(t(x.label))}</span></div>`).join("")}</div>
      <h3 class="ov-h">${esc(t(O.mapTitle))} <small>· ${esc(t(O.readTime))}</small></h3>
      <ol class="ov-map">${map}
        <li class="rec"><span class="mmark">履</span><span class="mtitle"><a href="#records">${esc(t(O.records))}</a></span></li>
      </ol>`;

    const journey = document.getElementById("journey");
    journey.querySelectorAll(".chapter").forEach((x) => x.remove());
    const steps = S.chapters.flatMap((c) => c.steps);
    let side = 0, num = 0;
    S.chapters.forEach((ch, ci) => {
      const sec = document.createElement("section");
      sec.className = "chapter";
      sec.style.setProperty("--accent", COLORS[ci]);
      sec.innerHTML = `
        <div class="chapter-head">
          <span class="mark">${ch.mark}</span>
          <span class="script">${esc(ch.script)}</span>
          <span class="ctitle">${esc(t(ch.title))}</span>
          ${t(ch.lede) ? `<p class="lede">${esc(t(ch.lede))}</p>` : ""}
        </div>`;
      ch.steps.forEach((st) => {
        num++;
        const wide = !!(st.paths?.length || st.compare?.rows?.length);
        const last = st === steps[steps.length - 1];
        const cls = (last ? "left" : side++ % 2 ? "left" : "right") + (wide ? " wide" : "");
        const art = document.createElement("article");
        art.className = `step ${cls}`;
        art.id = `m${num}`;
        art.dataset.flower = st.flower;
        const cmp = st.compare?.rows?.length ? `
            <table class="compare"><thead><tr>${(t(st.compare.head) || []).map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead>
            <tbody>${st.compare.rows.map((r) => `<tr><th>${esc(t(r.q))}</th><td>${esc(t(r.a))}</td><td>${esc(t(r.b))}</td></tr>`).join("")}</tbody></table>` : "";
        art.innerHTML = `
          <div class="anchor"></div>
          <div class="card">
            <div class="when"><span class="num">${String(num).padStart(2, "0")}</span>${esc(t(st.when))}</div>
            <h3>${esc(t(st.title))}</h3>
            <p>${esc(t(st.body))}</p>
            ${cmp}
            ${st.list?.length ? `<ul class="list">${st.list.map((x) => `<li>${esc(t(x))}</li>`).join("")}</ul>` : ""}
            ${st.paths?.length ? `<div class="paths">${st.paths.map((p, i) => `
            <div class="path">
              <div class="plabel" style="color:${COLORS[2 + i]}">${esc(p.script)}</div>
              <div class="psub">${esc(t(p.label))}</div>
              <div class="topic">《${esc(p.topic)}》</div>
              <p class="q">${esc(t(p.question))}</p>
            </div>`).join("")}</div>` : ""}
            ${t(st.growth) ? `<p class="growth">${esc(t(st.growth))}</p>` : ""}
            ${linksHtml(st.links)}
          </div>`;
        sec.appendChild(art);
      });
      journey.appendChild(sec);
    });

    // records: research, awards, jobs, projects — newest first, each row points back to its milestone
    const R = S.records;
    document.getElementById("records").innerHTML = `
      <div class="chapter-head" style="--accent:${COLORS[3]}">
        <span class="mark">履</span>
        <span class="script">${esc(R.script)}</span>
        <span class="ctitle">${esc(t(R.title))}</span>
      </div>
      ${R.groups.map((g) => `
        <div class="rec-group">
          <h3>${esc(t(g.title))}</h3>
          <ul>${g.items.map((it) => `
            <li>
              <span class="rwhen">${esc(it.when === "ĐH" ? (lang === "zh" ? "本科期间" : "Thời đại học") : it.when)}</span>
              <div><div class="rtitle">${esc(t(it.title))}</div>${t(it.note) ? `<div class="rnote">${esc(t(it.note))}</div>` : ""}</div>
              ${it.step ? `<a class="rstep" href="#m${it.step}">${String(it.step).padStart(2, "0")}</a>` : "<span></span>"}
            </li>`).join("")}</ul>
        </div>`).join("")}`;

    const c = S.closing;
    document.getElementById("closing").innerHTML = `
      <blockquote>${esc(t(c.quote))}</blockquote>
      <div class="sign">${esc(c.script)}</div>`;

    renderRail();
    observeCards();
    requestAnimationFrame(build);
  }

  /* ---------------- left rail: which part of the story the reader is in ---------------- */
  const rail = document.getElementById("rail");
  let railMarks = [];
  function renderRail() {
    const L = S.rail;
    let n = 0;
    rail.innerHTML = `
      <div class="rail-mark" id="railMark"></div>
      <div class="rail-name" id="railName"></div>
      <div class="rail-count" id="railCount"></div>
      <ol class="rail-dots">
        ${S.chapters.map((ch, ci) => `<li class="rg" style="--accent:${COLORS[ci]}">${ch.steps.map((st) => {
          n++;
          return `<a class="dot" href="#m${n}" data-title="${esc(String(n).padStart(2, "0") + " · " + t(st.title))}" aria-label="${esc(t(st.title))}"></a>`;
        }).join("")}</li>`).join("")}
        <li class="rg" style="--accent:${COLORS[3]}"><a class="dot rec" href="#records" data-title="${esc(t(L.records))}" aria-label="${esc(t(L.records))}">履</a></li>
      </ol>`;
    railMarks = [...document.querySelectorAll(".step"), document.getElementById("records")];
    updateRail();
  }

  function updateRail() {
    const L = S.rail, mid = innerHeight * 0.5;
    rail.classList.toggle("on", document.getElementById("hero").getBoundingClientRect().bottom < innerHeight * 0.4);
    let cur = -1; // -1 = overview, 0..10 = milestones, 11 = records
    railMarks.forEach((m, i) => { if (m.getBoundingClientRect().top < mid) cur = i; });
    const steps = railMarks.length - 1;
    const end = document.getElementById("closing").getBoundingClientRect().top < mid;
    let ci = -1, acc = 0;
    if (cur >= 0 && cur < steps) S.chapters.forEach((ch, i) => { if (cur >= acc) ci = i; acc += ch.steps.length; });
    const inStory = ci >= 0;
    rail.style.setProperty("--now", inStory ? COLORS[ci] : cur < 0 ? COLORS[0] : COLORS[3]);
    document.getElementById("railMark").textContent = inStory ? S.chapters[ci].mark : cur < 0 ? "序" : end ? "結" : "履";
    document.getElementById("railName").textContent = inStory ? t(S.chapters[ci].title) : t(cur < 0 ? L.intro : end ? L.closing : L.records);
    const count = document.getElementById("railCount");
    count.hidden = !inStory;
    if (inStory) count.innerHTML = `<span class="lbl">${esc(t(L.milestone))}</span><b>${String(cur + 1).padStart(2, "0")}</b><i>/${steps}</i>`;
    rail.querySelectorAll(".dot").forEach((d, i) => {
      d.classList.toggle("past", i < cur);
      d.classList.toggle("now", i === cur);
    });
  }

  /* ---------------- the vine ----------------
     One thin line runs down the page and becomes each flower in turn. Everything is vector strokes
     (flower-art.js), so the line and the flowers draw themselves as the reader scrolls. */
  const svg = document.getElementById("lineLayer");
  let trail = null, journeyTop = 0, shown = 0, goal = 0, ticking = false;

  // smooth path through points (Catmull-Rom → cubic Bézier)
  const smoothPath = (p) => {
    let d = `M${f(p[0].x)},${f(p[0].y)}`;
    for (let j = 0; j < p.length - 1; j++) {
      const p0 = p[Math.max(0, j - 1)], p1 = p[j], p2 = p[j + 1], p3 = p[Math.min(p.length - 1, j + 2)];
      d += `C${f(p1.x + (p2.x - p0.x) / 6)},${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)},${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)},${f(p2.y)}`;
    }
    return d;
  };
  // a run of Hermite curves: every knot has a position and a direction, so the line never kinks
  const hermite = (knots) => {
    const out = [knots[0].p];
    for (let k = 0; k < knots.length - 1; k++) {
      const a = knots[k], b = knots[k + 1];
      // handles never reach past the next knot along their own direction, so a curve stays in its box
      const vx = b.p.x - a.p.x, vy = b.p.y - a.p.y, d = Math.hypot(vx, vy) * 0.42;
      const da = Math.min(d, Math.max(4, 0.7 * Math.abs(vx * a.t.x + vy * a.t.y)));
      const db = Math.min(d, Math.max(4, 0.7 * Math.abs(vx * b.t.x + vy * b.t.y)));
      const c1 = { x: a.p.x + a.t.x * da, y: a.p.y + a.t.y * da }, c2 = { x: b.p.x - b.t.x * db, y: b.p.y - b.t.y * db };
      for (let j = 1; j <= 48; j++) {
        const s = j / 48, u = 1 - s;
        out.push({ x: u*u*u*a.p.x + 3*u*u*s*c1.x + 3*u*s*s*c2.x + s*s*s*b.p.x,
                   y: u*u*u*a.p.y + 3*u*u*s*c1.y + 3*u*s*s*c2.y + s*s*s*b.p.y });
      }
    }
    return out;
  };
  const resample = (raw, step) => {
    const pts = [raw[0]];
    let acc = 0;
    for (let j = 1; j < raw.length; j++) {
      const p = raw[j - 1], q = raw[j], d = Math.hypot(q.x - p.x, q.y - p.y);
      acc += d;
      while (acc >= step && d > 0) {
        acc -= step;
        const r = 1 - acc / d;
        pts.push({ x: p.x + (q.x - p.x) * r, y: p.y + (q.y - p.y) * r });
      }
    }
    pts.push(raw[raw.length - 1]);
    return pts;
  };
  // one soft loop tied into the line around arc-length `at` (a prolate cycloid, eased in and out)
  const addLoop = (pts, step, at, R, side) => {
    const w = R * 2 * Math.PI * 0.8;
    return pts.map((p, j) => {
      const u = (j * step - (at - w / 2)) / w;
      if (u <= 0 || u >= 1) return p;
      const a = pts[Math.max(0, j - 3)], b = pts[Math.min(pts.length - 1, j + 3)];
      const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const T = { x: (b.x - a.x) / tl, y: (b.y - a.y) / tl }, N = { x: -T.y, y: T.x };
      const e = u * u * (3 - 2 * u), ph = e * 2 * Math.PI;
      const tg = R * Math.sin(ph), nm = side * R * (1 - Math.cos(ph));
      return { x: p.x + T.x * tg + N.x * nm, y: p.y + T.y * tg + N.y * nm };
    });
  };

  function build() {
    const journey = document.getElementById("journey");
    const box = journey.getBoundingClientRect();
    const W = box.width, H = journey.scrollHeight;
    journeyTop = box.top + scrollY;
    const mobile = innerWidth <= 860;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const rel = (r, pad = 0, padY = pad) => ({ l: r.left - box.left - pad, r: r.right - box.left + pad, t: r.top - box.top - padY, b: r.bottom - box.top + padY });

    const stops = [...journey.querySelectorAll(".chapter")].map((ch, i) => ({ y: ch.offsetTop + 120, c: COLORS[i] }));
    // everything the line must not cross: chapter titles (script swashes reach far) and the story text
    const headBoxes = [...journey.querySelectorAll(".chapter-head")].map((n) => rel(inkBox(n), mobile ? 4 : 26, 20));
    const blocks = [
      ...headBoxes,
      ...[...journey.querySelectorAll(".step .card")].map((n) => rel(n.getBoundingClientRect(), mobile ? 4 : 18, 14))
    ];
    const clear = (l, r, t, b) => !blocks.some((k) => k.l < r && k.r > l && k.t < b && k.b > t);

    // flowers: one size for all, so the page keeps an even rhythm
    const FH = mobile ? 112 : Math.round(Math.min(280, Math.max(220, innerHeight * 0.3)));
    const unit = (v) => { const l = Math.hypot(v.x, v.y) || 1; return { x: v.x / l, y: v.y / l }; };
    const items = [...journey.querySelectorAll(".step")].map((st) => {
      const a = rel(st.querySelector(".anchor").getBoundingClientRect());
      const [name, flip] = st.dataset.flower.split("|");
      const F = FLOWERS[name], art = window.FLOWER_ART[name];
      if (F.base) {                                // butterfly on flowers: the line ends in its stem
        const s = mobile ? Math.min(132 / F.h, 70 / F.w) : (FH * 1.15) / F.h;
        const w = F.w * s, h = F.h * s, x = a.l - w / 2, y = a.t - h / 2;
        return { name, art, s, flip: false, x, y, w, h, end: { x: x + F.base[0] * s, y: y + F.base[1] * s } };
      }
      const inX = flip ? F.w - F.in[0] : F.in[0];
      const s = mobile ? Math.min(FH / F.h, 40 / inX, 40 / (F.w - inX)) : FH / F.h;
      const w = F.w * s, h = F.h * s, x = a.l - inX * s, y = a.t - h / 2;
      const it = { name, art, s, flip: !!flip, x, y, w, h };
      // the sap: the vine's own route through the flower, from where it enters to where it leaves
      it.sap = resample(toPage(it, art.sap), 3);
      const n = it.sap.length;
      it.top = it.sap[0]; it.bottom = it.sap[n - 1];
      it.tIn = unit({ x: it.sap[Math.min(4, n - 1)].x - it.top.x, y: it.sap[Math.min(4, n - 1)].y - it.top.y });
      it.tOut = unit({ x: it.bottom.x - it.sap[Math.max(0, n - 5)].x, y: it.bottom.y - it.sap[Math.max(0, n - 5)].y });
      return it;
    });

    // where to cross from one side to the other: the middle of the widest free band between two stories
    const crossAt = (A, B, half) => {
      const lo = Math.min(A.x, B.x) - 12, hi = Math.max(A.x, B.x) + 12;
      let run = [], best = [];
      for (let y = A.y + 30; y <= B.y - 30; y += 6) {
        const ok = clear(lo, hi, y - half, y + half) && clear(A.x - 10, A.x + 10, A.y + 4, y) && clear(B.x - 10, B.x + 10, y, B.y - 4);
        if (ok) { run.push(y); if (run.length > best.length) best = run.slice(); } else run = [];
      }
      return best.length ? best[Math.floor(best.length / 2)] : null;
    };
    const DOWN = { x: 0, y: 1 };
    const step = 3, R = 15;
    // the stretch of vine from one flower to the next; leaves along tA, arrives along the end knots
    const stretch = (A, tA, i, ends) => {
      const target = ends[0].p;
      let knots, loopAt = null;
      if (mobile) {
        // stay in the margin beside the text: settle onto the margin's centre line, run down it, then ease in
        const gx = 46, gap = target.y - A.y;
        const m = Math.min(70, gap * 0.25);
        knots = gap > 200
          ? [{ p: A, t: tA }, { p: { x: gx, y: A.y + m }, t: DOWN }, { p: { x: gx, y: target.y - m }, t: DOWN }, ...ends]
          : [{ p: A, t: tA }, ...ends];
      } else if (Math.abs(A.x - target.x) < 30) {
        knots = [{ p: A, t: tA }, ...ends];
      } else {
        // a curl where there is room for one (every other crossing); otherwise a plain sweep
        let loop = i % 2 === 1, yc = loop ? crossAt(A, target, 2 * R + 14) : null;
        if (yc === null) { loop = false; yc = crossAt(A, target, 16); }
        let around = [];
        const hb = yc === null && headBoxes.find((h) => h.t > A.y && h.b < target.y);
        if (hb) {
          // a chapter title is in the way: run down around its outer edge, then cross below it
          const xo = A.x > (hb.l + hb.r) / 2 ? Math.max(A.x, hb.r + 6) : Math.min(A.x, hb.l - 6);
          const lo = Math.min(xo, target.x) - 12, hi = Math.max(xo, target.x) + 12;
          let run = [], best = [];
          for (let y = hb.b + 8; y <= target.y - 30; y += 6) {
            const ok = clear(lo, hi, y - 16, y + 16) && clear(target.x - 10, target.x + 10, y, target.y - 4);
            if (ok) { run.push(y); if (run.length > best.length) best = run.slice(); } else run = [];
          }
          if (best.length) {
            yc = best[Math.floor(best.length / 2)];
            around = [{ p: { x: xo, y: hb.t + 10 }, t: DOWN }, { p: { x: xo, y: Math.min(hb.b - 10, yc - 40) }, t: DOWN }];
          }
        }
        if (yc === null) yc = (A.y + target.y) / 2;
        const from = around.length ? around[around.length - 1].p : A;
        const C = { x: (from.x + target.x) / 2, y: yc };
        // one long, soft S from one side to the other: the tallest one whose actual curve stays clear of text
        const free = (pts) => pts.every((p, j) => j % 3 || clear(p.x - 5, p.x + 5, p.y - 5, p.y + 5));
        const kMax1 = Math.min(260, yc - from.y - 12), kMax2 = Math.min(260, target.y - yc - 12);
        let k1 = 12, k2 = 12, found = false;
        const tries = [];
        for (let k = 260; k >= 12; k -= 8) tries.push([k, k]);
        for (let a = 260; a >= 12; a -= 16) for (let b = 260; b >= 12; b -= 16) if (a !== b) tries.push([a, b]);
        tries.sort((u, v) => Math.min(...v) * 2 + v[0] + v[1] - (Math.min(...u) * 2 + u[0] + u[1]));
        for (const [a, b] of tries) {
          if (a > kMax1 || b > kMax2) continue;
          const S0 = { p: { x: from.x, y: yc - a }, t: DOWN }, S1 = { p: { x: target.x, y: yc + b }, t: DOWN };
          if (free(hermite([S0, S1]))) { k1 = a; k2 = b; found = true; break; }
        }
        if (!found) { k1 = Math.max(12, Math.min(40, kMax1)); k2 = Math.max(12, Math.min(40, kMax2)); }
        const pre = yc - k1 > from.y + 12 ? [{ p: { x: from.x, y: yc - k1 }, t: DOWN }] : [];
        const post = yc + k2 < target.y - 12 ? [{ p: { x: target.x, y: yc + k2 }, t: DOWN }] : [];
        knots = [{ p: A, t: tA }, ...around, ...pre, ...post, ...ends];
        if (loop) loopAt = C;
      }
      let pts = resample(hermite(knots), step);
      if (loopAt) {
        let j0 = 0, dmin = Infinity;
        pts.forEach((p, j) => { const d = Math.hypot(p.x - loopAt.x, p.y - loopAt.y); if (d < dmin) { dmin = d; j0 = j; } });
        pts = addLoop(pts, step, j0 * step, R, -1);
      }
      if (mobile) {                                 // a gentle sway down the margin
        const L = pts.length * step;
        pts = pts.map((p, j) => { const s = j * step, tp = Math.sin(Math.PI * s / L); return { x: p.x + 3 * tp * tp * Math.sin(s / 70 + i), y: p.y }; });
      }
      return pts;
    };

    // one unbroken line: it runs into each flower, flows through it like sap, and on to the next
    let line = [];
    let prev = { x: items[0].top.x, y: 0 }, tPrev = DOWN;
    let last = null;
    items.forEach((it, i) => {
      if (it.end) {
        // the last flower: pass to the far side of the art and curl into its stem from below
        const out = mobile ? -1 : 1;
        const side = { x: out > 0 ? it.x + it.w + 46 : Math.max(4, it.x - 6), y: it.end.y - (mobile ? 40 : 110) };
        const low = { x: (side.x + it.end.x) / 2 + out * 6, y: it.end.y + (mobile ? 22 : 34) };
        line = line.concat(stretch(prev, tPrev, i, [{ p: side, t: DOWN }, { p: low, t: { x: -out, y: 0 } }, { p: it.end, t: { x: -out * 0.7, y: -0.7 } }]).slice(1));
        last = it;
      } else {
        line = line.concat(stretch(prev, tPrev, i, [{ p: it.top, t: it.tIn }]).slice(1), it.sap.slice(1));
        prev = it.bottom; tPrev = it.tOut;
      }
    });
    line.unshift({ x: items[0].top.x, y: 0 });

    svg.innerHTML = `
      <defs><linearGradient id="journeyGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}">
        ${stops.map((st) => `<stop offset="${(st.y / H).toFixed(4)}" stop-color="${st.c}"/>`).join("")}
      </linearGradient></defs>
      <path class="trail" d="${smoothPath(line.filter((_, j) => j % 2 === 0 || j === line.length - 1))}"/>
      ${items.map((it) => `<g class="flower">${it.art.s.map((a) => {
        const pts = toPage(it, a);
        return `<path class="petal" pathLength="1" d="${smoothPath(it.end ? pts.reverse() : pts)}"/>`;
      }).join("")}</g>`).join("")}`;

    // the timeline is the length of line drawn; flowers open around the tip of the line as it passes
    const trailEl = svg.querySelector(".trail");
    const len = trailEl.getTotalLength(), samples = [];
    for (let l = 0; l <= len; l += 6) samples.push({ l, y: trailEl.getPointAtLength(l).y });
    samples.push({ l: len, y: trailEl.getPointAtLength(len).y });
    // y only grows along the timeline: where the line climbs (a curl, the last hook) the tip waits at its lowest point
    for (let j = 1; j < samples.length; j++) samples[j].y = Math.max(samples[j].y, samples[j - 1].y);
    trailEl.style.strokeDasharray = `${len} ${len + 10}`;
    const fls = [...svg.querySelectorAll(".flower")].map((g, k) => {
      const it = items[k];
      return {
        it, up: !!it.end,
        paths: [...g.children].map((p, j) => {
          const ys = it.art.s[j].filter((_, n) => n % 2).map((v) => it.y + v * it.s);
          const y0 = Math.min(...ys), y1 = Math.max(...ys);
          p.style.strokeDasharray = "1 1.01";
          // the last flower grows upward from its stem, the others open from the top down
          return { p, from: it.end ? it.y + it.h - y1 : y0 - it.y, span: y1 - y0, last: -1 };
        })
      };
    });
    const bloom = last ? last.h * 1.4 : 0;    // extra timeline for the last flower, after the line arrives
    trail = { el: trailEl, len, samples, fls, bloom, endY: samples[samples.length - 1].y, last: -1, lastFlower: last };
    goal = targetDistance();
    if (reduced) shown = goal;
    draw();
    tick();
  }

  // the box the text really covers: script titles run wider than their element (and swash past their glyphs)
  function inkBox(el) {
    const r = el.getBoundingClientRect();
    let l = r.left, rt = r.right, t = r.top, b = r.bottom;
    for (const c of el.children) {
      const rg = document.createRange(); rg.selectNodeContents(c);
      const q = rg.getBoundingClientRect(), sw = c.classList.contains("script") ? q.height * 0.2 : 0;
      if (!q.width) continue;
      l = Math.min(l, q.left - sw); rt = Math.max(rt, q.right + sw); t = Math.min(t, q.top); b = Math.max(b, q.bottom);
    }
    return { left: l, right: rt, top: t, bottom: b };
  }

  // page points of a stroke (flipped and scaled into place)
  function toPage(it, a) {
    const pts = [];
    for (let k = 0; k < a.length; k += 2) pts.push({ x: it.x + (it.flip ? it.art.w - a[k] : a[k]) * it.s, y: it.y + a[k + 1] * it.s });
    return pts;
  }

  // how much of the timeline the reader has reached, from where the screen is
  function targetDistance() {
    const y = scrollY + innerHeight * 0.66 - journeyTop, T = trail;
    if (y >= T.endY) {
      const it = T.lastFlower;
      return T.len + (it ? Math.max(0, Math.min(1, (y - T.endY) / (it.h * 0.9))) * T.bloom : 0);
    }
    let l = 0;
    for (const s of T.samples) { if (s.y > y) break; l = s.l; }
    return l;
  }

  // y of the tip of the line after `l` of it is drawn
  function tipY(l) {
    const S = trail.samples;
    let lo = 0, hi = S.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].l <= l) lo = m; else hi = m - 1; }
    return S[lo].y;
  }

  function draw() {
    const T = trail;
    const l = Math.min(shown, T.len);
    const v = Math.round((T.len - l) * 10) / 10;
    if (v !== T.last) { T.el.style.strokeDashoffset = v; T.last = v; }
    const y = tipY(l);
    for (const fl of T.fls) {
      const it = fl.it;
      // a sweep passes through the flower just behind the tip; each stroke draws itself as it is reached
      const p = fl.up ? Math.max(0, shown - T.len) / (T.bloom || 1) : (y - it.y) / it.h;
      const sweep = Math.max(0, Math.min(1, p)) * it.h * 1.25;
      for (const q of fl.paths) {
        const lp = Math.max(0, Math.min(1, (sweep - q.from) / (q.span + it.h * 0.25)));
        const o = Math.round((1 - lp) * 1000) / 1000;
        if (o !== q.last) { q.p.style.strokeDashoffset = o; q.last = o; }
      }
    }
  }

  // the drawing follows the scroll at a calm, even pace instead of jumping with it
  function tick() {
    if (ticking) return;
    ticking = true;
    const frame = () => {
      const diff = goal - shown;
      if (Math.abs(diff) < 0.5) { shown = goal; draw(); ticking = false; return; }
      shown += Math.sign(diff) * Math.min(Math.abs(diff) * 0.05 + 0.5, 12 + Math.abs(diff) * 0.025);
      draw();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  function update() {
    if (!trail) return;
    goal = targetDistance();
    if (reduced) { shown = goal; draw(); } else tick();
  }

  function observeCards() {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("seen")), { threshold: 0.15 });
    document.querySelectorAll(".step").forEach((n) => (reduced ? n.classList.add("seen") : io.observe(n)));
  }

  /* ---------------- events ---------------- */
  addEventListener("scroll", () => requestAnimationFrame(() => { update(); updateRail(); }), { passive: true });
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 150); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
  addEventListener("load", build);
  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "vi" ? "zh" : "vi";
    localStorage.setItem("kc-lang", lang);
    render();
  });

  render();
});
