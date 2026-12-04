/** Project filter buttons (All · Released · In progress · Open source). */
export function initFilters() {
  const bar = document.querySelector<HTMLElement>('[data-filters]');
  const grid = document.querySelector<HTMLElement>('[data-project-grid]');
  if (!bar || !grid) return;
  const buttons = Array.from(bar.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-folder]'));
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const apply = (filter: string) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    let visible = 0;
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.folder === filter;
      card.hidden = !show;
      if (show) {
        visible++;
        card.style.opacity = '1';
        if (!reduced) {
          card.animate(
            [
              { opacity: 0, transform: 'translateY(12px) scale(0.98)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 320, delay: visible * 50, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' },
          );
        }
      }
    });
    if (empty) empty.hidden = visible > 0;
  };

  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter ?? 'all')));

  // `ls projects/` links in the hero pre-select a folder.
  document.querySelectorAll<HTMLAnchorElement>('[data-filter-link]').forEach((a) =>
    a.addEventListener('click', () => apply(a.dataset.filterLink ?? 'all')),
  );
}
