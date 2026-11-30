import { initHero } from "./hero3d.js";

const WA_NUMBER = "5561996249714"; // WhatsApp que recibe los mensajes de la demo
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const fmt = (n) => Math.round(n).toLocaleString("es-ES");

if (reduced) root.classList.add("rm");
document.body.classList.add("is-loading");

const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/* ---------------- Loader ---------------- */
const loaderBar = $("#loaderBar");
let loadP = 0;
const loadTick = setInterval(() => { loadP = Math.min(loadP + Math.random() * 18, 90); loaderBar.style.width = loadP + "%"; }, 120);
const ready = new Promise((res) => {
  const done = () => res();
  if (document.readyState === "complete") done(); else window.addEventListener("load", done, { once: true });
  setTimeout(done, 3000); // nunca bloquear más de 3 s
});
Promise.all([ready, document.fonts?.ready ?? Promise.resolve()]).then(() => {
  clearInterval(loadTick);
  loaderBar.style.width = "100%";
  setTimeout(() => {
    $("#loader").classList.add("is-done");
    document.body.classList.remove("is-loading");
    lenis?.start();
    introHero();
    ScrollTrigger.refresh();
  }, 250);
});

/* ---------------- Lenis (scroll suave) ---------------- */
let lenis = null;
if (!reduced && window.Lenis) {
  lenis = new window.Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, syncTouch: false });
  lenis.stop();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollToTarget(target) {
  const el = typeof target === "string" ? $(target) : target;
  if (!el) return;
  const offset = -(parseInt(getComputedStyle(root).getPropertyValue("--nav-h")) || 72);
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduced ? "auto" : "smooth" });
}

/* ---------------- Navegación ---------------- */
const nav = $("#nav");
const burger = $("#burger");
function setMenu(open) {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  if (lenis) open ? lenis.stop() : lenis.start();
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) setMenu(false); });

$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    if (nav.classList.contains("is-open")) setMenu(false);
    scrollToTarget(el);
  });
});

let lastY = 0;
ScrollTrigger.create({
  start: 0, end: "max",
  onUpdate: (self) => {
    const y = self.scroll();
    nav.classList.toggle("is-solid", y > 40);
    const down = y > lastY && y > 400;
    if (!nav.classList.contains("is-open")) nav.classList.toggle("is-hidden", down);
    lastY = y;
  },
});
$$(".nav__links a").forEach((a) => {
  const sec = $(a.getAttribute("href"));
  if (!sec) return;
  ScrollTrigger.create({
    trigger: sec, start: "top 45%", end: "bottom 45%",
    onToggle: (s) => s.isActive && $$(".nav__links a").forEach((l) => l.classList.toggle("is-active", l === a)),
  });
});

/* ---------------- WhatsApp ---------------- */
const waFloat = $("#waFloat");
waFloat.href = waLink("¡Hola! He visto la web de Solvera Energía y quiero información sobre placas solares.");
ScrollTrigger.create({ trigger: "#marquee", start: "top bottom", onEnter: () => waFloat.classList.add("is-on"), onLeaveBack: () => waFloat.classList.remove("is-on") });

/* ---------------- Botones (luz que sigue al cursor) ---------------- */
if (finePointer) {
  $$(".btn").forEach((b) => b.addEventListener("pointermove", (e) => {
    const r = b.getBoundingClientRect();
    b.style.setProperty("--mx", `${e.clientX - r.left}px`);
    b.style.setProperty("--my", `${e.clientY - r.top}px`);
  }));
}

/* ---------------- Hero 3D ---------------- */
const hero = $(".hero");
const heroApi = initHero($("#heroCanvas"), { reducedMotion: reduced });
if (!heroApi) root.classList.add("no-webgl");

