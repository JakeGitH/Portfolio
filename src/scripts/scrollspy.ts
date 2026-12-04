/**
 * Highlights the explorer row and editor tab of the section in view.
 * Indicators glide between items (transform only).
 */
export function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
  const tree = document.querySelector<HTMLElement>('[data-tree]');
  const treeIndicator = document.querySelector<HTMLElement>('[data-tree-indicator]');
  const tabsList = document.querySelector<HTMLElement>('[data-tabs]');
  const underline = document.querySelector<HTMLElement>('[data-tab-underline]');

  const setActive = (id: string) => {
    document.querySelectorAll<HTMLElement>('[data-nav-target]').forEach((el) => {
      if (el.dataset.navTarget === id) el.setAttribute('data-active', '');
      else el.removeAttribute('data-active');
    });
    moveTreeIndicator();
    moveUnderline();
  };

  function moveTreeIndicator() {
    if (!tree || !treeIndicator) return;
    const row = tree.querySelector<HTMLElement>('.tree-row[data-active]');
    if (!row || row.offsetParent === null) {
      treeIndicator.style.opacity = '0';
      return;
    }
    const y = row.getBoundingClientRect().top - tree.getBoundingClientRect().top;
    treeIndicator.style.setProperty('--y', `${y}px`);
    treeIndicator.style.opacity = '1';
  }

  function moveUnderline() {
    if (!tabsList || !underline) return;
    const tab = tabsList.querySelector<HTMLElement>('.tab[data-active]');
    if (!tab) return;
    underline.style.setProperty('--x', `${tab.offsetLeft}px`);
    underline.style.setProperty('--w', `${tab.offsetWidth}`);
    // Keep the active tab visible on narrow screens.
    const { scrollLeft, clientWidth } = tabsList;
    if (tab.offsetLeft < scrollLeft || tab.offsetLeft + tab.offsetWidth > scrollLeft + clientWidth) {
      tabsList.scrollTo({ left: tab.offsetLeft - 16, behavior: 'smooth' });
    }
  }

  // Initial state from server-rendered aria-current.
  const initial =
    document.querySelector<HTMLElement>('.tab[aria-current]')?.dataset.navTarget ??
    sections[0]?.id;
  if (initial) setActive(initial);

  tree?.querySelectorAll('details').forEach((d) =>
    d.addEventListener('toggle', () => requestAnimationFrame(moveTreeIndicator)),
  );
  window.addEventListener('resize', () => {
    moveTreeIndicator();
    moveUnderline();
  });

  if (sections.length < 2) return;

  // The active section is the last one whose top passed 35% of the viewport.
  let ticking = false;
  let current = initial;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.35;
    let id = sections[0].id;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= line) id = s.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      id = sections[sections.length - 1].id;
    }
    if (id !== current) {
      current = id;
      setActive(id);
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
