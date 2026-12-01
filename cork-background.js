(() => {
  const root = document.documentElement;
  const texture = document.querySelector('link[data-corkboard-texture]');
  if (!texture) return;

  let finished = false;
  root.classList.add('site-pending');

  function reveal() {
    if (finished) return;
    finished = true;
    clearTimeout(showTimer);
    clearTimeout(deadline);

    const showingLoader = root.classList.contains('site-loading');
    if (showingLoader) root.classList.add('site-revealing');
    root.classList.remove('site-pending', 'site-loading');
    setTimeout(() => {
      root.classList.remove('site-revealing');
      document.querySelector('.site-loader')?.remove();
    }, showingLoader ? 200 : 0);
  }

  const showTimer = setTimeout(() => root.classList.add('site-loading'), 350);
  // Let visitors reach the board if a download stalls.
  const deadline = setTimeout(reveal, 2200);

  function decode(image) {
    if (typeof image.decode === 'function') return image.decode();
    if (image.complete) return Promise.resolve();
    return new Promise(resolve => {
      image.addEventListener('load', resolve, { once: true });
      image.addEventListener('error', resolve, { once: true });
    });
  }

  const cork = new Image();
  cork.src = texture.href;
  const corkReady = decode(cork).catch(() => {});

  document.addEventListener('DOMContentLoaded', async () => {
    if (finished) return;
    const images = document.querySelectorAll('.corkboard img, .site-loader img');
    await Promise.allSettled([corkReady, ...Array.from(images, decode)]);
    reveal();
  }, { once: true });

  window.addEventListener('pageshow', event => {
    if (event.persisted) reveal();
  });
})();
