

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", function () {

    let searchValue = this.value.toLowerCase();

    productCards.forEach((card) => {

        let productName = card.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});



let cartCount = 0;

const cartButtons = document.querySelectorAll(".cart-btn");
const cartCounter = document.getElementById("cart-count");

cartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        cartCount++;

        cartCounter.textContent = cartCount;

        button.innerHTML = "✓ Added";

        button.style.background = "#28a745";

        setTimeout(() => {

            button.innerHTML = "Add to Cart";

            button.style.background = "";

        }, 1500);

    });

});



const newsletterForm = document.querySelector(".newsletter form");

newsletterForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = newsletterForm.querySelector("input").value;

    if (email === "") {

        alert("Please enter your email.");

        return;

    }

    alert("Thank you for subscribing!");

    newsletterForm.reset();

});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});



const hero = document.querySelector(".hero");

const heroImages = [

    "images/banner.jpg",

    "images/banner2.jpg",

    "images/banner3.jpg"

];

let currentSlide = 0;

function changeBanner() {

    currentSlide++;

    if (currentSlide >= heroImages.length) {

        currentSlide = 0;

    }

    hero.style.backgroundImage = `url('${heroImages[currentSlide]}')`;

}

setInterval(changeBanner, 4000);



window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 20) {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow = "0 3px 10px rgba(0,0,0,.08)";

    }

});



const revealElements = document.querySelectorAll(
    ".category-card, .product-card, .feature"
);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach((element) => {

    element.style.opacity = "0";

    element.style.transform = "translateY(40px)";

    element.style.transition = "all 0.6s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();