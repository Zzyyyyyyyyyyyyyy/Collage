(function () {
  const playlistTracks = Array.from(document.querySelectorAll('[data-playlist-track]'));
  playlistTracks.forEach((track) => {
    track.addEventListener('mouseenter', () => {
      track.classList.add('playlist__track--active');
    });
    track.addEventListener('mouseleave', () => {
      track.classList.remove('playlist__track--active');
    });
  });

  if (playlistTracks.length) {
    const totalDuration = playlistTracks.reduce((total, track) => {
      const minutes = Number(track.dataset.minutes || 0);
      const seconds = Number(track.dataset.seconds || 0);
      return total + minutes * 60 + seconds;
    }, 0);

    const summary = document.querySelector('[data-playlist-summary]');
    if (summary) {
      const minutes = Math.floor(totalDuration / 60);
      const seconds = String(totalDuration % 60).padStart(2, '0');
      summary.textContent = `${minutes}m ${seconds}s curated for focus`;
    }
  }
})();
