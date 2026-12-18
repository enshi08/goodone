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
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("wishButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.disabled = true;
  button.textContent = "Wish made";
  document.getElementById("wishMessage").textContent =
    "May every beautiful thing find its way to you.";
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
‎chuha-website/styles.css‎
+393
Lines changed: 393 additions & 0 deletions
Diff line number	Diff line change
:root {
  --ink: #17112a;
  --cream: #fffaf2;
  --rose: #df9bb1;
  --lilac: #a99bc6;
  --gold: #e8c98b;
}
* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  color: var(--cream);
  background: var(--ink);
  font-family: "Manrope", sans-serif;
  overflow-x: hidden;
}
#stars {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  opacity: 0.75;
}
main {
  position: relative;
  z-index: 1;
}
.hero,
.letter-section,
.reasons,
.finale {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
}
.hero {
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 43%, rgba(223, 155, 177, 0.13), transparent 24rem),
    linear-gradient(145deg, #17112a 0%, #241a3a 58%, #151324 100%);
}
.eyebrow {
  margin: 0 0 1.25rem;
  color: var(--gold);
  font-size: 0.72rem;
  letter-spacing: 0.38em;
  text-transform: uppercase;
}
h1,
h2,
h3,
.signature,
.dear {
  font-family: "Cormorant Garamond", Georgia, serif;
}
h1 {
  margin: 0;
  font-size: clamp(5.5rem, 16vw, 12rem);
  font-weight: 400;
  line-height: 0.78;
  letter-spacing: -0.07em;
  background: linear-gradient(135deg, #fffaf2 20%, #f0d1dd 60%, #c9afd6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero-copy {
  margin: 2.5rem 1.5rem 2.25rem;
  color: rgba(255, 250, 242, 0.72);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  line-height: 1.65;
}
.open-letter,
.wish-button {
  appearance: none;
  border: 1px solid rgba(232, 201, 139, 0.55);
  border-radius: 999px;
  color: var(--cream);
  background: rgba(255, 255, 255, 0.03);
  cursor: pointer;
  font: 500 0.72rem "Manrope", sans-serif;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: 0.35s ease;
}
.open-letter {
  width: 11.5rem;
  height: 3.5rem;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
}
.open-letter:hover,
.wish-button:hover {
  border-color: var(--gold);
  background: rgba(232, 201, 139, 0.1);
  transform: translateY(-3px);
}
.arrow {
  color: var(--gold);
  font-size: 1rem;
  animation: bob 1.8s ease-in-out infinite;
}
.orbit {
  position: absolute;
  width: 31rem;
  height: 31rem;
  border: 1px solid rgba(232, 201, 139, 0.08);
  border-radius: 50%;
}
.orbit-one {
  transform: rotate(25deg) scaleY(0.42);
}
.orbit-two {
  width: 38rem;
  height: 38rem;
  transform: rotate(-35deg) scaleY(0.55);
}
.letter-section {
  padding: 8rem 1.5rem;
  background:
    radial-gradient(circle at 50% 50%, rgba(223, 155, 177, 0.12), transparent 30rem),
    #eee6d9;
  color: #33283d;
}
.paper {
  width: min(42rem, 90vw);
  min-height: 32rem;
  padding: clamp(2.5rem, 7vw, 5.5rem);
  background: rgba(255, 252, 245, 0.94);
  box-shadow: 0 2.5rem 6rem rgba(41, 29, 54, 0.16);
  text-align: left;
  transform: rotate(-1deg);
  position: relative;
}
.paper::before {
  content: "";
  position: absolute;
  inset: 1.1rem;
  border: 1px solid rgba(169, 155, 198, 0.25);
  pointer-events: none;
}
.date {
  margin: 0 0 3rem;
  color: #9a7d91;
  font-size: 0.66rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
}
.dear {
  margin: 0 0 1.5rem;
  font-size: clamp(2rem, 5vw, 3rem);
  color: #7a5b76;
}
.letter-text {
  color: #514657;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(1.15rem, 2.5vw, 1.35rem);
  line-height: 1.72;
}
.signature {
  margin: 2.5rem 0 0;
  color: #a36e86;
  font-size: 1.45rem;
  font-style: italic;
  text-align: right;
}
.reasons {
  min-height: 92vh;
  padding: 7rem 8vw;
  background: linear-gradient(160deg, #17112a, #211735);
}
.reasons h2,
.finale h2 {
  margin: 0;
  font-size: clamp(3rem, 7vw, 6rem);
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: -0.04em;
}
.reason-grid {
  width: min(68rem, 100%);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.reason-grid article {
  min-height: 16rem;
  padding: 2.5rem;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  text-align: left;
}
.reason-grid article:last-child {
  border-right: 0;
}
.number {
  color: var(--gold);
  font-size: 0.68rem;
  letter-spacing: 0.2em;
}
.reason-grid h3 {
  margin: 3rem 0 1rem;
  font-size: 2.2rem;
  font-weight: 400;
}
.reason-grid p {
  max-width: 16rem;
  margin: 0;
  color: rgba(255, 250, 242, 0.62);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.05rem;
  line-height: 1.6;
}
.finale {
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 40%, rgba(223, 155, 177, 0.12), transparent 28rem),
    #11101d;
}
.finale h2 {
  position: relative;
  z-index: 2;
  font-style: italic;
}
.moon {
  width: 19rem;
  height: 19rem;
  margin-bottom: -1.5rem;
  border-radius: 50%;
  background: linear-gradient(145deg, #e6d5dc, #9c91b2);
  box-shadow: 0 0 7rem rgba(223, 155, 177, 0.22);
  position: relative;
  opacity: 0.9;
}
.moon span {
  position: absolute;
  width: 16rem;
  height: 16rem;
  left: 6rem;
  top: -2.5rem;
  border-radius: 50%;
  background: #11101d;
}
.wish-button {
  z-index: 3;
  margin-top: 3rem;
  padding: 1rem 2rem;
}
.wish-message {
  height: 2rem;
  margin: 1.5rem 1rem 0;
  color: var(--rose);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.2rem;
  font-style: italic;
}
.shooting-star {
  position: fixed;
  z-index: 5;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 14px 4px #e6b8c8;
  pointer-events: none;
  animation: shoot 1.2s ease-out forwards;
}
@keyframes bob {
  50% { transform: translateY(4px); }
}
@keyframes shoot {
  to {
    transform: translate(18rem, 12rem) scale(0);
    opacity: 0;
  }
}
@media (max-width: 700px) {
  .hero-copy br {
    display: none;
  }
  .orbit {
    width: 22rem;
    height: 22rem;
  }
  .orbit-two {
    width: 28rem;
    height: 28rem;
  }
  .letter-section {
    padding: 5rem 1rem;
  }
  .paper {
    min-height: 29rem;
  }
  .reason-grid {
    grid-template-columns: 1fr;
  }
  .reason-grid article {
    min-height: 13rem;
    border-right: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  }
  .reason-grid article:last-child {
    border-bottom: 0;
  }
  .reason-grid h3 {
    margin-top: 1.5rem;
  }
  .moon {
    width: 14rem;
    height: 14rem;
  }
  .moon span {
    width: 12rem;
    height: 12rem;
  }
}
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  .arrow,
  .shooting-star {
    animation: none;
  }
}
