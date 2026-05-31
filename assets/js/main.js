/* =====================================================
   T. N. V. Sarma — LIC Development Officer
   Site interactions
   ===================================================== */

// IMPORTANT: this is the phone number used for all WhatsApp links / forms.
// Replace {{PHONE}} here once when going live.
const PHONE = "{{PHONE}}".replace(/\D/g, "") || "9999999999";

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initNav();
  initScrollReveal();
  initCounters();
  initSlider();
  initBackToTop();
  initLeadPopup();
  setFooterYear();
});

/* ---------- Preloader ---------- */
function initPreloader() {
  const pre = document.getElementById("preloader");
  if (!pre) return;
  window.addEventListener("load", () => {
    setTimeout(() => pre.classList.add("hidden"), 350);
  });
  // Hard timeout in case load event is slow
  setTimeout(() => pre.classList.add("hidden"), 2500);
}

/* ---------- Navigation (sticky + mobile + scrollspy) ---------- */
function initNav() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".section, .hero-photo, .glass-card, .glass-card-dark, .feature, .plan, .counter, .timeline-item, .slide-card, .faq"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => io.observe(el));
}

/* ---------- Animated counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll(".count");
  if (!counters.length) return;

  const animate = (el) => {
    const raw = el.dataset.target || "0";
    const target = parseInt(raw.toString().replace(/\D/g, ""), 10);
    if (!target || isNaN(target)) {
      el.textContent = raw;
      return;
    }
    const duration = 1500;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.floor(eased * target).toLocaleString("en-IN");
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString("en-IN");
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animate);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animate(e.target);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => io.observe(c));
}

/* ---------- Premium calculator ---------- */
function calcPremium(e) {
  e.preventDefault();
  const age = parseInt(document.getElementById("calcAge").value, 10);
  const sum = parseFloat(document.getElementById("calcSum").value);
  const term = parseInt(document.getElementById("calcTerm").value, 10);

  if (!age || !sum || !term) return false;

  // Indicative formula (NOT an actual LIC quote). Higher age, shorter term => higher premium.
  // Base rate per ₹1,000 of sum assured, modulated by age and term.
  const baseRate = 4.5 + (age - 25) * 0.18; // ~ ₹/1000 for a 20-yr term @ age 25
  const termFactor = 20 / Math.max(term, 5);
  const premiumPerThousand = Math.max(baseRate * termFactor, 3);
  const annual = Math.round((sum / 1000) * premiumPerThousand);
  const monthly = Math.round(annual / 12);

  const fmt = (n) => "₹ " + n.toLocaleString("en-IN");
  const amountEl = document.getElementById("crAmount");
  const monthlyEl = document.getElementById("crMonthly");
  const result = document.getElementById("calcResult");
  amountEl.textContent = fmt(annual);
  monthlyEl.textContent = fmt(monthly);
  result.classList.add("show");

  // Pre-fill WhatsApp button with the quote
  const wa = document.getElementById("calcWhatsapp");
  if (wa) {
    const msg = [
      "Hi Sir, I used the premium calculator on your website:",
      "",
      `Age: ${age}`,
      `Sum Assured: ${fmt(sum)}`,
      `Term: ${term} years`,
      `Estimated Annual Premium: ${fmt(annual)}`,
      "",
      "Could you please share a personalised LIC plan recommendation? Thank you.",
    ].join("\n");
    wa.href = `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`;
  }
  return false;
}
window.calcPremium = calcPremium;

