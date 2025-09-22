(function () {
  const galleryTrigger = document.querySelector('[data-scroll-to="gallery"]');
  const gallerySection = document.querySelector('#gallery');

  if (galleryTrigger && gallerySection) {
    galleryTrigger.addEventListener('click', (event) => {
      event.preventDefault();
      gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const counters = document.querySelectorAll('[data-hero-counter]');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.heroCounter || 0);
    if (!Number.isFinite(target) || !window.gsap) return;

    window.gsap.fromTo(
      counter,
      { textContent: 0 },
      {
        textContent: target,
        duration: 2.4,
        ease: 'power3.out',
        snap: { textContent: 1 },
      }
    );
  });
})();
