(() => {
  const viewer = document.querySelector('dialog[data-gallery]');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  const enlarged = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  const imageBox = viewer.querySelector('.photo-image');
  let previousOverflow = '';

  document.querySelectorAll('a.photo, a.piece').forEach(photo => {
    photo.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      const preview = photo.querySelector('img');
      enlarged.src = imageBox ? preview.src : photo.href;
      enlarged.alt = preview.alt;
      if (caption) caption.textContent = photo.dataset.title;
      if (imageBox) imageBox.className = ['photo-image', photo.dataset.orientation].filter(Boolean).join(' ');

      previousOverflow = document.body.style.overflow;
      viewer.showModal();
      document.body.style.overflow = 'hidden';
    });
  });

  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const { left, right, top, bottom } = viewer.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      viewer.close();
    }
  });

  viewer.addEventListener('close', () => {
    enlarged.removeAttribute('src');
    document.body.style.overflow = previousOverflow;
  });
})();
