/*
 * Page bootstrap.
 *
 * Every HTML page only loads this one file. It:
 *   1. applies the saved colour theme straight away (no flash of the wrong theme),
 *   2. checks that WebGL is available (otherwise shows the plain fallback message),
 *   3. loads the scripts this page needs, in the correct order.
 *
 * The script order matters because the files share the same global scope:
 *   config -> data -> core -> scenes -> animation/ui -> main
 */
(function bootPortfolio() {
  const body = document.body;

  // 1. Theme -----------------------------------------------------------------
  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('th') || 'dark';
  } catch (error) {
    // Private mode: just use the default theme.
  }
  body.dataset.th = savedTheme;

  // 2. WebGL check -----------------------------------------------------------
  function webglIsAvailable() {
    try {
      const probe = document.createElement('canvas');
      return Boolean(probe.getContext('webgl2') || probe.getContext('webgl'));
    } catch (error) {
      return false;
    }
  }

  if (!window.THREE || !window.gsap || !webglIsAvailable()) {
    document.getElementById('fb').style.display = 'block';
    document.getElementById('ld').remove();
    return;
  }

  // 3. Are we arriving from another page? Keep the sweep covering the canvas ----
  let arrivingFromPage = false;
  try {
    arrivingFromPage = Boolean(sessionStorage.getItem('portfolio:transition'));
  } catch (error) {
    arrivingFromPage = false;
  }

  // The loading screen is only for the very first page opened in this session.
  let loaderAlreadyShown = false;
  try {
    loaderAlreadyShown = Boolean(sessionStorage.getItem('portfolio:loaderSeen'));
  } catch (error) {
    loaderAlreadyShown = false;
  }

  if (arrivingFromPage || loaderAlreadyShown) {
    document.getElementById('ld').style.display = 'none';
  }

  if (arrivingFromPage) {
    document.getElementById('wipe').style.opacity = 1;
    document.getElementById('hd').style.opacity = 1;
  }

  // 4. Load scripts ----------------------------------------------------------
  function loadScripts(files, onDone) {
    let remaining = files.length;

    files.forEach(function (file) {
      const script = document.createElement('script');
      script.src = 'js/' + file;
      script.async = false; // keeps the execution order identical to the list order
      script.onload = function () {
        remaining -= 1;
        if (remaining === 0 && onDone) onDone();
      };
      script.onerror = function () {
        console.error('Could not load js/' + file);
      };
      document.body.appendChild(script);
    });
  }

  loadScripts(['config.js'], function () {
    const section = SECTIONS.find(function (item) {
      return item.id === body.dataset.section;
    });

    const files = [
      'core/state.js',
      'core/renderer.js',
      'core/materials.js',
      'core/shapes.js',
      'core/text-textures.js',
      'core/scene-graph.js',
      'core/theme.js',
      'scenes/backdrop.js'
    ]
      .concat(section.dataFiles)
      .concat(section.sceneFiles)
      .concat([
        'core/build-manager.js',
        'animation/camera.js',
        'ui/info-panel.js',
        'ui/interactions.js',
        'ui/navigation.js',
        'ui/scroll-input.js',
        'animation/render-loop.js',
        'ui/loader.js',
        'animation/arrival.js'
      ]);

    if (section.id === 'home') files.push('animation/intro.js');
    files.push('main.js');

    loadScripts(files);
  });
})();
