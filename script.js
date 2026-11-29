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

  let isValid = checkName();

  if (isValid) {
    insertErrMsg("✅ 👍", form);
  } else {
    insertErrMsg("⛔ please fill all the fields", form);
  }

  //   if (form.checkValidity()) {
  //     console.log(checkName());
  //     insertErrMsg("✅ 👍", form);
  //   } else {
  //     insertErrMsg("⛔ please fill all the fields", form);
  //   }
});

const checkName = () => {
  nameInp.setCustomValidity("");
  if (!nameInp.validity.valid) return false;

  const name = nameInp.value.trim();
  const onlyLetters = /^[A-Za-z]+$/; // Only alphabets, no spaces, no dots, no symbols

  if (!onlyLetters.test(name)) {
    insertErrMsg("Only alphabets are allowed ", nameInp);
    nameInp.setCustomValidity("only alphabets are allowed");
    return false;
  }
  return true;
};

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
    console.log(value);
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
