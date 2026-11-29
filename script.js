// ===== DOM REFS =====
const form = document.querySelector("form");
const nameInp = document.getElementById("name-input");
const emailInp = document.getElementById("email-input");
const countryInp = document.getElementById("country-input");
const postalCodeInp = document.getElementById("postal-code-input");
const passwordInp = document.getElementById("password-input");
const confirmPasswordInp = document.getElementById("cnf-password-input");
const submitBtn = document.getElementById("submit-btn");

// ====== RENDERER ======
// shows the validation result under a field

function showMessage(inputEl, { valid, message }) {
  // remove old message
  const next = inputEl.nextElementSibling;
  if (next && next.classList.contains("msg")) next.remove();

  // skip empty message
  if (!message) return;

  // creates and inserts msg
  const span = document.createElement("span");
  span.classList.add("msg", valid ? "msg--success" : "msg--error");
  span.textContent = message;
  inputEl.insertAdjacentElement("afterend", span);
}

// ====== VALIDATORS ======
// one for each input field, each returns { valid, message }

function validateName() {
  const v = nameInp.validity;
  const name = nameInp.value.trim();
  const onlyLetter = /^[A-Za-z]+$/;

  if (v.valueMissing) return { valid: false, message: "Name is required*" };
  if (v.tooShort) return { valid: false, message: "Name must be at least 2 characters" };
  if (v.tooLong) return { valid: false, message: "Name must be at most 10 characters" };
  if (v.patternMismatch) return { valid: false, message: "Spaces are not allowed" };

  // letters only (catches numbers and symbols)
  if (!onlyLetter.test(name)) {
    nameInp.setCustomValidity("Only letters are allowed");
    return { valid: false, message: "No special characters allowed" };
  }

  nameInp.setCustomValidity("");
  return { valid: true, message: "✅" };
}

// ===== FIELD CONFIG =====
// maps each input to its validator, used for live validation and submit

const formFields = [
  { inputField: nameInp, validator: validateName },
  // { inputField: emailInp, validator: validateEmail },
  // { inputField: countryInp, validator: validateCountry, eventType: "change" },
  // { inputField: postalCodeInp, validator: validatePostalCode },
  // { inputField: passwordInp, validator: validatePassword },
  // { inputField: confirmPasswordInp, validator: validateConfirmPassword },
];

// ===== LIVE VALIDATION =====
// wire each field's event to its validator
formFields.forEach(({ inputField, validator, eventType = "input" }) => {
  inputField.addEventListener(eventType, () => {
    showMessage(inputField, validator());
  });
});

// ===== SUBMIT =====
// run every validator, show results, submit if all valid
form.addEventListener("submit", (e) => {
  e.preventDefault();

  //   let allValid = true;

  //   formFields.forEach(({ inputField, validator }) => {
  //     const result = validator();
  //     showMessage(inputField, result);
  //     if (!result.valid) allValid = false;
  //   });

  //   if (allValid) {
  //     // submit logic here
  //   }
});
