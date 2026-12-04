/** Mobile drawer + keyboard navigation (↑/↓, ←/→ to fold, Enter/Space) for the explorer tree. */
export function initExplorer() {
  const explorer = document.querySelector<HTMLElement>('[data-explorer]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-explorer-toggle]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-explorer-close]');
  const backdrop = document.querySelector<HTMLElement>('[data-explorer-backdrop]');
  if (!explorer) return;

  const mobile = window.matchMedia('(max-width: 1023.98px)');

  const setOpen = (open: boolean) => {
    if (open) explorer.setAttribute('data-open', '');
    else explorer.removeAttribute('data-open');
    if (backdrop) backdrop.hidden = !open;
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute(
        'aria-label',
        (open ? toggle.dataset.closeLabel : toggle.dataset.openLabel) ?? '',
      );
    }
    if (open) explorer.querySelector<HTMLElement>('.tree-row')?.focus();
  };

  toggle?.addEventListener('click', () => setOpen(!explorer.hasAttribute('data-open')));
  closeBtn?.addEventListener('click', () => {
    setOpen(false);
    toggle?.focus();
  });
  backdrop?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && explorer.hasAttribute('data-open')) {
      setOpen(false);
      toggle?.focus();
    }
  });
  // Close the drawer after navigating to a section.
  explorer.addEventListener('click', (e) => {
    if (mobile.matches && (e.target as HTMLElement).closest('a.tree-row')) setOpen(false);
  });
  mobile.addEventListener('change', () => setOpen(false));

  // Keyboard navigation between visible rows.
  const visibleRows = () =>
    Array.from(explorer.querySelectorAll<HTMLElement>('.tree-row')).filter(
      (el) => el.offsetParent !== null,
    );

  explorer.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement;
    if (!target.classList.contains('tree-row')) return;
    const rows = visibleRows();
    const i = rows.indexOf(target);
    const details = target.tagName === 'SUMMARY' ? (target.parentElement as HTMLDetailsElement) : null;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        rows[Math.min(rows.length - 1, i + 1)]?.focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        rows[Math.max(0, i - 1)]?.focus();
        break;
      case 'Home':
        e.preventDefault();
        rows[0]?.focus();
        break;
      case 'End':
        e.preventDefault();
        rows[rows.length - 1]?.focus();
        break;
      case 'ArrowRight':
        if (details && !details.open) {
          e.preventDefault();
          details.open = true;
        }
        break;
      case 'ArrowLeft': {
        e.preventDefault();
        if (details?.open) {
          details.open = false;
        } else {
          // Jump to the parent folder.
          const parent = target.closest('details')?.parentElement?.closest('details');
          const own = target.closest('details');
          const folder = details ? parent : own;
          folder?.querySelector<HTMLElement>(':scope > summary')?.focus();
        }
        break;
      }
    }
  });
}
