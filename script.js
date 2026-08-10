(function () {
    "use strict";

    document.documentElement.classList.add("js-enabled");

    /* Header */

    const header = document.getElementById("site-header");

    function updateHeader() {
        if (!header) {
            return;
        }

        header.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    /* Mobile navigation */

    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("is-open");

            navToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            navToggle.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );
        });

        navMenu.querySelectorAll(".nav__link").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("is-open");

                navToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                navToggle.setAttribute(
                    "aria-label",
                    "Open menu"
                );
            });
        });

        document.addEventListener("click", function (event) {
            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggle = navToggle.contains(event.target);

            if (
                navMenu.classList.contains("is-open") &&
                !clickedInsideMenu &&
                !clickedToggle
            ) {
                navMenu.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.setAttribute("aria-label", "Open menu");
            }
        });
    }

    /* Active navigation link */

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav__link");

    if ("IntersectionObserver" in window && sections.length > 0) {
        const spyObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    const id = entry.target.getAttribute("id");

                    navLinks.forEach(function (link) {
                        link.classList.toggle(
                            "is-active",
                            link.dataset.section === id
                        );
                    });
                });
            },
            {
                rootMargin: "-45% 0px -50% 0px",
                threshold: 0
            }
        );

        sections.forEach(function (section) {
            spyObserver.observe(section);
        });
    }

    /* Scroll reveal */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.08
            }
        );

        revealElements.forEach(function (element, index) {
            element.style.transitionDelay =
                Math.min(index % 4, 3) * 70 + "ms";

            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });
    }

    /* Timeline */

    document.querySelectorAll(".timeline__toggle").forEach(function (button) {
        button.addEventListener("click", function () {
            const item = button.closest(".timeline__item");

            if (!item) {
                return;
            }

            const isOpen = item.classList.toggle("is-open");

            button.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            const text = button.querySelector("span");

            if (text) {
                text.textContent = isOpen
                    ? "Hide details"
                    : "Show details";
            }
        });
    });

    /* Project image fallback */

    document
        .querySelectorAll(".project-card__preview img")
        .forEach(function (image) {
            image.addEventListener("error", function () {
                const preview = image.closest(".project-card__preview");

                if (!preview) {
                    return;
                }

                preview.classList.add(
                    "project-card__preview--placeholder"
                );

                image.style.display = "none";
            });
        });

    /* Case studies */

    const caseStudies = {
        blitztech: {
            eyebrow: "Case Study · Project 01",
            title: "Blitz-Tech Solutions",
            overview:
                "A website built for Blitz-Tech Solutions, a technology and cyber services business, to give the company a clear and professional presence online.",
            objective:
                "To present the business's services in an organised, easy-to-navigate way and give visitors a fast, responsive experience on different devices.",
            role:
                "I designed and developed the website end-to-end, from layout and structure through to the responsive build.",
            design:
                "The site was built with a focus on clean service presentation, straightforward navigation and consistent branding, so visitors can quickly understand what the business offers.",
            tech: [
                "HTML",
                "CSS",
                "JavaScript",
                "Responsive Design"
            ],
            url: "https://blitztech.co.ke/blitztech"
        },

        boma: {
            eyebrow: "Case Study · Project 02",
            title: "Classical Boma Interiors",
            overview:
                "A website developed for Classical Boma Interiors, an interior design business, to showcase its work and services online.",
            objective:
                "To give the business a visually strong, professional website that presents its services clearly across desktop and mobile.",
            role:
                "I handled the design and development of the site, focusing on layout, visual presentation and responsiveness.",
            design:
                "The build prioritises strong visual presentation suited to an interior design brand, paired with a responsive layout that holds up across different screen sizes.",
            tech: [
                "HTML",
                "CSS",
                "JavaScript",
                "Responsive Design"
            ],
            url: "https://www.classicalbomainteriors.co.ke/"
        },

        crescent: {
            eyebrow: "Case Study · Project 03",
            title: "Crescent Interior Solutions",
            overview:
                "A website built for Crescent Interior Solutions, an interior solutions business, to present its services online.",
            objective:
                "To create a modern, responsive website that presents the business clearly to potential clients.",
            role:
                "I was responsible for the design and development of the website, from structure to responsive build.",
            design:
                "The site focuses on clear business presentation and responsive web design, with attention to how content and visuals adapt across devices.",
            tech: [
                "HTML",
                "CSS",
                "JavaScript",
                "Responsive Design"
            ],
            url: "https://crescentinteriorsolutions.co.ke/"
        }
    };

    const modal = document.getElementById("caseModal");
    const modalContent = document.getElementById("caseModalContent");

    let lastFocusedElement = null;

    function renderCaseStudy(key) {
        if (!modalContent) {
            return;
        }

        const data = caseStudies[key];

        if (!data) {
            return;
        }

        modalContent.innerHTML = `
            <p class="eyebrow">${data.eyebrow}</p>

            <h2 id="caseModalTitle">${data.title}</h2>

            <div class="case-modal__section">
                <h3>Overview</h3>
                <p>${data.overview}</p>
            </div>

            <div class="case-modal__section">
                <h3>Objective</h3>
                <p>${data.objective}</p>
            </div>

            <div class="case-modal__section">
                <h3>My Role</h3>
                <p>${data.role}</p>
            </div>

            <div class="case-modal__section">
                <h3>Design &amp; Development</h3>
                <p>${data.design}</p>
            </div>

            <div class="case-modal__section">
                <h3>Technologies</h3>

                <div class="tag-list">
                    ${data.tech
                        .map(function (technology) {
                            return `<span class="tag">${technology}</span>`;
                        })
                        .join("")}
                </div>
            </div>

            <div class="case-modal__actions">
                <a
                    href="${data.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn--accent"
                >
                    Visit Live Website
                </a>
            </div>
        `;
    }

    function openModal(key) {
        if (!modal) {
            return;
        }

        lastFocusedElement = document.activeElement;

        renderCaseStudy(key);

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        const closeButton = modal.querySelector(
            ".case-modal__close"
        );

        if (closeButton) {
            closeButton.focus();
        }
    }

    function closeModal() {
        if (!modal) {
            return;
        }

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (
            lastFocusedElement &&
            typeof lastFocusedElement.focus === "function"
        ) {
            lastFocusedElement.focus();
        }
    }

    document
        .querySelectorAll("[data-open-case]")
        .forEach(function (button) {
            button.addEventListener("click", function () {
                openModal(button.dataset.openCase);
            });
        });

    document
        .querySelectorAll("[data-close-case]")
        .forEach(function (element) {
            element.addEventListener("click", closeModal);
        });

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("is-open")
        ) {
            closeModal();
        }
    });

    /* Contact form */

    const form = document.getElementById("contactForm");
    const statusElement = document.getElementById("formStatus");

    const validators = {
        name: function (value) {
            return (
                value.trim().length >= 2 ||
                "Please enter your name."
            );
        },

        email: function (value) {
            return (
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
                "Please enter a valid email address."
            );
        },

        subject: function (value) {
            return (
                value.trim().length >= 3 ||
                "Please enter a subject."
            );
        },

        message: function (value) {
            return (
                value.trim().length >= 10 ||
                "Please enter a message of at least 10 characters."
            );
        }
    };

    function validateField(field) {
        if (!form) {
            return false;
        }

        const input = form.elements[field];

        if (!input) {
            return false;
        }

        const errorElement = document.getElementById(
            field + "Error"
        );

        const row = input.closest(".form-row");
        const result = validators[field](input.value);

        if (result === true) {
            if (row) {
                row.classList.remove("has-error");
            }

            if (errorElement) {
                errorElement.textContent = "";
            }

            return true;
        }

        if (row) {
            row.classList.add("has-error");
        }

        if (errorElement) {
            errorElement.textContent = result;
        }

        return false;
    }

    if (form) {
        Object.keys(validators).forEach(function (field) {
            const input = form.elements[field];

            if (!input) {
                return;
            }

            input.addEventListener("blur", function () {
                validateField(field);
            });

            input.addEventListener("input", function () {
                if (input.closest(".form-row").classList.contains("has-error")) {
                    validateField(field);
                }
            });
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const fields = Object.keys(validators);

            const valid = fields
                .map(validateField)
                .every(Boolean);

            if (!valid) {
                if (statusElement) {
                    statusElement.textContent =
                        "Please fix the errors above before sending.";

                    statusElement.classList.remove("is-success");
                }

                return;
            }

            const name = form.elements.name.value.trim();
            const email = form.elements.email.value.trim();
            const subject = form.elements.subject.value.trim();
            const message = form.elements.message.value.trim();

            const emailBody =
                "Name: " +
                name +
                "\n\n" +
                "Email: " +
                email +
                "\n\n" +
                "Message:\n" +
                message;

            const mailto =
                "mailto:mbuguaian484@gmail.com" +
                "?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(emailBody);

            if (statusElement) {
                statusElement.textContent =
                    "Opening your email application...";

                statusElement.classList.add("is-success");
            }

            window.location.href = mailto;
        });
    }

    /* Footer year */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
})();