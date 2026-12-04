import { initExplorer } from './explorer';
import { initScrollSpy } from './scrollspy';
import { initProgress } from './progress';
import { initFilters } from './filters';
import { initCards } from './cards';
import { initTerminal } from './terminal';
import { initMisc } from './misc';
import { initAnimations, prefersReducedMotion } from './animations';

declare global {
  interface Window {
    __animReady?: boolean;
  }
}

function boot() {
  const reduced = prefersReducedMotion();
  initExplorer();
  initScrollSpy();
  initProgress();
  initFilters();
  initCards(reduced);
  initMisc(reduced);
  if (reduced) {
    document.documentElement.classList.remove('js-anim');
    return;
  }
  initAnimations();
  initTerminal();
  window.__animReady = true;
}

boot();
