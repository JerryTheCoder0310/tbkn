(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IMG = "assets/images/";
  function src(n) { return (window.__IMG && window.__IMG[n]) || IMG + n; }

  /* ---------- gallery content ----------
     Every project uses the same shape: a short description under the image, and the same three facts
     (Role, Tools, Result) on the right. Keep each line short. */
  var PROJECTS = {
    bio: {
      meta: "Research, Sep 2026 to present",
      title: "Biomethanation Research",
      desc: ["I study how pH changes solids reduction and dewatering, and how in-situ and ex-situ biomethanation compare for methane production."],
      facts: [["Role", "Research assistant, Prof. Matthew Higgins’ lab"], ["Tools", "Lab digesters, experimental design"], ["Result", "Ongoing, no results yet"]],
      shots: [
        ["bio-digesters.jpg", "A row of laboratory digesters with gas bags and a laptop logging data", "The digester array in the lab."],
        ["bio-schematic.jpg", "Schematic of an in-situ biomethanation reactor and a hybrid reactor with a packed column", "Reference schematic of in-situ and hybrid systems. Source: Wahid and Horn (2021), DOI 10.1186/s13068-021-02019-4."]
      ]
    },
    hydro: {
      meta: "Independent project, Dec 2026 to present",
      title: "River Hydrokinetic Harvester",
      desc: ["A small rotor that could power a water-quality sensor in the West Branch Susquehanna, with no dam. I started from 29 years of USGS flow data at Lewisburg, built a blade element momentum model in MATLAB, checked it against a published benchmark rotor, then designed a 200 mm three-blade rotor around the river's real flow. Everything here is simulation so far: modeled numbers, not measured ones."],
      facts: [["Role", "Solo, independent study"], ["Tools", "MATLAB (BEMT), Python, CAD, USGS data"], ["Result", "Simulated Cp 0.282 at 0.40 m/s"]],
      shots: [
        ["hydro-drawing.jpg", "Engineering drawing of the three-blade rotor with front, side and 3D views, a 200.4 mm swept circle and a PETG parts list", "The 200 mm three-blade rotor, drawn as one PETG piece."],
        ["hydro-usgs.jpg", "Three charts from USGS data at Lewisburg: velocity against discharge, a velocity duration curve, and median velocity by month", "29 years of USGS data: the river is slowest from July to October, so the rotor has to work there."],
        ["hydro-bemt.jpg", "Power coefficient against tip-speed ratio for a benchmark rotor, comparing several airfoil data treatments with published model and test points", "Checking my MATLAB model against a published benchmark rotor and two sets of tests."],
        ["hydro-cp.jpg", "Two charts of simulated power coefficient against tip-speed ratio for the design rotor at flow speeds from 0.25 to 1.00 m/s", "Simulated power coefficient of the design rotor across flow speeds."],
        ["hydro-power.jpg", "Two charts: electrical power into the battery against flow speed for several generators, and the share of days a 0.5 Wh per day sensor stays powered", "Power into the battery, and how often a 0.5 Wh/day sensor stays powered."]
      ]
    },
    piezo: {
      meta: "Research, Oct to Dec 2026",
      title: "Piezoelectric Voltage Model",
      desc: ["We shook a 27 mm piezoelectric disc with a speaker at 61 frequencies and fit one model to four voltage measures. The question behind it: how much electricity can everyday vibrations make? The manuscript is submitted to an IOP Publishing journal."],
      facts: [["Role", "Team lead and corresponding author"], ["Tools", "Python, PyVISA, oscilloscope, 3D-printed holder"], ["Result", "R² up to 0.9977, peak at 470 Hz"]],
      shots: [
        ["piezo-chart.jpg", "Line chart of Vmax, Vpp, Vmin and Vrms against excitation frequency from 170 to 770 Hz, with a dashed line at the 470 Hz resonance", "All four voltage measures peak at 470 Hz."],
        ["piezo-cad.jpg", "Technical drawing of the adjustable PLA holder with top, front and isometric views", "The adjustable PLA holder for the disc."]
      ]
    },
    prop: {
      meta: "Team project, Nov 2026",
      title: "Tubercle Propeller",
      desc: ["We raced a whale-inspired tubercle propeller against a standard one over one meter of pool, at the same power, five times. With Grant Hanaowell, Robbie Leadbetter and Roux Swaminathan."],
      facts: [["Role", "Team member, ENGR 100"], ["Tools", "Pool test rig, five timed trials"], ["Result", "37.4% faster, about 30% less energy per meter"]],
      shots: [
        ["prop-pool.jpg", "Someone in a pool holding the floating propeller test rig against the wall", "Setting up a pool run."]
      ]
    },
    coollife: {
      meta: "Team project, Sep to Oct 2026",
      title: "Cool Life Smart Blinds",
      desc: ["A solar-powered blind with three fabric layers that close in steps as a room warms up, for older adults who struggle with curtains. With Joel Tigue, Sami Aici and Ricardo Cholula."],
      facts: [["Role", "Team member, ENGR 100"], ["Tools", "Microcontroller, motor drivers, gear motors"], ["Result", "Motor-driven prototype, poster, app sketches"]],
      shots: [
        ["cool-poster.jpg", "ENGR 100 poster titled Automatic Curtain Control, with the problem statement, ideation, campus temperature charts and design reasoning", "Our ENGR 100 poster."],
        ["cool-circuit.jpg", "Top view of a breadboard, two red motor drivers, three yellow gear motors and a four-cell battery pack", "The motor circuit."],
        ["cool-sketch-notes.jpg", "Hand-drawn phone screens showing indoor temperature and a blind temperature chart, surrounded by sticky notes for blind status, help and account pages", "The app, drawn by hand."],
        ["cool-sketch-about.jpg", "Two hand-drawn phone screens, a green Cool Life house logo and an About Us page with four team portraits", "Splash screen and About Us page. The job titles were a team joke."],
        ["cool-desk.jpg", "Desk with a laptop showing Arduino code, a breadboard circuit in a box, and the poster on a tablet", "Code and circuit at my desk."],
        ["cool-expo.jpg", "Four team members standing in front of their poster at the ENGR 100 expo", "Our team at the ENGR 100 expo."]
      ]
    },
    trash: {
      meta: "Founder, May to Sep 2025",
      title: "Trash2Pen Smart Box",
      desc: ["A recycling box that tells cans from bottles, sorts them, and hands back a pen made from recycled material."],
      facts: [["Role", "Founder and developer"], ["Tools", "Arduino, RFID, motion and metal sensors, LCD, servo"], ["Result", "Sorts cans and bottles, rewards a recycled pen"]],
      shots: [
        ["trash-layout.jpg", "Photos of the Trash2Pen machine with its sensors, bins, main panel, speaker and servo labeled", "The layout, with separate bins for cans and bottles."]
      ]
    },
    hcmut: {
      meta: "Internship, Jun to Aug 2024",
      title: "HCMUT Internship",
      desc: ["A summer in the Department of Control Engineering and Automation, building Raspberry Pi prototypes in Python and learning circuit simulation."],
      facts: [["Role", "Software engineering intern"], ["Tools", "Raspberry Pi, Python, NI Multisim"], ["Result", "40+ hours of training and a certificate"]],
      shots: [
        ["hcmut-breadboard.jpg", "A Raspberry Pi board on a breadboard wired to green LEDs and a red DIP switch", "A Raspberry Pi circuit with LEDs and a DIP switch."],
        ["hcmut-notes.jpg", "Handwritten notes on resistors and sine waves beside an oscilloscope trace on a laptop", "My notes next to an oscilloscope trace."],
        ["hcmut-certificate.jpg", "Khanh holding an internship certificate beside a lab supervisor in the Yaskawa Mechatro Lab", "Receiving my certificate."]
      ]
    },
    outside: {
      meta: "Photography",
      title: "Outside the Lab",
      desc: ["From trails and streams. My photography teacher told me the lens and the light do the talking."],
      facts: [],
      shots: [
        ["nature-stream-me.jpg", "Khanh standing on stones in a stream, giving two thumbs up", "Me by the stream."],
        ["nature-stream-rapids.jpg", "White water running over dark rocks in a forest stream", "Water over dark rock."],
        ["nature-trail-bridge.jpg", "A wooden footbridge with a rope rail beneath large palm fronds", "A footbridge under palm fronds."],
        ["nature-trail-clearing.jpg", "Two hikers walking toward a wooden hut in a green forest clearing", "The path to a forest hut."],
        ["nature-stream-footbridge.jpg", "A plank footbridge over a turquoise stream below a forested bank", "A plank bridge over a turquoise stream."]
      ]
    }
  };

  /* ---------- navigation ---------- */
  var nav = $("#nav"), nameEl = $("#name"), toTop = $("#lift");
  function onScroll() {
    var b = nameEl.getBoundingClientRect().bottom;
    nav.classList.toggle("scrolled", b < 0);
    nav.classList.toggle("hidden", b >= 0 && window.scrollY > 50);
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ")";
  }
  var progress = $("#progress");
  var ticking = false;
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; onScroll(); }); } }, { passive: true });
  /* ---------- smooth scrolling (Lenis) ----------
     Wheel and trackpad scrolling glide instead of jumping, and in-page links ease to their section.
     Off for people who ask their system for reduced motion; touch scrolling stays native. */
  var lenis = null;
  if (window.Lenis && !reduceMotion) {
    /* lerp: each frame closes 7% of the gap, so a wheel flick glides and settles softly */
    lenis = new window.Lenis({ lerp: 0.07, wheelMultiplier: 0.9, smoothWheel: true });
    if (window.gsap) {
      window.gsap.ticker.add(function (s) { lenis.raf(s * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(performance.now());
    }
  }
  var easeInOutCubic = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var easeInOutQuart = function (x) { return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2; };
  /* long trips take a little longer, short ones stay quick; back to top starts soft, speeds up, lands soft */
  function goTo(target, slow) {
    if (lenis) {
      var y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY - 64;
      var dist = Math.abs(y - window.scrollY);
      var dur = target === 0 ? Math.min(1.6, 0.8 + dist / 6000) : slow ? 1.8 : Math.min(1.8, 0.9 + dist / 4000);
      lenis.scrollTo(target === 0 ? 0 : y, { duration: dur, easing: target === 0 ? easeInOutQuart : easeInOutCubic, force: true });
    }
    else if (target === 0) window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    else target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }
  function lockScroll(on) {
    doc.body.style.overflow = on ? "hidden" : "";
    if (lenis) { if (on) lenis.stop(); else lenis.start(); }
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      var el = id.length > 1 && doc.querySelector(id);
      if (!el) return;
      e.preventDefault();
      goTo(id === "#home" ? 0 : el, a.classList.contains("cue"));
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });
  toTop.addEventListener("click", function () { goTo(0); });

  var burger = $("#burger"), mm = $("#mm");
  function setMenu(open) {
    mm.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.textContent = open ? "Close" : "Menu";
    lockScroll(open);
  }
  burger.addEventListener("click", function () { setMenu(!mm.classList.contains("open")); });
  $$("#mm a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  var navLinks = $$(".nav ul a");
  /* the menu marks the section that holds the line 45% down the screen; worked out from positions,
     so it is right on load and on short screens too */
  var sections = $$("main > section");
  function spy() {
    var line = window.innerHeight * 0.45, cur = "home";
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) cur = s.id; });
    if (cur === "projects") cur = "work";
    navLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + cur) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  var sectionIO = new IntersectionObserver(spy, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (s) { sectionIO.observe(s); });
  spy(); window.addEventListener("load", spy); window.addEventListener("resize", spy);

  /* ---------- hero entrance ----------
     One clock for the whole first screen. It starts when the photo and fonts are ready (1.5s at most):
     photo 0s, name 0.15s, subtitle types from 0.3s to about 2.35s, links 0.45s, scroll cue and
     back-to-top 0.6s. The timings for the other pieces live in the CSS under .intro.go. */
  var root = doc.documentElement, typed = $("#typed"), fullText = typed.textContent, entered = false;
  function typeOut() {
    var t0 = performance.now(), D = 2050;
    (function step(now) {
      var n = Math.max(0, Math.min(fullText.length, Math.round((now - t0) / D * fullText.length)));
      typed.textContent = fullText.slice(0, n);
      var c = doc.createElement("b"); c.textContent = "_"; typed.appendChild(c);
      if (n < fullText.length) requestAnimationFrame(step);
    })(t0);
  }
  function enter() {
    if (entered) return;
    entered = true;
    if (root.classList.contains("go")) return; /* the 3s fallback already showed everything */
    typed.innerHTML = "<b>_</b>";
    root.classList.add("go");
    setTimeout(typeOut, 300);
  }
  if (root.classList.contains("intro")) {
    var waits = [], heroImg = $(".hero-bg img");
    if (heroImg && heroImg.decode) waits.push(heroImg.decode().catch(function () {}));
    if (doc.fonts && doc.fonts.ready) waits.push(doc.fonts.ready);
    Promise.all(waits).then(enter, enter);
    setTimeout(enter, 1500);
  }

  /* ---------- custom cursor ----------
     Time-based easing, so it feels the same at 60 Hz and 144 Hz: the dot closes 63% of the gap every 0.09s,
     the ring every 0.16s. Under reduced motion both sit on the pointer. */
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine) {
    root.classList.add("has-cursor");
    var dot = $("#dot"), ring = $("#ring"), mx = -100, my = -100, dx = mx, dy = my, rx = mx, ry = my, last = 0, seen = false;
    var T_DOT = reduceMotion ? 0 : 0.09, T_RING = reduceMotion ? 0 : 0.16;
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; dx = rx = mx; dy = ry = my; }
      root.classList.add("cursor-in");
    }, { passive: true });
    doc.addEventListener("mouseleave", function () { root.classList.remove("cursor-in"); });
    doc.addEventListener("mouseenter", function () { if (seen) root.classList.add("cursor-in"); });
    window.addEventListener("pointerdown", function () { dot.classList.add("down"); });
    window.addEventListener("pointerup", function () { dot.classList.remove("down"); });
    doc.addEventListener("mouseover", function (e) {
      dot.classList.toggle("on", !!e.target.closest("a, button, input, textarea, label, .pc, .tile"));
    });
    (function follow(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
      var kd = T_DOT ? 1 - Math.exp(-dt / T_DOT) : 1, kr = T_RING ? 1 - Math.exp(-dt / T_RING) : 1;
      dx += (mx - dx) * kd; dy += (my - dy) * kd; rx += (mx - rx) * kr; ry += (my - ry) * kr;
      dot.style.translate = dx.toFixed(2) + "px " + dy.toFixed(2) + "px";
      ring.style.translate = rx.toFixed(2) + "px " + ry.toFixed(2) + "px";
      requestAnimationFrame(follow);
    })(0);
  }

  /* ---------- hero photo: slow drift with the pointer ---------- */
  var heroBg = $(".hero-bg img");
  if (heroBg && fine && !reduceMotion) {
    var tx = 0, ty = 0, cx = 0, cy = 0, heroOn = true;
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * -18;
      ty = (e.clientY / window.innerHeight - 0.5) * -12;
    }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { heroOn = en[0].isIntersecting; }).observe($("#home"));
    (function drift() {
      if (heroOn) {
        cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05;
        heroBg.style.transform = "translate3d(" + cx.toFixed(2) + "px," + cy.toFixed(2) + "px,0) scale(1.08)";
      }
      requestAnimationFrame(drift);
    })();
  }

  /* ---------- experience accordion ---------- */
  $$(".tab button").forEach(function (b) {
    b.addEventListener("click", function () {
      var tab = b.closest(".tab"), was = tab.classList.contains("open");
      $$(".tab").forEach(function (t) { t.classList.remove("open"); $("button", t).setAttribute("aria-expanded", "false"); });
      if (!was) { tab.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------- project filter ---------- */
  var cards = $$(".pc"), pg = $("#pg");
  ["all", "research", "hardware"].forEach(function (k) {
    $("#n-" + k).textContent = String(k === "all" ? cards.length : cards.filter(function (c) { return c.dataset.c === k; }).length).padStart(2, "0");
  });
  $$("#filter button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#filter button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      cards.forEach(function (c) { c.hidden = b.dataset.f !== "all" && c.dataset.c !== b.dataset.f; });
      pg.classList.toggle("is-filtered", b.dataset.f !== "all");
      if (window.gsap) { window.gsap.set(cards, { opacity: 1, y: 0, clearProps: "opacity,transform" }); }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* ---------- reveal on scroll ---------- */
  $$(".pg .pc:not(.w)").forEach(function (c, k) { c.dataset.delay = String(k * 90); });
  var revealIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, d = parseInt(el.dataset.delay || "0", 10);
      revealIO.unobserve(el);
      if (d) el.style.transitionDelay = d + "ms";
      el.classList.add("in");
      /* after the reveal, drop its slow transition so hover effects use their own quick timing */
      setTimeout(function () { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, 900 + d);
    });
  }, { threshold: 0.12 });
  $$(".rv").forEach(function (el) { revealIO.observe(el); });

  /* ---------- gallery dialog ---------- */
  var lb = $("#lb"), lbImg = $("#lb-img"), lbCap = $("#lb-cap"), lbFig = $("#lb-fig"), thumbs = $("#lb-thumbs");
  var prev = $("#lb-prev"), next = $("#lb-next"), closeBtn = $("#lb-close");
  var current = null, index = 0, opener = null, touchX = null;

  function show(i) {
    var shots = current.shots;
    index = Math.max(0, Math.min(shots.length - 1, i));
    var s = shots[index];
    lbImg.src = src(s[0]); lbImg.alt = s[1];
    lbCap.textContent = s[2];
    if (lb.classList.contains("photo")) {
      var n = doc.createElement("span"); n.className = "lb-n"; n.textContent = (index + 1) + " / " + shots.length;
      lbCap.appendChild(n);
    }
    lbFig.classList.remove("swap"); void lbFig.offsetWidth; if (!reduceMotion) lbFig.classList.add("swap");
    prev.disabled = index === 0; next.disabled = index === shots.length - 1;
    var multi = shots.length > 1;
    prev.hidden = next.hidden = thumbs.hidden = !multi;
    $("#lb-count").textContent = multi ? "Image " + (index + 1) + " of " + shots.length : "";
    $$("button", thumbs).forEach(function (t, k) { if (k === index) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); });
    [index - 1, index + 1].forEach(function (k) { if (shots[k]) { var im = new Image(); im.src = src(shots[k][0]); } });
  }

  var ORDER = ["hydro", "bio", "piezo", "prop", "coollife", "trash", "hcmut"];
  var nextp = $("#lb-nextp"), nextKey = null;
  function openGallery(key, start, trigger) {
    current = PROJECTS[key]; if (!current) return;
    if (trigger) opener = trigger;
    lb.classList.toggle("photo", key === "outside");
    var at = ORDER.indexOf(key);
    nextKey = at < 0 ? null : ORDER[(at + 1) % ORDER.length];
    nextp.hidden = !nextKey;
    if (nextKey) $("#lb-nextp-title").textContent = PROJECTS[nextKey].title;
    $(".lb-panel").scrollTop = 0;
    $("#lb-meta").textContent = current.meta;
    $("#lb-title").textContent = current.title;
    var d = $("#lb-desc"); d.textContent = "";
    current.desc.forEach(function (t) { var p = doc.createElement("p"); p.className = "lb-desc"; p.textContent = t; d.appendChild(p); });
    var f = $("#lb-facts"); f.textContent = ""; f.hidden = !current.facts.length;
    current.facts.forEach(function (x) {
      var li = doc.createElement("li"), b = doc.createElement("b"), s = doc.createElement("span");
      b.textContent = x[0]; s.textContent = x[1]; li.appendChild(b); li.appendChild(s); f.appendChild(li);
    });
    thumbs.textContent = "";
    current.shots.forEach(function (s, k) {
      var b = doc.createElement("button"), im = doc.createElement("img");
      b.type = "button"; b.setAttribute("aria-label", "Show image " + (k + 1) + ": " + s[2]);
      im.src = src(s[0]); im.alt = ""; b.appendChild(im);
      b.addEventListener("click", function () { show(k); });
      thumbs.appendChild(b);
    });
    lb.hidden = false; lockScroll(true);
    show(start || 0);
    closeBtn.focus();
  }

  function closeGallery() {
    lb.hidden = true; lockScroll(false);
    if (opener && opener.focus) opener.focus();
  }

  $$("[data-open]").forEach(function (el) {
    el.addEventListener("click", function () { openGallery(el.dataset.open, parseInt(el.dataset.start || "0", 10), el); });
  });
  $$("[data-close]").forEach(function (el) { el.addEventListener("click", closeGallery); });
  closeBtn.addEventListener("click", closeGallery);
  nextp.addEventListener("click", function () { if (nextKey) openGallery(nextKey, 0, null); });
  prev.addEventListener("click", function () { show(index - 1); });
  next.addEventListener("click", function () { show(index + 1); });

  doc.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") { closeGallery(); return; }
    if (e.key === "ArrowLeft") { show(index - 1); return; }
    if (e.key === "ArrowRight") { show(index + 1); return; }
    if (e.key === "Tab") {
      var f = $$("button:not([disabled]):not([hidden])", lb);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  lbFig.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lbFig.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- toasts ---------- */
  var toasts = $("#toasts");
  function toast(msg, kind, ms) {
    var t = doc.createElement("div");
    t.className = "toast" + (kind ? " " + kind : "");
    if (typeof msg === "string") t.textContent = msg; else t.appendChild(msg);
    toasts.appendChild(t);
    if (ms !== -1) setTimeout(function () { t.remove(); }, ms || 4000);
    return t;
  }

  /* ---------- copy email ---------- */
  var copyBtn = $("#copyMail");
  copyBtn.addEventListener("click", function () {
    var done = function () {
      copyBtn.textContent = "Copied"; copyBtn.classList.add("done");
      setTimeout(function () { copyBtn.textContent = "Copy"; copyBtn.classList.remove("done"); }, 1800);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(copyBtn.dataset.copy).then(done, function () { toast("Copy didn't work here. The address is " + copyBtn.dataset.copy + ".", "err"); });
    else toast("The address is " + copyBtn.dataset.copy + ".");
  });

  /* ---------- contact form: send button ----------
     The button animation is adapted from "The send button" by Animorio (https://animorio.com),
     used under its license for one's own sites. GSAP: https://gsap.com/standard-license
     On a press the label leaves and the paper plane flies off, the pill shrinks into a spinning ring
     while the message goes to Google Sheets, then a tick (sent) or a cross and a shake (not sent). */
  var form = $("#contactForm");
  var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzsQe-M7OeRqBIkvblzNxsrs45on2_KxuggYH4wGwKYaWa4NwglS6TC6REm2UDuwypY/exec";
  var G = window.gsap;
  var LOADING_MIN = 0.9, SHRINK = 0.5, HOLD = 2.4, SHAKE = [10, 3], FLIGHT = 0.8, POP = 1.12;
  var label = $("[data-label]", form), slot = $("[data-slot]", form), send = $("[data-send]", form);
  var plane = $("[data-plane]", send), state = $("[data-state]", send), track = $("[data-track]", send), arc = $("[data-arc]", send);
  var tick = $("[data-tick]", send), cross = $("[data-cross]", send), halo = $("[data-halo]", send), note = $("[data-status]", form);
  var restNote = note.cloneNode(true);
  var WORDS = { idle: label.textContent.trim(), retry: "Try again", sending: "Sending", sent: "Sent", failed: "Not sent" };
  var SAY = {
    sending: "Sending your message...",
    sent: "Thanks, your message reached me.",
    failed: "It didn't go through. Try again, or email me at tbtn001@bucknell.edu.",
    name: "Please add your name.",
    email: "That email is missing something: it needs an @ and a dot.",
    message: "Please write a short message."
  };
  var styles = getComputedStyle(doc.documentElement);
  var INK = styles.getPropertyValue("--rasp-strong").trim(), OK = "#16a34a", NO = "#c93a3a";
  var NARROW = window.matchMedia("(max-width: 600px)");
  var busy = false, releasedAt = -1, spin = null, breathe = null;
  var fields = { name: $("#cf-name"), email: $("#cf-email"), message: $("#cf-message") };

  function say(text, tone) {
    note.textContent = text;
    note.classList.toggle("is-ok", tone === "ok");
    note.classList.toggle("is-no", tone === "no");
    if (G && !reduceMotion) G.fromTo(note, { y: 6, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out", overwrite: true });
  }
  function rest() { note.innerHTML = restNote.innerHTML; note.className = restNote.className; }

  function shake() {
    var frames = [];
    for (var i = 0; i < SHAKE[1]; i++) {
      var far = SHAKE[0] * (1 - i / SHAKE[1]);
      frames.push({ x: -far, duration: i ? 0.07 : 0.05, ease: "sine.inOut" }, { x: far, duration: 0.07, ease: "sine.inOut" });
    }
    frames.push({ x: 0, duration: 0.06, ease: "sine.out" });
    return frames;
  }
  function wait(s) { return new Promise(function (r) { setTimeout(r, s * 1000); }); }

  /* the slot is as wide as the widest pill, so the line beside it never moves */
  function measure() {
    if (busy || NARROW.matches) { slot.style.removeProperty("--slot"); return; }
    slot.style.removeProperty("--slot");
    var keep = label.textContent, widest = 0;
    Object.keys(WORDS).forEach(function (k) { label.textContent = WORDS[k]; widest = Math.max(widest, parseFloat(getComputedStyle(send).width)); });
    label.textContent = keep;
    slot.style.setProperty("--slot", Math.ceil(widest) + "px");
  }
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(measure); else measure();
  if (NARROW.addEventListener) NARROW.addEventListener("change", measure);

  /* the real send: Google Apps Script writes the row to the sheet */
  function realSend() {
    var params = new URLSearchParams();
    params.append("Name", fields.name.value.trim());
    params.append("Email", fields.email.value.trim());
    params.append("Message", fields.message.value.trim());
    var request = fetch(SCRIPT_URL, { method: "POST", body: params, headers: { "Content-Type": "application/x-www-form-urlencoded" } })
      .then(function (r) { if (!r.ok) throw new Error("bad response"); return r.json(); })
      .then(function (j) { return !!(j && j.status === "success"); })
      .catch(function () { return false; });
    return Promise.all([request, wait(LOADING_MIN)]).then(function (r) { return r[0]; });
  }

  function spinRing() {
    G.set([track, arc], { opacity: 1, scale: 1, rotation: -90, transformOrigin: "50% 50%" });
    spin = G.to(arc, { rotation: "+=360", duration: 0.9, ease: "none", repeat: -1 });
    breathe = G.fromTo(arc, { strokeDashoffset: 80 }, { strokeDashoffset: 44, duration: 0.75, ease: "sine.inOut", repeat: -1, yoyo: true });
  }
  function stopRing() { if (spin) spin.kill(); if (breathe) breathe.kill(); spin = breathe = null; }

  function leave() {
    G.killTweensOf([label, plane]);
    var tl = G.timeline();
    if (reduceMotion) {
      return tl.to([label, plane], { opacity: 0, duration: 0.15 }).call(function () { label.textContent = WORDS.sending; }).to(label, { opacity: 1, duration: 0.2 });
    }
    if (G.ticker.time - releasedAt > 0.25) {
      tl.to(send, { scale: 0.94, duration: 0.1, ease: "power2.out" }, 0).to(send, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.45)" }, 0.1);
    }
    var lift = 0.14;
    tl.to(label, { y: -18, opacity: 0, duration: 0.26, ease: "power2.in" }, 0.04)
      .to(plane, { x: -3, y: 3, rotation: 32, duration: lift, ease: "power2.out" }, 0)
      .to(plane, { x: 112, duration: FLIGHT, ease: "power2.in" }, lift)
      .to(plane, { y: -84, duration: FLIGHT, ease: "power4.in" }, lift)
      .to(plane, { rotation: -14, scale: 0.62, duration: FLIGHT, ease: "power2.in" }, lift)
      .to(plane, { opacity: 0, duration: FLIGHT * 0.4, ease: "power1.in" }, lift + FLIGHT * 0.6)
      .to(send, { width: send.offsetHeight, duration: SHRINK, ease: "power3.inOut" }, 0.16)
      .fromTo(state, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(2.2)" }, 0.16 + SHRINK * 0.6)
      .call(spinRing, null, 0.16 + SHRINK * 0.6);
    return tl;
  }

  function success() {
    say(SAY.sent, "ok");
    send.setAttribute("aria-label", WORDS.sent);
    var tl = G.timeline();
    if (reduceMotion) {
      return tl.to(label, { opacity: 0, duration: 0.15 }).call(function () { label.textContent = WORDS.sent; })
        .to(send, { backgroundColor: OK, duration: 0.3 }, "<").to(label, { opacity: 1, duration: 0.2 });
    }
    if (breathe) breathe.kill();
    tl.to(arc, { strokeDashoffset: 0, duration: 0.3, ease: "power2.out" }, 0)
      .to(send, { backgroundColor: OK, duration: 0.3, ease: "power1.out" }, 0.2)
      .to([track, arc], { opacity: 0, scale: 1.3, duration: 0.3, ease: "power2.out" }, 0.26)
      .set(tick, { autoAlpha: 1 }, 0.3)
      .to(tick, { strokeDashoffset: 0, duration: 0.42, ease: "power3.out" }, 0.3)
      .to(send, { keyframes: [{ scale: POP, duration: 0.16, ease: "power2.out" }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" }] }, 0.28)
      .fromTo(halo, { scale: 1, opacity: 0.9 }, { scale: 1.9, opacity: 0, duration: 0.8, ease: "power2.out" }, 0.3)
      .call(stopRing);
    return tl;
  }

  function failure() {
    say(SAY.failed, "no");
    send.setAttribute("aria-label", WORDS.failed);
    var tl = G.timeline();
    if (reduceMotion) {
      return tl.to(label, { opacity: 0, duration: 0.15 }).call(function () { label.textContent = WORDS.failed; })
        .to(send, { backgroundColor: NO, duration: 0.3 }, "<").to(label, { opacity: 1, duration: 0.2 });
    }
    if (breathe) breathe.kill();
    tl.to(arc, { strokeDashoffset: 0, duration: 0.26, ease: "power2.out" }, 0)
      .to(send, { backgroundColor: NO, duration: 0.25, ease: "power1.out" }, 0.18)
      .to([track, arc], { opacity: 0, scale: 0.8, duration: 0.25, ease: "power2.in" }, 0.22)
      .set(cross, { autoAlpha: 1 }, 0.28)
      .to(cross, { strokeDashoffset: 0, duration: 0.42, ease: "power2.inOut" }, 0.28)
      .to(send, { keyframes: shake() }, 0.32)
      .call(stopRing);
    return tl;
  }

  function back(word) {
    var tl = G.timeline();
    if (reduceMotion) {
      return tl.to(label, { opacity: 0, duration: 0.15 }).call(function () { label.textContent = word; })
        .to(send, { backgroundColor: INK, duration: 0.3, clearProps: "backgroundColor" }, "<").to([label, plane], { opacity: 1, duration: 0.2 });
    }
    var now = send.offsetWidth;
    label.textContent = word;
    send.style.width = "";
    var open = parseFloat(getComputedStyle(send).width);
    send.style.width = now + "px";
    tl.to([tick, cross, state], { autoAlpha: 0, duration: 0.2 }, 0)
      .to(send, { backgroundColor: INK, duration: 0.35, ease: "power1.inOut", clearProps: "backgroundColor" }, 0)
      .to(send, { width: open, duration: SHRINK, ease: "power3.inOut", clearProps: "width" }, 0.08)
      .fromTo(label, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 0.08 + SHRINK * 0.35)
      .fromTo(plane, { x: -14, y: 14, rotation: 0, scale: 1, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.08 + SHRINK * 0.6)
      .call(function () {
        G.set([track, arc], { opacity: 1, scale: 1, rotation: -90 });
        G.set(tick, { strokeDashoffset: TICK });
        G.set(cross, { strokeDashoffset: CROSS });
      });
    return tl;
  }

  /* a field that can't be right never leaves: it shakes, turns red and says why */
  function firstProblem() {
    if (!fields.name.value.trim()) return ["name", SAY.name];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) return ["email", SAY.email];
    if (!fields.message.value.trim()) return ["message", SAY.message];
    return null;
  }
  function refuse(key, text) {
    var el = fields[key];
    el.setAttribute("aria-invalid", "true");
    say(text, "no");
    el.focus();
    if (G && !reduceMotion) G.to(el, { keyframes: shake(), overwrite: "auto" });
  }
  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener("input", function () {
      if (fields[k].getAttribute("aria-invalid") !== "true") return;
      fields[k].removeAttribute("aria-invalid");
      if (!$("[aria-invalid=true]", form)) rest();
    });
    fields[k].addEventListener("input", function () { if (!busy && note.classList.contains("is-ok")) rest(); });
  });

  var TICK = tick.getTotalLength(), CROSS = cross.getTotalLength();

  /* plain fallback if GSAP did not load: same states, no animation */
  function plainSend() {
    busy = true; send.setAttribute("aria-disabled", "true"); label.textContent = WORDS.sending; say(SAY.sending);
    realSend().then(function (ok) {
      label.textContent = ok ? WORDS.sent : WORDS.failed; say(ok ? SAY.sent : SAY.failed, ok ? "ok" : "no");
      if (ok) form.reset();
      return wait(HOLD).then(function () { label.textContent = ok ? WORDS.idle : WORDS.retry; busy = false; send.removeAttribute("aria-disabled"); });
    });
  }

  /* the send starts from the button's click (Enter in a text field clicks it too), not from the form's submit,
     so it also works in sandboxed frames */
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  send.addEventListener("click", function (e) {
    e.preventDefault();
    if (busy) return;
    var bad = firstProblem();
    if (bad) { refuse(bad[0], bad[1]); return; }
    if (!G) { plainSend(); return; }
    measure();
    busy = true;
    Object.keys(fields).forEach(function (k) { fields[k].removeAttribute("aria-invalid"); fields[k].readOnly = true; });
    send.setAttribute("aria-disabled", "true");
    send.setAttribute("aria-label", WORDS.sending);
    say(SAY.sending);
    var tl = leave();
    Promise.all([realSend(), tl.then ? tl.then(function () {}) : Promise.resolve()])
      .then(function (r) { var ok = r[0]; return (ok ? success() : failure()).then(function () { return ok; }); })
      .then(function (ok) { return wait(HOLD).then(function () { return ok; }); })
      .then(function (ok) {
        if (ok) form.reset();
        return back(ok ? WORDS.idle : WORDS.retry).then(function () { return ok; });
      })
      .then(function (ok) {
        busy = false;
        Object.keys(fields).forEach(function (k) { fields[k].readOnly = false; });
        send.removeAttribute("aria-disabled");
        send.removeAttribute("aria-label");
        measure();
      });
  });

  if (G) {
    G.set(tick, { strokeDasharray: TICK, strokeDashoffset: TICK });
    G.set(cross, { strokeDasharray: CROSS, strokeDashoffset: CROSS });
    var pressed = false;
    send.addEventListener("pointerdown", function (e) {
      if (busy || reduceMotion || e.button > 0) return;
      pressed = true;
      G.to(send, { scale: 0.95, duration: 0.12, ease: "power2.out", overwrite: "auto" });
    });
    var letGo = function () {
      if (!pressed) return;
      pressed = false; releasedAt = G.ticker.time;
      G.to(send, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
    };
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) { send.addEventListener(t, letGo); });
    if (fine && !reduceMotion) {
      send.addEventListener("pointerenter", function () { if (!busy) G.to(plane, { x: 3, y: -3, duration: 0.35, ease: "power3.out", overwrite: "auto" }); });
      send.addEventListener("pointerleave", function () { if (!busy) G.to(plane, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)", overwrite: "auto" }); });
    }
  }

  /* ---------- scroll motion (GSAP ScrollTrigger) ----------
     Ideas taken from tamalsen.dev: the hero floats away in layers, section titles brighten and rise
     with the scroll, content floats up piece by piece as it arrives, and photos drift inside their frames.
     Off under reduced motion; then the CSS fallback above simply shows everything. */
  var G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST && !reduceMotion) {
    G.registerPlugin(ST);
    if (lenis) lenis.on("scroll", ST.update);
    revealIO.disconnect();
    $$(".rv").forEach(function (el) { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; });

    /* hero: content rises and fades faster than the photo behind it */
    G.timeline({ scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } })
      .to(".hero-inner", { yPercent: -28, opacity: 0, ease: "none" }, 0)
      .to(".hero-bg", { yPercent: 22, ease: "none" }, 0)
      .to(".cue", { opacity: 0, ease: "none", duration: 0.25 }, 0);

    /* section titles: start faint and low, brighten as they climb into place */
    $$(".section-title, .work-head h2, .contact h2").forEach(function (h) {
      G.fromTo(h, { opacity: 0.12, y: 90 }, { opacity: 1, y: 0, ease: "none",
        scrollTrigger: { trigger: h, start: "top 98%", end: "top 55%", scrub: 0.6 } });
    });

    /* content floats up piece by piece; CSS transitions are paused while GSAP moves each piece */
    var floaters = $$(".work-head p, .filter, .focus-grid > div, .pc, .exp-edu, .tab, .outside-intro, .tile, .contact-copy > *:not(h2), .cform");
    G.set(floaters, { opacity: 0, y: 56 });
    ST.batch(floaters, {
      start: "top 90%", once: true,
      onEnter: function (batch) {
        batch.forEach(function (el) { el.classList.add("gs-run"); });
        G.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, overwrite: true,
          onComplete: function () { batch.forEach(function (el) { el.classList.remove("gs-run"); G.set(el, { clearProps: "transform" }); }); } });
      }
    });

    /* the colored stripes in the focus box draw in once */
    G.fromTo(".focus-grid h3 span", { backgroundSize: "0% 0.26em" }, { backgroundSize: "100% 0.26em", duration: 0.9, ease: "power2.out", stagger: 0.15,
      scrollTrigger: { trigger: ".focus-grid", start: "top 80%", once: true } });

    /* photos drift a little inside their frames */
    $$(".pc .im img, .tile img").forEach(function (im) {
      G.fromTo(im, { yPercent: -5 }, { yPercent: 5, ease: "none",
        scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });

    window.addEventListener("load", function () { ST.refresh(); });
  }

  onScroll();
})();
