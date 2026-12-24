
/* ==================================
   CHRISTMAS SNOW EFFECT
================================== */

const snowContainer = document.querySelector(".snow-container");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createSnow() {

    if (prefersReducedMotion || !snowContainer) {
        return;
    }

    const snowCount = window.innerWidth < 600 ? 22 : 45;

    for (let i = 0; i < snowCount; i++) {

        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";
        snowflake.textContent = Math.random() > 0.5 ? "❄" : "·";

        const size = Math.random() * 11 + 7;
        const duration = Math.random() * 12 + 10;
        const delay = Math.random() * -20;

        snowflake.style.left = Math.random() * 100 + "%";
        snowflake.style.fontSize = size + "px";
        snowflake.style.animationDuration = duration + "s";
        snowflake.style.animationDelay = delay + "s";

        snowContainer.appendChild(snowflake);

    }

}

createSnow();


/* ==================================
   FEEDBACK FORM
================================== */

const form = document.getElementById("feedbackForm");

const submitButton = document.getElementById("submitButton");

const buttonText = document.getElementById("buttonText");

const statusBox = document.getElementById("formStatus");


const FORM_ENDPOINT =
    "https://formsubmit.co/ajax/frmodifications36@gmail.com";

// Additional email recipients
const EMAIL_RECIPIENTS = [
    "tylerfoulds080@gmail.com",
    "J82999596@gmail.com",
    "THIRD_EMAIL_PLACEHOLDER@gmail.com" // Add third email here
].join(",");


form.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    if (submitButton.disabled) {
        return;
    }

    const honeypot = form.querySelector('[name="_honey"]');

    if (honeypot && honeypot.value.trim() !== "") {
        return;
    }

    submitButton.disabled = true;

    buttonText.textContent = "Submitting...";

    statusBox.className = "form-status";

    statusBox.textContent = "";


    try {

        const formData = new FormData(form);

        const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        const result = await response.json();

        if (
            !response.ok ||
            (result.success !== true && result.success !== "true")
        ) {
            throw new Error(
                result.message || "Submission could not be processed."
            );
        }

        form.reset();

        statusBox.className = "form-status success";

        statusBox.textContent =
            "✓ Your feedback has been submitted successfully. Thank you for contacting MPS management.";

        buttonText.textContent = "Submitted";

    }

    catch(error) {

        console.error("Form submission error:", error);

        statusBox.className = "form-status error";

        statusBox.textContent =
            "We couldn't confirm your submission. Please try again shortly.";

        buttonText.textContent = "Try again";

    }

    finally {

        submitButton.disabled = false;

        if (buttonText.textContent === "Submitted") {
            buttonText.textContent = "Submit feedback";
        }

    }

});
