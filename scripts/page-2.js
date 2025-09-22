(function () {
  if (!window.gsap || !window.ScrollTrigger) return;

  window.gsap.registerPlugin(window.ScrollTrigger);

  window.gsap.utils.toArray('.case-studies__panel').forEach((panel) => {
    window.gsap.from(panel, {
      scrollTrigger: {
        trigger: panel,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      y: 80,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
    });
  });

  const timelineItems = window.gsap.utils.toArray('.timeline__item');
  timelineItems.forEach((item, index) => {
    window.gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
      },
      x: index % 2 === 0 ? -40 : 40,
      opacity: 0,
      duration: 0.9,
      delay: index * 0.05,
      ease: 'power2.out',
    });
  });
})();
