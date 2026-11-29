// ===== DOM REFS =====
const form = document.querySelector("form");
const nameInp = document.getElementById("name-input");
const emailInp = document.getElementById("email-input");
const countryInp = document.getElementById("country-input");
const postalCodeInp = document.getElementById("postal-code-input");
const passwordInp = document.getElementById("password-input");
const confirmPasswordInp = document.getElementById("cnf-password-input");
const submitBtn = document.getElementById("submit-btn");
const countryPostalCodeMap = {
  india: {
    pattern: /^\d{6}$/,
    message: "Enter a 6-digit PIN code like 110003",
    placeholder: "110003",
  },
  usa: {
    pattern: /^\d{5}(-\d{4})?$/,
    message: "Enter a 5-digit ZIP code like 12345",
    placeholder: "12345",
  },
  canada: {
    pattern: /^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/,
    message: "Enter a postal code like K1A 0B1",
    placeholder: "K1A 0B1",
  },
  uk: {
    pattern: /^[A-Za-z]{1,2}\d[A-Za-z\d]? \d[A-Za-z]{2}$/,
    message: "Enter a postcode like M2 5BQ",
    placeholder: "M2 5BQ",
  },
  australia: {
    pattern: /^\d{4}$/,
    message: "Enter a 4-digit postcode like 2060",
    placeholder: "2060",
  },
  germany: {
    pattern: /^\d{5}$/,
    message: "Enter a 5-digit postal code like 10115",
    placeholder: "10115",
  },
  japan: {
    pattern: /^\d{3}-\d{4}$/,
    message: "Enter a postal code like 154-0023",
    placeholder: "154-0023",
  },
  brazil: {
    pattern: /^\d{5}-\d{3}$/,
    message: "Enter a postal code like 40301-110",
    placeholder: "40301-110",
  },
};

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

  // native checks
  if (v.valueMissing) return { valid: false, message: "Name is required*" };
  if (v.tooShort) return { valid: false, message: "Name must be at least 2 characters" };
  if (v.tooLong) return { valid: false, message: "Name must be at most 10 characters" };
  if (v.patternMismatch) return { valid: false, message: "Spaces are not allowed" };

  // custom rule: letters only
  if (!onlyLetter.test(name)) {
    nameInp.setCustomValidity("Only letters are allowed");
    return { valid: false, message: "No special characters allowed" };
  }

  // valid
  nameInp.setCustomValidity("");
  return { valid: true, message: "✅" };
}

function validateEmail() {
  const email = emailInp.value;
  const v = emailInp.validity;

  // native checks
  if (v.valueMissing) return { valid: false, message: "Email is required*" };
  if (v.typeMismatch) return { valid: false, message: "Enter valid Email" };

  // custom rule: gmail only
  if (!email.endsWith("@gmail.com")) {
    emailInp.setCustomValidity("Only @gmail.com is allowed");
    return { valid: false, message: "Only @gmail.com is allowed" };
  }

  // valid
  emailInp.setCustomValidity("");
  return { valid: true, message: "✅" };
}

function validateCountry() {
  const v = countryInp.validity;

  // native checks
  if (v.valueMissing) return { valid: false, message: "Country is required*" };

  // fill postal code placeholder based on country selected
  if (countryInp.value) {
    postalCodeInp.placeholder = countryPostalCodeMap[countryInp.value].placeholder;
  }

  // valid
  return { valid: true, message: "✅" };
}

function validatePostalCode() {
  const country = countryInp.value;
  const postalCode = postalCodeInp.value;
  const v = postalCodeInp.validity;

  // pre-check: country must be selected
  if (country === "") {
    postalCodeInp.setCustomValidity("Country is required");
    return { valid: false, message: "Please select a country first" };
  }

  // native checks
  if (v.valueMissing) return { valid: false, message: "Postal Code is required*" };

  // custom rule: postal code must match country
  if (countryPostalCodeMap[country] && !countryPostalCodeMap[country].pattern.test(postalCode)) {
    postalCodeInp.setCustomValidity(countryPostalCodeMap[country].message);
    return { valid: false, message: countryPostalCodeMap[country].message };
  }

  // valid
  postalCodeInp.setCustomValidity("");
  return { valid: true, message: "✅" };
}

function validatePassword() {
  const passwordRules = [
    {
      name: "uppercase",
      pattern: /[A-Z]/,
      message: "Add at least one uppercase letter",
    },
    {
      name: "lowercase",
      pattern: /[a-z]/,
      message: "Add at least one lowercase letter",
    },
    {
      name: "number",
      pattern: /\d/,
      message: "Add at least one number",
    },
  ];
  const pass = passwordInp.value;
  const v = passwordInp.validity;

  // native checks
  if (v.valueMissing) return { valid: false, message: "Password is required*" };
  if (v.tooShort) return { valid: false, message: "Password must be at least 8 characters" };

  // custom rule: Password must contain at least one uppercase letter, one lowercase letter, and one number
  for (const rule of passwordRules) {
    if (!rule.pattern.test(pass)) {
      passwordInp.setCustomValidity(rule.message);
      return { valid: false, message: rule.message };
    }
  }

  // valid
  passwordInp.setCustomValidity("");
  return { valid: true, message: "✅" };
}

function validateConfirmPassword() {
  const pass = passwordInp.value;
  const cnf = confirmPasswordInp.value;
  const v = confirmPasswordInp.validity;

  // native checks
  if (v.valueMissing) return { valid: false, message: "Confirm Password is required*" };

  // custom rule: Password must match the password
  if (pass !== cnf) {
    confirmPasswordInp.setCustomValidity("Passwords do not match");
    return { valid: false, message: "Passwords do not match" };
  }

  // valid
  confirmPasswordInp.setCustomValidity("");
  return { valid: true, message: "✅" };
}

// ===== FIELD CONFIG =====
// maps each input to its validator, used for live validation and submit

const formFields = [
  { inputField: nameInp, validator: validateName },
  { inputField: emailInp, validator: validateEmail },
  { inputField: countryInp, validator: validateCountry, eventType: "change" },
  { inputField: postalCodeInp, validator: validatePostalCode },
  { inputField: passwordInp, validator: validatePassword },
  { inputField: confirmPasswordInp, validator: validateConfirmPassword },
];

// ===== LIVE VALIDATION =====
// wire each field's event to its validator
formFields.forEach(({ inputField, validator, eventType = "input" }) => {
  inputField.addEventListener(eventType, () => {
    showMessage(inputField, validator());
  });
});

// ===== SUBMIT =====
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // render messages for every field
  formFields.forEach(({ inputField, validator }) => {
    showMessage(inputField, validator());
  });

  if (form.checkValidity()) {
    showMessage(form, { valid: true, message: "✅ Form submitted 👍" });
  } else {
    showMessage(form, { valid: false, message: "❌ Form invalid" });
  }
});
