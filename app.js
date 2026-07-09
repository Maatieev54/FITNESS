// ===== Mobile menu =====
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

function closeMenu() {
  menu.classList.remove("open");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after clicking a link
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", closeMenu)
);

// ===== Navbar background on scroll =====
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll);

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// ===== Animated counters =====
const counters = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = Math.round(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
counters.forEach((el) => countObserver.observe(el));

// ===== Newsletter form =====
const form = document.getElementById("newsletter");
const nameInput = document.getElementById("nlName");
const emailInput = document.getElementById("nlEmail");
const formMsg = document.getElementById("formMsg");

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

function showMsg(text, type) {
  formMsg.textContent = text;
  formMsg.className = "form-msg " + type;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  nameInput.classList.remove("invalid");
  emailInput.classList.remove("invalid");

  if (nameInput.value.trim().length < 2) {
    nameInput.classList.add("invalid");
    showMsg("Please enter your name.", "err");
    nameInput.focus();
    return;
  }
  if (!isValidEmail(emailInput.value.trim())) {
    emailInput.classList.add("invalid");
    showMsg("Please enter a valid email address.", "err");
    emailInput.focus();
    return;
  }

  showMsg(`Thanks, ${nameInput.value.trim()}! You're subscribed. 🎉`, "ok");
  form.reset();
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
