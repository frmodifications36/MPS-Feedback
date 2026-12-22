
const form = document.getElementById("feedbackForm");
const submitButton = document.getElementById("submitButton");
const buttonText = document.getElementById("buttonText");
const statusBox = document.getElementById("formStatus");

const FORM_ENDPOINT =
    "https://formsubmit.co/ajax/frmodifications36@gmail.com";

const EMAIL_RECIPIENTS = [
    "jackmcdonald5411@hotmail.com",
    "J82999596@gmail.com"
];

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    if (submitButton.disabled) {
        return;
    }

    submitButton.disabled = true;
    buttonText.textContent = "Submitting...";
    statusBox.className = "form-status";
    statusBox.textContent = "";

    try {
        const formData = new FormData(form);

        // Send a copy to the second email address
        formData.set("_cc", SECOND_EMAIL);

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
                result.message || "The submission could not be processed."
            );
        }

        form.reset();

        statusBox.className = "form-status success";
        statusBox.textContent =
            "✓ Your feedback has been submitted successfully. Thank you for contacting MPS management.";

        buttonText.textContent = "Submitted";

    } catch (error) {
        console.error("Form submission error:", error);

        statusBox.className = "form-status error";
        statusBox.textContent =
            "We couldn't confirm your submission. Please try again shortly. If the problem continues, contact community management.";

        buttonText.textContent = "Try again";

    } finally {
        submitButton.disabled = false;

        if (buttonText.textContent === "Submitted") {
            buttonText.textContent = "Submit feedback";
        }
    }
});
