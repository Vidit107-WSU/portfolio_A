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

