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

