/*=============== MOBILE MENU TOGGLE ===============*/
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");
const navLinks = document.querySelectorAll(".nav__link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

if (navClose && navMenu) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu?.classList.remove("show-menu");
  });
});

/*=============== HEADER BORDER & SCROLL-UP BUTTON ===============*/
const header = document.getElementById("header");
const scrollUpBtn = document.getElementById("scroll-up");
const sections = document.querySelectorAll("section[id]");

function handleScroll() {
  const scrollY = window.scrollY;

  if (header) {
    header.classList.toggle("scroll-header", scrollY >= 40);
  }

  if (scrollUpBtn) {
    scrollUpBtn.classList.toggle("show-scroll", scrollY >= 350);
  }

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 90;
    const sectionId = current.getAttribute("id");
    const matchingLink = document.querySelector(`.nav__menu a[href="#${sectionId}"]`);

    if (!matchingLink) return;

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      matchingLink.classList.add("active-link");
    } else {
      matchingLink.classList.remove("active-link");
    }
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

/*=============== TYPED.JS ROLE ANIMATION ===============*/
if (typeof Typed !== "undefined" && document.getElementById("typed-role")) {
  new Typed("#typed-role", {
    strings: [
      "Academic Head",
      "Academic Advisor",
      "Video presenter",
      "MERN STACK MENTOR",
    ],
    typeSpeed: 65,
    backSpeed: 40,
    backDelay: 1400,
    loop: true,
  });
}

/*=============== SWIPER PROJECTS CAROUSEL ===============*/
if (typeof Swiper !== "undefined" && document.querySelector(".projects__swiper")) {
  new Swiper(".projects__swiper", {
    spaceBetween: 20,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      640: { slidesPerView: 1.2 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });
}

/*=============== SCROLLREVEAL ANIMATIONS ===============*/
if (typeof ScrollReveal !== "undefined") {
  const sr = ScrollReveal({
    origin: "top",
    distance: "28px",
    duration: 750,
    delay: 120,
    reset: false,
  });

  sr.reveal(".hero__data, .about__content, .contact__info");
  sr.reveal(".hero__visual, .about__media, .contact__form", {
    origin: "bottom",
    delay: 200,
  });
  sr.reveal(".skills__card, .project__card", { interval: 100 });
}

/*=============== CONTACT FORM & COPYRIGHT YEAR ===============*/
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    /* Replace this block with emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', '#contact-form', 'YOUR_PUBLIC_KEY') */
    formStatus.textContent = "Message ready — connect your EmailJS keys in main.js to send live emails.";
    contactForm.reset();
  });
}