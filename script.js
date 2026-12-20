// ==============================
// 1. SECTION NAVIGATION
// ==============================

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll(".page-section");


function showSection(sectionId) {

    // Hide all sections

    sections.forEach(function(section) {

        section.classList.remove("active");

    });


    // Show selected section

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {

        selectedSection.classList.add("active");

    }


    // Update active navigation

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.dataset.section === sectionId) {

            link.classList.add("active");

        }

    });

}


// Sidebar navigation

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const sectionId = this.dataset.section;

        showSection(sectionId);

    });

});


// Home page buttons

document.querySelectorAll("[data-go]").forEach(function(button) {

    button.addEventListener("click", function() {

        showSection(this.dataset.go);

    });

});


// ==============================
// 2. TYPING ANIMATION
// ==============================

const typingElement = document.getElementById("typing");

const roles = [

    "B.Tech CSE Student",

    "Python Learner",

    "Web Developer",

    "Aspiring Software Engineer"

];

let roleIndex = 0;

let charIndex = 0;

let deleting = false;


function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];


    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }


    typingElement.textContent =
        currentRole.substring(0, charIndex);


    let speed = deleting ? 50 : 100;


    if (!deleting && charIndex === currentRole.length) {

        deleting = true;

        speed = 1200;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;

    }


    setTimeout(typeEffect, speed);

}


typeEffect();


// ==============================
// 3. KEYBOARD NAVIGATION
// ==============================

const sectionNames = [
    "home",
    "about",
    "education",
    "skills",
    "projects",
    "certificates",
    "resume",
    "contact"
];


document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {

        const currentIndex = sectionNames.findIndex(function(id) {

            return document.getElementById(id).classList.contains("active");

        });

        const nextIndex = (currentIndex + 1) % sectionNames.length;

        showSection(sectionNames[nextIndex]);

    }


    if (event.key === "ArrowLeft") {

        const currentIndex = sectionNames.findIndex(function(id) {

            return document.getElementById(id).classList.contains("active");

        });

        const previousIndex =
            (currentIndex - 1 + sectionNames.length) % sectionNames.length;

        showSection(sectionNames[previousIndex]);

    }

});