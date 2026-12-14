
const operatorCounter = document.querySelector('#ready-count');

let fieldsStatus = {
  callsign: false,
  email: false,
  password: false,
  confirmPassword: false,
  terms: false
};

function updateReadyCount(field, isValid) {
  fieldsStatus[field] = isValid;

  let x = Object.values(fieldsStatus).filter(Boolean).length;

  operatorCounter.textContent = `${x}/5 ready`;
}

const callsignInput = document.querySelector('#callsign');
const callsignError = document.querySelector('#callsign-error');
const statusCallsign = document.querySelector('#status-callsign');
let callsignChecked = false;

function checkCallsign() {
  const value = callsignInput.value.trim();
  let isValid = false;

  if (value.length === 0) {
    callsignError.textContent = 'This field is required';
  } else if (value.length < 3) {
    callsignError.textContent = 'Use at least 3 characters';
  } else if (value.length > 20) {
    callsignError.textContent = 'Use 20 characters or fewer';
  } else if (!/^[A-Za-z0-9_-]+$/.test(value)) {
    callsignError.textContent = 'Use letters, numbers, _ or - only';
  } else {
    isValid = true;
  }

  callsignError.hidden = !callsignChecked || isValid;
  updateReadyCount('callsign', isValid);

  if (!callsignChecked) {
    statusCallsign.textContent = 'Pending';
    statusCallsign.className = 'status-pending';
  } else if (isValid) {
    statusCallsign.textContent = 'OK';
    statusCallsign.className = 'status-ok';
  } else {
    statusCallsign.textContent = 'Required';
    statusCallsign.className = 'status-required';
  }
}

callsignInput.addEventListener('blur', function () {
  callsignChecked = true;
  checkCallsign();
});

callsignInput.addEventListener('input', function () {
  if (callsignChecked) {
    checkCallsign();
  }
});

const emailInput = document.querySelector('#email');
const emailError = document.querySelector('#email-error');
const statusEmail = document.querySelector('#status-email');
let emailChecked = false;

function checkEmail() {
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isValid = false;

  if (value.length === 0) {
    emailError.textContent = 'This field is required';
  } else if (!emailPattern.test(value)) {
    emailError.textContent = 'Enter a valid email address';
  } else {
    isValid = true;
  }

  emailError.hidden = !emailChecked || isValid;
  updateReadyCount('email', isValid);

  if (!emailChecked) {
    statusEmail.textContent = 'Pending';
    statusEmail.className = 'status-pending';
  } else if (isValid) {
    statusEmail.textContent = 'OK';
    statusEmail.className = 'status-ok';
  } else {
    statusEmail.textContent = 'Required';
    statusEmail.className = 'status-required';
  }
}

emailInput.addEventListener('blur', function () {
  emailChecked = true;
  checkEmail();
});

emailInput.addEventListener('input', function () {
  if (emailChecked) {
    checkEmail();
  }
});

const passwordInput = document.querySelector('#password');
const passwordError = document.querySelector('#password-error');
const strengthContainer = document.querySelector('.strength');
const strengthSpans = document.querySelectorAll('.strength span');
const passwordConfirm = document.querySelector('#status-password');
let passwordChecked = false;

