
const params = new URLSearchParams(window.location.search);

const allowedPlans = {
  Basic: "499",
  Standard: "699",
  Premium: "999"
};

const requestedPlan = params.get("plan");

const planName = Object.prototype.hasOwnProperty.call(
  allowedPlans,
  requestedPlan
) ? requestedPlan : "Basic";

const planPrice = allowedPlans[planName];

document.querySelector("#selectedPlan").textContent =
  planName.toUpperCase();

document.querySelector("#selectedPrice").textContent =
  `₹${planPrice} / MONTH`;

document.querySelector("#planName").value = planName;
document.querySelector("#planPrice").value = planPrice;

// Replace this with your deployed Web App URL
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwBjINq92moFpOOD200wkULzxYxWqRvDRK0btJH0OFP6ArB7TOwCxOcAzkDMWKDDzQi/exec";

const form = document.querySelector("#membershipForm");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  if (!SCRIPT_URL.endsWith("/exec")) {
    alert("Please configure your Google Apps Script Web App URL.");
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;

  const data = Object.fromEntries(
    new FormData(form).entries()
  );

  button.disabled = true;
  button.textContent = "Submitting...";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    });

    alert(
      "Your submission request was sent. Please verify the entry in Google Sheets."
    );

    window.location.href = "index.html?registration=success";

  } catch (error) {
    console.error("Submission error:", error);

    alert("Unable to send your enquiry. Please try again.");

    button.disabled = false;
    button.textContent = originalText;
  }
});
