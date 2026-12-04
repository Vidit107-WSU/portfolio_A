/* Task 1: Annual Membership Cost Display*/
const tierRadios = document.querySelectorAll('input[name="tier"]');
const annualCosts =  {community: 0, pro: 144, enterprise: 588};

let annualMessage = document.getElementById('annual-cost-message');
if (!annualMessage) {
    annualMessage = document.createElement('p');
  annualMessage.id = 'annual-cost-message';
  tierRadios[0].closest('fieldset').after(annualMessage);
}

function updateAnnualCost(event) {
  const tier = event.target.value.toLowerCase();
  annualMessage.textContent = 'Annual cost: $' + annualCosts[tier] + '/yr';
}

tierRadios.forEach(function (radio) {
  radio.addEventListener('change', updateAnnualCost);
});

/* ---------- Task 2: Show / Hide Password Toggle ---------- */
const passwordInput = document.getElementById('password');

let showPasswordCheckbox = document.getElementById('show-password-checkbox');
if (!showPasswordCheckbox) {
  showPasswordCheckbox = document.createElement('input');
  showPasswordCheckbox.type = 'checkbox';
  showPasswordCheckbox.id = 'show-password-checkbox';

  const showPasswordLabel = document.createElement('label');
  showPasswordLabel.htmlFor = 'show-password-checkbox';
  showPasswordLabel.textContent = 'Show password';

  passwordInput.after(showPasswordCheckbox);
  showPasswordCheckbox.after(showPasswordLabel);
}

showPasswordCheckbox.addEventListener('change', function () {
  if (showPasswordCheckbox.checked) {
    passwordInput.type = 'text';
  } else {
    passwordInput.type = 'password';
  }
});

/* ---------- Task 3: Textarea Character Counter ---------- */
const comments = document.getElementById('comments');

let charCounter = document.getElementById('char-counter');
if (!charCounter) {
  charCounter = document.createElement('span');
  charCounter.id = 'char-counter';
  comments.after(charCounter);
}

comments.addEventListener('input', function () {
  charCounter.textContent = comments.value.length + ' characters';
});

/* ---------- Task 4: In-Page Error Validation Before Submit ---------- */
const form = document.getElementById('registration-form');

let errorContainer = document.getElementById('error-container');
if (!errorContainer) {
  errorContainer = document.createElement('div');
  errorContainer.id = 'error-container';
  form.prepend(errorContainer);
}

function handleFormSubmit(event) {
  const errors = [];

  const fullName = document.getElementById('full-name').value.trim();
  const email = document.getElementById('email').value.trim();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const terms = document.getElementById('terms');

  // Rule 1: full legal name, minimum 2 characters
  if (fullName.length < 2) {
    errors.push('Full Legal Name must be at least 2 characters.');
  }

  // Rule 2: email must match user@domain.com format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.push('Primary Email Address must be a valid email (e.g. user@domain.com).');
  }

  // Rule 3: username between 4 and 20 characters
  if (username.length < 4 || username.length > 20) {
    errors.push('Preferred Username must be between 4 and 20 characters.');
  }

  // Rule 4: password minimum 8 characters
  if (password.length < 8) {
    errors.push('Account Password must be at least 8 characters.');
  }

  // Rule 5: terms must be accepted
  if (!terms.checked) {
    errors.push('You must agree to the Terms of Service and Privacy Policy.');
  }

  // clear any old errors first
  errorContainer.textContent = '';
  errorContainer.removeAttribute('style');

  if (errors.length > 0) {
    event.preventDefault();   // cancel the submission

    const list = document.createElement('ul');
    list.style.paddingLeft = '1.5rem';

    errors.forEach(function (message) {
      const item = document.createElement('li');
      item.textContent = message;
      list.appendChild(item);
    });

    errorContainer.appendChild(list);

    // styled error box
    errorContainer.style.backgroundColor = '#f8d7da';
    errorContainer.style.color = '#dc3545';
    errorContainer.style.border = '1px solid #dc3545';
    errorContainer.style.borderRadius = '4px';
    errorContainer.style.padding = '1rem';

    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

form.addEventListener('submit', handleFormSubmit);
