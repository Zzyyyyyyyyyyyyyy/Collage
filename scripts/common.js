(function () {
  const navLinks = Array.from(document.querySelectorAll('[data-site-nav-link]'));
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach((link) => {
    const linkPath = (link.getAttribute('href') || '').split('/').pop();
    if (linkPath === currentPath) {
      link.classList.add('site-nav__link--active');
    } else {
      link.classList.remove('site-nav__link--active');
    }
  });

  window.addEventListener('scroll', () => {
    const header = document.querySelector('.site-nav');
    if (!header) return;
    const scrolled = window.scrollY > 24;
    header.classList.toggle('site-nav--compact', scrolled);
  });

  if (window.AOS) {
    window.AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: false,
      offset: 72,
    });
  }
})();
