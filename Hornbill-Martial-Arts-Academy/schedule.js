// Toggle mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
// [time, Mon, Tue, Wed, Thu, Fri, Sat, Sun] - empty = no class
const slots = [
  ['6.00-7.30 am',  'Jiu-jitsu', 'Karate', 'Judo', 'Jiu-jitsu', 'Muay Thai', '', ''],
  ['8.00-10.00 am', 'Muay Thai', 'Private tuition', 'Private tuition', 'Private tuition', 'Jiu-jitsu', 'Private tuition', 'Private tuition'],
  ['10.30 am-12.00 pm', 'Private tuition', 'Private tuition', 'Private tuition', 'Private tuition', 'Private tuition', 'Judo', 'Karate'],
  ['1.00-2.30 pm',  'Open mat', 'Open mat', 'Open mat', 'Open mat', 'Open mat', 'Karate', 'Judo'],
  ['3.00-5.00 pm',  'Kids jiu-jitsu', 'Kids judo', 'Kids karate', 'Kids jiu-jitsu', 'Kids judo', 'Muay Thai', 'Jiu-jitsu'],
  ['5.30-7.00 pm',  'Karate', 'Muay Thai', 'Judo', 'Jiu-jitsu', 'Muay Thai', '', ''],
  ['7.00-9.00 pm',  'Jiu-jitsu', 'Judo', 'Jiu-jitsu', 'Karate', 'Private tuition', '', '']
];
const chips = document.getElementById('days');
const list = document.getElementById('list');

// Show classes for one day (-1 = all days)
function show(day) {
  let html = '';
  days.forEach((name, i) => {
    if (day !== -1 && day !== i) return;
    html += '<h2>' + name + '</h2>';
    slots.filter(s => s[i + 1]).forEach(s => {
      html += '<div class="card row"><div><h3>' + s[i + 1] + '</h3><p>' + s[0] + '</p></div>' +
              '<button class="btn">Book</button></div>';
    });
  });
  list.innerHTML = html;
}

// Filter chips
chips.innerHTML = '<button class="chip active">All</button>' +
  days.map(d => '<button class="chip">' + d.slice(0, 3) + '</button>').join('');
chips.addEventListener('click', e => {
  if (e.target.tagName !== 'BUTTON') return;
  const all = Array.from(chips.children);
  all.forEach(c => c.classList.remove('active'));
  e.target.classList.add('active');
  show(all.indexOf(e.target) - 1);
});

// Book button
list.addEventListener('click', e => {
  if (e.target.classList.contains('btn')) {
    e.target.textContent = 'Booked';
    e.target.disabled = true;
  }
});

show(-1);
