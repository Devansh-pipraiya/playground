const form = document.querySelector("form");
const nameInp = document.getElementById("name-input");
const emailInp = document.getElementById("email-input");
const countryInp = document.getElementById("country-input");
const postalCodeInp = document.getElementById("postal-code-input");
const passwordInp = document.getElementById("password-input");
const confirmPasswordInp = document.getElementById("cnf-password-input");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", (e) => {
  e.preventDefault();
});

function insertErrMsg(msg = "", inputEl) {
  const next = inputEl.nextElementSibling;
  if (next && next.classList.contains("error")) next.remove();

  const errMsg = document.createElement("span");
  errMsg.classList.add("error");
  errMsg.textContent = msg;
  inputEl.insertAdjacentElement("afterend", errMsg);
}

function attachValidation(inputEl, messages) {
  inputEl.addEventListener("input", () => {
    const value = inputEl.validity;
    // console.log(value);
    insertErrMsg("", inputEl);

    if (value.valueMissing) insertErrMsg(messages.valueMissing, inputEl);
    if (value.tooShort) insertErrMsg(messages.tooShort, inputEl);
    if (value.tooLong) insertErrMsg(messages.tooLong, inputEl);
    if (value.typeMismatch) insertErrMsg(messages.typeMismatch, inputEl);
    if (value.patternMismatch) insertErrMsg(messages.patternMismatch, inputEl);
    if (value.valid) insertErrMsg("✅ ", inputEl);
  });
}

attachValidation(nameInp, {
  valueMissing: "name is required*",
  tooShort: "name is too short",
  patternMismatch: "spaces are not allowed",
});

attachValidation(emailInp, {
  valueMissing: "email is required*",
  typeMismatch: "enter valid email ",
});

attachValidation(countryInp, {
  valueMissing: "country is required*",
});

attachValidation(passwordInp, {
  tooShort: "password must be 8 character",
});
attachValidation(confirmPasswordInp, {
  tooShort: "password must be 8 character",
});
