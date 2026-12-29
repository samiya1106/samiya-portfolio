/*
 * Wheel, touch-swipe and keyboard input.
 */

let wheelLocked = false;

// Mouse wheel / swipe / arrow keys: scroll through grid rows, then go to the next or previous page.
function stepSection(d) {
  if (isTransitioning || wheelLocked || !isIntroDone) return;
  keepRendering();

  if (infoPanel.classList.contains('on') || zoomedObject) {
    closeInfoPanel(true);
    return;
  }

  const L = gridLayouts[activeSection];

  if (L) {
    const n = gridPageInfo(L).n, k = gridPage + d;

    if (k >= 0 && k < n) {
      wheelLocked = true;
      setTimeout(() => wheelLocked = false, 700);
      gridPage = k;
      flyCameraTo(getCameraPose(activeSection), 1.2);
      return;
    }
  }

  goToSection(activeSection + d);
}

addEventListener(
  'wheel',
  e => {
    if (Math.abs(e.deltaY) > 10) stepSection(e.deltaY > 0 ? 1 : -1);
  },
  { passive: true }
);
let touchStartY = 0;
addEventListener(
  'touchstart',
  e => {
    touchStartY = e.touches[0].clientY;
    keepRendering();
  },
  { passive: true }
);
addEventListener(
  'touchend',
  e => {
    if (e.target.closest('#pn,#hd')) return;
    const d = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(d) > 60) stepSection(d > 0 ? 1 : -1);
  }
);
addEventListener(
  'keydown',
  e => {
    keepRendering();

    if (e.key === 'Escape') closeInfoPanel(true);
    else if (/Arrow(Right|Down)/.test(e.key)) stepSection(1);
    else if (/Arrow(Left|Up)/.test(e.key)) stepSection(-1);
  }
);
