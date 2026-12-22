
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(
        'form[name="cln-mps-feedback"]'
    );

    if (!form) return;

    const reference = document.createElement("input");

    reference.type = "hidden";
    reference.name = "Submission Reference";

    const date = new Date();
    const datePart = date.toISOString().slice(0, 10)
        .replaceAll("-", "");

    const randomPart = Math.random()
        .toString(36)
        .slice(2, 7)
        .toUpperCase();

    reference.value = `CLN-MPS-${datePart}-${randomPart}`;

    form.appendChild(reference);
});
