/* =====================================================================
   AP STUDY HUB — extras.js  (loaded after app.js)
   1. Study-zone background animation (canvas)
   2. Click sparkle + card tilt effects
   3. Name welcome, full-screen greeting and profile
   ===================================================================== */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const body = document.body;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[(Math.random() * arr.length) | 0];

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }
  };

  /* ===================================================================
     1. BACKGROUND ENGINE — floating study symbols, stars/bubbles,
        shooting star, soft pointer parallax. Adapts to the theme.
     =================================================================== */
  const cv = $("bgCanvas");
  const ctx = cv && cv.getContext ? cv.getContext("2d") : null;

  if (ctx) {
    const SYMBOLS = ["π", "∑", "√", "∞", "x²", "∫", "Δ", "θ", "H₂O", "E=mc²", "a²+b²", "{ }", "</>", "AI", "A+", "%", "≈", "CO₂", "1+1=2", "sin θ"];
    const EMOJI = ["📘", "📚", "✏️", "🔬", "💡", "🧪", "🧮", "🎓"];

    let W = 0, H = 0, dpr = 1, quality = 1;
    let syms = [], motes = [], shooter = null, nextShot = 3;
    let mix = body.classList.contains("home-mode") ? 1 : 0;      // 0 = blue batch zone, 1 = twilight home
    let par = { x: 0, y: 0 }, tPar = { x: 0, y: 0 };
    let raf = 0, lastT = 0, slow = 0;

    const makeSym = initial => {
      const emoji = Math.random() < 0.22;
      const depth = rnd(0.35, 1);
      return {
        t: emoji ? pick(EMOJI) : pick(SYMBOLS), emoji, depth,
        x: rnd(0, W), y: initial ? rnd(0, H) : H + rnd(30, 140),
        size: (emoji ? rnd(20, 30) : rnd(16, 34)) * (0.7 + depth * 0.5),
        vy: rnd(7, 20) * depth, amp: rnd(8, 26), ph: rnd(0, 6.28), sp: rnd(0.2, 0.5),
        rot: rnd(-0.4, 0.4), vr: rnd(-0.12, 0.12), a: rnd(0.12, 0.26) * (0.6 + depth * 0.6)
      };
    };
    const makeMote = () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(0.5, 1.7), ph: rnd(0, 6.28), sp: rnd(0.6, 2.2), vy: rnd(1.5, 6), warm: Math.random() < 0.2 });

    const build = () => {
      const area = W * H;
      const nM = Math.round(Math.min(120, Math.max(36, area / 15000)) * quality);
      const nS = Math.round(Math.min(20, Math.max(8, area / 65000)) * quality);
      motes = Array.from({ length: nM }, makeMote);
      syms = Array.from({ length: nS }, () => makeSym(true));
    };

    const resize = force => {
      const w = innerWidth, h = innerHeight;
      if (!force && w === W && Math.abs(h - H) < 120) return;
      W = w; H = h;
      dpr = Math.min(devicePixelRatio || 1, W < 760 ? 1.5 : 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduceMotion) draw(performance.now(), 0);
    };

    const lerp = (a, b, t) => Math.round(a + (b - a) * t);

    const mixC = (c0, c1) => `rgb(${lerp(c0[0], c1[0], mix)},${lerp(c0[1], c1[1], mix)},${lerp(c0[2], c1[2], mix)})`;

    function draw(now, dt) {
      const target = body.classList.contains("home-mode") ? 1 : 0;
      mix += (target - mix) * Math.min(1, dt * 3);
      if (Math.abs(target - mix) < 0.004) mix = target;
      par.x += (tPar.x - par.x) * Math.min(1, dt * 3);
      par.y += (tPar.y - par.y) * Math.min(1, dt * 3);
      const time = now / 1000;

      ctx.clearRect(0, 0, W, H);

      // twinkling stars; the warm ones become little cross-sparkles on the home page
      const warmCol = mixC([143, 212, 255], [255, 196, 138]);
      for (const m of motes) {
        m.y -= m.vy * dt;
        if (m.y < -12) { m.y = H + 12; m.x = rnd(0, W); }
        const x = m.x + par.x * 6 * (m.r + 0.5), y = m.y + par.y * 6 * (m.r + 0.5);
        const tw = 0.5 + 0.5 * Math.sin(time * m.sp + m.ph);
        ctx.globalAlpha = 0.25 + 0.75 * tw;
        ctx.fillStyle = m.warm ? warmCol : "#ffffff";
        ctx.beginPath(); ctx.arc(x, y, m.r, 0, 6.283); ctx.fill();
        if (m.warm && mix > 0.01) {
          const L = m.r * 4 * tw;
          ctx.globalAlpha = tw * mix * 0.9; ctx.strokeStyle = warmCol; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x + L, y); ctx.moveTo(x, y - L); ctx.lineTo(x, y + L); ctx.stroke();
        }
      }

      // floating study symbols
      ctx.fillStyle = mixC([150, 205, 255], [236, 176, 255]);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const s of syms) {
        s.y -= s.vy * dt; s.rot += s.vr * dt;
        if (s.y < -70) Object.assign(s, makeSym(false));
        const x = s.x + Math.sin(time * s.sp + s.ph) * s.amp + par.x * 26 * s.depth;
        const y = s.y + par.y * 18 * s.depth;
        const edge = Math.min(1, Math.max(0, Math.min(y + 40, H + 70 - y) / 130));
        ctx.globalAlpha = s.a * edge;
        ctx.save(); ctx.translate(x, y); ctx.rotate(s.rot);
        ctx.font = `${s.emoji ? "" : "700 "}${s.size.toFixed(1)}px Outfit, "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        ctx.fillText(s.t, 0, 0);
        ctx.restore();
      }

      // shooting stars (more often on the home page)
      if (dt > 0) {
        nextShot -= dt;
        if (nextShot <= 0 && !shooter) {
          shooter = { x: rnd(W * 0.35, W), y: rnd(0, H * 0.35), vx: -rnd(520, 820), vy: rnd(240, 420), life: 0 };
          nextShot = mix > 0.5 ? rnd(3, 6) : rnd(4, 9);
        }
      }
      if (shooter) {
        shooter.life += dt; shooter.x += shooter.vx * dt; shooter.y += shooter.vy * dt;
        const ang = Math.atan2(shooter.vy, shooter.vx), len = 110;
        const tx = shooter.x - Math.cos(ang) * len, ty = shooter.y - Math.sin(ang) * len;
        const g = ctx.createLinearGradient(shooter.x, shooter.y, tx, ty);
        const c = mixC([200, 235, 255], [255, 205, 230]);
        g.addColorStop(0, c.replace("rgb", "rgba").replace(")", ",.95)")); g.addColorStop(1, c.replace("rgb", "rgba").replace(")", ",0)"));
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.8; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(shooter.x, shooter.y); ctx.lineTo(tx, ty); ctx.stroke();
        if (shooter.life > 1.5 || shooter.x < -140 || shooter.y > H + 140) shooter = null;
      }
      ctx.globalAlpha = 1;
    }

    const loop = now => {
      raf = requestAnimationFrame(loop);
      const raw = (now - lastT) / 1000 || 0.016;
      lastT = now;
      draw(now, Math.min(0.05, raw));
      // adaptive quality: if the device struggles, thin out the particles once or twice
      if (raw > 0.036) slow++; else slow = Math.max(0, slow - 1);
      if (slow > 50 && quality > 0.4) { quality *= 0.6; slow = 0; build(); }
    };
    const start = () => { if (!raf && !reduceMotion) { lastT = performance.now(); raf = requestAnimationFrame(loop); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize(true);
    start();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => resize(false), 150); });
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    if (finePointer) {
      addEventListener("pointermove", e => {
        tPar.x = (e.clientX / (W || 1) - 0.5) * 2;
        tPar.y = (e.clientY / (H || 1) - 0.5) * 2;
      }, { passive: true });
    }
  }

  // keep the mobile browser bar colour in sync with the theme
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    new MutationObserver(() => themeMeta.setAttribute("content", body.classList.contains("home-mode") ? "#14082e" : "#071225"))
      .observe(body, { attributes: true, attributeFilter: ["class"] });
  }

  /* ===================================================================
     2. CLICK SPARKLES + CARD TILT
     =================================================================== */
  const fxTop = $("fxTop");
  if (fxTop) fxTop.addEventListener("animationend", e => { if (e.target.parentNode === fxTop) e.target.remove(); });

  const SPARK_COLORS = ["#8d84f3", "#4fb3ff", "#f39a56", "#5fe0b0", "#ff7ac8"];
  function burst(x, y, count = 8, spread = 58) {
    if (reduceMotion || !fxTop) return;
    while (fxTop.childElementCount > 48) fxTop.firstElementChild.remove();
    const ring = document.createElement("i");
    ring.className = "fx-ring"; ring.style.left = x + "px"; ring.style.top = y + "px";
    fxTop.appendChild(ring);
    for (let i = 0; i < count; i++) {
      const s = document.createElement("i");
      const a = (i / count) * 6.283 + rnd(-0.3, 0.3), d = rnd(spread * 0.45, spread);
      s.className = "fx-spark";
      s.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.cos(a) * d).toFixed(1)}px;--dy:${(Math.sin(a) * d).toFixed(1)}px;background:${pick(SPARK_COLORS)}`;
      fxTop.appendChild(s);
    }
  }
  const CLICKABLE = "button, a[href], .batch-card, .subject-card, .chapter-card, .project-card, .quick-card, .resource-card, label.complete-toggle, .lecture-check";
  document.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    if (e.target.closest && e.target.closest(CLICKABLE)) burst(e.clientX, e.clientY);
  }, { passive: true });

  if (finePointer && !reduceMotion) {
    const TILT = ".batch-card, .subject-card, .chapter-card, a.project-card, .quick-card";
    document.addEventListener("pointermove", e => {
      const el = e.target.closest && e.target.closest(TILT);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const k = Math.min(1, 380 / r.width);            // wide cards tilt less
      el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      el.style.setProperty("--rx", ((0.5 - y) * 6 * k).toFixed(2) + "deg");
      el.style.setProperty("--ry", ((x - 0.5) * 7 * k).toFixed(2) + "deg");
    }, { passive: true });
    document.addEventListener("pointerout", e => {
      const el = e.target.closest && e.target.closest(TILT);
      if (el && !el.contains(e.relatedTarget)) { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); }
    });
  }

  /* ===================================================================
     3. NAME · GREETING · PROFILE
     =================================================================== */
  const NAME_KEY = "ap_user_name_v1";
  const cleanName = v => String(v || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
  let userName = cleanName(store.get(NAME_KEY));

  const firstLetter = n => (Array.from(n)[0] || "?").toUpperCase();
  const levelFor = n => n >= 50 ? "Study Champion 🏆" : n >= 20 ? "Focused Learner 🔥" : n >= 5 ? "Rising Learner 🌱" : "New Explorer ✨";

  function readStats() {
    let lectures = 0, chapters = 0;
    try {
      for (const [k, v] of Object.entries(typeof progress !== "undefined" ? progress : {})) {
        if (!v) continue;
        if (k.startsWith("chapter::")) chapters++; else lectures++;
      }
    } catch { /* progress is optional */ }
    const enrolledNow = typeof enrolled !== "undefined" && !!enrolled;
    return { lectures, chapters, enrolledNow };
  }

  function refreshStats() {
    const s = readStats();
    const lvl = levelFor(s.lectures);
    $("heroLectures").textContent = `${s.lectures} lecture${s.lectures === 1 ? "" : "s"} completed`;
    $("heroLevel").textContent = lvl;
    $("statLectures").textContent = s.lectures;
    $("statChapters").textContent = s.chapters;
    $("statBatch").textContent = s.enrolledNow ? "Yes" : "No";
    $("profileLevel").textContent = lvl;
  }

  function applyName(replay) {
    const has = !!userName;
    const shown = userName || "Learner";
    const hero = $("heroName");
    hero.textContent = shown;
    // long names shrink so they always fit on one screen
    const len = Array.from(shown).length;
    hero.style.setProperty("--k", len <= 7 ? 1 : Math.max(0.4, 7 / len).toFixed(2));
    if (replay) { hero.style.animation = "none"; void hero.offsetWidth; hero.style.animation = ""; }
    $("profileBtnLetter").textContent = has ? firstLetter(userName) : "?";
    $("profileBtnName").textContent = userName || "Profile";
    $("profileAvatarLetter").textContent = has ? firstLetter(userName) : "?";
    $("profileName").textContent = userName || "Student";
    $("profileNameInput").value = userName;
    refreshStats();
  }

  // keep numbers fresh whenever the home page is shown again
  const homePage = $("homePage");
  if (homePage) new MutationObserver(refreshStats).observe(homePage, { attributes: true, attributeFilter: ["class"] });

  /* ---------- welcome overlay ---------- */
  const welcome = $("welcome"), wCard = $("welcomeCard"), wForm = $("welcomeForm"), wInput = $("welcomeInput"), wMsg = $("welcomeMsg");

  function openWelcome() {
    welcome.hidden = false;
    body.classList.add("modal-open");
    requestAnimationFrame(() => welcome.classList.add("show"));
    setTimeout(() => wInput.focus({ preventScroll: true }), 650);
  }
  function closeWelcome() {
    welcome.classList.remove("show");
    body.classList.remove("modal-open");
    setTimeout(() => { welcome.hidden = true; }, 520);
  }
  wForm.addEventListener("submit", e => {
    e.preventDefault();
    const n = cleanName(wInput.value);
    if (!n) {
      wMsg.textContent = "Please type your name to continue.";
      wCard.classList.remove("shake"); void wCard.offsetWidth; wCard.classList.add("shake");
      wInput.focus();
      return;
    }
    userName = n; store.set(NAME_KEY, n); applyName(true);
    $("welcomeDoneName").textContent = n;
    wCard.classList.add("done");
    const r = wCard.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 90, 14, 130);
    setTimeout(() => burst(r.left + r.width * 0.25, r.top + 120, 10, 90), 200);
    setTimeout(() => burst(r.left + r.width * 0.75, r.top + 120, 10, 90), 380);
    setTimeout(closeWelcome, 1700);
  });
  wInput.addEventListener("input", () => { wMsg.textContent = ""; });

  /* ---------- profile modal ---------- */
  const pModal = $("profileModal"), pBtn = $("profileBtn"), pInput = $("profileNameInput"), pMsg = $("profileMsg");
  let lastFocus = null;

  function openProfile() {
    if (!userName) { openWelcome(); return; }
    lastFocus = document.activeElement;
    applyName(); pMsg.textContent = ""; pMsg.classList.remove("err");
    pModal.hidden = false; body.classList.add("modal-open");
    requestAnimationFrame(() => pModal.classList.add("show"));
    setTimeout(() => $("profileClose").focus({ preventScroll: true }), 80);
  }
  function closeProfile() {
    pModal.classList.remove("show"); body.classList.remove("modal-open");
    setTimeout(() => { pModal.hidden = true; }, 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  pBtn.addEventListener("click", openProfile);
  pModal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeProfile));
  document.addEventListener("keydown", e => {
    if (pModal.hidden) return;
    if (e.key === "Escape") { closeProfile(); return; }
    if (e.key === "Tab") {                                   // keep focus inside the dialog
      const f = [...pModal.querySelectorAll("button, a[href], input")].filter(x => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    const n = cleanName(pInput.value);
    pMsg.classList.toggle("err", !n);
    if (!n) { pMsg.textContent = "Name cannot be empty."; return; }
    userName = n; store.set(NAME_KEY, n); applyName(true);
    pMsg.textContent = "Name updated ✓";
    const r = pMsg.getBoundingClientRect(); burst(r.left + 30, r.top, 8, 44);
  });
  $("profileHomeBtn").addEventListener("click", () => { closeProfile(); $("homeBtn").click(); });

  /* ---------- 9th Abhay batch photo (tries your file names in order) ---------- */
  (() => {
    const img = $("abhayBatchPhoto");
    if (!img) return;
    const box = img.closest(".abhay-photo");
    const custom = (typeof ABHAY_BATCH_CONFIG !== "undefined" && ABHAY_BATCH_CONFIG.batchPhoto) || "";
    const tries = [custom, "abhay-batch.webp", "abhay-batch.jpg", "abhay-batch.jpeg", "abhay-batch.png"].filter(Boolean);
    let i = 0;
    const next = () => {
      if (i < tries.length) { img.src = tries[i++]; }
      else box.classList.add("no-photo");                 // nothing found: show the "ADD BATCH PHOTO" hint
    };
    img.addEventListener("error", next);
    img.addEventListener("load", () => { box.classList.remove("no-photo"); box.classList.add("photo-ok"); });
    if (img.complete && img.naturalWidth > 0) box.classList.add("photo-ok");
    if (custom) { i = 0; next(); }                        // an explicit link in content.js wins
    else { i = 1; if (img.complete && img.naturalWidth === 0) next(); }   // first guess is already in the HTML
  })();

  /* ---------- optional Abhay batch images ---------- */
  document.querySelectorAll(".abhay-user-image").forEach(img => {
    img.addEventListener("error", () => { img.closest(".abhay-extra-image")?.classList.add("image-not-added"); });
    img.addEventListener("load", () => { img.closest(".abhay-extra-image")?.classList.remove("image-not-added"); });
  });

  /* ---------- landing buttons ---------- */
  const goBatches = () => { const t = $("batches"); if (t) t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); };
  $("startBtn").addEventListener("click", goBatches);
  $("scrollCue").addEventListener("click", goBatches);

  /* ---------- go ---------- */
  applyName();
  if (!userName) openWelcome();
})();
