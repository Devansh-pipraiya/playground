# 🛝 playground

> **This is a playground repo, not a project.**
> It's a scratchpad for learning and testing things. Nothing here is meant to be production-ready, and the contents get replaced regularly. Old experiments are removed to make room for new ones,<br>
> so use **Git history, tags and releases** to see earlier versions.

---

## 📦 Current contents

### Experiment: 👉 Form validation with the Constraint Validation API

▶️ 🌐 **[Live Preview](https://devansh-pipraiya.github.io/playground/)**

A sign-up form that combines native HTML validation attributes, the Constraint Validation API, and custom JavaScript rules. The form uses `novalidate`, so the browser's default popups are turned off and all messages are rendered by the script.

### 📝 Form fields

| Field            | Native constraints                                         | Custom rules (JS)                                                                                  |
| ---------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Name             | `required`, `minlength=2`, `maxlength=10`, `pattern="\S+"` | Letters only (`A-Z`, `a-z`)                                                                        |
| Email            | `type="email"`, `required`                                 | Must end with `@gmail.com`                                                                         |
| Country          | `required`                                                 | Fills the postal code placeholder for the selected country                                         |
| Postal code      | `required`                                                 | Format must match the selected country (India, USA, Canada, UK, Australia, Germany, Japan, Brazil) |
| Password         | `required`, `minlength=8`                                  | Needs an uppercase letter, a lowercase letter and a number                                         |
| Confirm password | `required`, `minlength=8`                                  | Must match the password                                                                            |

### ⚙️ Constraint Validation API features used

- `element.validity` and its flags: `valueMissing`, `typeMismatch`, `tooShort`, `tooLong`, `patternMismatch`
- `setCustomValidity()` for custom error states
- `form.checkValidity()` on submit

---

## 🎭 About the template

This repo was created from a project template: a starter for static sites using plain HTML, CSS and vanilla JS.

[🌐 creme-web-template Link](https://github.com/Devansh-pipraiya/creme-web-template)

What the template provides:

- [Normalize.css](https://necolas.github.io/normalize.css/) to avoid browser inconsistencies
- The [Axist](https://github.com/ruanmartinelli/axist) drop-in CSS library for decent default styling
- A starter structure: `index.html`, `script.js`, and a `css/` folder (`normalize.css`, `axist.css`, `styles.css`)

### 📌 Attributions

| Resource                  | Source                                                 |
| ------------------------- | ------------------------------------------------------ |
| Template                  | https://github.com/Devansh-pipraiya/creme-web-template |
| Normalize.css             | https://github.com/necolas/normalize.css               |
| Drop-in Axist CSS library | https://github.com/ruanmartinelli/axist                |
