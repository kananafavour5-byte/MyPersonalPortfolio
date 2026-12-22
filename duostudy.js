/* Highlights the current step in the section bar and keeps it in view. */
(() => {
  const nav = document.querySelector('.steps-nav');
  const links = [...nav.querySelectorAll('a')];
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    const current = entries.find(entry => entry.isIntersecting);
    if (!current) return;
    links.forEach(link => {
      const active = link.hash === '#' + current.target.id;
      if (active) {
        link.setAttribute('aria-current', 'location');
        nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
      } else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-150px 0px -60% 0px' });
  document.querySelectorAll('.chapter').forEach(section => observer.observe(section));
})();
