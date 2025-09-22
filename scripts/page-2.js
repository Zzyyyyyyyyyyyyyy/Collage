(function () {
  if (!window.gsap || !window.ScrollTrigger) return;

  const tiles = Array.from(document.querySelectorAll('.studio-collage__tile'));
  if (!tiles.length) return;

  window.gsap.registerPlugin(window.ScrollTrigger);

  tiles.forEach((tile, index) => {
    const depth = (index % 5) * 8;
    window.gsap.from(tile, {
      scrollTrigger: {
        trigger: tile,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      scale: 0.85,
      y: depth,
      rotate: (index % 2 === 0 ? -1 : 1) * (6 + index),
      duration: 1.2,
      ease: 'power3.out',
      delay: index * 0.04,
    });
  });
})();
