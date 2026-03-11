/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cursorDot  = document.createElement('div');
const cursorRing = document.createElement('div');
cursorDot.className  = 'cursor-dot';
cursorRing.className = 'cursor-ring';
document.body.append(cursorDot, cursorRing);

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

const hoverTargets = 'a, button, .card, .filter-btn, input, select, textarea';
document.addEventListener('mouseover', e => {
  if (e.target.closest(hoverTargets)) {
    cursorRing.classList.add('hovered');
  }
});
document.addEventListener('mouseout', e => {
  if (e.target.closest(hoverTargets)) {
    cursorRing.classList.remove('hovered');
  }
});

/* ============================================================
   NAV SCROLL STATE
   ============================================================ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ============================================================
   ACTIVE NAV LINK (highlight section in view)
   ============================================================ */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll(
  '.section-header, .card, .about-text, .about-portrait, ' +
  '.service-item, .contact-left, .contact-form, .stat'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================================
   WORK FILTERS
   ============================================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards      = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      const matches = filter === 'all' || card.dataset.category === filter;
      if (matches) {
        card.classList.remove('hidden');
        // stagger re-entrance
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ============================================================
   CONTACT FORM
   ============================================================ */
const form    = document.getElementById('contact-form');
const success = document.createElement('div');
success.className = 'form-success';
success.textContent = 'Message received — I\'ll be in touch soon.';
form.parentNode.insertBefore(success, form.nextSibling);

form.addEventListener('submit', e => {
  e.preventDefault();

  const btn = form.querySelector('.btn-submit');
  const nameVal  = form.querySelector('#name').value.trim();
  const emailVal = form.querySelector('#email').value.trim();
  const msgVal   = form.querySelector('#message').value.trim();

  if (!nameVal || !emailVal || !msgVal) return;

  btn.classList.add('sending');
  btn.querySelector('.btn-text').textContent = 'Sending…';

  // Simulate async send
  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('visible');
  }, 1200);
});

/* ============================================================
   SMOOTH HERO PARALLAX (subtle)
   ============================================================ */
const heroReel = document.querySelector('.reel-frame');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight && heroReel) {
    heroReel.style.transform = `translateY(${scrolled * 0.12}px)`;
  }
}, { passive: true });

/* ============================================================
   COUNTER ANIMATION (stats)
   ============================================================ */
const statNums = document.querySelectorAll('.stat-num');

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.textContent);
    const suffix = el.textContent.replace(/[0-9]/g, '');
    let current  = 0;
    const step   = Math.ceil(target / 40);

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current < target) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNums.forEach(el => countObserver.observe(el));
