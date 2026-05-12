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