/*
 * Window resize handling and the main render loop (adaptive quality, ~30 fps when idle).
 */

let resizeTimer = 0;

// Keeps the canvas and camera in sync with the window size.
function handleResize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.setViewOffset(
    innerWidth,
    innerHeight,
    0,
    -Math.round(query('#hd').offsetHeight / 2 + 10),
    innerWidth,
    innerHeight
  );
  moveNavIndicator();
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(
    () => {
      rebuildForResize();

      const panelOpen = infoPanel.classList.contains('on');

      if (!panelOpen && !isTransitioning && isIntroDone && !zoomedObject) {
        flyCameraTo(getCameraPose(activeSection), .01);
      }
    },
    180
  );
}

addEventListener('resize', () => {
  keepRendering();
  handleResize();
});
handleResize();
/* render loop: 60fps while interacting, ~30fps when idle, adaptive pixel ratio, throttled shadows */
let last = performance.now(),
  lastR = 0,
  tt = 0,
  fa2 = 0,
  fc = 0,
  sf = 0;

// The main loop: adapts quality, updates hover and camera, runs the animations and draws the scene.
function renderLoop(now) {
  requestAnimationFrame(renderLoop);
  if (document.hidden) {
    last = now;
    return;
  }
  const act2 = now < renderUntil;
  if (!act2 && now - lastR < 32) return;
  const dt = Math.min((now - last) / 1000, .07);
  last = now;
  lastR = now;
  tt += dt;

  if (act2) {
    fa2 += dt;

    if (++fc >= 40) {
      const av = fa2 / fc;

      if (av > .026 && pixelRatio > 1) {
        pixelRatio = Math.max(1, pixelRatio - .25);
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(innerWidth, innerHeight, false);
      } else if (av < .0175 && pixelRatio < maxPixelRatio) {
        pixelRatio = Math.min(maxPixelRatio, pixelRatio + .25);
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(innerWidth, innerHeight, false);
      }

      fa2 = fc = 0;
    }
  }

  updateHover();
  parallaxX += (pointerX - parallaxX) * Math.min(1, dt * 3);
  parallaxY += (pointerY - parallaxY) * Math.min(1, dt * 3);
  camera.position.set(
    cameraRig.px + parallaxX * .5 * MOTION_FACTOR,
    cameraRig.py + parallaxY * .3 * MOTION_FACTOR,
    cameraRig.pz
  );
  camera.lookAt(cameraRig.tx, cameraRig.ty, cameraRig.tz);
  mainLight.position.set(cameraRig.tx + 6, cameraRig.ty + 9, 8);
  mainLight.target.position.set(cameraRig.tx, cameraRig.ty - 2, 0);
  animationCallbacks.forEach(a => {
    if (a[0] === activeSection) a[1](tt, dt);
  });
  renderer.render(scene, camera);
}
