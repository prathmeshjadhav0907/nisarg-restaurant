/* =====================================================
   NISARG RESTAURANT
   MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   1. ELEMENT SELECTION
===================================================== */


const header = document.getElementById("header");

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

const backToTop = document.getElementById("back-to-top");



/* =====================================================
   2. MOBILE NAVIGATION
===================================================== */


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

        });

    });

}



/* =====================================================
   3. NAVBAR SCROLL EFFECT
===================================================== */


function handleNavbarScroll() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener("scroll", handleNavbarScroll);

handleNavbarScroll();



/* =====================================================
   4. ACTIVE NAVIGATION
===================================================== */


const pageSections = document.querySelectorAll("main section[id]");


function updateActiveNavigation() {

    let currentSection = "home";

    pageSections.forEach(section => {

        const sectionTop = section.offsetTop - 160;

        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection = section.id;

        }

    });


    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );

    });

}


window.addEventListener("scroll", updateActiveNavigation);



/* =====================================================
   5. SCROLL REVEAL ANIMATION
===================================================== */


const revealElements = document.querySelectorAll(

    ".section-heading, .about-content, .about-image, " +
    ".category-card, .popular-card, .menu-card, " +
    ".offer-content, .offer-image, .service-card, " +
    ".gallery-image, .testimonial-card, " +
    ".reservation-content, .reservation-form, " +
    ".contact-item, .map-container"

);


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}



/* =====================================================
   6. BACK TO TOP BUTTON
===================================================== */


window.addEventListener("scroll", () => {

    if (!backToTop) return;

    if (window.scrollY > 450) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}



/* =====================================================
   7. GALLERY LIGHTBOX
===================================================== */


const galleryImages = document.querySelectorAll(".gallery-image");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-image");

const closeLightbox = document.getElementById("close-lightbox");


galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightboxImage.src = image.src;

        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");

        document.body.classList.add("lightbox-open");

    });

});


function closeImageViewer() {

    lightbox.classList.remove("active");

    document.body.classList.remove("lightbox-open");

}


if (closeLightbox) {

    closeLightbox.addEventListener("click", closeImageViewer);

}


if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            closeImageViewer();

        }

    });

}


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeImageViewer();

    }

});



/* =====================================================
   8. TESTIMONIAL SLIDER
===================================================== */


const reviews = [

    {
        name: "Aarav Sharma",
        role: "Food Enthusiast",
        text: "Delicious vegetarian food with a wonderful combination of traditional Indian flavours."
    },

    {
        name: "Sneha Patil",
        role: "Customer",
        text: "A lovely place to enjoy tasty vegetarian dishes with family and friends."
    },

    {
        name: "Rahul Deshmukh",
        role: "Food Lover",
        text: "The menu offers a good variety of Indian food at affordable prices."
    }

];


let currentReview = 0;


function displayReview() {

    const reviewText = document.getElementById("review-text");

    const reviewName = document.getElementById("review-name");

    const reviewRole = document.getElementById("review-role");


    if (!reviewText || !reviewName || !reviewRole) return;


    reviewText.textContent = `"${reviews[currentReview].text}"`;

    reviewName.textContent = reviews[currentReview].name;

    reviewRole.textContent = reviews[currentReview].role;

}


function nextReview() {

    currentReview = (currentReview + 1) % reviews.length;

    displayReview();

}


function previousReview() {

    currentReview = (currentReview - 1 + reviews.length) % reviews.length;

    displayReview();

}


document.getElementById("next-review")?.addEventListener(
    "click",
    nextReview
);


document.getElementById("previous-review")?.addEventListener(
    "click",
    previousReview
);



/* =====================================================
   9. RESERVATION FORM
===================================================== */


const reservationForm = document.getElementById("reservation-form");

const reservationDate = document.getElementById("reserve-date");


if (reservationDate) {

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    reservationDate.min = localDate;

}


if (reservationForm) {

    reservationForm.addEventListener("submit", event => {

        event.preventDefault();


        if (!reservationForm.checkValidity()) {

            reservationForm.reportValidity();

            return;

        }


        alert(

            "Your reservation enquiry details are valid! " +
            "Please contact Nisarg Restaurant directly to confirm availability. " +
            "This demo website does not create actual bookings."

        );


        reservationForm.reset();

    });

}



/* =====================================================
   10. COPYRIGHT YEAR
===================================================== */


const copyrightYear = document.getElementById("copyright-year");


if (copyrightYear) {

    copyrightYear.textContent = new Date().getFullYear();

}



/* =====================================================
   11. CONTACT / NAVIGATION SUPPORT
===================================================== */


document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (targetId === "#") {

            event.preventDefault();

            return;

        }


        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});



/* =====================================================
   12. FINAL CONSOLE MESSAGE
===================================================== */


console.log("Nisarg Restaurant website JavaScript loaded successfully.");

console.log("Menu items loaded:", restaurantMenu.length);