if (heroApi) {
  const onMove = (x, y) => {
    const r = hero.getBoundingClientRect();
    heroApi.setPointer(((x - r.left) / r.width - 0.5) * 2, -((y - r.top) / r.height - 0.5) * 2);
  };
  hero.addEventListener("pointermove", (e) => onMove(e.clientX, e.clientY), { passive: true });
  hero.addEventListener("pointerleave", () => heroApi.setPointer(0, 0));
  ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", onUpdate: (s) => heroApi.setScroll(s.progress) });
}

// Parallax del contenido del hero al hacer scroll
if (!reduced) {
  gsap.to(".hero__inner", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
}

function introHero() {
  if (reduced) { $$("[data-count]", hero).forEach((el) => (el.textContent = el.dataset.count)); return; }
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".hero__eyebrow", { y: 20, opacity: 0, duration: 1 })
    .from(".hero__title .line > span", { yPercent: 110, rotate: 3, duration: 1.4, stagger: 0.12 }, 0.1)
    .from(".hero__lead", { y: 24, opacity: 0, duration: 1.1 }, 0.5)
    .from(".hero__ctas .btn", { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.65)
    .from(".hero__badge", { y: -20, opacity: 0, duration: 1 }, 0.8)
    .from(".hero__stats .stat", { y: 40, opacity: 0, duration: 1.1, stagger: 0.1 }, 0.8)
    .add(() => $$("[data-count]", hero).forEach((el) => countUp(el)), 0.9);
}

/* ---------------- Contadores ---------------- */
function countUp(el, dur = 2) {
  const end = parseFloat(el.dataset.count);
  if (reduced) { el.textContent = fmt(end); return; }
  const o = { v: 0 };
  gsap.to(o, { v: end, duration: dur, ease: "power2.out", onUpdate: () => (el.textContent = fmt(o.v)) });
}
$$(".counters [data-count]").forEach((el) => ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => countUp(el, 2.2) }));

/* ---------------- Texto por líneas ---------------- */
function splitLines(el) {
  if (!el._orig) el._orig = el.innerHTML;
  el.innerHTML = el._orig;
  // Palabras con información de si llevan espacio delante (para no separar la puntuación)
  const words = [];
  let space = false;
  const walk = (node, cls) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (!w.trim()) { space = true; return; }
          const s = document.createElement("span");
          s.textContent = w; if (cls) s.className = cls;
          words.push({ s, space: space && words.length > 0 });
          space = false;
        });
      } else if (n.nodeType === 1) walk(n, n.className || cls);
    });
  };
  walk(el, "");
  const build = (parent, list) => list.forEach((w, i) => { if (i > 0 && w.space) parent.appendChild(document.createTextNode(" ")); parent.appendChild(w.s); });
  el.innerHTML = "";
  build(el, words);
  const lines = [];
  let top = null;
  words.forEach((w) => { const t = w.s.offsetTop; if (top === null || (Math.abs(t - top) > 4 && w.space)) { lines.push([]); top = t; } lines[lines.length - 1].push(w); });
  el.innerHTML = "";
  return lines.map((ws, li) => {
    const sl = document.createElement("span"); sl.className = "sl";
    const inner = document.createElement("span");
    build(inner, ws);
    sl.appendChild(inner); el.appendChild(sl);
    if (li < lines.length - 1) el.appendChild(document.createTextNode(" "));
    return inner;
  });
}
const splitEls = $$(".split");
function setupSplit(el) {
  el._st?.kill(); el._tw?.kill();
  if (el.dataset.done || reduced) { el.innerHTML = el._orig || el.innerHTML; return; }
  const lines = splitLines(el);
  gsap.set(lines, { yPercent: 110 });
  el._tw = gsap.to(lines, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, paused: true, onComplete: () => { el.dataset.done = "1"; } });
  el._st = ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => el._tw.play() });
}
(document.fonts?.ready ?? Promise.resolve()).then(() => splitEls.forEach(setupSplit));
let lastW = window.innerWidth;
let rT;
window.addEventListener("resize", () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    splitEls.forEach(setupSplit);
    ScrollTrigger.refresh();
  }, 200);
});

