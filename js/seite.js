// Leistungen: am grossen Schirm wechselt das Foto, am Telefon klappt die Zeile auf.
const items = [...document.querySelectorAll('.care-item')];
const photos = [...document.querySelectorAll('.care-list__photo img')];
const phone = matchMedia('(max-width: 47.99rem)');
const activate = (i) => {
  items.forEach((el, n) => el.classList.toggle('is-active', n === i));
  photos.forEach((el, n) => el.classList.toggle('is-active', n === i));
  if (!phone.matches) items.forEach((el, n) => el.querySelector('button').setAttribute('aria-pressed', String(n === i)));
};
const setMode = () => {
  items.forEach((el) => {
    const b = el.querySelector('button');
    if (phone.matches) { b.removeAttribute('aria-pressed'); b.setAttribute('aria-expanded', String(el.classList.contains('is-open'))); }
    else { b.removeAttribute('aria-expanded'); b.setAttribute('aria-pressed', String(el.classList.contains('is-active'))); }
  });
};
items.forEach((el, i) => {
  const b = el.querySelector('button');
  b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !phone.matches) activate(i); });
  b.addEventListener('focus', () => { if (!phone.matches) activate(i); });
  b.addEventListener('click', () => {
    if (phone.matches) b.setAttribute('aria-expanded', String(el.classList.toggle('is-open')));
    else activate(i);
  });
});
phone.addEventListener('change', setMode);
setMode();

// Formular: prüft die Angaben. Solange data-endpoint leer ist, wird nichts gesendet, und das steht auch da.
const form = document.querySelector('.form');
const status = form.querySelector('.form__status');
const checks = {
  name: (v) => (v ? '' : 'Bitte schreiben Sie Ihren Namen.'),
  telefon: (v) => (/^[+\d][\d\s/()-]{5,}$/.test(v) ? '' : 'Bitte geben Sie eine Telefonnummer für den Rückruf an.'),
};
const check = (key) => {
  const field = form.elements[key];
  const text = checks[key](field.value.trim());
  document.getElementById(`${key}-fehler`).textContent = text;
  if (text) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
  return !text;
};
Object.keys(checks).forEach((key) => form.elements[key].addEventListener('input', () => { if (form.elements[key].hasAttribute('aria-invalid')) check(key); }));
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = '';
  const bad = Object.keys(checks).filter((key) => !check(key));
  if (bad.length) { form.elements[bad[0]].focus(); return; }
  if (!form.dataset.endpoint) { status.textContent = 'Es wurde nichts gesendet: Das Formular ist noch nicht angeschlossen. Bitte rufen Sie uns an: 01 712 54 16.'; return; }
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const r = await fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) });
    if (!r.ok) throw new Error(r.status);
    status.textContent = 'Danke, Ihre Anfrage ist angekommen. Wir rufen Sie zurück.';
    form.reset();
  } catch { status.textContent = 'Das hat nicht geklappt. Bitte rufen Sie uns an: 01 712 54 16.'; }
  button.disabled = false;
});
