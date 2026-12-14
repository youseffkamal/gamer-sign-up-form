# NEONCORE — Gamer Sign-Up Form

A responsive, gaming-inspired registration interface built with **HTML, CSS, and vanilla JavaScript**. The project focuses on interactive form validation, password feedback, and clear status updates in a neon-themed UI.

![NEONCORE project preview](screenshots/project-preview.jpg)

## Overview

NEONCORE is a front-end sign-up experience for a fictional competitive-gaming network. Users can enter an operator callsign, email address, password, and password confirmation, then accept the terms to complete the simulated registration flow.

This is a **client-side project**. It does not connect to a backend or create a real user account.

## Features

- **Responsive layout** for desktop, tablet, and mobile screens.
- **Calls​​ign validation**: required field, 3–20 characters, and letters, numbers, underscores, or hyphens only.
- **Email validation** with a basic format check.
- **Password validation** requiring at least 8 characters.
- **Password strength meter** with Weak, Fair, Good, and Strong levels.
- **Password visibility toggles** for the password and confirmation fields.
- **Password confirmation** to check that both password values match.
- **Terms acceptance** required before successful submission.
- **Operator ID readout** that tracks the validity of the five registration requirements.
- **Submission feedback** with invalid-field announcements, a simulated transmitting state, and a success view.
- Accessibility-minded markup with labels, descriptive text, live status announcements, and visible focus styling.

## Built With

- **HTML5** — semantic page structure and form controls.
- **CSS3** — custom styling, responsive breakpoints, and visual states.
- **Vanilla JavaScript** — DOM interaction, validation, password scoring, and submission flow.
- **Google Fonts** — Orbitron and JetBrains Mono.
- **Font Awesome 6.5.1** — eye icons for password visibility controls.

## Project Structure

```text
gamer-sign-up-form/
├── assets/
│   ├── fonts/
│   │   ├── jetbrains-mono/
│   │   └── orbitron/
│   └── images/
├── design/                 # Challenge design references and UI states
├── screenshots/
│   └── project-preview.jpg
├── index.html
├── project.js
├── style.css
├── preview.jpg
└── README.md
```

## Run Locally

No package installation or build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/youseffkamal/gamer-sign-up-form.git
   ```

2. Open the project folder:

   ```bash
   cd gamer-sign-up-form
   ```

3. Open `index.html` in your browser, or use the Live Server extension in VS Code.

## Validation Rules

| Field | Rule |
|---|---|
| Callsign | 3–20 characters; letters, numbers, `_`, and `-` |
| Email | Must match the project's email format check |
| Password | At least 8 characters |
| Confirm password | Must match the password |
| Terms | Must be accepted |

The strength meter is advisory; the actual password requirement is a minimum of 8 characters.

## Important Note

The successful submission is simulated in the browser. The form does not send data to a server, persist registrations, or provide real authentication.

## Author

**Youssef Mohamed Kamal**

- GitHub: [@youseffkamal](https://github.com/youseffkamal)
- Portfolio: [youseffkamal.github.io](https://youseffkamal.github.io/)
