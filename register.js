// Toggle mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

const form = document.getElementById('form');
const $ = id => document.getElementById(id);

form.addEventListener('submit', e => {
  e.preventDefault();
  const errors = {
    fullname: /^\p{L}[\p{L} .'\/@-]+$/u.test($('fullname').value.trim()) ? '' : 'Enter your full name.',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('email').value.trim()) ? '' : 'Enter a valid email address, like name@example.com.',
    password: /^(?=.*\d).{8,}$/.test($('password').value) ? '' : 'Use at least 8 characters, including a number.',
    confirm: $('confirm').value && $('confirm').value === $('password').value ? '' : 'Passwords do not match.'
  };
  let ok = true;
  for (const id in errors) {
    $(id + '-error').textContent = errors[id];
    $(id).classList.toggle('bad', errors[id] !== '');
    if (errors[id]) ok = false;
  }
  if (ok) {
    $('msg').textContent = 'Account created. Welcome, ' + $('fullname').value.trim() + '!';
    form.reset();
  } else {
    $('msg').textContent = '';
  }
});
