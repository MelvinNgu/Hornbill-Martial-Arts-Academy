// Toggle mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

const coaches = [
  ['Mauricio Gomez', 'Gym Owner / Head Martial Arts Coach', 'Coaches in all martial arts. 4th Dan Black Belt - Judo, 3rd Dan Black Belt - Jiu-jitsu, 1st Dan Black Belt - Karate. Accredited Muay Thai Coach.'],
  ['Vannessa Peter', 'Assistant Martial Arts Coach', '5th Dan Karate.'],
  ['Azwan Ahmad', 'Assistant Martial Arts Coach', '2nd Dan Black Belt - Jiu-jitsu, 1st Dan Black Belt - Judo.'],
  ['Jayziah Wan', 'Assistant Martial Arts Coach', 'Accredited Muay Thai Coach, 3rd Dan Black Belt - Karate.'],
  ['Sakinah Ali', 'Fitness Coach', 'BSc in Sports Science. Qualified in Health and Nutrition. Specialises in strength and conditioning for combat athletes.'],
  ['Harpreet Kaur', 'Fitness Coach', 'BSc in Physiotherapy, MSc in Sports Science.']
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
