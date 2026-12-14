"use strict";

// Replace null values with your real URLs, email, and relative asset paths.
const PROFILE = {
  github: "https://github.com/brunorocha-swe",
  linkedin: "https://www.linkedin.com/in/bruno-rocha--",
  email: null,
  resume: "assets/Bruno-Rocha-Resume.pdf",
  photo: null // Example: "assets/images/bruno-rocha.webp"
};

function configureLink(link, value, type) {
  if (!value) {
    link.title = translate("Link not available yet");
    return;
  }
  link.href = type === "email" ? `mailto:${value}` : value;
  link.removeAttribute("aria-disabled");
  link.removeAttribute("title");
  if (type === "resume") link.setAttribute("download", "");
  if (/^https?:\/\//i.test(value)) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}

document.querySelectorAll("[data-profile]").forEach(link => {
  const type = link.dataset.profile;
  configureLink(link, PROFILE[type], type);
});

if (PROFILE.photo) {
  const photo = document.createElement("img");
  photo.src = PROFILE.photo;
  photo.alt = "Bruno Rocha";
  photo.width = 72;
  photo.height = 72;
  photo.className = "profile-photo";
  photo.decoding = "async";
  document.querySelector(".hero-copy").prepend(photo);
}

document.querySelector("#year").textContent = new Date().getFullYear();
const header = document.querySelector("#header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", translate("Open navigation"));
  navigation.classList.remove("open");
}
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(expanded));
  menuToggle.setAttribute("aria-label", translate(expanded ? "Close navigation" : "Open navigation"));
  navigation.classList.toggle("open", expanded);
});
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!header.contains(event.target)) closeMenu();
});
const desktopQuery = window.matchMedia("(min-width: 801px)");
desktopQuery.addEventListener("change", closeMenu);

const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute("href")));
let scrollScheduled = false;
function updateScrollState() {
  header.classList.toggle("scrolled", window.scrollY > 16);
  let current = null;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 160) current = section.id;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
  navLinks.forEach(link => {
    const active = link.getAttribute("href") === `#${current}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollScheduled = false;
}
window.addEventListener("scroll", () => {
  if (!scrollScheduled) {
    scrollScheduled = true;
    requestAnimationFrame(updateScrollState);
  }
}, { passive: true });
updateScrollState();

document.addEventListener("toggle", updateScrollState, true);
document.addEventListener("languagechange", () => requestAnimationFrame(updateScrollState));

document.querySelectorAll(".sequence").forEach(sequence => {
  const steps = [...sequence.querySelectorAll("li button")];
  const controls = sequence.querySelector(".playback");
  const counter = controls.querySelector("[aria-live]");
  let current = 0;

  function select(index) {
    current = (index + steps.length) % steps.length;
    steps.forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
    counter.textContent = (current + 1) + " / " + steps.length;
    const text = steps[current].nextElementSibling;
    counter.setAttribute("aria-label", counter.textContent + " · " + text.innerText);
  }

  steps.forEach((step, i) => step.addEventListener("click", () => select(i)));
  controls.querySelector(".prev").addEventListener("click", () => select(current - 1));
  controls.querySelector(".next").addEventListener("click", () => select(current + 1));
  sequence.classList.add("ready");
  controls.hidden = false;
  select(0);
  document.addEventListener("languagechange", () => select(current));
});

function setFilmLanguage() {
  const locale = document.documentElement.lang === "pt-BR" ? "pt" : "en";
  document.querySelectorAll("video[data-film]").forEach(video => {
    const name = video.dataset.film + "-" + locale;
    if (video.getAttribute("src") === "assets/video/" + name + ".mp4") return;
    video.poster = "assets/images/" + name + ".jpg";
    video.src = "assets/video/" + name + ".mp4";
  });
}
setFilmLanguage();
document.addEventListener("languagechange", setFilmLanguage);

document.querySelectorAll(".study").forEach(study => {
  study.addEventListener("toggle", () => {
    if (!study.open) study.querySelector("video").pause();
  });
});

function revealStudy() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches(".study")) {
    target.open = true;
    target.scrollIntoView();
  }
}
window.addEventListener("hashchange", revealStudy);
revealStudy();