/* ---------------- Reveals y parallax ---------------- */
if (!reduced) {
  $$(".reveal").forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
  gsap.from(".feature", { y: 50, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".features", start: "top 85%", once: true } });
  gsap.from(".about__media .art", { clipPath: "inset(100% 0 0 0 round 22px)", duration: 1.4, ease: "expo.inOut", stagger: 0.12, scrollTrigger: { trigger: ".about__media", start: "top 80%", once: true } });
  $$(".parallax").forEach((el) => {
    const svg = el.querySelector("svg"), img = el.querySelector("img");
    gsap.fromTo([svg, img].filter(Boolean), { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  gsap.from(".svc", { x: 80, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: "#carousel", start: "top 85%", once: true } });
  gsap.from(".g", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".gallery", start: "top 85%", once: true } });
  gsap.from(".calc__card", { y: 60, opacity: 0, rotate: 2, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".calc__card", start: "top 85%", once: true } });
  gsap.from(".form", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".form", start: "top 88%", once: true } });
}

/* ---------------- Tilt 3D en tarjetas ---------------- */
if (finePointer && !reduced) {
  $$(".tilt").forEach((card) => {
    const qx = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
    const qy = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
    gsap.set(card, { transformPerspective: 900 });
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      qx(((e.clientX - r.left) / r.width - 0.5) * 10);
      qy(-((e.clientY - r.top) / r.height - 0.5) * 10);
    });
    card.addEventListener("pointerleave", () => { qx(0); qy(0); });
  });
}

/* ---------------- Marquees ---------------- */
function loopTrack(track, speed, reactToScroll) {
  let x = 0, half = 0, v = 0;
  const measure = () => { half = track.scrollWidth / 2; };
  measure(); window.addEventListener("resize", measure);
  let paused = false;
  track.addEventListener("pointerenter", () => { if (finePointer) paused = true; });
  track.addEventListener("pointerleave", () => { paused = false; });
  gsap.ticker.add((_, delta) => {
    if (paused || reduced || !half) return;
    const vel = reactToScroll && lenis ? Math.min(Math.abs(lenis.velocity), 40) : 0;
    v += ((speed + vel * 0.12) - v) * 0.1;
    x -= v * (delta / 16.67);
    if (x <= -half) x += half;
    track.style.transform = `translate3d(${x}px,0,0)`;
  });
}
loopTrack($(".marquee__track"), 1.1, true);
loopTrack($(".reviews__track"), 0.6, false);

