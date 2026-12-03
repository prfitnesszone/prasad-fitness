# Prasad Fitness — starter website

A responsive dark-premium homepage for an online fitness platform, built with plain HTML, CSS and JavaScript.

## Project structure

```text
prasad-fitness/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
└── README.md
```

## Run locally

1. Extract the project folder.
2. Open `index.html` in a browser, or use the VS Code Live Server extension.
3. Edit content and styles in `index.html` and `css/styles.css`.

## Before publishing

- Replace `hello@prasadfitness.example` in `js/script.js` with a real contact email.
- Connect the contact form to a secure form backend/service if you want submissions stored.
- Replace the demo photography with licensed images you have permission to use.
- Add your real program details, coaching credentials, policies and contact information.
- Test on mobile and desktop.

The contact form currently opens the visitor's email app; it does not store or send submissions to a server.


## Membership plans (demo)

- Basic: ₹499 / month
- Standard: ₹699 / month
- Premium: ₹999 / month

Each plan links to `membership.html` with the selected plan prefilled. The form validates required fields; Submit redirects to the homepage, and Cancel returns to the homepage without submitting.

**Important:** This is a front-end demo only. It does not process payments or store/send submitted details. Connect a secure backend and payment provider before accepting real registrations or payments. Review privacy requirements before collecting personal data. Height and weight are optional in the form.
