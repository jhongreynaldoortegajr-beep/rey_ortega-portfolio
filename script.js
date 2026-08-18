/* =====================================================
   REYNALDO ORTEGA PORTFOLIO
   VANILLA JAVASCRIPT
   ===================================================== */


/* ================= ELEMENTS ================= */

const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const typingText = document.getElementById("typingText");

const readMoreBtn = document.getElementById("readMoreBtn");
const moreAbout = document.getElementById("moreAbout");

const backToTop = document.getElementById("backToTop");

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription =
    document.getElementById("modalDescription");

const modalTech = document.getElementById("modalTech");
const modalLive = document.getElementById("modalLive");
const modalGithub = document.getElementById("modalGithub");

const contactForm =
    document.getElementById("contactForm");

const formSuccess =
    document.getElementById("formSuccess");

const currentYear =
    document.getElementById("currentYear");


/* ================= MOBILE MENU ================= */

function openMobileMenu() {

    navMenu.classList.add("open");

    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );

}

function closeMobileMenu() {

    navMenu.classList.remove("open");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

}

menuToggle.addEventListener("click", function () {

    const isOpen =
        navMenu.classList.contains("open");

    if (isOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }

});


/* Close after navigation */

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        closeMobileMenu();
    });

});


/* Close mobile menu when clicking outside */

document.addEventListener("click", function (event) {

    const clickedInsideMenu =
        navMenu.contains(event.target);

    const clickedButton =
        menuToggle.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedButton &&
        navMenu.classList.contains("open")
    ) {
        closeMobileMenu();
    }

});


/* ================= NAVBAR SCROLL ================= */

function updateHeader() {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
);

updateHeader();


/* ================= ACTIVE NAVIGATION ================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const sectionObserver =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const currentId =
                        entry.target.id;

                    navLinks.forEach(function (link) {

                        link.classList.remove(
                            "active"
                        );

                        if (
                            link.getAttribute("href") ===
                            `#${currentId}`
                        ) {
                            link.classList.add(
                                "active"
                            );
                        }

                    });

                }

            });

        },
        {
            threshold: 0.3,
            rootMargin: "-80px 0px -35% 0px"
        }
    );

sections.forEach(function (section) {
    sectionObserver.observe(section);
});


/* ================= THEME TOGGLE ================= */

function applyTheme(theme) {

    if (theme === "light") {

        document.body.classList.add(
            "light-mode"
        );

        themeIcon.textContent = "☾";

    } else {

        document.body.classList.remove(
            "light-mode"
        );

        themeIcon.textContent = "☀";

    }

}


/* Load saved theme */

const savedTheme =
    localStorage.getItem("portfolio-theme");

if (savedTheme) {

    applyTheme(savedTheme);

} else {

    applyTheme("dark");

}


/* Change theme */

themeToggle.addEventListener("click", function () {

    const isLight =
        document.body.classList.contains(
            "light-mode"
        );

    const newTheme =
        isLight ? "dark" : "light";

    applyTheme(newTheme);

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

});


/* ================= TYPING ANIMATION ================= */

const professions = [
    "Frontend Developer",
    "Web Designer",
    "UI/UX Enthusiast",
    "JavaScript Developer"
];

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeProfession() {

    const currentProfession =
        professions[professionIndex];

    if (!deleting) {

        characterIndex++;

        typingText.textContent =
            currentProfession.substring(
                0,
                characterIndex
            );

        if (
            characterIndex ===
            currentProfession.length
        ) {

            deleting = true;

            setTimeout(
                typeProfession,
                1600
            );

            return;
        }

    } else {

        characterIndex--;

        typingText.textContent =
            currentProfession.substring(
                0,
                characterIndex
            );

        if (characterIndex === 0) {

            deleting = false;

            professionIndex =
                (professionIndex + 1) %
                professions.length;

        }

    }

    setTimeout(
        typeProfession,
        deleting ? 50 : 100
    );
}

typeProfession();


/* ================= READ MORE ================= */

readMoreBtn.addEventListener("click", function () {

    const isVisible =
        moreAbout.classList.contains("show");

    if (isVisible) {

        moreAbout.classList.remove("show");

        readMoreBtn.textContent =
            "Read More +";

    } else {

        moreAbout.classList.add("show");

        readMoreBtn.textContent =
            "Read Less −";

    }

});


/* ================= SKILL ANIMATION ================= */

const skillBars =
    document.querySelectorAll(".skill-progress");

const skillObserver =
    new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const progress =
                        entry.target.dataset.progress;

                    entry.target.style.width =
                        `${progress}%`;

                    observer.unobserve(
                        entry.target
                    );
                }

            });

        },
        {
            threshold: 0.4
        }
    );

skillBars.forEach(function (bar) {

    skillObserver.observe(bar);

});


/* ================= PROJECT FILTER ================= */

const emptyState =
    document.getElementById("emptyState");

function checkEmptyState() {

    const visibleCards =
        Array.from(projectCards).filter(
            function (card) {
                return !card.classList.contains(
                    "hidden"
                );
            }
        );

    if (visibleCards.length === 0) {

        emptyState.classList.add("show");

    } else {

        emptyState.classList.remove("show");

    }

}

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        projectCards.forEach(function (card) {

            const category =
                card.dataset.category;

            if (
                filter === "all" ||
                category === filter
            ) {

                card.classList.remove(
                    "hidden"
                );

                card.style.animation =
                    "slideDown 0.4s ease";

            } else {

                card.classList.add("hidden");

            }

        });

        checkEmptyState();

    });

});


/* Reset Filter Button */

const resetFilterBtn =
    document.querySelector(
        ".reset-filter-btn"
    );

