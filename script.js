// AUTO PLAY MUSIC FIX

window.addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  music.play();
}, { once:true });


// HEART ANIMATION

const heartsContainer = document.querySelector(".hearts");

function createHeart(){

  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = Math.random() * 20 + 20 + "px";

  heart.style.animationDuration =
      Math.random() * 3 + 4 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },7000);
}

setInterval(createHeart,300);


// SLIDER

const slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(index){

  slides.forEach(slide=>{
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");
}

setInterval(()=>{

  current++;

  if(current >= slides.length){
    current = 0;
  }

  showSlide(current);

},5000);