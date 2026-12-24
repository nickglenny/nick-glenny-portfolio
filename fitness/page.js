(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clips = [...document.querySelectorAll('.reel video')];
  const inView = new Set();

  // Reels play muted while they are on screen and stop when they leave it.
  if (!still && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { inView.add(e.target); if (!box.open) e.target.play().catch(() => {}); }
        else { inView.delete(e.target); e.target.pause(); }
      }
    }, { threshold: 0.5 });
    clips.forEach((v) => io.observe(v));
  }

  // One viewer for everything. Arrows stay inside the group that was opened.
  const box = document.querySelector('dialog');
  const stage = box.querySelector('.stage');
  let group = [], at = 0;

  const show = (i) => {
    at = (i + group.length) % group.length;
    const src = group[at].querySelector('img, video');
    let el;
    if (src.tagName === 'VIDEO') {
      el = document.createElement('video');
      el.poster = src.poster; el.controls = true; el.playsInline = true; el.loop = true; el.src = src.getAttribute('src');
    } else {
      el = document.createElement('img');
      el.src = src.getAttribute('src'); el.alt = src.alt;
    }
    stage.replaceChildren(el);
    if (el.play) el.play().catch(() => {});
  };

  document.querySelectorAll('.reelset, .set').forEach((set) => {
    const items = [...set.querySelectorAll('.reel, .t')];
    items.forEach((item, i) => item.addEventListener('click', () => {
      group = items;
      clips.forEach((v) => v.pause());
      box.showModal();
      document.documentElement.style.overflow = 'hidden';
      show(i);
    }));
  });

  box.querySelector('.close').addEventListener('click', () => box.close());
  box.querySelector('.prev').addEventListener('click', () => show(at - 1));
  box.querySelector('.next').addEventListener('click', () => show(at + 1));
  stage.addEventListener('click', (e) => { if (e.target === stage) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
  });
  let x0 = null;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const d = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
  });
  box.addEventListener('close', () => {
    stage.replaceChildren();
    document.documentElement.style.overflow = '';
    if (!still) inView.forEach((v) => v.play().catch(() => {}));
  });
})();
