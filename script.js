let currentLang = "en";

/* =========================
   LANGUAGE SWITCH
========================= */
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-en]").forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) el.innerText = text;
  });

  // active button UI
  document.getElementById("btn-en").classList.remove("active");
  document.getElementById("btn-fr").classList.remove("active");

  document.getElementById(`btn-${lang}`).classList.add("active");

  updateTypingText();
}

/* =========================
   INIT LANGUAGE
========================= */
window.addEventListener("load", () => {
  const saved = localStorage.getItem("lang") || "en";
  setLang(saved);
});

const texts = {
  en: [
    "Full-Stack Developer"
  ],
  fr: [
    "Développeur Full-Stack"
  ]
};

let count = 0;
let index = 0;
let typingInterval = null;

/* start typing */
function startTyping() {
  const typingEl = document.querySelector(".typing-text");
  if (!typingEl) return;

  clearInterval(typingInterval);

  const langTexts = texts[currentLang];

  let currentText = langTexts[count];

  typingInterval = setInterval(() => {
    typingEl.textContent = currentText.slice(0, ++index);

    if (index === currentText.length) {
      clearInterval(typingInterval);

      setTimeout(() => {
        index = 0;
        count = (count + 1) % langTexts.length;
        startTyping();
      }, 1200);
    }
  }, 80);
}

/* update when language changes */
function updateTypingText() {
  count = 0;
  index = 0;
  startTyping();
}

/* Smooth scroll reveal */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.15
});

window.addEventListener("load", () => {
  document.querySelectorAll(".card, .skill-card, h2").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
});

/* dark mode */
const themeBtn = document.getElementById("theme-toggle");

themeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeBtn) themeBtn.textContent = "☀️";
  }
});

document.querySelector("footer").innerHTML =
  `© ${new Date().getFullYear()} Lkhagva`;

  let introTL;

function initIntroCarousel() {
  const cards = gsap.utils.toArray(".intro-card");

  // initial 3D placement
  const radius = 140;

  cards.forEach((card, i) => {
    const angle = (i / cards.length) * Math.PI * 2;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    gsap.set(card, {
      x,
      z,
      rotationY: -angle * (180 / Math.PI),
      transformOrigin: "center center"
    });
  });

  // infinite rotation animation
  introTL = gsap.timeline({ repeat: -1, ease: "none" });

  introTL.to("#carousel-stage", {
    rotationY: 360,
    duration: 30
  });

  // floating depth effect
  cards.forEach((card, i) => {
    gsap.to(card, {
      y: "+=10",
      duration: 2 + i * 0.2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });
  });

  // slight camera zoom in/out
  gsap.to("#carousel-stage", {
    scale: 1.1,
    duration: 3,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });
}

function stopIntro() {

  if (introTL) introTL.kill();

  gsap.killTweensOf("#carousel-stage");
  gsap.killTweensOf(".intro-card");

  gsap.to("#intro-screen", {
    opacity: 0,
    duration: 0.8,
    onComplete: () => {
      document.getElementById("intro-screen").remove();
    }
  });

  document.body.style.overflow = "auto";
}

window.addEventListener("load", () => {
  document.body.style.overflow = "hidden";
  initIntroCarousel();

  document.getElementById("enter-btn").addEventListener("click", stopIntro);

});

