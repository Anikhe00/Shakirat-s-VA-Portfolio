/* ============================================================
   SHAKIRAT AKANJI — Portfolio JS
   ============================================================ */

// ── Scroll Reveal ───────────────────────────────────────────
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything immediately if IntersectionObserver unsupported
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }

  reveals.forEach(el => el.classList.add('animate'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  reveals.forEach(el => observer.observe(el));
})();


// ── Contact Form Submit ─────────────────────────────────────
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = form.querySelector('.form-submit');
    if (!btn) return;

    const originalText = btn.textContent;

    // Show sending state
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate a short delay (replace with real submission logic if needed)
    setTimeout(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#22c55e';

      // Reset form fields
      form.reset();

      // Restore button after a few seconds
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    }, 1200);
  });
})();


// ── Active Nav Link on Scroll ───────────────────────────────
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle(
              'nav-active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(section => observer.observe(section));
})();