/* ---------------- Escena “Del sol a tu enchufe” (pin + scrub) ---------------- */
(function discover() {
  const steps = $$(".step");
  const sun = $("#sSun");
  const meterVal = $("#meterVal");
  const batTxt = $("#sBatTxt");
  const setStep = (i) => steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
  const arc = (t) => { const x = 120 + 640 * t; const y = 600 - Math.sin(t * Math.PI * 0.62) * 470; return [x, y]; };
  const placeSun = (t) => { const [x, y] = arc(t); sun.setAttribute("transform", `translate(${x} ${y})`); };

  ["#sFlow", "#sFlow2", "#sFlow3"].forEach((id) => { const p = $(id); const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });

  const finalState = () => {
    placeSun(1);
    gsap.set("#sDay", { opacity: 1 }); gsap.set("#sStars", { opacity: 0 });
    gsap.set(".pn", { opacity: 1, y: 0 }); gsap.set("#sRays", { opacity: 0.8 });
    ["#sFlow", "#sFlow2", "#sFlow3"].forEach((id) => ($(id).style.strokeDashoffset = 0));
    gsap.set("#sBatFill", { attr: { y: 450, height: 90 } }); batTxt.textContent = "100%";
    gsap.set("#sLights", { opacity: 1 }); $("#sLed").setAttribute("fill", "#86e05b");
    meterVal.textContent = fmt(1240);
    $("#discoverBar").style.transform = "scaleX(1)";
  };

  if (reduced) { finalState(); steps.forEach((s) => s.classList.add("is-active")); return; }

  placeSun(0);
  gsap.set(".pn", { opacity: 0, y: -40 });
  const o = { sun: 0, bat: 0, money: 0 };
  const tl = gsap.timeline({ defaults: { ease: "none" } });
  tl.to(o, { sun: 1, duration: 4, onUpdate: () => placeSun(o.sun) }, 0)
    .to("#sDay", { opacity: 1, duration: 2 }, 0.3)
    .to("#sStars", { opacity: 0, duration: 1.2 }, 0.3)
    .to(".pn", { opacity: 1, y: 0, duration: 0.6, stagger: 0.18, ease: "back.out(2)" }, 0.6)
    .to("#sRays", { opacity: 0.85, duration: 0.6 }, 1.6)
    .to("#sRays", { strokeDashoffset: -96, duration: 4.4 }, 1.6)
    .to("#sFlow", { strokeDashoffset: 0, duration: 0.8 }, 2.1)
    .add(() => {}, 2.9)
    .to("#sLed", { attr: { fill: "#86e05b" }, duration: 0.1 }, 2.9)
    .to("#sFlow2", { strokeDashoffset: 0, duration: 0.6 }, 3.0)
    .to(o, { bat: 100, duration: 1.2, onUpdate: () => { const h = o.bat * 0.9; gsap.set("#sBatFill", { attr: { y: 540 - h, height: h } }); batTxt.textContent = Math.round(o.bat) + "%"; } }, 3.4)
    .to("#sFlow3", { strokeDashoffset: 0, duration: 0.7 }, 4.4)
    .to("#sLights", { opacity: 1, duration: 0.5 }, 5.0)
    .to(o, { money: 1240, duration: 1.4, onUpdate: () => (meterVal.textContent = fmt(o.money)) }, 4.6)
    .to({}, { duration: 0.6 });

  const mm = gsap.matchMedia();
  mm.add({ mobile: "(max-width: 1023px)", desktop: "(min-width: 1024px)" }, (ctx) => {
    const st = ScrollTrigger.create({
      trigger: ".discover__pin",
      start: "top top",
      end: ctx.conditions.mobile ? "+=260%" : "+=320%",
      pin: true,
      scrub: 0.7,
      animation: tl,
      anticipatePin: 1,
      onUpdate: (s) => {
        $("#discoverBar").style.transform = `scaleX(${s.progress})`;
        setStep(Math.min(3, Math.floor(s.progress * 4)));
      },
    });
    return () => st.kill();
  });
})();

