(() => {
  const videos = [...document.querySelectorAll('video')];
  for (const v of videos) v.addEventListener('play', () => { for (const o of videos) if (o !== v) o.pause(); });
  let box = null, last = null;
  const close = () => { if (!box) return; box.remove(); box = null; document.body.style.overflow = ''; if (last) last.focus(); };
  for (const btn of document.querySelectorAll('[data-full]')) {
    btn.addEventListener('click', () => {
      last = btn;
      box = document.createElement('div');
      box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
      const img = btn.querySelector('img');
      box.innerHTML = '<img alt=""><button type="button" aria-label="Close">✕</button>';
      box.querySelector('img').src = btn.dataset.full; box.querySelector('img').alt = img.alt;
      box.addEventListener('click', (e) => { if (e.target === box || e.target.tagName === 'BUTTON') close(); });
      document.body.appendChild(box); document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => box.classList.add('open'));
      box.querySelector('button').focus();
    });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
