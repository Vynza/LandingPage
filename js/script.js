document.addEventListener('DOMContentLoaded', () => {
  const destinations = {
    web: import.meta.env.VITE_WEB_URL || (import.meta.env.DEV && 'http://localhost:3000'),
    admin: import.meta.env.VITE_ADMIN_URL || (import.meta.env.DEV && 'http://localhost:3001'),
  };
  for (const link of document.querySelectorAll('[data-app]')) {
    const destination = destinations[link.dataset.app];
    if (destination && /^https?:\/\//i.test(destination)) link.href = destination;
    else link.remove();
  }
  // Smooth interactive play preview button
  const previewBtn = document.getElementById('preview-btn');
  if (previewBtn) {
    const audio = new Audio();
    audio.preload = 'none';
    audio.src = import.meta.env.VITE_PREVIEW_URL || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
    const refresh = () => {
      previewBtn.textContent = audio.paused ? '▶ Listen Preview' : '❚❚ Pause Preview';
      previewBtn.classList.toggle('bg-purple-500', !audio.paused);
    };
    audio.addEventListener('playing', refresh);
    audio.addEventListener('pause', refresh);
    previewBtn.addEventListener('click', async () => {
      if (!audio.paused) return audio.pause();
      try {
        await audio.play();
      } catch {
        refresh();
        previewBtn.textContent = 'Preview unavailable · Retry';
      }
    });
  }

  // Smooth mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
});
