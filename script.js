const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
  }
});

if (contactForm) {
  const emailInput = document.querySelector("#email");
  contactForm.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      if (field === emailInput) {
        emailInput.setCustomValidity("");
      }
      formStatus.textContent = "";
      formStatus.classList.remove("error");
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.classList.remove("error");

    if (!contactForm.checkValidity()) {
      const invalidField = contactForm.querySelector(":invalid");
      if (invalidField === emailInput && emailInput.value.trim()) {
        emailInput.setCustomValidity("Enter an email address in the format name@example.com.");
      }

      const firstInvalidField = contactForm.querySelector(":invalid");
      firstInvalidField.setAttribute("aria-invalid", "true");
      firstInvalidField.reportValidity();
      formStatus.textContent = firstInvalidField === emailInput
        ? "Please enter a valid email address."
        : "Please complete all fields before sending.";
      formStatus.classList.add("error");
      firstInvalidField.focus();
      return;
    }

    formStatus.textContent = "Thanks! Your details are valid. Connect a form service to receive this message.";
  });
}

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
