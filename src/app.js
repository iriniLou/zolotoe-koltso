(function () {
  "use strict";
  const R = window.RING;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const app = $("#app");
  const ASSETS = window.ASSETS || {};
  const asset = (p) => ASSETS[p] || p;
  const CITIES = R.cities;
  const N = CITIES.length;
  const ORDER = ["1-4", "5-8", "9-11", "spo"];
  /* Отдельная страница одного класса (папки 1-4/, 5-8/, 9-11/, spo/): без выбора класса */
  const LOCK = window.LOCK && R.modes[window.LOCK] ? window.LOCK : null;
  /* цвет куполов нейтрального значка города */
  const DOME = { sergiev: ["#2b5fa8", 1], pereslavl: ["#4f9a3a"], rostov: ["#8e98a5"], yaroslavl: ["#e0aa3e"], kostroma: ["#4f9a3a"], ivanovo: ["#e0aa3e"], suzdal: ["#2b5fa8", 1], vladimir: ["#e0aa3e"] };
  /* что появляется на значке города после ответа — то же, что в копилке своего режима */
  const txtArt = (t, fs) => '<text x="50" y="53" text-anchor="middle" dominant-baseline="central" font-family="Lora, Georgia, serif" font-weight="700" font-size="' + fs + '" fill="#8b1e2b">' + t + '</text>';
  const prizeArt = (c) => {
    const m = M();
    if (S.mode === "5-8") return txtArt(m.cities[c.id].letter, 74);
    if (S.mode === "9-11") { const t = m.events[c.id].tag; return txtArt(t, t.length <= 4 ? 36 : 27); }
    if (S.mode === "spo") return window.ART[m.professions[m.cities[c.id].pro].icon];
    return window.ART[c.icon];
  };
  const cityArt = (c, revealed) => (revealed ? prizeArt(c) : window.churchArt(DOME[c.id][0], DOME[c.id][1]));
  const cityIcon = (c, revealed) => `<svg viewBox="0 0 100 100" class="ic" aria-hidden="true" focusable="false">${cityArt(c, revealed)}</svg>`;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ═════════ Звук (создаётся в браузере) ═════════ */
  let muted = false;
  try { muted = localStorage.getItem("zk-muted") === "1"; } catch (e) {}
  document.body.classList.toggle("muted", muted);
  let ac = null;
  function ctx() {
    if (muted) return null;
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  function tone(freq, dur, type, vol, delay, slide) {
    const c = ctx(); if (!c) return;
    const t = c.currentTime + (delay || 0);
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  const SFX = {
    ok() { tone(660, .18, "triangle", .2); tone(990, .32, "triangle", .17, .1); },
    no() { tone(240, .22, "sine", .14, 0, 170); },
    tap() { tone(700, .06, "triangle", .06); },
    stamp() { tone(120, .16, "square", .09); tone(80, .2, "sine", .2, .02); },
    bell() { [523, 784, 1047].forEach((f, k) => tone(f, 1.6 - k * .3, "sine", .12 / (k + 1))); },
    travel() { [392, 440, 494, 523].forEach((f, k) => tone(f, .12, "triangle", .06, k * .09)); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, .45, "triangle", .14, k * .12)); }
  };
  $("#soundBtn").addEventListener("click", () => {
    muted = !muted;
    document.body.classList.toggle("muted", muted);
    $("#soundBtn").setAttribute("aria-label", muted ? "Включить звук" : "Выключить звук");
    try { localStorage.setItem("zk-muted", muted ? "1" : "0"); } catch (e) {}
    if (!muted) SFX.tap();
  });

  /* ═════════ Карта ═════════ */
  const PTS = [R.moscow].concat(CITIES);
  const L = PTS.length;
  function legD(k) {
    const p0 = PTS[(k - 1 + L) % L], p1 = PTS[k % L], p2 = PTS[(k + 1) % L], p3 = PTS[(k + 2) % L];
    const f = (n) => n.toFixed(1);
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    return `M${p1.x} ${p1.y}C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${p2.x} ${p2.y}`;
  }
  const TREES = [[40, 90], [72, 140], [116, 64], [150, 150], [92, 232], [40, 310], [140, 262], [60, 390], [170, 176], [250, 150], [200, 470], [300, 300], [336, 392], [270, 540], [360, 548], [486, 530], [560, 410], [566, 210], [420, 176], [396, 282], [548, 306], [236, 42], [424, 24], [566, 40], [164, 540], [24, 200], [330, 250], [250, 230], [560, 520], [120, 470]];
  let mapUid = 0;

  /* opts: states[] ('todo'|'now'|'done'|'miss'), gold (число золотых отрезков), anim (номер отрезка для анимации или -1), trav (номер точки PTS, где стоит путник) */
  function buildMap(opts) {
    const id = "m" + (++mapUid);
    const st = opts.states;
    let s = `<svg class="map" viewBox="0 0 600 600" role="img" aria-label="Карта маршрута «Золотое кольцо»" data-uid="${id}">
    <defs>
      <clipPath id="${id}c"><rect x="6" y="6" width="588" height="588" rx="30"/></clipPath>
      <filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#5a4320" flood-opacity=".3"/></filter>
    </defs>
    <rect x="6" y="6" width="588" height="588" rx="30" fill="#f6ecd2" stroke="#fff" stroke-width="6"/>
    <g clip-path="url(#${id}c)">
      <g fill="none" stroke-linecap="round">
        <path d="M196 -10C258 40 318 72 352 96S446 58 492 66s82 46 120 68" stroke="#9fcbe9" stroke-width="13"/>
        <path d="M-10 500C80 505 160 490 250 488s128-22 168-30 122 12 190 18" stroke="#9fcbe9" stroke-width="9"/>
        <path d="M222 318c78 34 158 56 206 72 22 18 26 46 22 66" stroke="#9fcbe9" stroke-width="6"/>
        <path d="M318 220c10-44 26-90 34-124" stroke="#9fcbe9" stroke-width="6"/>
        <path d="M196 -10C258 40 318 72 352 96S446 58 492 66s82 46 120 68" stroke="#c6e1f3" stroke-width="4" stroke-dasharray="14 18"/>
      </g>
      <ellipse cx="188" cy="262" rx="14" ry="18" fill="#9fcbe9"/>
      <ellipse cx="320" cy="234" rx="12" ry="16" fill="#9fcbe9"/>
      <text class="river" x="250" y="40" transform="rotate(28 250 40)">Волга</text>
      <text class="river" x="560" y="96" transform="rotate(30 560 96)">Волга</text>
      <text class="river" x="200" y="482">Клязьма</text>
      ${TREES.map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.9)"><path d="M0-17 9 0H-9z" fill="#8dba68"/><path d="M0-8 11 9H-11z" fill="#6a9e48"/><rect x="-1.6" y="9" width="3.2" height="5" fill="#8a5a33"/></g>`).join("")}
      <g transform="translate(548 560)" opacity=".75"><circle r="22" fill="none" stroke="#c9b48c" stroke-width="2"/><path d="M0-26 6 0 0 26-6 0z" fill="#c9b48c"/><path d="M0-26 6 0H-6z" fill="#a8323d"/><text y="-30" text-anchor="middle" font-size="13" font-weight="700" fill="#a8323d">С</text></g>
    </g>
    <rect x="18" y="18" width="564" height="564" rx="22" fill="none" stroke="#e3cf9f" stroke-width="2" stroke-dasharray="6 7"/>`;

    /* маршрут: пунктир по всему кольцу и золото по пройденным отрезкам */
    let all = "";
    for (let k = 0; k < L; k++) all += legD(k);
    s += `<path d="${all}" fill="none" stroke="#c9b48c" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>`;
    for (let k = 0; k < (opts.gold || 0); k++) {
      s += `<path d="${legD(k)}" fill="none" stroke="#a87425" stroke-width="9" stroke-linecap="round" opacity=".35"/><path d="${legD(k)}" fill="none" stroke="#e0aa3e" stroke-width="6" stroke-linecap="round"/>`;
    }
    if (opts.anim >= 0) {
      s += `<path class="animleg" d="${legD(opts.anim)}" fill="none" stroke="#e0aa3e" stroke-width="6" stroke-linecap="round"/>`;
    }

    /* Москва */
    const M = R.moscow;
    s += `<g transform="translate(${M.x} ${M.y})"><circle r="15" fill="#fff" filter="url(#${id}s)"/><path d="M0-10 2.9-3.1 10.5-3.1 4.4 1.4 6.7 8.6 0 4.3-6.7 8.6-4.4 1.4-10.5-3.1-2.9-3.1z" fill="#d1352b"/></g>
      <text class="lbl" x="${M.x + 22}" y="${M.y + 7}">${M.name}</text>`;

    /* города */
    CITIES.forEach((c, k) => {
      const state = st[k] || "todo";
      const done = state === "done", miss = state === "miss", now = state === "now";
      s += `<g class="city-dot" transform="translate(${c.x} ${c.y})">`;
      if (now) s += `<circle r="34" fill="none" stroke="#e0aa3e" stroke-width="4" class="ring-now"/>`;
      s += `<circle r="27" fill="#fff" filter="url(#${id}s)"/>
        <circle r="22.5" fill="${done ? "#fff3cf" : "#fffaf0"}" stroke="${done ? "#e0aa3e" : miss ? "#c9bfae" : now ? "#e0aa3e" : "#e3d1ad"}" stroke-width="${done || now ? 5 : 3.5}"/>
        <svg x="-17" y="-17" width="34" height="34" viewBox="0 0 100 100" style="${state === "todo" ? "filter:grayscale(1);opacity:.45" : miss ? "filter:grayscale(.7);opacity:.75" : ""}">${cityArt(c, done || miss)}</svg>`;
      if (done) s += `<g transform="translate(19 -19)"><circle r="9" fill="#4f9a3a" stroke="#fff" stroke-width="2.5"/><path d="M-4 0l3 3 5-6" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      s += `</g><text class="lbl${state === "todo" ? " dim" : ""}" x="${c.x + c.lx}" y="${c.y + c.ly}" text-anchor="${c.anchor}">${c.label ? c.label.map((t, j) => `<tspan x="${c.x + c.lx}" dy="${j ? 21 : 0}">${t}</tspan>`).join("") : c.name}</text>`;
    });

    /* путник */
    const T = PTS[(opts.trav || 0) % L];
    s += `<g class="trav" transform="translate(${T.x} ${T.y})"><svg x="-19" y="-60" width="38" height="38" viewBox="0 0 100 100" style="overflow:visible"><ellipse cx="50" cy="92" rx="14" ry="4" fill="#000" opacity=".2"/>${window.ART.pin}</svg></g>`;
    return s + "</svg>";
  }

  function animateLeg(svg, ms) {
    return new Promise((done) => {
      const path = svg && svg.querySelector(".animleg");
      const trav = svg && svg.querySelector(".trav");
      if (!path) return done();
      const len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
      const dur = reduce ? 1 : ms;
      const t0 = performance.now();
      const ease = (p) => (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
      let finished = false;
      /* если вкладка в фоне и анимация «уснула» — всё равно доезжаем */
      setTimeout(() => { if (!finished) step(t0 + dur); }, dur + 400);
      function step(t) {
        if (finished) return;
        const p = Math.min(1, (t - t0) / dur), e = ease(p);
        if (p >= 1) finished = true;
        path.style.strokeDashoffset = len * (1 - e);
        const pt = path.getPointAtLength(len * e);
        trav.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        if (p < 1) requestAnimationFrame(step); else done();
      }
      requestAnimationFrame(step);
    });
  }

  /* ═════════ Состояние ═════════ */
  let S = null;
  const M = () => R.modes[S.mode];

  function setHead(mode, counter) {
    $("#crumb").innerHTML = mode ? `<b>${mode.grade}</b> · ${mode.name}` : "Выберите класс и отправляйтесь в путь";
    const ct = $("#counter");
    if (counter) { ct.hidden = false; ct.textContent = counter; } else ct.hidden = true;
  }
  function show(html) {
    app.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
  }

  /* ═════════ Главная ═════════ */
  function renderHome() {
    S = null;
    setHead(null);
    show(`<section class="home screen">
      <div class="sticker hero">
        <div class="hero-img" style="background-image:url('${asset("img/hero.webp")}')">
          <div class="hero-title"><h1>${R.title}</h1><br><span class="years">${R.years}</span></div>
        </div>
        <div class="hero-body"><div><p>${R.lead}</p></div>${window.rowan()}</div>
      </div>
      <div class="ages">
        ${ORDER.map((k) => { const m = R.modes[k]; return `
          <button class="age" type="button" data-mode="${k}">
            <div class="row"><div class="grade">${m.grade}</div><div class="ico">${window.icon(m.icon)}</div></div>
            <div class="name">${m.name}</div>
            <div class="what">${m.what}</div>
            <div class="go">Начать <span class="arr">→</span></div>
          </button>`; }).join("")}
      </div>
    </section>`);
    $$(".age").forEach((b) => b.addEventListener("click", () => { SFX.tap(); location.hash = b.dataset.mode; }));
  }

  /* ═════════ Вступление ═════════ */
  function startMode(key) {
    S = { mode: key, i: 0, res: [], tries: 0, busy: false, tl: null, pts: 0 };
    const m = M();
    setHead(m);
    show(`<section class="sticker intro screen">
      ${window.rowan()}
      <div>
        <span class="chip">${m.grade}</span>
        <h2>${m.name}</h2>
        <p>${m.intro}</p>
        <button class="btn gold" id="go" type="button">В путь! <span class="arr">→</span></button>
      </div>
      <div class="mini">${buildMap({ states: [], gold: 0, anim: -1, trav: 0 })}</div>
    </section>`);
    $("#go").addEventListener("click", () => { SFX.travel(); renderJourney(); });
  }

  /* ═════════ Путешествие ═════════ */
  function cityStates(cur) {
    return CITIES.map((c, k) => (k < cur || (k === cur && S.res[k] !== undefined) ? (S.res[k] === false && S.mode !== "1-4" ? "miss" : "done") : k === cur ? "now" : "todo"));
  }
  function drawMap(anim) {
    const i = S.i;
    const answered = S.res[i] !== undefined;
    $("#mapwrap").innerHTML = buildMap({
      states: cityStates(i),
      gold: anim === "close" ? N : i + (answered ? 1 : 0),
      anim: anim === "close" ? N : anim ? i : -1,
      trav: anim === "close" ? N : anim ? i : i + 1
    });
    return $("#mapwrap svg");
  }

  function renderJourney() {
    show(`<section class="journey screen">
      <div class="sticker mapcard"><div id="mapwrap"></div><div class="tray" id="tray"></div></div>
      <div class="sticker task" id="task"></div>
    </section>`);
    goCity(0);
  }

  async function goCity(i) {
    S.i = i; S.tries = 0;
    const c = CITIES[i];
    setHead(M(), `Город ${i + 1} из ${N}`);
    drawTray();
    renderTask(c, i);
    const svg = drawMap(true);
    if (window.innerWidth <= 900 && i > 0) $(".mapcard").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    await animateLeg(svg, i === 0 ? 1100 : 1300);
    if (c.id === "rostov") SFX.bell();
    if (window.innerWidth <= 900 && S && S.i === i) { await wait(reduce ? 0 : 350); $("#task") && $("#task").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
  }

  function head(c, i) {
    return `<div class="cityhead"><div class="emb">${cityIcon(c, S.res[i] !== undefined)}</div>
      <div><div class="step">Остановка ${i + 1} из ${N}</div><h2>${c.name}</h2></div></div>`;
  }

  function renderTask(c, i) {
    const box = $("#task");
    const m = M();
    let h = head(c, i);
    if (S.mode === "1-4") {
      const d = m.cities[c.id];
      h += `<div class="ask">${m.ask}</div><div class="q">${d.q}</div>
        <div class="pics" id="opts">${shuffle(d.options).map((o) => `<button class="pic" type="button" data-ok="${o.ok ? 1 : 0}">${window.icon(o.i)}<span>${o.t}</span></button>`).join("")}</div>
        <div class="hint" id="hint"></div>`;
    } else if (S.mode === "5-8") {
      const d = m.cities[c.id];
      h += `<div class="ask">${m.ask}</div>
        <div class="notebook"><div class="facts" id="opts">${d.facts.map((f, k) => `<button class="fact" type="button" data-k="${k}"><span class="n">${k + 1}</span><span class="txt">${f}</span><span class="mark"></span></button>`).join("")}</div></div>`;
    } else if (S.mode === "9-11") {
      const ids = shuffle([c.id].concat(shuffle(CITIES.map((x) => x.id).filter((x) => x !== c.id)).slice(0, 2)));
      h += `<div class="ask">Глава истории</div><div class="q">${m.ask}</div>
        <div class="cards" id="opts">${ids.map((id) => `<button class="card" type="button" data-id="${id}"><span>${m.events[id].text}</span></button>`).join("")}</div>`;
    } else {
      const d = m.cities[c.id];
      h += `<div class="ticket"><span class="lbl">ЗАДАЧА</span>${d.task}</div>
        <div class="ask">Шаг 1 · ${m.ask}</div>
        <div class="cards two" id="opts">${shuffle(d.team.map((t, k) => k)).map((k) => `<button class="card" type="button" data-k="${k}"><b>${d.team[k]}</b></button>`).join("")}</div>
        <div id="fb1"></div><div id="q2"></div>`;
    }
    h += `<div id="fb"></div><div class="nextbar" id="nb"></div>`;
    box.innerHTML = h;
    box.classList.remove("screen"); void box.offsetWidth; box.classList.add("screen");
    $$("#opts button").forEach((b) => b.addEventListener("click", () => answer(b, c, i)));
  }

  function answer(b, c, i) {
    if (S.res[i] !== undefined) return;
    const m = M();
    const opts = $("#opts");
    if (S.mode === "1-4") {
      const d = m.cities[c.id];
      if (b.dataset.ok !== "1") {
        S.tries++; SFX.no(); b.classList.add("no");
        $("#hint").textContent = m.tryAgain;
        return;
      }
      SFX.ok(); b.classList.add("yes"); opts.classList.add("done"); $("#hint").textContent = "";
      S.res[i] = S.tries === 0;
      flyTo($(".ic", b), $(`.slot[data-k="${i}"]`), () => drawTray());
      fb("good", `Верно! В чемодан отправляется: ${d.souvenir}`, `<p>${d.fact}</p>`);
    } else if (S.mode === "5-8") {
      const d = m.cities[c.id];
      const k = +b.dataset.k, ok = k === d.wrong;
      S.res[i] = ok;
      opts.classList.add("done");
      $$(".fact", opts).forEach((f, j) => {
        if (j === d.wrong) { f.classList.add("err"); $(".mark", f).textContent = "ОШИБКА"; }
        else { f.classList.add("truth"); $(".mark", f).textContent = "ВЕРНО"; }
      });
      b.classList.add("picked");
      ok ? SFX.ok() : SFX.no();
      setTimeout(() => { SFX.stamp(); $("#task").insertAdjacentHTML("beforeend", `<div class="stamp${ok ? "" : " grey"}">${ok ? "ПРОВЕРЕНО" : "ИСПРАВЛЕНО"}<b>${d.letter}</b></div>`); drawTray(); }, 350);
      fb(ok ? "good" : "bad", ok ? "Точно! Ошибка найдена." : `Это как раз правда. Ошибка — в факте № ${d.wrong + 1}.`, `<p>${d.explain}</p>`);
    } else if (S.mode === "9-11") {
      const ok = b.dataset.id === c.id;
      S.res[i] = ok;
      opts.classList.add("done");
      b.classList.add(ok ? "right" : "wrong");
      if (!ok) $(`.card[data-id="${c.id}"]`, opts).classList.add("right");
      ok ? SFX.ok() : SFX.no();
      const e = m.events[c.id];
      fb(ok ? "good" : "bad", ok ? "Верно! Глава найдена." : "Эта глава — из другого города.", `<p><span class="when">${e.when}</span> ${e.short}. ${e.more}</p>`);
      drawTray();
    } else {
      if (opts.classList.contains("done")) return;
      const d = m.cities[c.id];
      const ok = b.dataset.k === "0";
      S.ok1 = ok; if (ok) S.pts++;
      opts.classList.add("done");
      b.classList.add(ok ? "right" : "wrong");
      const rc = $(`.card[data-k="0"]`, opts);
      rc.classList.add("right");
      rc.insertAdjacentHTML("afterbegin", window.icon(m.professions[d.pro].icon));
      ok ? SFX.ok() : SFX.no();
      $("#fb1").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><div class="h">${ok ? "✔ Верно! В команде" : "✎ Здесь нужен другой специалист"} — ${d.team[0].toLowerCase()}.</div></div>`;
      $("#q2").innerHTML = `<div class="ask q2ask">Шаг 2 · Профессиональный вопрос</div><div class="q">${d.q2}</div>
        <div class="cards" id="opts2">${shuffle(d.a2.map((t, k) => k)).map((k) => `<button class="card" type="button" data-a="${k}"><span>${d.a2[k]}</span></button>`).join("")}</div>`;
      $$("#opts2 button").forEach((x) => x.addEventListener("click", () => answer2(x, c, i)));
      if (window.innerWidth <= 900) setTimeout(() => $("#q2").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }), 120);
      return;
    }
    const emb = $(".cityhead .emb");
    if (emb) { emb.innerHTML = cityIcon(c, true); emb.classList.add("reveal"); }
    drawMap(false);
    nextButton(i);
  }

  /* СПО, шаг 2: профессиональный вопрос */
  function answer2(b, c, i) {
    if (S.res[i] !== undefined) return;
    const m = M();
    const d = m.cities[c.id];
    const o = $("#opts2");
    const ok = b.dataset.a === "0";
    if (ok) S.pts++;
    S.res[i] = S.ok1;
    o.classList.add("done");
    b.classList.add(ok ? "right" : "wrong");
    if (!ok) $(`.card[data-a="0"]`, o).classList.add("right");
    ok ? SFX.ok() : SFX.no();
    fb(ok ? "good" : "bad", ok ? "Точно! Специалист в деле." : `Правильный ответ: ${d.a2[0].charAt(0).toLowerCase() + d.a2[0].slice(1)}.`, `<p>${d.explain}</p>`);
    flyTo($(`#opts .card[data-k="0"] .ic`), $(`.slot[data-k="${i}"]`), () => drawTray());
    const emb = $(".cityhead .emb");
    if (emb) { emb.innerHTML = cityIcon(c, true); emb.classList.add("reveal"); }
    drawMap(false);
    nextButton(i);
  }

  function fb(kind, title, body) {
    $("#fb").innerHTML = `<div class="feedback ${kind}"><div class="h">${kind === "good" ? "✔" : "✎"} ${title}</div>${body}</div>`;
  }

  function nextButton(i) {
    const last = i === N - 1;
    const label = !last ? `Дальше: ${CITIES[i + 1].name}` : S.mode === "9-11" ? "Замкнуть кольцо и собрать ленту времени" : "Замкнуть кольцо";
    $("#nb").innerHTML = `<button class="btn gold" id="next" type="button">${label} <span class="arr">→</span></button>`;
    const btn = $("#next");
    btn.addEventListener("click", async () => {
      if (S.busy) return;
      SFX.travel();
      if (!last) return goCity(i + 1);
      S.busy = true; btn.disabled = true;
      if (window.innerWidth <= 900) $(".mapcard").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      setHead(M(), "Кольцо замыкается…");
      await animateLeg(drawMap("close"), 1500);
      SFX.win();
      await wait(reduce ? 0 : 500);
      S.busy = false;
      S.mode === "9-11" ? renderTimeline() : renderFinal();
    });
    if (window.innerWidth <= 900) setTimeout(() => $("#fb").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }), 120);
  }

  /* Летающий сувенир */
  function flyTo(fromEl, toEl, cb) {
    if (!fromEl || !toEl || reduce) { cb && cb(); return; }
    const a = fromEl.getBoundingClientRect(), z = toEl.getBoundingClientRect();
    if (!z.width || z.bottom < 0 || z.top > innerHeight) { setTimeout(() => cb && cb(), 300); return; }
    const el = document.createElement("div");
    el.className = "fly";
    el.innerHTML = fromEl.outerHTML;
    Object.assign(el.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
    document.body.appendChild(el);
    const sc = z.width / a.width;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transformOrigin = "0 0";
      el.style.transform = `translate(${z.left - a.left}px, ${z.top - a.top}px) scale(${sc})`;
    }));
    setTimeout(() => { el.remove(); cb && cb(); }, 950);
  }

  /* Нижняя полоска с находками */
  function trayInfo() {
    const m = M();
    if (S.mode === "1-4") return { title: "Мой чемодан", ic: "suitcase", cell: (c, k, r) => (r === undefined ? `<span class="num">${k + 1}</span>` : window.icon(c.icon)) };
    if (S.mode === "5-8") return { title: "Секретное слово", ic: "book", cell: (c, k, r) => (r === undefined ? "" : `<span class="letter">${m.cities[c.id].letter}</span>`) };
    if (S.mode === "9-11") return { title: "Собранные главы", ic: "hourglass", cell: (c, k, r) => (r === undefined ? `<span class="num">${k + 1}</span>` : `<span class="yr">${m.events[c.id].tag}</span>`) };
    return { title: "Команда маршрута", ic: "team", cell: (c, k, r) => (r === undefined ? `<span class="num">${k + 1}</span>` : window.icon(m.professions[m.cities[c.id].pro].icon)) };
  }
  function drawTray() {
    const t = trayInfo();
    $("#tray").innerHTML = `<h3>${window.icon(t.ic)} ${t.title}</h3><div class="slots">${CITIES.map((c, k) => {
      const r = S.res[k];
      const cls = r === undefined ? "" : r === false && S.mode !== "1-4" ? " got miss" : " got";
      return `<div class="slot${cls}" data-k="${k}" title="${c.name}">${t.cell(c, k, r)}</div>`;
    }).join("")}</div>`;
  }

  /* ═════════ Лента времени (9–11) ═════════ */
  function renderTimeline() {
    const m = M();
    const ev = m.events;
    const right = CITIES.map((c) => c.id).sort((a, b) => ev[a].year - ev[b].year);
    let order;
    do { order = shuffle(right); } while (order.every((id, k) => id === right[k]));
    S.tl = { order, right, attempts: 0, first: null, done: false };
    setHead(m, "Лента времени");
    show(`<section class="sticker timeline screen">
      <span class="chip">${m.grade}</span>
      <h2>${m.timelineTitle}</h2>
      <p class="lead">${m.timelineTask}</p>
      <ol class="tl" id="tl"></ol>
      <div class="hint" id="hint"></div><div class="tip" id="tipline"></div>
      <div class="nextbar" id="tlbar"></div>
    </section>`);
    drawTl();
    bar();
  }
  function cityName(id) { return CITIES.find((c) => c.id === id).name; }
  function drawTl(marks, moved) {
    const T = S.tl, ev = M().events;
    $("#tl").classList.toggle("locked", T.done);
    $("#tl").innerHTML = T.order.map((id, p) => {
      const mk = marks ? (marks[p] ? " ok" : " bad") : "";
      const showYear = T.done || (marks && marks[p]);
      return `<li class="${mk}${moved === id ? " moved" : ""}" data-id="${id}">
        <span class="pos">${p + 1}</span>
        <div class="ev"><b>${cityName(id)}</b><span>${ev[id].short}</span></div>
        ${showYear ? `<span class="yr">${ev[id].tag}</span>` : ""}
        <div class="mv"><button type="button" data-p="${p}" data-d="-1" aria-label="Выше" ${p === 0 ? "disabled" : ""}>▲</button><button type="button" data-p="${p}" data-d="1" aria-label="Ниже" ${p === T.order.length - 1 ? "disabled" : ""}>▼</button></div>
      </li>`;
    }).join("");
    $$("#tl .mv button").forEach((b) => b.addEventListener("click", () => {
      const p = +b.dataset.p, q = p + +b.dataset.d;
      const o = S.tl.order; [o[p], o[q]] = [o[q], o[p]];
      SFX.tap(); $("#hint").textContent = "";
      drawTl(null, o[q]);
    }));
  }
  function bar() {
    const T = S.tl;
    if (T.done) {
      $("#tlbar").innerHTML = `<button class="btn gold" id="fin" type="button">К итогам <span class="arr">→</span></button>`;
      $("#fin").addEventListener("click", () => { SFX.tap(); renderFinal(); });
      return;
    }
    $("#tlbar").innerHTML = `<button class="btn ghost" id="tip" type="button">Подсказка</button><button class="btn gold" id="check" type="button">Проверить</button>`;
    $("#tip").addEventListener("click", () => { SFX.tap(); $("#tipline").textContent = M().timelineHint; });
    $("#check").addEventListener("click", check);
  }
  function check() {
    const T = S.tl;
    T.attempts++;
    const marks = T.order.map((id, k) => id === T.right[k]);
    const n = marks.filter(Boolean).length;
    if (T.first === null) T.first = n;
    if (n === N) {
      T.done = true; T.solvedAt = T.attempts;
      SFX.win(); confetti(60);
      drawTl(marks);
      $("#hint").innerHTML = `<span style="color:#2f7a24">Все главы на своих местах! Получилось с ${T.attempts === 1 ? "первой" : T.attempts === 2 ? "второй" : T.attempts + "-й"} попытки.</span>`;
      bar();
      return;
    }
    SFX.no();
    drawTl(marks);
    if (T.attempts < 2) {
      $("#hint").textContent = `На своих местах: ${n} из ${N}. Передвиньте красные карточки и проверьте ещё раз.`;
    } else {
      $("#hint").textContent = `На своих местах: ${n} из ${N}. Можно попробовать ещё или посмотреть правильный порядок.`;
      if (!$("#show")) {
        $("#tlbar").insertAdjacentHTML("afterbegin", `<button class="btn ghost" id="show" type="button">Показать правильный порядок</button>`);
        $("#show").addEventListener("click", () => {
          T.order = T.right.slice(); T.done = true; T.solvedAt = 0;
          SFX.tap(); drawTl(T.order.map(() => true));
          $("#hint").textContent = "Вот как главы идут на самом деле — сверху вниз от XI до XX века.";
          bar();
        });
      }
    }
  }

  /* ═════════ Финал ═════════ */
  function medal(name) {
    let beads = "";
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 - Math.PI / 2;
      beads += `<circle cx="${(70 + 58 * Math.cos(a)).toFixed(1)}" cy="${(70 + 58 * Math.sin(a)).toFixed(1)}" r="7" fill="#f6d98a" stroke="#a87425" stroke-width="2"/>`;
    }
    return `<svg viewBox="0 0 140 140" class="medal" aria-hidden="true">
      <circle cx="70" cy="70" r="58" fill="none" stroke="#a87425" stroke-width="16" opacity=".35"/>
      <circle cx="70" cy="70" r="58" fill="none" stroke="#e0aa3e" stroke-width="12"/>
      ${beads}<circle cx="70" cy="70" r="40" fill="#fffaf0" stroke="#fff" stroke-width="4"/>
      <svg x="42" y="42" width="56" height="56" viewBox="0 0 100 100">${window.ART[name]}</svg></svg>`;
  }

  function renderFinal() {
    const m = M();
    setHead(m, "Финиш!");
    const right = S.res.filter(Boolean).length;
    let coll = "";
    if (S.mode === "1-4") {
      coll = `<div class="slots named">${CITIES.map((c) => `<div class="slot got">${window.icon(c.icon)}<small>${m.cities[c.id].souvenir}<i>${c.name}</i></small></div>`).join("")}</div>`;
    } else if (S.mode === "5-8") {
      coll = `<div class="slots">${CITIES.map((c, k) => `<div class="slot got${S.res[k] ? "" : " miss"}"><span class="letter">${m.cities[c.id].letter}</span></div>`).join("")}</div>`;
    } else if (S.mode === "9-11") {
      const ev = m.events;
      coll = `<div class="slots named">${S.tl.right.map((id) => { const k = CITIES.findIndex((c) => c.id === id); return `<div class="slot got${S.res[k] ? "" : " miss"}"><span class="yr" style="font-size:17px">${ev[id].tag}</span><small>${cityName(id)}<i>${ev[id].short}</i></small></div>`; }).join("")}</div>`;
    } else {
      const P = m.professions;
      coll = `<div class="slots named">${CITIES.map((c, k) => { const p = P[m.cities[c.id].pro]; return `<div class="slot got${S.res[k] ? "" : " miss"}">${window.icon(p.icon)}<small>${p.name}<i>${c.name}</i></small></div>`; }).join("")}</div>`;
    }
    let score = "";
    if (S.mode === "spo") {
      score = `<div class="score">Верных решений: <b>${S.pts}</b> из ${2 * N}</div>`;
    } else if (S.mode !== "1-4") {
      score = `<div class="score">Верно с первого раза: <b>${right}</b> из ${N}</div>`;
      if (S.mode === "9-11" && S.tl) score += `<div class="score">Лента времени: <b>${S.tl.solvedAt ? (S.tl.solvedAt === 1 ? "с первой попытки" : "собрана") : "с подсказкой"}</b></div>`;
    } else {
      score = `<div class="score">Сувениров в чемодане: <b>${N}</b> из ${N}</div>`;
    }
    show(`<section class="sticker final screen">
      ${window.rowan("rowan l")}
      ${medal(m.icon)}
      <h2>${m.finalTitle}</h2>
      <div class="scores">${score}</div>
      ${coll}
      <p>${m.finalText}</p>
      <div class="bridge">${window.rowan()}<h3>${R.bridge.title}</h3><p>${R.bridge.text}</p></div>
      <div class="actions">
        <button class="btn ghost" id="again" type="button">↺ Пройти ещё раз</button>
        ${LOCK ? "" : `<button class="btn gold" id="other" type="button">Выбрать другой класс</button>`}
      </div>
    </section>`);
    confetti(110);
    $("#again").addEventListener("click", () => { SFX.tap(); startMode(S.mode); });
    if ($("#other")) $("#other").addEventListener("click", () => { SFX.tap(); goHome(); });
  }

  function confetti(n) {
    if (reduce) return;
    const box = $("#confetti");
    const colors = ["#e0aa3e", "#f6d98a", "#d1352b", "#ffffff", "#4f9a3a", "#2b5fa8"];
    for (let k = 0; k < n; k++) {
      const i = document.createElement("i");
      i.style.left = Math.random() * 100 + "vw";
      i.style.background = colors[k % colors.length];
      i.style.animationDuration = 2.4 + Math.random() * 2.2 + "s";
      i.style.animationDelay = Math.random() * .8 + "s";
      i.style.transform = `rotate(${Math.random() * 360}deg)`;
      if (k % 3 === 0) i.style.borderRadius = "50%";
      box.appendChild(i);
      setTimeout(() => i.remove(), 5600);
    }
  }

  /* ═════════ Навигация ═════════ */
  function goHome() {
    if (LOCK) return startMode(LOCK);
    if (location.hash && location.hash !== "#") location.hash = "";
    else renderHome();
  }
  function route() {
    if (LOCK) return startMode(LOCK);
    const h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (R.modes[h]) startMode(h); else renderHome();
  }
  if (LOCK) $("#homeBtn").setAttribute("aria-label", "В начало интерактива");
  $("#homeBtn").addEventListener("click", () => { SFX.tap(); goHome(); });
  window.addEventListener("hashchange", route);
  route();
})();
