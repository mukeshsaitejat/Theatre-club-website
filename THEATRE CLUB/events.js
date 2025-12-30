const toggle = document.querySelector('.menu-toggle');
const drawer = document.querySelector('.nav-drawer');
const backdrop = document.querySelector('.backdrop');

toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  drawer.classList.toggle('open');
  backdrop.classList.toggle('show');
  document.body.classList.toggle('lock');
});

backdrop.addEventListener('click', () => {
  toggle.classList.remove('active');
  drawer.classList.remove('open');
  backdrop.classList.remove('show');
  document.body.classList.remove('lock');
});
