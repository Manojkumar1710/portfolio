// ── Page load ──
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
  document.getElementById("fyear").textContent = new Date().getFullYear();
});

// ── Hamburger ──
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  const s = hamburger.querySelectorAll("span");
  s[0].style.transform = open ? "rotate(45deg) translate(5px, 7px)" : "none";
  s[1].style.opacity = open ? "0" : "1";
  s[2].style.transform = open ? "rotate(-45deg) translate(5px, -7px)" : "none";
});

// Close on link click
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    const s = hamburger.querySelectorAll("span");
    s[0].style.transform = "none";
    s[1].style.opacity = "1";
    s[2].style.transform = "none";
  });
});

// Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    navMenu.classList.remove("open");
    const s = hamburger.querySelectorAll("span");
    s[0].style.transform = "none";
    s[1].style.opacity = "1";
    s[2].style.transform = "none";
  }
});

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", function (e) {
    e.preventDefault();
    const t = document.querySelector(this.getAttribute("href"));
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ── Navbar scroll effects ──
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
});

// ── Active nav link ──
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let cur = "";
  sections.forEach((sec) => {
    if (pageYOffset >= sec.offsetTop - 220) cur = sec.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${cur}`);
  });
});

// ── IntersectionObserver for bento cells + project cards ──
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
);

document.querySelectorAll(".animate-bento, .animate-card").forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.07}s`;
  io.observe(el);
});

// ── Typewriter ──
const roles = [
  "AI & Full Stack Developer",
  "Built a Fully Offline RAG App",
  "Java & Spring Boot Dev",
  "Backend Engineer",
];
let ri = 0,
  ci = 0,
  deleting = false;
const tw = document.getElementById("typewriter");
function type() {
  const word = roles[ri];
  if (!deleting) {
    tw.textContent = word.slice(0, ++ci);
    if (ci === word.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    tw.textContent = word.slice(0, --ci);
    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 50 : 90);
}
type();

// ── Scroll to top ──
const stt = document.getElementById("stt");
window.addEventListener("scroll", () => {
  stt.classList.toggle("show", window.scrollY > 300);
});
stt.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);
stt.addEventListener("mouseenter", () => {
  stt.style.transform = "translateY(-4px) scale(1.05)";
});
stt.addEventListener("mouseleave", () => {
  stt.style.transform = "";
});

// ── "More Projects" collapsible ──
const moreToggle = document.getElementById("moreToggle");
const moreGrid = document.getElementById("moreGrid");

if (moreToggle && moreGrid) {
  moreToggle.addEventListener("click", () => {
    const willOpen = moreGrid.hidden;
    moreGrid.hidden = !willOpen;
    moreToggle.classList.toggle("open", willOpen);
    moreToggle.setAttribute("aria-expanded", String(willOpen));
    moreToggle.querySelector("span").textContent = willOpen
      ? "Show fewer projects"
      : "View more projects";
    if (willOpen) {
      requestAnimationFrame(() => {
        moreGrid.classList.add("open");
        moreGrid.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    } else {
      moreGrid.classList.remove("open");
    }
  });
}
