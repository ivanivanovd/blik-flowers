const dialog = document.querySelector('#demo-dialog');
document.querySelectorAll('.demo-link').forEach(button => button.addEventListener('click', () => {
  const platform = button.dataset.platform;
  dialog.querySelector('h2').textContent = `Здесь может быть ваш ${platform}`;
  dialog.querySelector('p').textContent = `Это демонстрационный сайт. На настоящем сайте кнопка откроет ${platform} цветочной студии для обсуждения заказа.`;
  dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.querySelector('.dialog-ok').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.statement-grid,.section-heading,.tile,.process-copy,.finale-intro,.bouquet-scene').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
} else document.querySelector('.bouquet-scene').classList.add('visible');

const hoverMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const hero = document.querySelector('.hero');
const garden = hero.querySelector('.flower-title');
hero.addEventListener('pointermove', event => {
  if (!hoverMotion.matches || event.pointerType !== 'mouse') return;
  const bounds = hero.getBoundingClientRect();
  const position = (event.clientX - bounds.left) / bounds.width - .5;
  garden.style.setProperty('--lean', `${position * 6}deg`);
});
hero.addEventListener('pointerleave', () => garden.style.removeProperty('--lean'));
hoverMotion.addEventListener('change', () => garden.style.removeProperty('--lean'));
