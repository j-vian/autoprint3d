// SPA view switching for AutoPrint 3D
const views = document.querySelectorAll('.view');
const links = document.querySelectorAll('[data-link]');
const nav = document.getElementById('nav');
const menuBtn = document.querySelector('.menu-btn');

function closeMenu() {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

// Show the page named in the address, e.g. index.html#about
function showView() {
  const name = location.hash.slice(1) || 'home';
  const target = document.querySelector(`[data-view="${name}"]`) || views[0];

  views.forEach(view => (view.hidden = view !== target));

  links.forEach(link => {
    if (link.dataset.link === target.dataset.view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  document.title = `${target.dataset.title} | AutoPrint 3D`;
  closeMenu();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => {
  showView();
  document.getElementById('main').focus({ preventScroll: true }); // for keyboard users
});

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

// Fade sections in as they are scrolled into view
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
}

showView();

// ===== BATCH 2: Quote demo =====
const quoteForm = document.getElementById('quote-form');
const fileInput = document.getElementById('file-input');
const dropZone = document.getElementById('drop-zone');
const weightInput = document.getElementById('weight');
const quoteDone = document.getElementById('quote-done');
let fileName = 'bracket.stl';

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function updateQuote() {
  const weight = Math.max(Number(weightInput.value) || 0, 0);
  const total = Math.max(weight, 100) * 0.3; // minimum order is 100 g
  const runner = quoteForm.elements.collection.value === 'runner';

  setText('sum-file', fileName);
  setText('sum-weight', weight < 100 ? `${weight} g (charged as 100 g)` : `${weight} g`);
  setText('sum-delivery', runner ? '[TBC]' : 'Free');
  setText('sum-total', `RM${total.toFixed(2)}${runner ? ' + delivery' : ''}`);
  quoteDone.hidden = true; // details changed, so clear the old confirmation
}

function chooseFile(file) {
  if (!file) return;
  if (!/\.(stl|step|stp)$/i.test(file.name)) {
    setText('file-note', `"${file.name}" is not an STL or STEP file. Still using ${fileName}.`);
    return;
  }
  fileName = file.name;
  setText('file-note', `Selected: ${fileName}`);
  updateQuote();
}

fileInput.addEventListener('change', () => {
  chooseFile(fileInput.files[0]);
  fileInput.value = '';
});

dropZone.addEventListener('dragover', event => {
  event.preventDefault();
  dropZone.classList.add('over');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('over'));
dropZone.addEventListener('drop', event => {
  event.preventDefault();
  dropZone.classList.remove('over');
  chooseFile(event.dataTransfer.files[0]);
});

quoteForm.addEventListener('input', updateQuote);

quoteForm.addEventListener('submit', event => {
  event.preventDefault(); // nothing is sent
  updateQuote();
  const total = document.getElementById('sum-total').textContent;
  setText('quote-done-text', `Sample quote for ${fileName}: ${total}. No real order was submitted.`);
  quoteDone.hidden = false;
  quoteDone.scrollIntoView({ block: 'nearest' });
});

// ===== BATCH 2: Contact demo =====
const contactForm = document.getElementById('contact-form');
const contactDone = document.getElementById('contact-done');

contactForm.addEventListener('submit', event => {
  event.preventDefault(); // nothing is sent
  contactForm.reset();
  contactDone.hidden = false;
  contactDone.scrollIntoView({ block: 'nearest' });
});
contactForm.addEventListener('input', () => (contactDone.hidden = true));