/* ---------- Testimonial slider ---------- */
function initSlider() {
  const slider = document.getElementById("slider");
  const track = document.getElementById("sliderTrack");
  const prev = document.getElementById("slidePrev");
  const next = document.getElementById("slideNext");
  const dots = document.getElementById("sliderDots");
  if (!slider || !track) return;

  const slides = Array.from(track.children);
  let index = 0;
  let perView = 3;
  let auto = null;

  const computePerView = () => {
    const w = window.innerWidth;
    if (w < 720) perView = 1;
    else if (w < 1024) perView = 2;
    else perView = 3;
  };

  const maxIndex = () => Math.max(slides.length - perView, 0);

  const buildDots = () => {
    dots.innerHTML = "";
    const total = maxIndex() + 1;
    for (let i = 0; i < total; i++) {
      const b = document.createElement("button");
      b.className = "dot" + (i === index ? " active" : "");
      b.setAttribute("aria-label", `Go to slide ${i + 1}`);
      b.addEventListener("click", () => go(i));
      dots.appendChild(b);
    }
  };

  const update = () => {
    const slide = slides[0];
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "22");
    const step = slide.getBoundingClientRect().width + gap;
    track.style.transform = `translateX(${-index * step}px)`;
    dots.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === index));
  };

  const go = (i) => {
    index = Math.max(0, Math.min(i, maxIndex()));
    update();
  };

  const startAuto = () => {
    stopAuto();
    auto = setInterval(() => go(index >= maxIndex() ? 0 : index + 1), 5500);
  };
  const stopAuto = () => auto && clearInterval(auto);

  prev && prev.addEventListener("click", () => { go(index - 1); startAuto(); });
  next && next.addEventListener("click", () => { go(index + 1); startAuto(); });

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  window.addEventListener("resize", () => {
    computePerView();
    if (index > maxIndex()) index = maxIndex();
    buildDots();
    update();
  });

  computePerView();
  buildDots();
  update();
  startAuto();
}

/* ---------- Lead form -> WhatsApp ---------- */
function submitLead(e, fromPopup = false) {
  e.preventDefault();
  let name, phone, email, city, req, msg;

  if (fromPopup) {
    name = document.getElementById("pName").value.trim();
    phone = document.getElementById("pPhone").value.trim();
    email = ""; city = ""; req = "Quick callback request";
    msg = "";
  } else {
    name = document.getElementById("lfName").value.trim();
    phone = document.getElementById("lfPhone").value.trim();
    email = document.getElementById("lfEmail").value.trim();
    city = document.getElementById("lfCity").value.trim();
    req = document.getElementById("lfReq").value;
    msg = document.getElementById("lfMsg").value.trim();
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) {
    alert("Please enter a valid 10-digit mobile number.");
    return false;
  }

  const lines = [
    "Hello Sir, I'd like a free LIC consultation:",
    "",
    `Name: ${name}`,
    `Mobile: ${phone}`,
  ];
  if (email) lines.push(`Email: ${email}`);
  if (city) lines.push(`City: ${city}`);
  lines.push(`Requirement: ${req}`);
  if (msg) lines.push("", `Message: ${msg}`);
  lines.push("", "Thank you.");

  const url = `https://wa.me/91${PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");

  // Reset & close popup if needed
  if (fromPopup) {
    document.getElementById("leadPopup").classList.remove("show");
  } else {
    e.target.reset();
  }
  return false;
}
window.submitLead = submitLead;

/* ---------- Back to top ---------- */
function initBackToTop() {
  const btn = document.getElementById("fabTop");
  if (!btn) return;
  const onScroll = () => btn.classList.toggle("show", window.scrollY > 500);
  window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  onScroll();
}

/* ---------- Lead capture popup ---------- */
function initLeadPopup() {
  const popup = document.getElementById("leadPopup");
  const close = document.getElementById("popupClose");
  if (!popup || !close) return;

  const KEY = "tnv_popup_shown";
  let shown = sessionStorage.getItem(KEY) === "1";

  const open = () => {
    if (shown) return;
    popup.classList.add("show");
    sessionStorage.setItem(KEY, "1");
    shown = true;
  };

  // Trigger after 18s OR when user scrolls 60% of page
  const timer = setTimeout(open, 18000);
  const scrollHandler = () => {
    const pct = (window.scrollY + window.innerHeight) / document.body.scrollHeight;
    if (pct > 0.6) {
      clearTimeout(timer);
      open();
      window.removeEventListener("scroll", scrollHandler);
    }
  };
  window.addEventListener("scroll", scrollHandler, { passive: true });

  close.addEventListener("click", () => popup.classList.remove("show"));
  popup.addEventListener("click", (e) => {
    if (e.target === popup) popup.classList.remove("show");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") popup.classList.remove("show");
  });
}

/* ---------- Footer year ---------- */
function setFooterYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}
