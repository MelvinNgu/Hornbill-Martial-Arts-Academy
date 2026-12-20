// Toggle mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

const data = {
  members: [
    ['Basic', 'RM45/month', '1 martial art - 2 sessions per week'],
    ['Intermediate', 'RM60/month', '1 martial art - 3 sessions per week'],
    ['Advanced', 'RM75/month', 'Any 2 martial arts - 5 sessions per week'],
    ['Elite', 'RM100/month', 'Unlimited classes'],
    ['Junior', 'RM45/month', 'All kids martial arts sessions']
  ],
  services: [
    ['Private martial arts tuition', 'RM25/hour', 'One-to-one coaching'],
    ["Beginners' self-defence course", 'RM300', 'Six weeks, 2 x 1-hour sessions per week'],
    ['Fitness room', 'RM10/visit', 'Use of the fitness room'],
    ['Personal fitness training', 'RM60/hour', 'One-to-one with a fitness coach']
  ]
};
let type = 'members';
const plans = document.getElementById('plans');

// Draw the plan cards
function showPlans() {
  const current = localStorage.getItem('plan');
  plans.innerHTML = data[type].map(p =>
    '<div class="card row' + (p[0] === current ? ' selected' : '') + '"><div><h3>' + p[0] + '</h3>' +
    '<p>' + p[1] + '<br>' + p[2] + '</p></div>' +
    (type === 'members' ? '<button class="btn" data-plan="' + p[0] + '">Join</button>' : '') + '</div>'
  ).join('');
  document.getElementById('plan').textContent = current || 'None';
  document.getElementById('expiry').textContent = localStorage.getItem('expiry') || '-';
}

// Switch between memberships and services
document.getElementById('types').addEventListener('click', e => {
  if (e.target.tagName !== 'BUTTON') return;
  type = e.target.dataset.type;
  document.querySelectorAll('#types .chip').forEach(c => c.classList.toggle('active', c === e.target));
  showPlans();
});

// Join a plan (demo only: saved in this browser, expires in 1 month)
plans.addEventListener('click', e => {
  if (!e.target.dataset.plan) return;
  const end = new Date();
  end.setMonth(end.getMonth() + 1);
  localStorage.setItem('plan', e.target.dataset.plan);
  localStorage.setItem('expiry', end.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }));
  showPlans();
});

// Change plan: clear current plan and go back to the list
document.getElementById('change').addEventListener('click', () => {
  localStorage.removeItem('plan');
  localStorage.removeItem('expiry');
  showPlans();
  window.scrollTo({ top: 0 });
});

showPlans();
