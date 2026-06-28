// ======================
// FAQ ACCORDION
// ======================

const faqButtons = document.querySelectorAll(".q");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;

        // Close other FAQs
        document.querySelectorAll(".a").forEach(item => {

            if(item !== answer){
                item.style.display = "none";
            }

        });

        // Toggle current FAQ
        if(answer.style.display === "block"){

            answer.style.display = "none";

        }else{

            answer.style.display = "block";

        }

    });

});

// ======================
// NAVBAR SCROLL EFFECT
// ======================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "#000";
        navbar.style.transition = "0.4s";

    }else{

        navbar.style.background =
        "linear-gradient(to bottom,#000,transparent)";

    }

});

// ======================
// ACTIVE MENU
// ======================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(item=>item.classList.remove("active"));

        link.classList.add("active");

    });

});

// ======================
// MOVIE CARD HOVER
// ======================

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-8px) scale(1.05)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});

// ======================
// HERO BUTTON
// ======================

const heroButton=document.querySelector(".signup button");

heroButton.addEventListener("click",(e)=>{

    e.preventDefault();

    alert("🎬 Welcome to Netflix Clone!");

});