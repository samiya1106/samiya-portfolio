/*
 * Entry point - runs last, after every other script has loaded.
 * Starts rendering, restores the theme, prepares the section and plays the opening / arrival.
 */

requestAnimationFrame(renderLoop);

// Load the portrait photo (the placeholder stays if the file is missing).
new T.TextureLoader().load(
  SITE.portraitUrl,
  function (photo) {
    photo.encoding = T.sRGBEncoding;
    portraitTexture = photo;
    applyPortraitPhoto();
  },
  undefined,
  function () {
    // photo.jpg not found: keep the labelled placeholder.
  }
);

let savedTheme = 'dark';
try {
  savedTheme = localStorage.getItem('th') || 'dark';
} catch (error) {
  savedTheme = 'dark';
}
setTheme(savedTheme === 'light', true);

activateSection(currentSectionIndex);

// Browser "back" button can restore a page from memory: make sure nothing stays covered.
addEventListener('pageshow', function (event) {
  if (event.persisted) {
    gsap.set('#wipe', { opacity: 0 });
    isTransitioning = false;
  }
});

runLoader(function () {
  const introAlreadySeen = (function () {
    try {
      return Boolean(sessionStorage.getItem(INTRO_SEEN_KEY));
    } catch (error) {
      return false;
    }
  })();

  if (SECTIONS[currentSectionIndex].id === 'home' && !introAlreadySeen) {
    beginIntro();
    return;
  }

  // Every other case: show the final Home state (if on Home) and glide the camera in.
  if (typeof finishIntro === 'function') finishIntro();
  beginArrival();
});
