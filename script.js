/* ================================================
   Sanjaykumar Kumhar — Portfolio Scripts
   File: script.js
   ================================================ */

// ── Scroll Reveal ──────────────────────────────
// Watches .reveal elements and adds .in when they enter the viewport
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target); // only animate once
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));


// ── Resume Download ─────────────────────────────
// Place your resume PDF named "Sanjaykumar_Kumhar_Resume.pdf"
// in the same folder as index.html.
// The .btn-green buttons with the download attribute will handle it automatically.
// If you need to trigger it programmatically, call: downloadResume()
function downloadResume() {
  const link = document.createElement('a');
  link.href     = 'Sanjaykumar_Kumhar_Resume.pdf';
  link.download = 'Sanjaykumar_Kumhar_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}


// ── Active nav link highlight on scroll ────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('nav ul a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.style.color = '');
        const active = document.querySelector(`nav ul a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--cyan)';
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((s) => sectionObserver.observe(s));
