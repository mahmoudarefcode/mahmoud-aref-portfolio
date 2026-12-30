<!DOCTYPE html>
<html>








const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("navbar");



menuButton.addEventListener("click", () => {

  const isOpen = mainNav.classList.toggle("is-open");

  menuButton.setAttribute("aria-expanded", isOpen);

});

const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("is-open");

    menuButton.setAttribute("aria-expanded", "false");

  });

});






const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector(".contact-submit");

contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const originalButtonText = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formStatus.textContent = "";

    try {

        const formData = Object.fromEntries(
            new FormData(contactForm)
        );

        const response = await fetch(contactForm.action, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok || data.success !== "true") {
            throw new Error(data.message || "Submission failed");
        }

        formStatus.textContent =
            "Your message has been sent successfully!";

        formStatus.className = "form-status success";

        contactForm.reset();

    } catch (error) {

        console.error("Form submission error:", error);

        formStatus.textContent =
            "Something went wrong. Please try again.";

        formStatus.className = "form-status error";

    } finally {

        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;

    }

});

















</html>