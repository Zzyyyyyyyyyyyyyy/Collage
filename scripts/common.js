(function () {
  const pageSequence = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'studios', label: 'Studios', href: 'page-2.html' },
    { id: 'insights', label: 'Insights', href: 'page-3.html' },
  ];

  const pager = document.querySelector('[data-page-pager]');
  const body = document.body;
  const currentId = body ? body.getAttribute('data-page-id') : null;
  const currentIndex = pageSequence.findIndex((page) => page.id === currentId);

  const prevButton = pager ? pager.querySelector('[data-page-pager-prev]') : null;
  const nextButton = pager ? pager.querySelector('[data-page-pager-next]') : null;
  const labelEl = pager ? pager.querySelector('[data-page-pager-label]') : null;
  const prevHint = pager ? pager.querySelector('[data-page-pager-prev-label]') : null;
  const nextHint = pager ? pager.querySelector('[data-page-pager-next-label]') : null;
  const progressEl = pager ? pager.querySelector('[data-page-pager-progress]') : null;

  const clampIndex = (index) => Math.min(pageSequence.length - 1, Math.max(0, index));

  const goToIndex = (index) => {
    if (index < 0 || index >= pageSequence.length || index === currentIndex) return;
    const target = pageSequence[index];
    if (!target) return;
    window.location.href = target.href;
  };

  const updatePagerPresentation = () => {
    if (!pager || currentIndex === -1) return;
    const current = pageSequence[currentIndex];
    if (labelEl) {
      labelEl.textContent = `${currentIndex + 1}/${pageSequence.length}`;
    }

    const progressRatio = pageSequence.length > 1 ? currentIndex / (pageSequence.length - 1) : 0;
    pager.style.setProperty('--pager-progress', progressRatio.toString());
    if (progressEl) {
      progressEl.style.setProperty('--pager-progress', progressRatio.toString());
    }

    if (prevButton) {
      if (currentIndex === 0) {
        prevButton.setAttribute('disabled', 'disabled');
        if (prevHint) prevHint.textContent = 'Start';
      } else {
        prevButton.removeAttribute('disabled');
        if (prevHint) prevHint.textContent = pageSequence[currentIndex - 1].label;
      }
    }

    if (nextButton) {
      if (currentIndex === pageSequence.length - 1) {
        nextButton.setAttribute('disabled', 'disabled');
        if (nextHint) nextHint.textContent = 'End';
      } else {
        nextButton.removeAttribute('disabled');
        if (nextHint) nextHint.textContent = pageSequence[currentIndex + 1].label;
      }
    }
  };

  if (pager && currentIndex !== -1) {
    updatePagerPresentation();

    if (prevButton) {
      prevButton.addEventListener('click', (e) => {
        if (!prevButton.hasAttribute('disabled')) {
          const target = prevButton.dataset.target || pageSequence[currentIndex - 1]?.href;
          if (target) {
            window.location.href = target;
          }
        }
      });
    }

    if (nextButton) {
      nextButton.addEventListener('click', (e) => {
        if (!nextButton.hasAttribute('disabled')) {
          const target = nextButton.dataset.target || pageSequence[currentIndex + 1]?.href;
          if (target) {
            window.location.href = target;
          }
        }
      });
    }

    const dial = pager.querySelector('.page-pager__dial');
    if (dial) {
      dial.addEventListener(
        'wheel',
        (event) => {
          if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
          event.preventDefault();
          if (event.deltaY > 0) {
            goToIndex(clampIndex(currentIndex + 1));
          } else if (event.deltaY < 0) {
            goToIndex(clampIndex(currentIndex - 1));
          }
        },
        { passive: false }
      );
    }

    window.addEventListener('keydown', (event) => {
      if (event.defaultPrevented) return;
      const key = event.key.toLowerCase();
      if (key === 'arrowright' || key === 'd') {
        if (currentIndex < pageSequence.length - 1) {
          event.preventDefault();
          goToIndex(currentIndex + 1);
        }
      }
      if (key === 'arrowleft' || key === 'a' || key === 'backspace') {
        if (currentIndex > 0) {
          event.preventDefault();
          goToIndex(currentIndex - 1);
        }
      }
    });
  }

  // Initialize AOS animations
  if (window.AOS) {
    window.AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: false,
      offset: 72,
    });
  }
})();