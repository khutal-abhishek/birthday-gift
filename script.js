/* 🔐 PASSWORD */
const password = "240902";
document.getElementById("unlockBtn").onclick = () => {
  const input = document.getElementById("passInput").value;
  if (input === password) {
    document.getElementById("lockScreen").style.display = "none";
  } else {
    alert("Wrong password ❌");
  }
};

/* ✨ Typing Animation */
const text = "Happy Birthday, Priyeee🎂❤️";
let i = 0;
const typing = document.getElementById("typing");

function typeEffect() {
  if (i < text.length) {
    typing.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}
typeEffect();

/* 📸 Slideshow */
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 2500);

/* ❤️ Floating Hearts */
const heartsContainer = document.getElementById("hearts");

setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "-10vh";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}, 300);

/* 🎵 Music */
const playBtn = document.getElementById("playBtn");
const bgMusic = document.getElementById("bgMusic");

playBtn.onclick = async () => {
  try {
    await bgMusic.play();
    playBtn.style.display = "none";
  } catch {
    alert("Tap again to play music 🎵");
  }
};

/* 🎆 Fireworks */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function firework(x, y) {
  for (let i = 0; i < 50; i++) {
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${Math.random() * 360},100%,50%)`;
    ctx.fill();
  }
}

setInterval(() => {
  firework(Math.random() * canvas.width, Math.random() * canvas.height / 2);
}, 800);

/* ⏳ Countdown with Seconds */
const birthday = new Date("2026-01-21 00:00:00").getTime();
const countdownEl = document.getElementById("countdown");

setInterval(() => {
  const now = Date.now();
  const diff = birthday - now;

  if (diff <= 0) {
    countdownEl.innerHTML = "🎉 It’s Your Birthday Priyee ❤️🎉";
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  countdownEl.innerHTML = `
    ⏳ ${d} Days ${h} Hours ${m} Minutes ${s} Seconds
  `;
}, 1000);
