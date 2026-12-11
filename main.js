/* Brown Hornet Records — prototype interactions (no dependencies) */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------
     Catalog: real records, cover art in assets/covers/
     (prices and grades are placeholders for the prototype)
     ------------------------------------------------------------ */
  const C = (slug) => `assets/covers/${slug}.jpg`;
  const RECORDS = [
    { id: 1,  title: "Illmatic",                         artist: "Nas",                  year: 1994, genre: "hiphop",     label: "Hip-Hop",    price: 29, cond: "New",  img: C("illmatic"),        cover: "cv-dots",    disc: "var(--coral)" },
    { id: 2,  title: "Enter the Wu-Tang (36 Chambers)",  artist: "Wu-Tang Clan",         year: 1993, genre: "hiphop",     label: "Hip-Hop",    price: 32, cond: "New",  img: C("36-chambers"),     cover: "cv-type",    disc: "var(--yellow)" },
    { id: 3,  title: "3 Feet High and Rising",           artist: "De La Soul",           year: 1989, genre: "hiphop",     label: "Hip-Hop",    price: 38, cond: "VG+",  img: C("3-feet-high"),     cover: "cv-sun",     disc: "var(--green)" },
    { id: 4,  title: "What\u2019s Going On",             artist: "Marvin Gaye",          year: 1971, genre: "soul",       label: "Soul",       price: 24, cond: "VG",   img: C("whats-going-on"),  cover: "cv-blue",    disc: "var(--coral)" },
    { id: 5,  title: "Songs in the Key of Life",         artist: "Stevie Wonder",        year: 1976, genre: "soul",       label: "Soul · 2×LP", price: 36, cond: "VG+", img: C("key-of-life"),     cover: "cv-sun",     disc: "var(--yellow)" },
    { id: 6,  title: "Mothership Connection",            artist: "Parliament",           year: 1975, genre: "soul",       label: "Funk",       price: 30, cond: "VG",   img: C("mothership"),      cover: "cv-wave",    disc: "var(--green)" },
    { id: 7,  title: "Kind of Blue",                     artist: "Miles Davis",          year: 1959, genre: "jazz",       label: "Jazz",       price: 27, cond: "New",  img: C("kind-of-blue"),    cover: "cv-rings",   disc: "var(--blue)" },
    { id: 8,  title: "A Love Supreme",                   artist: "John Coltrane",        year: 1965, genre: "jazz",       label: "Jazz",       price: 34, cond: "NM",   img: C("love-supreme"),    cover: "cv-type",    disc: "var(--orange)" },
    { id: 9,  title: "Remain in Light",                  artist: "Talking Heads",        year: 1980, genre: "rock",       label: "New Wave",   price: 28, cond: "VG+",  img: C("remain-in-light"), cover: "cv-check",   disc: "var(--coral)" },
    { id: 10, title: "London Calling",                   artist: "The Clash",            year: 1979, genre: "rock",       label: "Punk · 2×LP", price: 35, cond: "VG", img: C("london-calling"),  cover: "cv-stripes", disc: "var(--green)" },
    { id: 11, title: "Discovery",                        artist: "Daft Punk",            year: 2001, genre: "electronic", label: "Electronic · 2×LP", price: 42, cond: "New", img: C("discovery"), cover: "cv-blue", disc: "var(--white)" },
    { id: 12, title: "Zombie",                           artist: "Fela Kuti & Afrika 70", year: 1977, genre: "world",     label: "Afrobeat",   price: 28, cond: "New",  img: C("zombie"),          cover: "cv-green",   disc: "var(--yellow)" },
  ];
  const AOTM = { id: 100, title: "Black Sunday", artist: "Cypress Hill", year: 1993, price: 30, img: C("black-sunday"), cover: "cv-type" };
  const SPINS = [
    { id: 101, title: "The Low End Theory", artist: "A Tribe Called Quest", year: 1991, track: "Side A · \u201cExcursions\u201d",        price: 34, img: C("low-end-theory"), cover: "cv-dots",  bpm: 92, key: 1 },
    { id: 102, title: "Head Hunters",       artist: "Herbie Hancock",       year: 1973, track: "Side A · \u201cChameleon\u201d",         price: 30, img: C("head-hunters"),   cover: "cv-sun",   bpm: 98, key: 1.122 },
    { id: 103, title: "What\u2019s Going On", artist: "Marvin Gaye",       year: 1971, track: "Side A · \u201cWhat\u2019s Going On\u201d", price: 24, img: C("whats-going-on"), cover: "cv-blue",  bpm: 84, key: 0.891 },
    { id: 104, title: "Kind of Blue",       artist: "Miles Davis",          year: 1959, track: "Side A · \u201cSo What\u201d",           price: 27, img: C("kind-of-blue"),   cover: "cv-rings", bpm: 80, key: 0.944 },
  ];
  const RIBBON = [
    ["black-sunday", "Cypress Hill — Black Sunday"], ["kind-of-blue", "Miles Davis — Kind of Blue"], ["3-feet-high", "De La Soul — 3 Feet High and Rising"],
    ["rumours", "Fleetwood Mac — Rumours"], ["illmatic", "Nas — Illmatic"], ["key-of-life", "Stevie Wonder — Songs in the Key of Life"],
    ["london-calling", "The Clash — London Calling"], ["head-hunters", "Herbie Hancock — Head Hunters"], ["discovery", "Daft Punk — Discovery"],
    ["exodus", "Bob Marley & The Wailers — Exodus"], ["low-end-theory", "A Tribe Called Quest — The Low End Theory"], ["purple-rain", "Prince — Purple Rain"],
    ["love-supreme", "John Coltrane — A Love Supreme"], ["mothership", "Parliament — Mothership Connection"], ["velvet-underground", "The Velvet Underground & Nico"],
    ["zombie", "Fela Kuti — Zombie"], ["remain-in-light", "Talking Heads — Remain in Light"], ["super-fly", "Curtis Mayfield — Super Fly"],
    ["36-chambers", "Wu-Tang Clan — Enter the Wu-Tang"], ["trans-europe", "Kraftwerk — Trans-Europe Express"], ["buena-vista", "Buena Vista Social Club"],
  ];

  // any cover image that fails to load falls back to a drawn palette sleeve
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && img.parentElement?.classList.contains("has-img")) img.parentElement.classList.add("broken");
  }, true);

  const money = (n) => `$${n.toFixed(0)}`;

  /* ------------------------------------------------------------
     Render the crate
     ------------------------------------------------------------ */
  const crate = $("[data-crate]");
  function coverHTML(r, extra = "") {
    const img = r.img ? `<img src="${r.img}" alt="${r.artist} — ${r.title} cover" loading="lazy" width="600" height="600" />` : "";
    return `<div class="cover ${r.cover} ${r.img ? "has-img" : ""} ${extra}" data-letter="${r.title[0]}">${img}<span class="cover-title">${r.title}</span></div>`;
  }
  crate.innerHTML = RECORDS.map((r) => `
    <article class="card" data-genre="${r.genre}" data-id="${r.id}">
      <div class="card-art">
        <div class="card-vinyl" style="--label:${r.disc}"></div>
        ${coverHTML(r)}
      </div>
      <div class="card-meta">
        <span class="card-genre">${r.label}</span>
        <h3 class="card-title">${r.title}</h3>
        <p class="card-artist">${r.artist} · ${r.year}</p>
        <span class="card-price">${money(r.price)}</span>
        <div class="card-foot">
          <span class="card-cond ${r.cond === "New" ? "new" : ""}">${r.cond === "New" ? "New · sealed" : "Used · " + r.cond}</span>
          <button class="add-btn" type="button" data-add="${r.id}">+ Stack</button>
        </div>
      </div>
    </article>`).join("");

  /* ------------------------------------------------------------
     Filters
     ------------------------------------------------------------ */
  const chips = $$("[data-filter]");
  function applyFilter(f) {
    chips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === f));
    $$(".card", crate).forEach((card, i) => {
      const show = f === "all" || card.dataset.genre === f;
      if (!show) { card.classList.add("is-hidden"); return; }
      const wasHidden = card.classList.contains("is-hidden");
      card.classList.remove("is-hidden");
      if (wasHidden || f !== "all") {
        card.classList.add("is-entering");
        setTimeout(() => card.classList.remove("is-entering"), 30 + i * 35);
      }
    });
  }
  chips.forEach((c) => c.addEventListener("click", () => applyFilter(c.dataset.filter)));

  // Vibe tiles jump to bins with filter applied
  $$("[data-jump]").forEach((b) => b.addEventListener("click", () => {
    applyFilter(b.dataset.jump);
    $("#bins").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }));

  /* ------------------------------------------------------------
     Stack (cart) + drawer
     ------------------------------------------------------------ */
  const stack = new Map();
  const drawer = $("[data-drawer]"), scrim = $("[data-scrim]");
  const countEl = $("[data-stack-count]"), stackBtn = $("[data-open-drawer]");

  function toast(msg) {
    const t = $("[data-toast]");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  function renderStack() {
    const items = [...stack.values()];
    countEl.textContent = items.length;
    $("[data-drawer-list]").innerHTML = items.map((r) => `
      <li class="drawer-item">
        ${coverHTML(r, "drawer-thumb")}
        <div><h3>${r.title}</h3><p>${r.artist}</p></div>
        <div class="drawer-item-right">${money(r.price)}<button type="button" data-remove="${r.id}">remove</button></div>
      </li>`).join("");
    $("[data-drawer-empty]").hidden = items.length > 0;
    $("[data-drawer-total]").textContent = money(items.reduce((s, r) => s + r.price, 0));
    $$("[data-add]").forEach((b) => {
      const on = stack.has(+b.dataset.add);
      b.classList.toggle("added", on);
      b.textContent = on ? "✓ In stack" : "+ Stack";
    });
  }

  function add(r) {
    if (stack.has(r.id)) { toast(`“${r.title}” is already in your stack`); return; }
    stack.set(r.id, r);
    renderStack();
    stackBtn.classList.remove("bump"); void stackBtn.offsetWidth; stackBtn.classList.add("bump");
    toast(`Added “${r.title}” to your stack`);
  }

  crate.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const r = RECORDS.find((x) => x.id === +b.dataset.add);
    if (stack.has(r.id)) { stack.delete(r.id); renderStack(); toast(`Put “${r.title}” back in the bin`); }
    else add(r);
  });
  $("[data-add-aotm]").addEventListener("click", () => add(AOTM));
  $("[data-add-spinning]").addEventListener("click", () => add(SPINS[spinIdx]));
  $("[data-drawer-list]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]");
    if (b) { stack.delete(+b.dataset.remove); renderStack(); }
  });

  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    if (open) { scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-open")); $("[data-close-drawer]").focus(); }
    else { scrim.classList.remove("is-open"); setTimeout(() => (scrim.hidden = true), 300); }
  }
  stackBtn.addEventListener("click", () => setDrawer(true));
  $("[data-close-drawer]").addEventListener("click", () => setDrawer(false));
  scrim.addEventListener("click", () => setDrawer(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });
  $("[data-reserve]").addEventListener("click", () => {
    if (!stack.size) { toast("Your stack is empty. Go dig!"); return; }
    toast("Prototype: online holds would be confirmed by email");
  });
  renderStack();

  /* ------------------------------------------------------------
     Mobile menu + nav state
     ------------------------------------------------------------ */
  const menuBtn = $("[data-menu]"), links = $("#nav-links");
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    links.classList.toggle("is-open", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { menuBtn.setAttribute("aria-expanded", "false"); links.classList.remove("is-open"); }
  });

  /* ------------------------------------------------------------
     Open / closed status (shop time = America/Los_Angeles)
     Fri, Sat, Sun 10:00–16:00
     ------------------------------------------------------------ */
  function shopNow() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day, h: +get("hour") % 24, m: +get("minute") };
  }
  function updateStatus() {
    const { day, h } = shopNow();
    const openDay = day === 0 || day === 5 || day === 6;
    const isOpen = openDay && h >= 10 && h < 16;
    let text;
    if (isOpen) text = "Open now · until 4pm";
    else if (openDay && h < 10) text = "Opens today at 10am";
    else {
      const next = day === 6 ? "Sun" : "Fri";
      text = `Closed · opens ${next} 10am`;
    }
    const pill = $("[data-status]");
    pill.classList.toggle("is-open", isOpen);
    $("[data-status-text]").textContent = text;
    $$("[data-hours] li").forEach((li) => li.classList.toggle("today", +li.dataset.day === day));
  }
  updateStatus();
  setInterval(updateStatus, 60_000);

  /* ------------------------------------------------------------
     Hero: flipping genre words in the sleeve panes
     ------------------------------------------------------------ */
  $$("[data-flip]").forEach((el, idx) => {
    const words = el.dataset.flip.split(",");
    let i = 0;
    if (reduceMotion) return;
    setTimeout(() => setInterval(() => {
      el.classList.add("out");
      setTimeout(() => {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove("out");
        el.classList.add("in-start");
        void el.offsetWidth;
        el.classList.remove("in-start");
      }, 320);
    }, 2400), idx * 1200);
  });

  /* ------------------------------------------------------------
     Hero: record slides out of the sleeve as you scroll
     ------------------------------------------------------------ */
  const sleeve = $("[data-sleeve]"), hero = $("[data-hero]");
  const nav = $(".nav"), toTop = $("[data-to-top]");
  let ticking = false;
  function onScroll() {
    const y = scrollY;
    const p = Math.min(1, Math.max(0, y / (hero.offsetHeight * 0.8)));
    sleeve.style.setProperty("--pull", p.toFixed(3));
    nav.classList.toggle("is-scrolled", y > 10);
    toTop.classList.toggle("is-on", y > innerHeight);
    const max = document.documentElement.scrollHeight - innerHeight;
    toTop.style.rotate = `${(y / max) * 1080}deg`;
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ------------------------------------------------------------
     Hero: a hornet that wanders, and gets curious about your cursor
     ------------------------------------------------------------ */
  const hornet = $("[data-hornet]");
  if (hornet && !reduceMotion) {
    let x = 0, y = 0, vx = 0, vy = 0, angle = 0;
    let mx = null, my = null, heroVisible = true;
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", () => { mx = my = null; });
    new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; }).observe(hero);

    const t0 = performance.now();
    function fly(now) {
      requestAnimationFrame(fly);
      if (!heroVisible) return;
      const t = (now - t0) / 1000;
      const w = hero.clientWidth, h = hero.clientHeight;
      // wandering target: a lissajous loop around the art, with jitter
      let tx = w * (0.62 + 0.3 * Math.sin(t * 0.43)) + 30 * Math.sin(t * 3.1);
      let ty = h * (0.45 + 0.32 * Math.sin(t * 0.71 + 1)) + 22 * Math.cos(t * 2.7);
      if (mx !== null) { // curious: orbit the cursor at a polite distance
        tx = mx + 90 * Math.cos(t * 2.2);
        ty = my + 70 * Math.sin(t * 2.2);
      }
      vx += (tx - x) * 0.012; vy += (ty - y) * 0.012;
      vx *= 0.9; vy *= 0.9;
      x += vx; y += vy;
      const target = Math.atan2(vy, vx) * 180 / Math.PI + 90;
      const speed = Math.hypot(vx, vy);
      if (speed > 0.6) {
        let d = ((target - angle + 540) % 360) - 180;
        angle += d * 0.12;
      }
      const s = hornet.clientWidth / 2;
      hornet.style.transform = `translate(${x - s}px, ${y - s}px) rotate(${angle.toFixed(1)}deg)`;
    }
    x = hero.clientWidth * 0.7; y = hero.clientHeight * 0.3;
    requestAnimationFrame(fly);
  } else if (hornet) {
    hornet.style.transform = "translate(60vw, 60px) rotate(20deg)";
  }

  /* ------------------------------------------------------------
     Hand-drawn "boil" on the logo-style illustrations
     ------------------------------------------------------------ */
  const boilNoise = $("#boil-noise");
  if (boilNoise && !reduceMotion) {
    let seed = 1;
    setInterval(() => { seed = (seed % 3) + 1; boilNoise.setAttribute("seed", seed); }, 160);
  }

  /* ------------------------------------------------------------
     Scroll reveals + stat count-up
     ------------------------------------------------------------ */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  // stagger siblings
  $$(".reveal").forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 6) * 0.07}s`);
    io.observe(el);
  });

  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, suffix = el.dataset.suffix || "";
      const dur = reduceMotion ? 1 : 1600, start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * eased).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countIO.observe(el));

  /* ------------------------------------------------------------
     "Hold it up" polaroid wall — placeholders for Instagram posts
     ------------------------------------------------------------ */
  const POLAROIDS = [
    { bg: "var(--coral)",  sleeve: "cv-sun",   img: C("purple-rain"),  alt: "Prince — Purple Rain",           cap: "Under the Prince wall." },
    { bg: "var(--green)",  sleeve: "cv-panes", img: C("rumours"),      alt: "Fleetwood Mac — Rumours",        cap: "Lawn chairs optional." },
    { bg: "var(--blue)",   sleeve: "cv-wave",  img: C("exodus"),       alt: "Bob Marley — Exodus",            cap: "Fresh from a Springfield estate." },
    { bg: "var(--orange)", sleeve: "cv-type",  img: C("super-fly"),    alt: "Curtis Mayfield — Super Fly",    cap: "Back room find of the week." },
    { bg: "var(--yellow)", sleeve: "cv-dots",  img: C("trans-europe"), alt: "Kraftwerk — Trans-Europe Express", cap: "Spooky season, masks on." },
    { bg: "var(--brown)",  sleeve: "cv-check", img: C("head-hunters"), alt: "Herbie Hancock — Head Hunters",  cap: "Coffee + crates, every Sunday." },
  ];
  $("[data-ribbon]").innerHTML = [...RIBBON, ...RIBBON].map(([slug, alt], i) =>
    `<img src="${C(slug)}" alt="${i < RIBBON.length ? alt : ""}" loading="lazy" width="600" height="600" style="--r:${[-3, 2, -1, 3, -2][i % 5]}deg" />`).join("");
  $("[data-polaroids]").innerHTML = POLAROIDS.map((p, i) => `
    <figure class="polaroid reveal" style="--r:${[-4, 3, -2, 4, -3, 2][i]}deg; --y:${[0, 18, 6, 22, 4, 14][i]}px">
      <div class="polaroid-photo" style="background:
        radial-gradient(circle at 50% 120%, rgba(0,0,0,.18), transparent 60%),
        repeating-linear-gradient(90deg, transparent 0 22px, rgba(29,16,180,.08) 22px 24px), ${p.bg}">
        <div class="held" style="--hr:${[-5, 4, -2, 6, -4, 3][i]}deg"><div class="cover has-img ${p.sleeve}"><img src="${p.img}" alt="${p.alt} cover" loading="lazy" /></div></div>
      </div>
      <figcaption>${p.cap}</figcaption>
    </figure>`).join("");
  $$("[data-polaroids] .reveal").forEach((el, i) => { el.style.setProperty("--d", `${i * 0.07}s`); io.observe(el); });

  /* ------------------------------------------------------------
     Newsletter
     ------------------------------------------------------------ */
  $("[data-join]").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast("Welcome to the hive! (prototype: nothing was sent)");
  });

  /* ------------------------------------------------------------
     Listening station: a little boom-bap loop synthesized live
     ------------------------------------------------------------ */
  const deck = $("[data-deck]"), playBtn = $("[data-play]"), playLabel = $("[data-play-label]");
  const eq = $("[data-eq]"), eqCtx = eq.getContext("2d");
  const timeEl = $("[data-now-time]");
  let ac = null, master, analyser, crackle, playing = false, nextTime = 0, stepIdx = 0, timer = null, startedAt = 0;
  let spinIdx = 0, STEP = 60 / SPINS[0].bpm / 4, KEY = 1;
  const spinEl = deck;

  function renderSpin() {
    const r = SPINS[spinIdx];
    $("[data-spin-cover]").src = r.img;
    $("[data-spin-cover]").alt = `Now spinning: ${r.artist} — ${r.title} cover`;
    $("[data-deck-record]").style.setProperty("--cover", `url('${r.img}')`);
    $("[data-spin-title]").textContent = r.title;
    $("[data-spin-artist]").textContent = `${r.artist} · ${r.year}`;
    $("[data-spin-track]").textContent = r.track;
    $("[data-add-spinning]").textContent = `Add to stack — ${money(r.price)}`;
    $("[data-queue]").innerHTML = SPINS.map((q, i) => i === spinIdx ? "" : `
      <li><button class="queue-btn" type="button" data-spin="${i}" aria-label="Spin ${q.title} next">
        <img src="${q.img}" alt="" loading="lazy" /><span><b>${q.title}</b><span>${q.artist}</span></span>
      </button></li>`).join("");
  }
  $("[data-queue]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-spin]");
    if (!b) return;
    const wasPlaying = playing;
    if (wasPlaying) stopAudio();
    spinEl.classList.add("is-swapping");
    setTimeout(() => {
      spinIdx = +b.dataset.spin;
      renderSpin();
      spinEl.classList.remove("is-swapping");
      if (wasPlaying) setTimeout(startAudio, 250);
    }, wasPlaying ? 700 : 380);
  });
  const KICK  = [1,0,0,0, 0,0,0,1, 0,0,1,0, 0,0,0,0];
  const SNARE = [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1];
  const HAT   = [1,0,1,0, 1,0,1,1, 1,0,1,0, 1,0,1,0];
  const CHORDS = [
    { root: 73.42, notes: [146.83, 174.61, 220.0, 261.63] }, // Dm7
    { root: 98.0,  notes: [146.83, 196.0, 233.08, 293.66] }, // Gm7
    { root: 58.27, notes: [116.54, 146.83, 174.61, 220.0] }, // Bbmaj7
    { root: 55.0,  notes: [138.59, 164.81, 196.0, 220.0] },  // A7
  ];
  let noiseBuf;

  function setupAudio() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const warm = ac.createBiquadFilter(); warm.type = "lowpass"; warm.frequency.value = 7000;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    master = ac.createGain(); master.gain.value = 0.0001;
    analyser = ac.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.78;
    warm.connect(comp).connect(master).connect(analyser).connect(ac.destination);
    master._in = warm;

    noiseBuf = ac.createBuffer(1, ac.sampleRate * 1, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    // vinyl crackle: sparse pops + soft hiss, looping
    const cb = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), cd = cb.getChannelData(0);
    for (let i = 0; i < cd.length; i++) {
      cd[i] = (Math.random() * 2 - 1) * 0.012;
      if (Math.random() < 0.00035) { const amp = Math.random() * 0.6; for (let j = 0; j < 40 && i + j < cd.length; j++) cd[i + j] += amp * (Math.random() * 2 - 1) * (1 - j / 40); }
    }
    crackle = ac.createBufferSource(); crackle.buffer = cb; crackle.loop = true;
    const cf = ac.createBiquadFilter(); cf.type = "bandpass"; cf.frequency.value = 2500; cf.Q.value = 0.6;
    const cg = ac.createGain(); cg.gain.value = 0.5;
    crackle.connect(cf).connect(cg).connect(master._in);
    crackle.start();
  }

  function kick(t) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    o.connect(g).connect(master._in); o.start(t); o.stop(t + 0.5);
  }
  function snare(t) {
    const n = ac.createBufferSource(); n.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.8;
    const g = ac.createGain(); g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    n.connect(f).connect(g).connect(master._in); n.start(t); n.stop(t + 0.25);
    const o = ac.createOscillator(), og = ac.createGain(); o.type = "triangle"; o.frequency.value = 190;
    og.gain.setValueAtTime(0.35, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(og).connect(master._in); o.start(t); o.stop(t + 0.12);
  }
  function hat(t, open) {
    const n = ac.createBufferSource(); n.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 7500;
    const g = ac.createGain(); const len = open ? 0.18 : 0.05;
    g.gain.setValueAtTime(open ? 0.12 : 0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    n.connect(f).connect(g).connect(master._in); n.start(t, Math.random() * 0.5); n.stop(t + len + 0.02);
  }
  function bass(t, freq, len) {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = "triangle"; o.frequency.value = freq;
    f.type = "lowpass"; f.frequency.value = 420;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.55, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(f).connect(g).connect(master._in); o.start(t); o.stop(t + len + 0.05);
  }
  function keys(t, notes, len) {
    notes.forEach((fq, i) => {
      [1, 2.01].forEach((mult, k) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.value = fq * mult;
        const peak = (k ? 0.018 : 0.05);
        const st = t + i * 0.012; // slight strum
        g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(peak, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, st + len);
        o.connect(g).connect(master._in); o.start(st); o.stop(st + len + 0.05);
      });
    });
  }

  function schedule() {
    while (nextTime < ac.currentTime + 0.12) {
      const s = stepIdx % 16, bar = Math.floor(stepIdx / 16) % CHORDS.length, c0 = CHORDS[bar];
      const ch = { root: c0.root * KEY, notes: c0.notes.map((n) => n * KEY) };
      const swing = s % 2 ? STEP * 0.28 : 0, t = nextTime + swing;
      if (KICK[s]) kick(t);
      if (SNARE[s]) snare(t);
      if (HAT[s]) hat(t, s === 14);
      if (s === 0) { bass(t, ch.root, STEP * 5); keys(t, ch.notes, STEP * 7); }
      if (s === 7) bass(t, ch.root * 1.5, STEP * 2);
      if (s === 10) { bass(t, ch.root, STEP * 4); keys(t, ch.notes, STEP * 5); }
      nextTime += STEP; stepIdx++;
    }
  }

  function startAudio() {
    if (!ac) setupAudio();
    ac.resume();
    STEP = 60 / SPINS[spinIdx].bpm / 4; KEY = SPINS[spinIdx].key;
    deck.classList.add("is-playing");
    playBtn.setAttribute("aria-pressed", "true");
    playLabel.textContent = "Lift the needle";
    playing = true;
    // let the tonearm land before the beat drops
    const delay = reduceMotion ? 0.05 : 0.9;
    master.gain.cancelScheduledValues(ac.currentTime);
    master.gain.setValueAtTime(0.0001, ac.currentTime);
    master.gain.exponentialRampToValueAtTime(0.8, ac.currentTime + delay + 0.3);
    nextTime = ac.currentTime + delay; stepIdx = 0; startedAt = nextTime;
    timer = setInterval(schedule, 25);
  }
  function stopAudio() {
    playing = false;
    clearInterval(timer);
    deck.classList.remove("is-playing");
    playBtn.setAttribute("aria-pressed", "false");
    playLabel.textContent = "Drop the needle";
    if (ac) {
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setValueAtTime(master.gain.value, ac.currentTime);
      master.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.4);
    }
  }
  playBtn.addEventListener("click", () => (playing ? stopAudio() : startAudio()));
  $(".deck-platter").addEventListener("click", () => (playing ? stopAudio() : startAudio()));

  // EQ visualizer (idles with a gentle wave when silent)
  const EQ_COLORS = ["#ef5563", "#f2b053", "#f4db3e", "#30dc65", "#2d6cf3", "#f8f8f4"];
  const freqData = new Uint8Array(128);
  function drawEQ(now) {
    requestAnimationFrame(drawEQ);
  renderSpin();
    const W = eq.width, H = eq.height, bars = 40, bw = W / bars;
    eqCtx.clearRect(0, 0, W, H);
    if (analyser && playing) analyser.getByteFrequencyData(freqData);
    for (let i = 0; i < bars; i++) {
      let v;
      if (analyser && playing) v = freqData[Math.floor(i * 2.2) + 1] / 255;
      else v = 0.08 + 0.05 * Math.sin(now / 600 + i * 0.5);
      const bh = Math.max(6, v * H);
      eqCtx.fillStyle = EQ_COLORS[Math.floor(i / bars * EQ_COLORS.length)];
      const x = i * bw + 2, w = bw - 4, y = H - bh;
      eqCtx.beginPath();
      eqCtx.roundRect ? eqCtx.roundRect(x, y, w, bh, 3) : eqCtx.rect(x, y, w, bh);
      eqCtx.fill();
    }
    if (ac && playing) {
      const secs = Math.max(0, ac.currentTime - startedAt);
      timeEl.textContent = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;
    }
  }
  requestAnimationFrame(drawEQ);

  // pause audio when the station scrolls far out of view
  new IntersectionObserver(([en]) => { if (!en.isIntersecting && playing) stopAudio(); }, { threshold: 0 }).observe($("#listen"));
})();
