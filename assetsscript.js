// --- FitZone Register Form Validation with Inline Error Messages ---
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("regForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    // Reset all previous errors
    const errorElements = form.querySelectorAll(".error-text");
    errorElements.forEach(el => el.remove());

    // Get input fields
    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const preferred = document.getElementById("preferred");

    // --- Name Check ---
    if (fullName.value.trim() === "") {
      showError(fullName, "❌ Please fill up the *");
      isValid = false;
    }

    // --- Email Check ---
    const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail|email)\.com$/;
    if (email.value.trim() === "") {
      showError(email, "❌ Please fill up the *");
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      showError(email, "❌ Please enter a valid email ending with @gmail.com or @email.com");
      isValid = false;
    }

    // --- Phone Check (numbers only) ---
    const phonePattern = /^[0-9]{8,15}$/;
    if (phone.value.trim() === "") {
      showError(phone, "❌ Please fill up the *");
      isValid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
      showError(phone, "❌ Phone number must contain digits only (8–15 numbers)");
      isValid = false;
    }

    // --- Preferred Class Check ---
    if (preferred.value === "") {
      showError(preferred, "❌ Please fill up the *");
      isValid = false;
    }

    // --- If everything valid, show success modal ---
    if (isValid) {
      const modal = new bootstrap.Modal(document.getElementById("successModal"));
      modal.show();
      form.reset();
    }
  });

  // Function to show error below input
  function showError(input, message) {
    const error = document.createElement("div");
    error.className = "error-text text-danger mt-1 small";
    error.innerText = message;
    input.insertAdjacentElement("afterend", error);
  }
});
