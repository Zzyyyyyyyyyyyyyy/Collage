(function () {
  const clipShapes = [
    'clip-torn-1',
    'clip-torn-2',
    'clip-torn-3',
    'clip-torn-4',
    'clip-torn-5',
  ];

  const items = document.querySelectorAll('[data-page-id="insights"] .collage-item:not(:nth-child(1)) img');

  items.forEach((img) => {
    const randomShape = clipShapes[Math.floor(Math.random() * clipShapes.length)];
    img.classList.add(randomShape);
  });
})();