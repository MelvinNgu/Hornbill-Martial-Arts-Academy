// Toggle mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

const coaches = [
  { name: "Mauricio Gomez", role: "Gym Owner / Head Martial Arts Coach", photo: "images/coach1.jpg" },
  { name: "Vannesa Peter",  role: "Assistant Martial Arts Coach",         photo: "images/coach2.jpg" },
  { name: "Azwan Ahmad",    role: "Assistant Martial Arts Coach",         photo: "images/coach3.jpg" },
  { name: "Jayziah Wan",    role: "Assistant Martial Arts Coach",         photo: "images/coach4.jpg" },
  { name: "Sakinah Ali",    role: "Fitness Coach",                        photo: "images/coach5.jpg" },
  { name: "Harpreet Kaur",  role: "Fitness Coach",                        photo: "images/coach6.jpg" }
];
const box = document.getElementById('coaches');

// Build instructor cards
box.innerHTML = coaches.map(c =>
  '<div class="card"><h3>' + c[0] + '</h3><p>' + c[1] + '</p>' +
  '<button class="chip">View details</button><p hidden>' + c[2] + '</p></div>'
).join('');

// Show / hide details
box.addEventListener('click', e => {
  if (e.target.tagName !== 'BUTTON') return;
  const info = e.target.nextElementSibling;
  info.hidden = !info.hidden;
  e.target.textContent = info.hidden ? 'View details' : 'Hide details';
});
