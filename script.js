const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const msg = document.getElementById("msg");

let count = 0;

const texts = [
  "Are you sure? 🥺",
  "Soch le ek baar 😭",
  "Dil toot raha hai 💔",
  "Pleaseeeee 🧸",
  "Bas YES hi bacha hai 😈"
];

// NO button bhagega
noBtn.addEventListener("click", moveNo);
noBtn.addEventListener("mouseover", moveNo);

function moveNo() {
  count++;
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  msg.innerText = texts[Math.min(count, texts.length - 1)];
}

// YES celebration
yesBtn.addEventListener("click", () => {
  document.querySelector(".card").innerHTML = `
    <div class="emoji">🎉💖🎆</div>
    <h1>YAYYYYY!!!</h1>
    <p class="sub">You just made me the happiest 🥰</p>
    <p class="sub">Happy Valentine's 💍❤️</p>
  `;
  startConfetti();
});

// CONFETTI LOGIC
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

function startConfetti() {
  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10,
      color: `hsl(${Math.random() * 360},100%,60%)`
    });
  }
  animate();
}

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  pieces.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.y += p.d;
    if (p.y > canvas.height) p.y = 0;
  });
  requestAnimationFrame(animate);
}
