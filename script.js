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
  document.querySelectorAll('.statement-grid,.section-heading,.tile,.process-copy,.finale-intro').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
  const bouquet = document.querySelector('.bouquet-assembly');
  const bouquetObserver = new IntersectionObserver(([entry], self) => {
    if (entry.intersectionRatio < .45) return;
    bouquet.classList.add('visible');
    self.disconnect();
  }, { threshold: .45 });
  bouquet.classList.add('bouquet-armed');
  bouquetObserver.observe(bouquet);
}
