
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. MOBILE NAVIGATION
  // ==========================================

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {

    menuToggle.setAttribute("aria-controls", "mainNav");
    mainNav.id = "mainNav";

    menuToggle.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    // Close menu after clicking navigation links
    mainNav.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

      });

    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {

      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

      }

    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

      }

    });

  }


  // ==========================================
  // 2. SMOOTH SCROLLING
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", (event) => {

      const href = anchor.getAttribute("href");

      if (!href || href === "#") return;

      const target = document.querySelector(href);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth",
          block: "start"
        });

      }

    });

  });


  // ==========================================
  // 3. AUTOMATIC FOOTER YEAR
  // ==========================================

  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // ==========================================
  // 4. CONTACT FORM - WHATSAPP REDIRECT
  // ==========================================

  const contactForm = document.querySelector("#contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

      event.preventDefault();


      // Get form values
      const name = contactForm
        .querySelector('[name="name"]')?.value.trim();

      const email = contactForm
        .querySelector('[name="email"]')?.value.trim();

      const interest =
        contactForm.querySelector('[name="interest"]')?.value ||
        "General enquiry";

      const message = contactForm
        .querySelector('[name="message"]')?.value.trim();


      // ==========================================
      // 5. FORM VALIDATION
      // ==========================================

      if (!name || !email || !message) {

        alert("Please fill in all required fields.");

        return;

      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

      }


      // ==========================================
      // 6. WHATSAPP CONFIGURATION
      // ==========================================

      // Replace with your actual WhatsApp number.
      // India country code: 91
      // Example: 919876543210

      const whatsappNumber = "918332023399";


      // ==========================================
      // 7. SIMPLE CUSTOMER MESSAGE
      // ==========================================

      const whatsappMessage = `Hello Prasad Fitness Team,

I am interested in your fitness coaching services.

My Details:

Name: ${name}
Email: ${email}
Fitness Goal: ${interest}

My Message:
${message}

Please share the available coaching plans, pricing and further details.

Thank you.`;


      // ==========================================
      // 8. WHATSAPP REDIRECT
      // ==========================================

      const whatsappURL =
        "https://api.whatsapp.com/send?phone=" +
        whatsappNumber +
        "&text=" +
        encodeURIComponent(whatsappMessage);


      // Open WhatsApp
      window.location.href = whatsappURL;


      // ==========================================
      // 9. RESET FORM
      // ==========================================

      contactForm.reset();

    });

  }

});
