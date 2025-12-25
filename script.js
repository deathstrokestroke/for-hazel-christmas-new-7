const slides = document.querySelectorAll(".slide");
let index = 0;

// SLIDE AUTO CHANGE
setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 7000);

// MUSIC START
const bgMusic = document.getElementById("bgMusic");
document.body.addEventListener("click", () => {
  bgMusic.play();
}, { once: true });

// CARD FLIP
const card = document.getElementById("card");
const btn = document.getElementById("openCard");

btn.addEventListener("click", (e) => {
  e.stopPropagation();
  card.style.transform = "rotateY(180deg)";
});
