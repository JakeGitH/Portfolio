/**
 * Hero terminal: types [data-type] lines char by char and fades in [data-appear]
 * blocks in document order. Screen readers get the full text immediately.
 */
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function initTerminal() {
  const root = document.querySelector<HTMLElement>('[data-terminal]');
  if (!root) return;
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-type], [data-appear]'));
  const caret = root.querySelector<HTMLElement>('[data-caret]');

  // Prepare: keep accessible text, hide visuals.
  const typed = new Map<HTMLElement, { text: string; out: HTMLElement }>();
  steps.forEach((el) => {
    if (el.hasAttribute('data-type')) {
      const text = el.textContent ?? '';
      el.textContent = '';
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = text;
      const out = document.createElement('span');
      out.setAttribute('aria-hidden', 'true');
      el.append(sr, out);
      typed.set(el, { text, out });
      el.closest('p, h1')?.setAttribute('data-term-hidden', '');
    } else {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
    }
  });
  root.querySelectorAll<HTMLElement>('[data-term-hidden]').forEach((el) => (el.style.opacity = '0'));

  const floatingCaret = document.createElement('span');
  floatingCaret.className = 'caret';
  floatingCaret.setAttribute('aria-hidden', 'true');
  floatingCaret.textContent = '▍';
  if (caret) caret.style.opacity = '0';

  const run = async () => {
    await sleep(250);
    for (const el of steps) {
      const t = typed.get(el);
      if (t) {
        const line = el.closest<HTMLElement>('[data-term-hidden]');
        if (line) line.style.opacity = '1';
        t.out.after(floatingCaret);
        const speed = Number(el.dataset.speed ?? 55);
        for (let i = 1; i <= t.text.length; i++) {
          t.out.textContent = t.text.slice(0, i);
          await sleep(speed + Math.random() * 35);
        }
        await sleep(180);
      } else {
        el.style.transition = 'opacity 450ms ease, transform 450ms cubic-bezier(.22,1,.36,1)';
        el.style.opacity = '1';
        el.style.transform = 'none';
        await sleep(220);
      }
    }
    floatingCaret.remove();
    if (caret) caret.style.opacity = '1';
  };
  run();
}
