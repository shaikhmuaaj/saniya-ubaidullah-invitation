/*
  PERSONALISE YOUR INVITATION:
  Edit the values in the CONFIG object below. Keep dates in YYYY-MM-DDTHH:MM:SS format.
  Example: "2027-02-14T19:00:00+05:30"
*/
const CONFIG = {
  brideName: "Saniya",
  groomName: "Ubaidullah",
  brideFamily: "D/o. Mr. Abubakr & Mrs. Salma Shaikh",
  brideUncle: "Mr. Ayub Shaikh — beloved uncle of Saniya",
  groomFamily: "S/o. Mr. Mohammad Zubair & Mrs. Mahejabeen Bawa",
  weddingDate: "2026-12-29T18:30:00+05:30",
  weddingDateLabel: "Tuesday, 29th December 2026",
  nikahTime: "After Namaz-E-Magrib",
  nikahVenue: "Karandemala Kabrastan Masjid, Kolhapur",
  walimaDate: "Tuesday, 29th December 2026",
  walimaTime: "Dua & Dinner at 7:30 PM onwards",
  walimaVenue: "Sky Royal Lawns & Dome, Nigadewadi, Gandhinagar, Kolhapur — 416119",
  venueName: "Sky Royal Lawns & Dome",
  venueAddress:
    "Nigadewadi, Gandhinagar, Kolhapur — 416119",
  mapQuery: "Sky Royal Lawns & Dome Nigadewadi Gandhinagar Kolhapur 416119",
  whatsappNumber: "91XXXXXXXXXX",
  rsvpMessage: "Assalamu alaikum! I would like to respond to your wedding invitation."
};

const $ = (selector) => document.querySelector(selector);
const setAll = (selector, value) => document.querySelectorAll(selector).forEach(el => el.textContent = value);

setAll("[data-bride]", CONFIG.brideName);
setAll("[data-groom]", CONFIG.groomName);
setAll("[data-bride-family]", CONFIG.brideFamily);
setAll("[data-groom-family]", CONFIG.groomFamily);
setAll("[data-bride-uncle]", CONFIG.brideUncle);
setAll("[data-date-label]", CONFIG.weddingDateLabel);
setAll("[data-event-date]", CONFIG.weddingDateLabel);
setAll("[data-event-time]", CONFIG.nikahTime);
setAll("[data-event-place]", CONFIG.nikahVenue);
setAll("[data-walima-date]", CONFIG.walimaDate);
setAll("[data-walima-time]", CONFIG.walimaTime);
setAll("[data-walima-place]", CONFIG.walimaVenue);
setAll("[data-venue]", CONFIG.venueName);
setAll("[data-address]", CONFIG.venueAddress);

$("#mapLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapQuery)}`;
// $("#rsvpLink").href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.rsvpMessage)}`;

function updateCountdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
  const now = Date.now();
  const distance = target - now;
  if (Number.isNaN(target)) {
    $("#countdownNote").textContent = "Please set a valid wedding date in script.js.";
    return;
  }
  if (distance <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $("#" + id).textContent = "00");
    $("#countdownNote").textContent = "Today is the beautiful day. Alhamdulillah!";
    return;
  }
  const units = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
  Object.entries(units).forEach(([id, value]) => $("#" + id).textContent = String(value).padStart(2, "0"));
}
updateCountdown();
setInterval(updateCountdown, 1000);

$("#openInvite").addEventListener("click", () => $("#invitation").scrollIntoView({ behavior: "smooth" }));

const audio = $("#backgroundMusic");
const musicToggle = $("#musicToggle");
const musicLabel = $("#musicLabel");
let musicUnlocked = false;

function setMusicUi(playing) {
  musicLabel.textContent = playing ? "Pause music" : "Play music";
  musicToggle.setAttribute(
    "aria-label",
    playing ? "Pause background music" : "Play background music"
  );
  musicToggle.classList.toggle("is-playing", playing);
}

async function startMusic() {
  if (musicUnlocked && !audio.paused) return true;
  try {
    audio.volume = 0.85;
    await audio.play();
    musicUnlocked = true;
    setMusicUi(true);
    return true;
  } catch {
    setMusicUi(false);
    return false;
  }
}

musicToggle.addEventListener("click", async () => {
  try {
    if (audio.paused) {
      await startMusic();
    } else {
      audio.pause();
      setMusicUi(false);
    }
  } catch {
    musicLabel.textContent = "Add music file";
    alert("Add your audio file as assets/music.mp3, then try again.");
  }
});
audio.addEventListener("ended", () => setMusicUi(false));

const INTRO_MS = 4200;
const intro = document.getElementById("curtainIntro");
const flowerLayer = document.getElementById("flowerLayer");

const FLOWER_GLYPHS = ["✿", "❀", "❁", "✾", "🌸"];
function spawnFlower() {
  if (!flowerLayer) return;
  const el = document.createElement("span");
  const fromLeft = Math.random() < 0.5;
  el.className = `petal ${fromLeft ? "petal-left" : "petal-right"}`;
  el.textContent = FLOWER_GLYPHS[Math.floor(Math.random() * FLOWER_GLYPHS.length)];
  el.style.setProperty("--drift", `${8 + Math.random() * 22}vw`);
  el.style.setProperty("--spin", `${(Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360)}deg`);
  el.style.setProperty("--dur", `${9 + Math.random() * 8}s`);
  el.style.top = `${Math.random() * 100}%`;
  el.style.fontSize = `${14 + Math.random() * 18}px`;
  el.style.opacity = String(0.35 + Math.random() * 0.45);
  flowerLayer.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

function bootFlowers() {
  if (!flowerLayer) return;
  for (let i = 0; i < 12; i++) setTimeout(spawnFlower, i * 280);
  setInterval(spawnFlower, 1100);
}

function bootScrollReveals() {
  const targets = document.querySelectorAll(
    ".section, .hero-frame, .event-card, .person-card, .venue-card, footer"
  );
  targets.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  targets.forEach((el) => io.observe(el));
}

let introDismissTimer;

function dismissIntro() {
  if (!intro || intro.classList.contains("hide")) return;
  clearTimeout(introDismissTimer);
  intro.classList.add("hide");
  document.body.classList.remove("intro-active");
  startMusic();
  setTimeout(() => intro.remove(), 1000);
}

function bootParallax() {
  const one = document.querySelector(".ambient-one");
  const two = document.querySelector(".ambient-two");
  if (!one || !two) return;
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        one.style.transform = `translateY(${y * 0.08}px)`;
        two.style.transform = `translateY(${y * -0.06}px)`;
        ticking = false;
      });
    },
    { passive: true }
  );
}

window.addEventListener("load", () => {
  document.body.classList.add("intro-active");
  bootFlowers();
  bootScrollReveals();
  bootParallax();
  startMusic();

  const unlockOnGesture = () => startMusic();
  window.addEventListener("pointerdown", unlockOnGesture, { once: true });
  window.addEventListener("keydown", unlockOnGesture, { once: true });

  if (intro) {
    intro.addEventListener("click", () => {
      startMusic();
      dismissIntro();
    });
    introDismissTimer = setTimeout(dismissIntro, INTRO_MS);
  }
});
