// Toggle mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

const coaches = [
  ['Mauricio Gomez', 'Gym Owner / Head Martial Arts Coach', 'Coaches in all martial arts. 4th Dan Black Belt - Judo, 3rd Dan Black Belt - Jiu-jitsu, 1st Dan Black Belt - Karate. Accredited Muay Thai Coach.', 'images/coach1.jpg'],
  ['Vannessa Peter', 'Assistant Martial Arts Coach', '5th Dan Karate.', 'images/coach2.jpg'],
  ['Azwan Ahmad', 'Assistant Martial Arts Coach', '2nd Dan Black Belt - Jiu-jitsu, 1st Dan Black Belt - Judo.', 'images/coach3.jpg'],
  ['Jayziah Wan', 'Assistant Martial Arts Coach', 'Accredited Muay Thai Coach, 3rd Dan Black Belt - Karate.', 'images/coach4.jpg'],
  ['Sakinah Ali', 'Fitness Coach', 'BSc in Sports Science. Qualified in Health and Nutrition. Specialises in strength and conditioning for combat athletes.', 'images/coach5.jpg'],
  ['Harpreet Kaur', 'Fitness Coach', 'BSc in Physiotherapy, MSc in Sports Science.', 'images/coach6.jpeg']
];
const box = document.getElementById('coaches');

// Build instructor cards
box.innerHTML = coaches.map(c =>
  '<div class="card">' +
  '<img class="coach-photo" src="' + c[3] + '" alt="' + c[0] + '">' +
  '<h3>' + c[0] + '</h3><p>' + c[1] + '</p>' +
  '<button class="chip">View details</button><p hidden>' + c[2] + '</p></div>'
).join('');

// Show / hide details
box.addEventListener('click', e => {
  if (e.target.tagName !== 'BUTTON') return;
  const info = e.target.nextElementSibling;
  info.hidden = !info.hidden;
  e.target.textContent = info.hidden ? 'View details' : 'Hide details';
});