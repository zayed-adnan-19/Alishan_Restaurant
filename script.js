// Mobile Menu Toggle
const toggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Scroll Animation
const fadeElements = document.querySelectorAll('.fade');

function handleScroll() {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', handleScroll);

// Order Form
const form = document.getElementById('orderForm');
const msg = document.getElementById('message');

form.addEventListener('submit', e => {
  e.preventDefault();
  msg.textContent = "✅ Order received! We'll contact you soon.";
  form.reset();
});