function getPasswordScore(value) {
  if (value.length < 8) return 0;

  let score = 0;
  if (value.length >= 8) score++;
  if (value.length >= 12) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[!@#$%^&*()+-]/.test(value)) score++;

  if (score > 4) score = 4;
  return score;
}

function checkPassword() {
  const value = passwordInput.value;
  const score = getPasswordScore(value);

  strengthSpans.forEach((span, index) => {
    span.classList.toggle('active', index < score);
  });

  strengthContainer.classList.remove('weak', 'fair', 'good', 'strong');

  if (score === 1) strengthContainer.classList.add('weak');
  else if (score === 2) strengthContainer.classList.add('fair');
  else if (score === 3) strengthContainer.classList.add('good');
  else if (score === 4) strengthContainer.classList.add('strong');

  const isValid = value.length >= 8;

  if (value.length === 0) {
    passwordError.textContent = 'Enter a password';
  } else if (!isValid) {
    passwordError.textContent = 'Use at least 8 characters';
  }

  passwordError.hidden = !passwordChecked || isValid;
  updateReadyCount('password', isValid);

  if (!passwordChecked) {
    passwordConfirm.textContent = 'Pending';
    passwordConfirm.className = 'status-pending';
  } else if (isValid) {
    passwordConfirm.textContent = 'OK';
    passwordConfirm.className = 'status-ok';
  } else {
    passwordConfirm.textContent = 'Required';
    passwordConfirm.className = 'status-required';
  }
}

passwordInput.addEventListener('blur', function () {
  passwordChecked = true;
  checkPassword();
});

passwordInput.addEventListener('input', function () {
  checkPassword();
});

const confirmInput = document.querySelector('#confirm-password');
const confirmError = document.querySelector('#confirm-error');
const confirmStatus = document.querySelector('#status-confirm');
let confirmChecked = false;

function checkConfirm() {
  const value = confirmInput.value;
  let isValid = value.length > 0 && value === passwordInput.value;

  if (value.length === 0) {
    confirmError.textContent = 'Confirm your password';
  } else if (!isValid) {
    confirmError.textContent = "Passwords don't match";
  }

  confirmError.hidden = !confirmChecked || isValid;
  updateReadyCount('confirmPassword', isValid);

  if (!confirmChecked) {
    confirmStatus.textContent = 'Pending';
    confirmStatus.className = 'status-pending';
  } else if (isValid) {
    confirmStatus.textContent = 'OK';
    confirmStatus.className = 'status-ok';
  } else {
    confirmStatus.textContent = 'Required';
    confirmStatus.className = 'status-required';
  }
}

confirmInput.addEventListener('blur', function () {
  confirmChecked = true;
  checkConfirm();
});

confirmInput.addEventListener('input', function () {
  if (confirmChecked) {
    checkConfirm();
  }
});

passwordInput.addEventListener('input', function () {
  if (confirmChecked) {
    checkConfirm();
  }
});

const togglePasswordBtn = document.querySelector('#toggle-password');
const toggleConfirmBtn = document.querySelector('#toggle-confirm');
const icon = togglePasswordBtn.querySelector('i');

togglePasswordBtn.addEventListener('click', function () {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePasswordBtn.setAttribute('aria-label', 'Hide password');
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    passwordInput.type = 'password';
    togglePasswordBtn.setAttribute('aria-label', 'Show password');
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
});

toggleConfirmBtn.addEventListener('click', function () {
  if (confirmInput.type === 'password') {
    confirmInput.type = 'text';
    toggleConfirmBtn.setAttribute('aria-label', 'Hide password');
  } else {
    confirmInput.type = 'password';
    toggleConfirmBtn.setAttribute('aria-label', 'Show password');
  }
});

const termsInput = document.querySelector('#terms');
const termsError = document.querySelector('#terms-error');
const termsStatus = document.querySelector('#status-terms');

termsInput.addEventListener('change', function () {
  const isValid = termsInput.checked;

  updateReadyCount('terms', isValid);

  if (isValid) {
    termsStatus.textContent = 'OK';
    termsStatus.className = 'status-ok';
    termsError.hidden = true;
  } else {
    termsError.hidden = false;
    termsStatus.textContent = 'Required';
    termsStatus.className = 'status-required';
  }
});

const form = document.querySelector('#signup');
const formStatus = document.querySelector('#form-status');
const submitButton = document.querySelector('#submit-button');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  callsignChecked = true;
  checkCallsign();

  emailChecked = true;
  checkEmail();

  passwordChecked = true;
  checkPassword();

  confirmChecked = true;
  checkConfirm();

  if (!termsInput.checked) {
    termsError.hidden = false;
  } else {
    termsError.hidden = true;
  }

  const visibleErrors = document.querySelectorAll('.error:not([hidden])');

  if (visibleErrors.length > 0) {
    formStatus.textContent = visibleErrors.length + ' fields need attention';

    const firstError = visibleErrors[0];
    const firstErrorId = firstError.id;
    const fieldId = firstErrorId.replace('-error', '');
    const firstInvalidInput = document.querySelector('#' + fieldId);

    if (firstInvalidInput) {
      firstInvalidInput.focus();
    }

    return;
  }

  formStatus.textContent = '';

  passwordInput.type = 'password';
  confirmInput.type = 'password';

  callsignInput.disabled = true;
  emailInput.disabled = true;
  passwordInput.disabled = true;
  confirmInput.disabled = true;
  termsInput.disabled = true;

  submitButton.disabled = true;
  submitButton.textContent = 'Transmitting_';

  setTimeout(function () {
    document.querySelector('.form').hidden = true;

    const successCallsign = document.querySelector('#success-callsign');
    successCallsign.textContent = callsignInput.value.trim();

    const successHeading = document.querySelector('.success p');
    successHeading.setAttribute('tabindex', '-1');

    const successView = document.querySelector('#success');
    successView.hidden = false;

    successHeading.focus();
  }, 1500);
});
