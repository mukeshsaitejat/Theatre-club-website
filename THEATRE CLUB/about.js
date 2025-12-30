const toggle = document.querySelector('.menu-toggle');
const drawer = document.querySelector('.nav-drawer');
const backdrop = document.querySelector('.backdrop');

/* NAV DRAWER */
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

/* IMAGE FLOW */
const images = [
  "assests/images/flow/img1.jpg",
  "assests/images/flow/img2.jpg",
  "assests/images/flow/img3.jpg",
  "assests/images/flow/img4.jpg",
  "assests/images/flow/img5.jpg",
  "assests/images/flow/img6.jpg",
  "assests/images/flow/img7.jpg",
  "assests/images/flow/img8.jpg",
  "assests/images/flow/img9.jpg",
  "assests/images/flow/img10.jpg",
  "assests/images/flow/img11.jpg"
];

const columns = [
  document.getElementById("col1"),
  document.getElementById("col2"),
  document.getElementById("col3")
];

images.forEach((src, i) => {
  const img = document.createElement("img");
  img.src = src;
  columns[i % columns.length].appendChild(img);
});

columns.forEach(col => col.innerHTML += col.innerHTML);
if (window.innerWidth > 768) {
  let current = window.scrollY;
  let target = current;
  let isScrolling = false;

  window.addEventListener("scroll", () => {
    target = window.scrollY;
    if (!isScrolling) requestAnimationFrame(update);
  });

  function update() {
    isScrolling = true;
    current += (target - current) * 0.12;

    if (Math.abs(target - current) < 0.5) {
      current = target;
      isScrolling = false;
      return; // ✅ STOP LOOP
    }
  }
}
