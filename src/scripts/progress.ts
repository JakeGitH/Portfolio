/** "indexing…" progress bar + fake Ln/Col in the status bar. */
export function initProgress() {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  const pos = document.querySelector<HTMLElement>('[data-cursor-pos]');
  const LINE_HEIGHT = 28; // matches gutter line height (1.75rem)

  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (pos) {
      const ln = Math.floor(window.scrollY / LINE_HEIGHT) + 1;
      const col = Math.round(p * 80) + 1;
      pos.textContent = `Ln ${ln}, Col ${col}`;
    }
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
