/*
 * Per-section scene groups, the interactive-object registry, per-frame animation callbacks and clean-up.
 */

// Makes an object clickable/hoverable: stores its info, tooltip text and click action for a section.
function registerInteractive(o, section, tooltipLabel, info, focusDistance, onClick) {
  Object.assign(o.userData, { info, label: tooltipLabel, st: section, f: focusDistance, on: onClick });
  (interactiveObjects[section] || (interactiveObjects[section] = [])).push(o);
  return o;
}

const sectionGroups = [...Array(7)].map((_, i) => {
  const g = new T.Group();
  g.position.x = i * 120;
  scene.add(g);
  return g;
});
const animationCallbacks = []; /* per-frame updaters {st,fn} */
const addAnimation = (st, fn) => animationCallbacks.push([st, fn]);

// Small scale "pop" used when an object is clicked.
const popIn = o => {
  const rest = o.userData.bs || 1;
  if (!REDUCED_MOTION) gsap.fromTo(
    o.scale,
    { x: .97 * rest, y: .97 * rest, z: .97 * rest },
    { x: rest, y: rest, z: rest, duration: .9, ease: 'power2.out', overwrite: true }
  );
};

// Frees the GPU memory (geometry, textures, materials) of everything inside a group, then empties it.
function disposeGroup(g) {
  g.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    const ms = o.material ? [].concat(o.material) : [];
    ms.forEach(m => {
      ['map', 'emissiveMap'].forEach(k => m[k] && m[k].dispose());
      m.dispose();
    });
  });
  while (g.children.length) g.remove(g.children[0]);

  // Forget picture frames that were removed from the scene (the Home portrait is kept).
  for (let i = portraitFrames.length; i--;) {
    const frame = portraitFrames[i];
    if (!frame.parent && frame !== homePortrait) portraitFrames.splice(i, 1);
  }
}

// Puts the loaded portrait photo on every picture frame.
function applyPortraitPhoto() {
  if (portraitTexture) portraitFrames.forEach(f => {
    f.userData.pl.material.map = portraitTexture;
    f.userData.pl.material.needsUpdate = true;
  });
}
