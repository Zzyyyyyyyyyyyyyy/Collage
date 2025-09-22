(function () {
  const collage = document.querySelector('[data-collage]');
  if (!collage) {
    return;
  }

  let frame = null;

  const updatePointer = (event) => {
    if (frame) {
      cancelAnimationFrame(frame);
    }

    frame = requestAnimationFrame(() => {
      const rect = collage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      collage.style.setProperty('--pointer-x', x.toFixed(3));
      collage.style.setProperty('--pointer-y', y.toFixed(3));
      collage.style.setProperty('--pointer-active', '1');
    });
  };

  const handlePointerLeave = () => {
    if (frame) {
      cancelAnimationFrame(frame);
    }
    collage.style.setProperty('--pointer-active', '0');
  };

  collage.addEventListener('pointermove', updatePointer);
  collage.addEventListener('pointerleave', handlePointerLeave);
})();