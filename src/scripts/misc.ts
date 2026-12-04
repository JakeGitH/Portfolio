/** Copy-to-clipboard, lite YouTube embeds and the language-switch transition. */
export function initMisc(reduced: boolean) {
  // Copy e-mail
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy ?? '');
        btn.textContent = btn.dataset.copiedLabel ?? '✓';
        setTimeout(() => (btn.textContent = label), 1800);
      } catch {
        /* clipboard unavailable – the mailto link still works */
      }
    });
  });

  // Lite YouTube: swap poster for a nocookie iframe on click.
  document.querySelectorAll<HTMLElement>('[data-lite-yt]').forEach((box) => {
    box.querySelector('[data-lite-yt-play]')?.addEventListener('click', (e) => {
      e.preventDefault();
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${box.dataset.liteYt}?autoplay=1&rel=0`;
      iframe.title = box.dataset.title ?? 'YouTube video';
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.className = 'absolute inset-0 size-full';
      box.replaceChildren(iframe);
      iframe.focus();
    });
  });

  // Language switch: short fade-out of the editor before navigating.
  if (!reduced) {
    document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
      a.addEventListener('click', (e) => {
        if (a.getAttribute('aria-current') || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const href = a.href + window.location.hash;
        document.documentElement.classList.add('lang-leaving');
        setTimeout(() => (window.location.href = href), 170);
      });
    });
    // bfcache restore: undo the fade.
    window.addEventListener('pageshow', () =>
      document.documentElement.classList.remove('lang-leaving'),
    );
  }
}
