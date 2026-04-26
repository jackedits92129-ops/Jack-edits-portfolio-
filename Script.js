/* ============================= */
/* FILE NAME: script.js */
/* ============================= */

/*
IMPORTANT:

Tumhe 3 alag files banani hongi:

1. index.html
2. style.css
3. script.js

Ek hi file mein sab paste mat karna.

HTML file ke andar already ye likha hai:

<link rel="stylesheet" href="style.css">
<script src="script.js"></script>

Isliye:
CSS → style.css mein
JavaScript → script.js mein

tabhi perfectly kaam karega.
*/


/* ============================= */
/* FAQ TOGGLE */
/* ============================= */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
        const answer = question.nextElementSibling;

        // close all other answers
        document.querySelectorAll(".faq-answer").forEach((item) => {
            if (item !== answer) {
                item.style.display = "none";
            }
        });

        // toggle current answer
        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});


/* ============================= */
/* NAVBAR SHADOW ON SCROLL */
/* ============================= */

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow =
            "0 10px 30px rgba(0, 198, 255, 0.08)";
    } else {
        navbar.style.boxShadow = "none";
    }
});


/* ============================= */
/* SMOOTH FADE-IN EFFECT */
/* ============================= */

const revealElements = document.querySelectorAll(
    ".glass-card, .portfolio-card, .price-card, .about-image, .about-content"
);

const revealOnScroll = () => {
    revealElements.forEach((el) => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
};

revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);