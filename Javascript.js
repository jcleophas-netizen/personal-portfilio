
const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const formStatus = document.querySelector("#form-status");

// Display an error message for a specific field
function showError(input, message) {
  const errorElement = document.querySelector(`#${input.id}-error`);

  errorElement.textContent = message;
  input.setAttribute("aria-invalid", "true");
}

// Clear an error message
function clearError(input) {
  const errorElement = document.querySelector(`#${input.id}-error`);

  errorElement.textContent = "";
  input.removeAttribute("aria-invalid");
}

// Check the form when the user submits it
contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  let isValid = true;

  formStatus.textContent = "";

  // Check name
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Please enter your name.");
    isValid = false;
  } else {
    clearError(nameInput);
  }

  // Check email
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Please enter your email.");
    isValid = false;
  } else if (!emailInput.validity.valid) {
    showError(emailInput, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // Check message
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Please enter a message.");
    isValid = false;
  } else {
    clearError(messageInput);
  }

  // Display a result
  if (isValid) {
    formStatus.textContent =
      "Success! Your form passed validation. This demo does not send an email.";

    contactForm.reset();
  }
});

// Clear errors as the user corrects each field
nameInput.addEventListener("input", function() {
  if (nameInput.value.trim() !== "") {
    clearError(nameInput);
  }
});

emailInput.addEventListener("input", function() {
  if (emailInput.value.trim() !== "" && emailInput.validity.valid) {
    clearError(emailInput);
  }
});

messageInput.addEventListener("input", function() {
  if (messageInput.value.trim() !== "") {
    clearError(messageInput);
  }
});
// MOBILE NAVIGATION MENU

const menuToggle = document.querySelector("#menu-toggle");
const mainMenu = document.querySelector("#main-menu");

menuToggle.addEventListener("click", function() {

  mainMenu.classList.toggle("menu-open");

  const isOpen = mainMenu.classList.contains("menu-open");

  menuToggle.setAttribute("aria-expanded", isOpen);

  if (isOpen) {
    menuToggle.textContent = "Close Menu";
  } else {
    menuToggle.textContent = "Menu";
  }

});
