const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(120, window.innerWidth / 8) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.2 + 0.2,
    speed: Math.random() * 0.012 + 0.004,
    phase: Math.random() * Math.PI * 2
  }));
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    const alpha = 0.25 + (Math.sin(time * star.speed + star.phase) + 1) * 0.22;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 248, 227, ${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
resizeCanvas();
drawStars();
window.addEventListener("resize", resizeCanvas);
document.getElementById("openLetter").addEventListener("click", () => {
  const musicPlayer = document.getElementById("musicPlayer");
  if (!musicPlayer.dataset.started) {
    musicPlayer.src =
      "https://www.youtube-nocookie.com/embed/X0Hlq7SYplU?autoplay=1&playsinline=1&rel=0";
    musicPlayer.dataset.started = "true";
    musicPlayer.hidden = false;
  }
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("wishButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.disabled = true;
  button.textContent = "Wish made";
  document.getElementById("wishMessage").textContent =
    "may your every wish come true";
  for (let i = 0; i < 12; i += 1) {
    const star = document.createElement("span");
    star.className = "shooting-star";
    star.style.left = `${Math.random() * 75 + 5}%`;
    star.style.top = `${Math.random() * 60 + 5}%`;
    star.style.animationDelay = `${Math.random() * 0.35}s`;
    document.body.appendChild(star);
    star.addEventListener("animationend", () => star.remove());
  }
});
