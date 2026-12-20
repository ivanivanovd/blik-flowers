const form = document.querySelector('#order-demo');
const draft = document.querySelector('#draft');
const bouquet = document.querySelector('#bouquet-choice');
const date = document.querySelector('#order-date');
const budget = document.querySelector('#order-budget');
const notes = document.querySelector('#order-notes');
form.hidden = false;
document.querySelectorAll('[data-bouquet]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    bouquet.value = link.dataset.bouquet;
    draft.hidden = true;
    document.querySelector('#order-title').focus({preventScroll:true});
  });
});
form.addEventListener('input', () => { draft.hidden = true; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const [year, month, day] = date.value.split('-');
  document.querySelector('#draft-bouquet').textContent = bouquet.selectedOptions[0].textContent;
  document.querySelector('#draft-date').textContent = [day, month, year].join('.');
  document.querySelector('#draft-budget').textContent = budget.value ? new Intl.NumberFormat('ru-RU').format(budget.valueAsNumber) + ' ₽' : 'Обсудить с флористом';
  document.querySelector('#draft-notes').textContent = notes.value.trim() || 'Без пожеланий';
  draft.hidden = false;
  document.querySelector('#draft-title').focus();
});
document.querySelector('#edit-draft').addEventListener('click', () => {
  draft.hidden = true;
  bouquet.focus();
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.statement-grid,.section-heading,.tile,.process-copy,.finale-intro,.bouquet-scene').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
} else document.querySelector('.bouquet-scene').classList.add('visible');

if ('IntersectionObserver' in window) {
  const garden = document.querySelector('.title-garden');
  const gardenObserver = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= .2) garden.classList.add('garden-growing');
    if (!entry.isIntersecting) garden.classList.remove('garden-growing');
  }, { threshold: [0, .2] });

  garden.classList.add('garden-replay');
  gardenObserver.observe(garden);
}
