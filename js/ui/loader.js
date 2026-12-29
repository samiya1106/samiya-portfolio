/*
 * Loading screen: a short progress bar, then waits for the web fonts so that the
 * text drawn inside the 3D objects uses the correct fonts.
 */

function runLoader(onReady) {
  const arrivingFromPage = !document.getElementById('ld') || document.getElementById('ld').style.display === 'none';
  let progress = 0;

  // Remember that the loading screen has been shown, so later pages skip it.
  if (!arrivingFromPage) {
    try {
      sessionStorage.setItem(LOADER_SEEN_KEY, '1');
    } catch (error) {
      // Storage blocked: the loading screen may show again on the next page.
    }
  }

  function finish() {
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

    fontsReady.then(function () {
      const loadingScreen = document.getElementById('ld');

      if (loadingScreen && !arrivingFromPage) {
        gsap.to(loadingScreen, { opacity: 0, duration: .7, onComplete: function () { loadingScreen.remove(); } });
      } else if (loadingScreen) {
        loadingScreen.remove();
      }

      setTimeout(onReady, arrivingFromPage ? 0 : 150);
    });
  }

  if (arrivingFromPage) {
    finish();
    return;
  }

  const bar = query('#lb');
  const timer = setInterval(function () {
    progress = Math.min(100, progress + 10);
    bar.style.width = progress + '%';

    if (progress >= 100) {
      clearInterval(timer);
      finish();
    }
  }, REDUCED_MOTION ? 5 : 60);
}
