const menuToggle = document.querySelector('.menu-toggle');
const drawer = document.querySelector('.nav-drawer');
const backdrop = document.querySelector('.backdrop');
const body = document.body;

/* TOGGLE MENU */
menuToggle.addEventListener('click', () => {
  drawer.classList.toggle('open');
  backdrop.classList.toggle('show');
  body.classList.toggle('lock');
});

/* CLOSE ON BACKDROP */
backdrop.addEventListener('click', closeMenu);

function closeMenu() {
  drawer.classList.remove('open');
  backdrop.classList.remove('show');
  body.classList.remove('lock');
}

/* AUTO ACTIVE LINK */
const currentPage = location.pathname.split('/').pop() || "index.html";

document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});
window.addEventListener('scroll', () => {
  document.querySelector('.navbar')
    .classList.toggle('scrolled', window.scrollY > 20);
});
