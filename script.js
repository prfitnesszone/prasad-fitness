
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

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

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
  // 4. CONTACT FORM
  // ==========================================

  const contactForm = document.querySelector("#contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

      event.preventDefault();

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
      // 5. VALIDATION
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
      // 6. EMAIL DETAILS
      // ==========================================

      const recipient = "yadavprasad753@gmail.com";

      const subject = `New Membership Enquiry - ${name}`;

      const body = `Dear Prasad Fitness Team,

You have received a new enquiry from your website.

CUSTOMER DETAILS
-------------------------
Name: ${name}
Email: ${email}
Fitness Interest: ${interest}

MESSAGE
-------------------------
${message}

Please contact the customer for further details.

Regards,
Prasad Fitness Website`;

      const encodedSubject = encodeURIComponent(subject);
      const encodedBody = encodeURIComponent(body);


      // ==========================================
      // 7. OPEN GMAIL / EMAIL APP
      // ==========================================

      const isMobile =
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      if (isMobile) {

        // MOBILE: Request the configured email app

        const mailtoURL =
          `mailto:${recipient}` +
          `?subject=${encodedSubject}` +
          `&body=${encodedBody}`;

        window.location.href = mailtoURL;

      } else {

        // DESKTOP: Open Gmail Compose

        const gmailURL =
          "https://mail.google.com/mail/?view=cm&fs=1" +
          `&to=${encodeURIComponent(recipient)}` +
          `&su=${encodedSubject}` +
          `&body=${encodedBody}`;

        const gmailWindow = window.open(gmailURL, "_blank");

        if (!gmailWindow) {
          alert(
            "Gmail popup blocked. Please allow pop-ups and try again."
          );
          return;
        }
      }


      // ==========================================
      // 8. THANK YOU CONFIRMATION
      // ==========================================

      // Keep the form available until the customer
      // returns from their email app and sends the email.

      const oldConfirmation =
        document.querySelector("#contactConfirmation");

      if (oldConfirmation) {
        oldConfirmation.remove();
      }

      const confirmation = document.createElement("div");

      confirmation.id = "contactConfirmation";

      confirmation.style.cssText = `
        width: 100%;
        max-width: 650px;
        margin: 35px auto;
        padding: clamp(15px, 4vw, 25px);
        box-sizing: border-box;
      `;

      confirmation.innerHTML = `

        <div style="
          background: #111111;
          border: 1px solid #292929;
          padding: clamp(30px, 7vw, 50px) 18px;
          text-align: center;
          width: 100%;
          max-width: 650px;
          margin: 0 auto;
          box-sizing: border-box;
        ">

          <div style="
            width: 72px;
            height: 72px;
            background: #ed202b;
            color: #ffffff;
            display: grid;
            place-items: center;
            border-radius: 50%;
            font-size: 38px;
            font-weight: 800;
            margin: 0 auto 25px;
          ">✓</div>

          <p style="
            color: #ed202b;
            font-family: Inter, Arial, sans-serif;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 3px;
            margin: 0 0 15px;
          ">PRASAD FITNESS</p>

          <h2 style="
            color: #f5f5f5;
            font-family: 'Barlow Condensed', Impact, sans-serif;
            font-size: clamp(32px, 8vw, 54px);
            font-weight: 900;
            line-height: 1.1;
            text-transform: uppercase;
            margin: 0 0 15px;
          ">
            THANK <span style="color:#ed202b;">YOU!</span>
          </h2>

          <h3 style="
            color: #f5f5f5;
            font-family: Inter, Arial, sans-serif;
            font-size: clamp(14px, 4vw, 16px);
            font-weight: 700;
            margin: 0 0 15px;
          ">Your enquiry is ready!</h3>

          <p style="
            color: #a4a4a4;
            font-family: Inter, Arial, sans-serif;
            font-size: 13px;
            line-height: 1.9;
            max-width: 420px;
            margin: 0 auto 28px;
          ">
            Your email app should open with your enquiry details.
            Please press SEND to complete your enquiry.
            Thank you for choosing Prasad Fitness.
          </p>

          <div style="
            width: 45px;
            height: 2px;
            background: #ed202b;
            margin: 0 auto 25px;
          "></div>

          <h3 style="
            color: #f5f5f5;
            font-family: 'Barlow Condensed', Impact, sans-serif;
            font-size: clamp(19px, 5vw, 25px);
            font-weight: 900;
            letter-spacing: 2px;
            line-height: 1.4;
            margin: 0 0 30px;
          ">
            STAY FIT.
            <span style="color:#ed202b;">STAY STRONG.</span>
          </h3>

          <a href="#home" id="backToHome" style="
            display: inline-block;
            max-width: 100%;
            box-sizing: border-box;
            padding: 15px 25px;
            background: #ed202b;
            color: #ffffff;
            font-family: Inter, Arial, sans-serif;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            text-decoration: none;
          ">
            BACK TO HOME →
          </a>

        </div>
      `;

      contactForm.parentNode.insertBefore(
        confirmation,
        contactForm.nextSibling
      );


      // ==========================================
      // 9. BACK TO HOME
      // ==========================================

      const backToHome =
        confirmation.querySelector("#backToHome");

      backToHome.addEventListener("click", (event) => {

        event.preventDefault();

        const home = document.querySelector("#home");

        if (home) {
          home.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        } else {
          window.location.href = "index.html";
        }
      });


      // ==========================================
      // 10. SCROLL TO CONFIRMATION
      // ==========================================

      confirmation.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "center"
      });

    });
  }

});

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

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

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
  // 4. CONTACT FORM
  // ==========================================

  const contactForm = document.querySelector("#contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

      event.preventDefault();

      const name = contactForm
        .querySelector('[name="name"]')?.value.trim();

      const email = contactForm
        .querySelector('[name="email"]')?.value.trim();

      const interest =
        contactForm.querySelector('[name="interest"]')?.value ||
        "General enquiry";

      const message = contactForm
        .querySelector('[name="message"]')?.value.trim();


      // VALIDATION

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
      // 5. EMAIL DETAILS
      // ==========================================

      const recipient = "yadavprasad753@gmail.com";

      const subject = `New Membership Enquiry - ${name}`;

      const body = `Dear Prasad Fitness Team,

You have received a new enquiry from your website.

CUSTOMER DETAILS
-------------------------
Name: ${name}
Email: ${email}
Fitness Interest: ${interest}

MESSAGE
-------------------------
${message}

Please contact the customer for further details.

Regards,
Prasad Fitness Website`;


      const encodedSubject = encodeURIComponent(subject);
      const encodedBody = encodeURIComponent(body);


      // ==========================================
      // 6. OPEN EMAIL
      // ==========================================

      const isMobile =
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      let emailOpened = false;

      if (isMobile) {

        // MOBILE: Open default email application

        const mailtoURL =
          `mailto:${recipient}` +
          `?subject=${encodedSubject}` +
          `&body=${encodedBody}`;

        window.location.href = mailtoURL;

        emailOpened = true;

      } else {

        // DESKTOP: Open Gmail in new tab

        const gmailURL =
          "https://mail.google.com/mail/?view=cm&fs=1" +
          `&to=${encodeURIComponent(recipient)}` +
          `&su=${encodedSubject}` +
          `&body=${encodedBody}`;

        const gmailWindow = window.open(gmailURL, "_blank");

        if (!gmailWindow) {
          alert(
            "Gmail popup blocked. Please allow pop-ups and try again."
          );
          return;
        }

        emailOpened = true;
      }

      if (!emailOpened) return;


      // ==========================================
      // 7. THANK YOU CONFIRMATION
      // ==========================================

      contactForm.reset();

      contactForm.style.display = "none";

      const confirmation = document.createElement("div");

      confirmation.id = "contactConfirmation";

      confirmation.style.cssText = `
        width: 100%;
        max-width: 650px;
        margin: 35px auto;
        padding: clamp(15px, 4vw, 25px);
        box-sizing: border-box;
      `;

      confirmation.innerHTML = `

        <div style="
          background: #111111;
          border: 1px solid #292929;
          padding: clamp(30px, 7vw, 50px) 18px;
          text-align: center;
          width: 100%;
          max-width: 650px;
          margin: 0 auto;
          box-sizing: border-box;
        ">

          <div style="
            width: 72px;
            height: 72px;
            background: #ed202b;
            color: #ffffff;
            display: grid;
            place-items: center;
            border-radius: 50%;
            font-size: 38px;
            font-weight: 800;
            margin: 0 auto 25px;
          ">✓</div>

          <p style="
            color: #ed202b;
            font-family: Inter, Arial, sans-serif;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 3px;
            margin: 0 0 15px;
          ">PRASAD FITNESS</p>

          <h2 style="
            color: #f5f5f5;
            font-family: 'Barlow Condensed', Impact, sans-serif;
            font-size: clamp(32px, 8vw, 54px);
            font-weight: 900;
            line-height: 1.1;
            text-transform: uppercase;
            margin: 0 0 15px;
          ">
            THANK <span style="color:#ed202b;">YOU!</span>
          </h2>

          <h3 style="
            color: #f5f5f5;
            font-family: Inter, Arial, sans-serif;
            font-size: clamp(14px, 4vw, 16px);
            font-weight: 700;
            margin: 0 0 15px;
          ">Your enquiry is ready.</h3>

          <p style="
            color: #a4a4a4;
            font-family: Inter, Arial, sans-serif;
            font-size: 13px;
            line-height: 1.9;
            max-width: 420px;
            margin: 0 auto 28px;
          ">
            Thank you for choosing Prasad Fitness.
            Our team looks forward to helping you achieve
            your fitness goals.
          </p>

          <div style="
            width: 45px;
            height: 2px;
            background: #ed202b;
            margin: 0 auto 25px;
          "></div>

          <h3 style="
            color: #f5f5f5;
            font-family: 'Barlow Condensed', Impact, sans-serif;
            font-size: clamp(19px, 5vw, 25px);
            font-weight: 900;
            letter-spacing: 2px;
            line-height: 1.4;
            margin: 0 0 30px;
          ">
            STAY FIT.
            <span style="color:#ed202b;">STAY STRONG.</span>
          </h3>

          <a href="#home" id="backToHome" style="
            display: inline-block;
            max-width: 100%;
            box-sizing: border-box;
            padding: 15px 25px;
            background: #ed202b;
            color: #ffffff;
            font-family: Inter, Arial, sans-serif;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            text-decoration: none;
          ">
            BACK TO HOME →
          </a>

        </div>
      `;


      contactForm.parentNode.insertBefore(
        confirmation,
        contactForm.nextSibling
      );


      // ==========================================
      // 8. BACK TO HOME
      // ==========================================

      const backToHome =
        confirmation.querySelector("#backToHome");

      backToHome.addEventListener("click", (event) => {

        event.preventDefault();

        const home = document.querySelector("#home");

        if (home) {
          home.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        } else {
          window.location.href = "index.html";
        }
      });


      // ==========================================
      // 9. SCROLL TO CONFIRMATION
      // ==========================================

      confirmation.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "center"
      });

    });
  }

});
