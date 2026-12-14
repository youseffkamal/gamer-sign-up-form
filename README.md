# NEONCORE — Gamer Sign-Up Form

A responsive, gaming-inspired registration form built with **HTML5, CSS3, and vanilla JavaScript**. The interface combines a neon visual style with interactive validation and real-time form feedback.

![NEONCORE desktop preview](screenshots/desktop-default.jpg)

## Overview

NEONCORE is a front-end sign-up experience for a fictional competitive-gaming network. Users can enter an operator callsign, email address, password, and password confirmation, then accept the terms to complete the registration flow.

> **Note:** This is a front-end demonstration. Form submission is simulated in the browser; the project does not connect to a backend or create real user accounts.

## Features

- Responsive layout for desktop, tablet, and mobile screens.
- Callsign validation: required, 3–20 characters, letters, numbers, underscores, and hyphens only.
- Email format validation.
- Password validation with a minimum length of 8 characters.
- Live password-strength feedback: Weak, Fair, Good, and Strong.
- Show/hide controls for both password fields.
- Confirm-password matching.
- Required terms acceptance.
- Live Operator ID status showing progress across the five required fields.
- Inline validation messages and visual error states.
- Simulated submission/transmitting state followed by a success screen.
- Accessible form labels, status announcements, and visible focus styling.

## Screenshots

### Default form

![Default form state](screenshots/desktop-default.jpg)

### Completed form

![Completed form state](screenshots/desktop-filled.jpg)

### Validation errors

![Form validation error state](screenshots/desktop-validation.jpg)

## Built With

- **HTML5** — semantic structure and form controls.
- **CSS3** — custom styling, responsive layout, and interaction states.
- **Vanilla JavaScript** — DOM manipulation, validation, password-strength feedback, and submission flow.
- **Orbitron** and **JetBrains Mono** — typography.
- **Font Awesome 6.5.1** — password visibility icons.

## Project Structure

```text
gamer-sign-up-form/
├── assets/
│   ├── fonts/
│   │   ├── jetbrains-mono/
│   │   └── orbitron/
│   └── images/
├── design/                 # Original design references and UI states
├── screenshots/            # Project screenshots
│   ├── desktop-default.jpg
│   ├── desktop-filled.jpg
│   └── desktop-validation.jpg
├── index.html
├── project.js
├── style.css
├── preview.jpg
└── README.md
```

## Run Locally

No dependencies, package installation, or build step are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/youseffkamal/gamer-sign-up-form.git
   ```

2. Open the project directory:

   ```bash
   cd gamer-sign-up-form
   ```

3. Open `index.html` in your browser, or launch it with the VS Code Live Server extension.

## Validation Rules

| Field | Requirement |
|---|---|
| Callsign | 3–20 characters; letters, numbers, `_`, and `-` |
| Email | Must pass the form's email format check |
| Password | At least 8 characters |
| Confirm password | Must match the password |
| Terms | Must be accepted |

The password-strength meter provides feedback; the actual password validation requirement is a minimum of 8 characters.

## Scope and Limitations

This project demonstrates client-side form behavior and interface design. It does not send form data to a server, store registrations, or implement authentication. Production registration would require server-side validation, secure password handling, and a backend service.

## Author

**Youssef Mohamed Kamal**

- GitHub: [@youseffkamal](https://github.com/youseffkamal)
- Portfolio: [youseffkamal.github.io](https://youseffkamal.github.io/)
