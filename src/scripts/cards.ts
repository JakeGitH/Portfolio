/** Project cards: subtle pointer tilt + hover video preview (muted, lazy). */
export function initCards(reduced: boolean) {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const video = card.querySelector<HTMLVideoElement>('video[data-preview]');

    const play = () => {
      if (!video) return;
      const source = video.querySelector<HTMLSourceElement>('source[data-src]');
      if (source && !source.src) {
        source.src = source.dataset.src ?? '';
        video.load();
      }
      video
        .play()
        .then(() => video.setAttribute('data-playing', ''))
        .catch(() => {});
    };
    const stop = () => {
      if (!video) return;
      video.pause();
      video.removeAttribute('data-playing');
    };

    if (canHover) {
      card.addEventListener('pointerenter', play);
      card.addEventListener('pointerleave', () => {
        stop();
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
      if (!reduced) {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
        });
      }
    }
    card.addEventListener('focusin', play);
    card.addEventListener('focusout', stop);
  });
}
