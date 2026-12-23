// Kopfzeile wird fest, sobald die Seite unter ihr weitergescrollt ist.
const headers = document.querySelectorAll('.header');
let queued = false;
const paint = () => {
  queued = false;
  headers.forEach((h) => {
    const start = (h.closest('.variant') || document.body).getBoundingClientRect().top;
    h.classList.toggle('is-solid', start < -8);
  });
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
paint();

// Der feste Knopf erscheint erst, wenn kein Hauptknopf mehr im Bild ist.
const bar = document.querySelector('.bar');
const seen = new Set();
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
  bar.classList.toggle('is-away', seen.size > 0);
});
document.querySelectorAll('[data-main]').forEach((b) => io.observe(b));

// Menü schliesst nach der Auswahl und mit Escape.
document.querySelectorAll('.menu').forEach((m) => {
  m.addEventListener('click', (e) => { if (e.target.closest('a')) m.open = false; });
  m.addEventListener('keydown', (e) => { if (e.key === 'Escape' && m.open) { m.open = false; m.querySelector('summary').focus(); } });
});
