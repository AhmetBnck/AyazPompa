/*=====================================================
AYAZ POMPA
SCRIPT.JS
PART 1
=====================================================*/



/*======================================
SELECTORS
======================================*/

const header = document.querySelector("header");

const menuToggle = document.querySelector(".mobile-menu-btn");

const nav = document.querySelector(".nav-menu");

const scrollTopBtn = document.querySelector(".scroll-top");

const progressBar = document.querySelector(".scroll-progress");



/*======================================
STICKY HEADER
======================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});



/*======================================
MOBILE MENU
======================================*/

if(menuToggle){

menuToggle.addEventListener("click",()=>{

    nav.classList.toggle("active");

    menuToggle.classList.toggle("active");

});

}



/*======================================
MENU CLOSE
======================================*/

document.querySelectorAll("nav a").forEach(link=>{

link.addEventListener("click",()=>{

    nav.classList.remove("active");

    menuToggle.classList.remove("active");

});

});



/*======================================
SCROLL TOP BUTTON
======================================*/

window.addEventListener("scroll",()=>{

if(!scrollTopBtn) return;

if(window.scrollY>300){

scrollTopBtn.classList.add("show");

}

else{

scrollTopBtn.classList.remove("show");

}

});



if(scrollTopBtn){

scrollTopBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}



/*======================================
SCROLL PROGRESS BAR
======================================*/

window.addEventListener("scroll",()=>{

if(!progressBar) return;

let scroll=

document.documentElement.scrollTop;

let height=

document.documentElement.scrollHeight-

document.documentElement.clientHeight;

let percent=(scroll/height)*100;

progressBar.style.width=

percent+"%";

});



/*======================================
SMOOTH ANCHOR
======================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

let target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});



/*======================================
ACTIVE MENU
======================================*/

const currentPage=

window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link=>{

const href=link.getAttribute("href");

if(href===currentPage){

link.classList.add("active");

}

});



/*======================================
CURRENT YEAR
======================================*/

const year=document.querySelector(".year");

if(year){

year.textContent=

new Date().getFullYear();

}

/*=====================================================
PART 2
ANIMATIONS
=====================================================*/



/*======================================
COUNTER ANIMATION
======================================*/

const counters = document.querySelectorAll("[data-counter]");

const counterObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=+counter.dataset.counter;

let count=0;

const speed=Math.max(20,target/120);

const update=()=>{

count+=speed;

if(count<target){

counter.textContent=Math.floor(count);

requestAnimationFrame(update);

}else{

counter.textContent=target;

}

};

update();

counterObserver.unobserve(counter);

}

});

},{

threshold:.5

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});



/*======================================
SCROLL REVEAL
======================================*/

const revealItems=document.querySelectorAll(

".service-card,.feature-box,.blog-card,.reference-card,.contact-box,.testimonial-card,.process-card,.why-item,.mission-card"

);

const revealObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

revealObserver.unobserve(entry.target);

}

});

},{

threshold:.15

});

revealItems.forEach(item=>{

revealObserver.observe(item);

});



/*======================================
FAQ ACCORDION
======================================*/

document.querySelectorAll("details").forEach(detail=>{

detail.addEventListener("toggle",()=>{

if(detail.open){

document.querySelectorAll("details").forEach(other=>{

if(other!==detail){

other.removeAttribute("open");

}

});

}

});

});



/*======================================
FORM VALIDATION
======================================*/

document.querySelectorAll("form").forEach(form=>{

form.addEventListener("submit",(e)=>{

const required=form.querySelectorAll("[required]");

let valid=true;

required.forEach(input=>{

if(input.value.trim()===""){

valid=false;

input.style.borderColor="#ff4444";

}else{

input.style.borderColor="#ddd";

}

});

if(!valid){

e.preventDefault();

alert("Lütfen zorunlu alanları doldurunuz.");

}

});

});



/*======================================
LAZY IMAGE
======================================*/

const lazyImages=document.querySelectorAll("img[data-src]");

const lazyObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const img=entry.target;

img.src=img.dataset.src;

img.removeAttribute("data-src");

lazyObserver.unobserve(img);

}

});

});

lazyImages.forEach(img=>{

lazyObserver.observe(img);

});



/*======================================
HEADER SHADOW
======================================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>150){

header.style.boxShadow=

"0 15px 35px rgba(0,0,0,.18)";

}else{

header.style.boxShadow="none";

}

});

/*=====================================================
PART 3
EXTRA FEATURES
=====================================================*/



/*======================================
PAGE TRANSITION
======================================*/

document.querySelectorAll("a").forEach(link=>{

const href=link.getAttribute("href");

if(!href) return;

if(

href.startsWith("#") ||

href.startsWith("mailto:") ||

href.startsWith("tel:") ||

href.startsWith("javascript")

){

return;

}

link.addEventListener("click",()=>{

document.body.classList.add("page-leave");

});

});



/*======================================
AUTO CLOSE MOBILE MENU
======================================*/

window.addEventListener("resize",()=>{

if(window.innerWidth>991){

nav.classList.remove("active");

menuToggle.classList.remove("active");

}

});

const dropdown = document.querySelector(".dropdown");
const dropdownBtn = document.querySelector(".dropdown-btn");

if (dropdownBtn) {

    dropdownBtn.addEventListener("click", function (e) {

        e.stopPropagation();

        dropdown.classList.toggle("active");

    });

    document.addEventListener("click", function () {

        dropdown.classList.remove("active");

    });

}

const slides = document.querySelectorAll(".slide");

let current = 0;

if (slides.length > 1) {

    setInterval(() => {

        slides[current].classList.remove("active");

        current = (current + 1) % slides.length;

        slides[current].classList.add("active");

    }, 6000);

}

/* =====================================================
   HERO SLIDER
===================================================== */

const heroTrack = document.querySelector(".hero-slides");
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");
const heroNext = document.querySelector(".hero-next");
const heroPrev = document.querySelector(".hero-prev");

let currentSlide = 0;
let slideTimer;


/* =====================================================
   SLIDE GÖSTER
===================================================== */

function showSlide(index) {

    if (!heroSlides.length) return;

    /* Döngü */

    if (index >= heroSlides.length) {
        index = 0;
    }

    if (index < 0) {
        index = heroSlides.length - 1;
    }


    /* Track'i sola hareket ettir */

    heroTrack.style.transform =
        `translateX(-${index * 100}%)`;


    /* Noktaları güncelle */

    heroDots.forEach(dot => {
        dot.classList.remove("active");
    });

    if (heroDots[index]) {
        heroDots[index].classList.add("active");
    }


    /* Güncel slide */

    currentSlide = index;
}


/* =====================================================
   SONRAKİ
===================================================== */

function nextSlide() {

    showSlide(currentSlide + 1);

    restartSlider();

}


/* =====================================================
   ÖNCEKİ
===================================================== */

function prevSlide() {

    showSlide(currentSlide - 1);

    restartSlider();

}


/* =====================================================
   OTOMATİK
===================================================== */

function startSlider() {

    slideTimer = setInterval(() => {

        showSlide(currentSlide + 1);

    }, 6000);

}


/* =====================================================
   TIMER YENİLE
===================================================== */

function restartSlider() {

    clearInterval(slideTimer);

    startSlider();

}


/* =====================================================
   SAĞ OK
===================================================== */

if (heroNext) {

    heroNext.addEventListener("click", () => {

        nextSlide();

    });

}


/* =====================================================
   SOL OK
===================================================== */

if (heroPrev) {

    heroPrev.addEventListener("click", () => {

        prevSlide();

    });

}


/* =====================================================
   NOKTALAR
===================================================== */

heroDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);

        restartSlider();

    });

});


/* =====================================================
   BAŞLAT
===================================================== */

if (heroTrack && heroSlides.length) {

    showSlide(0);

    startSlider();

}