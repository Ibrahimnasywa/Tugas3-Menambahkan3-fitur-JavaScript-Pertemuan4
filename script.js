// ==========================
// DARK MODE TOGGLE
// ==========================

const toggle = document.getElementById("darkToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggle.textContent = "☀️";
} 
else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  document.body.classList.add("dark");
  toggle.textContent = "☀️";
}

toggle.addEventListener("click", function () {

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    toggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }

});


// ==========================
// SMOOTH SCROLL NAVIGATION
// ==========================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link){

  link.addEventListener("click", function(e){

    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    target.scrollIntoView({
      behavior: "smooth"
    });

  });

});


// ==========================
// NAVBAR CHANGE ON SCROLL
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function(){

  if(window.scrollY > 50){
    navbar.style.background = "#0f172a";
    navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
  }else{
    navbar.style.background = "rgba(26,26,46,0.95)";
    navbar.style.boxShadow = "none";
  }

});


// ==========================
// SKILL CARD ANIMATION
// ==========================

const skillCards = document.querySelectorAll(".skill-card");

window.addEventListener("scroll", function(){

  skillCards.forEach(function(card){

    const cardTop = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(cardTop < windowHeight - 100){
      card.classList.add("show");
    }

  });

});


// ==========================
// COUNTER ANIMATION
// ==========================

const counters = document.querySelectorAll(".counter");

counters.forEach(function(counter){

  counter.innerText = "0";

  const updateCounter = function(){

    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }

  };

  updateCounter();

});

// ==========================
// SKILL NUMBER ANIMATION
// ==========================

const skillNumbers = document.querySelectorAll(".skill-number");

skillNumbers.forEach(function(number){

  const target = +number.getAttribute("data-target");

  let count = 0;

  const updateNumber = function(){

    const increment = target / 100;

    if(count < target){
      count += increment;
      number.innerText = Math.floor(count) + "%";
      setTimeout(updateNumber, 20);
    } else {
      number.innerText = target + "%";
    }

  };

  updateNumber();

});