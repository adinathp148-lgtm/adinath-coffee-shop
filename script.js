// ── Smooth active nav link highlight on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#c07940';
    }
  });
});

// ── Navbar shadow on scroll ──
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.boxShadow = '0 4px 20px rgba(44,26,14,0.12)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

// ── Fade-in on scroll for cards ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.menu-card, .gal-item, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ── Mobile nav toggle (hamburger) ──
const navEl = document.querySelector('nav');
const hamburger = document.createElement('button');
hamburger.innerHTML = '☰';
hamburger.style.cssText = `
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #2c1a0e;
`;
navEl.appendChild(hamburger);

const mobileMenu = document.createElement('div');
mobileMenu.style.cssText = `
  display: none;
  position: fixed;
  top: 65px; left: 0; right: 0;
  background: rgba(245,237,224,0.98);
  padding: 1.5rem 5%;
  flex-direction: column;
  gap: 1.2rem;
  z-index: 99;
  border-bottom: 1px solid rgba(192,121,64,0.2);
`;
['About','Menu','Gallery','Contact'].forEach(item => {
  const a = document.createElement('a');
  a.href = `#${item.toLowerCase()}`;
  a.textContent = item;
  a.style.cssText = `
    font-size: 1rem; text-transform: uppercase;
    letter-spacing: 0.1em; color: #2c1a0e;
    text-decoration: none; font-weight: 500;
  `;
  a.addEventListener('click', () => { mobileMenu.style.display = 'none'; isOpen = false; hamburger.innerHTML = '☰'; });
  mobileMenu.appendChild(a);
});
document.body.appendChild(mobileMenu);

let isOpen = false;
hamburger.addEventListener('click', () => {
  isOpen = !isOpen;
  mobileMenu.style.display = isOpen ? 'flex' : 'none';
  hamburger.innerHTML = isOpen ? '✕' : '☰';
});

// Show hamburger only on mobile
function checkMobile() {
  hamburger.style.display = window.innerWidth <= 768 ? 'block' : 'none';
  if (window.innerWidth > 768) { mobileMenu.style.display = 'none'; isOpen = false; hamburger.innerHTML = '☰'; }
}
checkMobile();
window.addEventListener('resize', checkMobile);