/* ---------------- Carrusel de servicios ---------------- */
(function carousel() {
  const track = $("#track");
  const cards = $$(".svc", track);
  const dots = $("#dots");
  cards.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Ir al servicio ${i + 1}`);
    b.addEventListener("click", () => go(i));
    dots.appendChild(b);
  });
  const step = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16);
  const idx = () => Math.round(track.scrollLeft / step());
  const go = (i) => track.scrollTo({ left: Math.max(0, Math.min(cards.length - 1, i)) * step(), behavior: reduced ? "auto" : "smooth" });
  const sync = () => { const i = idx(); [...dots.children].forEach((d, k) => d.classList.toggle("is-on", k === i)); };
  $("#prev").addEventListener("click", () => go(idx() - 1));
  $("#next").addEventListener("click", () => go(idx() + 1 >= cards.length ? 0 : idx() + 1));
  track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
  sync();
  // Arrastrar con ratón en escritorio
  if (finePointer) {
    let down = false, sx = 0, sl = 0, moved = false;
    track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; track.style.scrollSnapType = "none"; });
    window.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; track.scrollLeft = sl - dx; });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; track.style.scrollSnapType = ""; go(idx()); });
    track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
})();

/* ---------------- Calculadora ---------------- */
(function calc() {
  const bill = $("#bill");
  const out = $("#billOut");
  const ring = $("#ringFg");
  const segs = $$(".segmented button");
  let type = "home";
  const money = { v: 0 };
  function update() {
    const b = +bill.value;
    const pct = (b - bill.min) / (bill.max - bill.min);
    bill.style.setProperty("--p", pct * 100 + "%");
    out.textContent = b + " €";
    const rate = type === "home" ? 0.62 : 0.7;          // % de la factura que se ahorra
    const save = b * 12 * rate;
    const kwh = (b / 0.2) * 12;                          // consumo anual aprox.
    const kwp = Math.max(2, Math.round((kwh * rate) / 1450 * 2) / 2);
    const cost = kwp * (type === "home" ? 1150 : 950) + (type === "home" ? 900 : 0);
    const pay = cost / save;
    $("#rKwp").textContent = kwp.toLocaleString("es-ES") + " kWp";
    $("#rCost").textContent = fmt(cost) + " €";
    $("#rPay").textContent = pay.toLocaleString("es-ES", { maximumFractionDigits: 1 }) + " años";
    $("#rCo2").textContent = fmt(kwp * 1450 * 0.25) + " kg";
    ring.style.strokeDashoffset = 528 - 528 * Math.min(1, 0.25 + pct * 0.75);
    gsap.to(money, { v: save, duration: reduced ? 0 : 0.6, ease: "power2.out", overwrite: true, onUpdate: () => ($("#rSave").textContent = fmt(money.v) + " €") });
  }
  bill.addEventListener("input", update);
  segs.forEach((s) => s.addEventListener("click", () => {
    type = s.dataset.type;
    segs.forEach((x) => { const on = x === s; x.classList.toggle("is-on", on); x.setAttribute("aria-checked", String(on)); });
    update();
  }));
  $("#calcCta").addEventListener("click", () => {
    $("#fBill").value = bill.value + " €";
    $("#fType").value = type === "home" ? "Vivienda" : "Empresa";
  });
  ScrollTrigger.create({ trigger: ".calc__card", start: "top 85%", once: true, onEnter: update });
  update();
})();

/* ---------------- Línea del proceso ---------------- */
(function processLine() {
  const items = $$(".tl");
  if (reduced) { items.forEach((i) => i.classList.add("is-on")); $("#tlFill").style.transform = "none"; return; }
  const mm = gsap.matchMedia();
  mm.add({ h: "(min-width: 900px)", v: "(max-width: 899px)" }, (ctx) => {
    const prop = ctx.conditions.h ? "scaleX" : "scaleY";
    const tw = gsap.fromTo("#tlFill", { [prop]: 0 }, {
      [prop]: 1, ease: "none",
      scrollTrigger: {
        trigger: "#timeline", start: "top 75%", end: ctx.conditions.h ? "top 30%" : "bottom 60%", scrub: 0.5,
        onUpdate: (s) => items.forEach((it, k) => it.classList.toggle("is-on", s.progress >= k / items.length + 0.02)),
      },
    });
    gsap.from(items, { y: 30, opacity: 0, duration: 1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: "#timeline", start: "top 85%", once: true } });
    return () => tw.scrollTrigger?.kill();
  });
})();

/* ---------------- Formulario → WhatsApp ---------------- */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const name = f.nombre.value.trim(), town = f.municipio.value.trim();
  let ok = true;
  [["nombre", name], ["municipio", town]].forEach(([n, v]) => { f[n].closest(".field").classList.toggle("is-error", !v); if (!v) ok = false; });
  const msg = $("#formMsg");
  if (!ok) { msg.textContent = "Completa tu nombre y municipio, por favor."; return; }
  const text = `¡Hola! Soy ${name}, de ${town}. Me interesa un estudio gratuito de placas solares.\nFactura mensual: ${f.factura.value || "—"}\nTipo: ${f.tipo.value}`;
  msg.textContent = "Abriendo WhatsApp…";
  window.open(waLink(text), "_blank", "noopener");
});

/* ---------------- Refrescos ---------------- */
window.addEventListener("load", () => ScrollTrigger.refresh());
$$("img").forEach((img) => img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true }));
