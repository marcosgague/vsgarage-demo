(async () => {
  if (!window.Motion || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const photo = document.querySelector('.hero__foto img');
  await photo.decode().catch(() => {});
  if (location.hash || window.scrollY) return;
  const { animate, stagger } = Motion;
  const ease = [.22, .65, .25, 1];
  animate(photo, { transform: ['scale(1.11)', 'scale(1)'] }, { duration: 2.2, ease });
  animate('.hero__contenido > *', {
    opacity: [0, 1],
    transform: ['translateY(32px)', 'translateY(0px)']
  }, { duration: .85, delay: stagger(.23, { startDelay: .18 }), ease });
})();
