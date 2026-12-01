/* =========================================
   CHALA GIRMA PORTFOLIO
   JavaScript - script.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Get website elements
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const backToTop = document.getElementById("back-to-top");
    const yearElement = document.getElementById("year");

    const navigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    // =====================================
    // 1. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 2. MOBILE NAVIGATION MENU
    // =====================================

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }

    if (menuToggle && navLinks) {

        // Open and close the menu when clicked
        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        });

        // Close the menu when a navigation link is selected
        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {
                closeMenu();
            });

        });

        // Close the menu when clicking outside it
        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });

        // Close the menu using the Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        // Close the mobile menu when returning to a desktop layout
        window.addEventListener("resize", function () {

            if (window.innerWidth > 760) {
                closeMenu();
            }

        });

    }


    // =====================================
    // 3. BACK TO TOP BUTTON
    // =====================================

    function updateBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

    }

    // Check the scroll position
    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    // Set the initial button state
    updateBackToTop();

    // Scroll to the beginning of the website
    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================
    // 4. ACTIVE NAVIGATION LINKS
    // =====================================

    const observedElements = Array.from(navigationLinks)
        .map(function (link) {

            const targetId = link.getAttribute("href");

            return document.querySelector(targetId);

        })
        .filter(function (element) {
            return element !== null;
        });

    function setActiveLink(targetId) {

        navigationLinks.forEach(function (link) {

            const isActive =
                link.getAttribute("href") === "#" + targetId;

            link.classList.toggle("active", isActive);

        });

    }

    // Highlight the menu item for the section being viewed
    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                const visibleEntries = entries
                    .filter(function (entry) {
                        return entry.isIntersecting;
                    })
                    .sort(function (a, b) {
                        return b.intersectionRatio - a.intersectionRatio;
                    });

                if (visibleEntries.length > 0) {
                    setActiveLink(visibleEntries[0].target.id);
                }

            },
            {
                rootMargin: "-15% 0px -65% 0px",
                threshold: [0, 0.1, 0.25, 0.5]
            }
        );

        observedElements.forEach(function (element) {
            sectionObserver.observe(element);
        });

    }


    // =====================================
    // 5. SMOOTH SCROLL FOR NAVIGATION
    // =====================================

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");
            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // Keep the address bar in sync with the section
                history.replaceState(null, "", targetId);

            }

        });

    });


    // =====================================
    // 6. PHOTO PLACEHOLDER FALLBACK
    // =====================================

    const profilePhoto = document.querySelector(".portrait");
    const photoPlaceholder = document.querySelector(".photo-placeholder");

    function showPhotoPlaceholder() {

        if (profilePhoto) {
            profilePhoto.hidden = true;
        }

        if (photoPlaceholder) {
            photoPlaceholder.hidden = false;
        }

    }

    if (profilePhoto && photoPlaceholder) {

        profilePhoto.addEventListener("error", showPhotoPlaceholder);

        if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
            showPhotoPlaceholder();
        }

    }


    // =====================================
    // 7. WELCOME MESSAGE IN CONSOLE
    // =====================================

    console.log(
        "Welcome to Chala Girma's Portfolio!"
    );

    console.log(
        "Learn. Build. Improve. Repeat."
    );

});