if (resetFilterBtn) {

    resetFilterBtn.addEventListener(
        "click",
        function () {

            const allBtn =
                Array.from(filterButtons).find(
                    function (btn) {
                        return (
                            btn.dataset.filter ===
                            "all"
                        );
                    }
                );

            if (allBtn) {

                allBtn.click();

            }

        }
    );

}


/* ================= PROJECT MODAL ================= */

function openProjectModal(card) {

    const title =
        card.dataset.title;

    const description =
        card.dataset.description;

    const image =
        card.dataset.image;

    const technologies =
        card.dataset.tech;

    modalTitle.textContent = title;

    modalDescription.textContent =
        description;

    modalImage.src = image;

    modalImage.alt =
        `${title} project preview`;

    modalTech.innerHTML = "";

    technologies
        .split(",")
        .forEach(function (technology) {

            const tag =
                document.createElement("span");

            tag.textContent =
                technology.trim();

            modalTech.appendChild(tag);

        });


    const liveLink =
        card.querySelector(
            ".project-links a:first-child"
        );

    const githubLink =
        card.querySelector(
            ".project-links a:last-child"
        );

    if (liveLink) {
        modalLive.href =
            liveLink.href;
    }

    if (githubLink) {
        modalGithub.href =
            githubLink.href;
    }


    projectModal.classList.add("show");

    projectModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";

    modalClose.focus();

}


projectCards.forEach(function (card) {

    const detailsButton =
        card.querySelector(".view-details");

    if (detailsButton) {

        detailsButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                openProjectModal(card);

            }
        );

    }

    card.addEventListener(
        "click",
        function (event) {

            if (
                event.target.closest(
                    "a"
                ) ||
                event.target.closest(
                    "button"
                )
            ) {
                return;
            }

            openProjectModal(card);

        }
    );

});


/* ================= CLOSE MODAL ================= */

function closeProjectModal() {

    projectModal.classList.remove("show");

    projectModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow = "";

}


modalClose.addEventListener(
    "click",
    closeProjectModal
);


/* Click outside modal */

projectModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target ===
            projectModal
        ) {
            closeProjectModal();
        }

    }
);


/* Escape closes modal */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            projectModal.classList.contains(
                "show"
            )
        ) {

            closeProjectModal();

        }

    }
);


/* ================= SCROLL ANIMATIONS ================= */

const revealElements =
    document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

const revealObserver =
    new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* ================= BACK TO TOP ================= */

function updateBackToTop() {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}

window.addEventListener(
    "scroll",
    updateBackToTop,
    { passive: true }
);

backToTop.addEventListener(
    "click",
    function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* ================= CONTACT FORM ================= */

const nameInput =
    document.getElementById("fullName");

const emailInput =
    document.getElementById("email");

const subjectInput =
    document.getElementById("subject");

const messageInput =
    document.getElementById("message");


function setError(
    input,
    errorElement,
    message
) {

    input.classList.add("invalid");

    errorElement.textContent =
        message;

}


function clearError(
    input,
    errorElement
) {

    input.classList.remove(
        "invalid"
    );

    errorElement.textContent = "";

}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        let isValid = true;


        /* Name */

        if (
            nameInput.value.trim() === ""
        ) {

            setError(
                nameInput,
                document.getElementById(
                    "nameError"
                ),
                "Please enter your name."
            );

            isValid = false;

        } else {

            clearError(
                nameInput,
                document.getElementById(
                    "nameError"
                )
            );

        }


        /* Email */

        if (
            !isValidEmail(
                emailInput.value.trim()
            )
        ) {

            setError(
                emailInput,
                document.getElementById(
                    "emailError"
                ),
                "Please enter a valid email."
            );

            isValid = false;

        } else {

            clearError(
                emailInput,
                document.getElementById(
                    "emailError"
                )
            );

        }


        /* Subject */

        if (
            subjectInput.value.trim() === ""
        ) {

            setError(
                subjectInput,
                document.getElementById(
                    "subjectError"
                ),
                "Please enter a subject."
            );

            isValid = false;

        } else {

            clearError(
                subjectInput,
                document.getElementById(
                    "subjectError"
                )
            );

        }


        /* Message */

        if (
            messageInput.value.trim().length <
            10
        ) {

            setError(
                messageInput,
                document.getElementById(
                    "messageError"
                ),
                "Message must be at least 10 characters."
            );

            isValid = false;

        } else {

            clearError(
                messageInput,
                document.getElementById(
                    "messageError"
                )
            );

        }


        if (!isValid) {

            formSuccess.classList.remove(
                "show"
            );

            return;

        }


        /*
            FRONTEND-ONLY MAILTO FALLBACK

            This does NOT send the message to a server.
            It simply opens the visitor's email application.

            A real online contact system requires a backend
            or a third-party form service.
        */

        const name =
            nameInput.value.trim();

        const email =
            emailInput.value.trim();

        const subject =
            subjectInput.value.trim();

        const message =
            messageInput.value.trim();


        const mailSubject =
            encodeURIComponent(
                subject
            );

        const mailBody =
            encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\n${message}`
            );


        formSuccess.classList.add(
            "show"
        );


        const mailto =
            `mailto:your@email.com?subject=${mailSubject}&body=${mailBody}`;


        window.location.href =
            mailto;


        contactForm.reset();

    }
);


/* ================= CURRENT YEAR ================= */

currentYear.textContent =
    new Date().getFullYear();


/* ================= KEYBOARD MODAL SUPPORT ================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Tab" &&
            projectModal.classList.contains(
                "show"
            )
        ) {

            /*
                The modal close button is kept
                keyboard accessible.
            */

            if (
                document.activeElement ===
                document.body
            ) {
                modalClose.focus();
            }

        }

    }
);