// Toggle mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

// Show whether the gym is open (6.00 am - 9.00 pm daily)
const hour = new Date().getHours();
document.getElementById('status').textContent =
  hour >= 6 && hour < 21 ? 'We are open now (until 9.00 pm).' : 'We are closed now (open daily from 6.00 am).';
