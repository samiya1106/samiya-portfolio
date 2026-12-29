/*
 * Section builder.
 *
 * Each page builds only its own 3D scene. The scene functions are named in
 * SECTIONS (config.js), e.g. buildAbout(). Sections whose script is not loaded
 * on the current page are simply skipped.
 */

// Returns the build function of a section, or null when it is not loaded on this page.
function getSectionBuilder(sectionIndex) {
  const name = SECTIONS[sectionIndex].buildFunction;
  return typeof window[name] === 'function' ? window[name] : null;
}

// Builds a section the first time it is needed.
function ensureSectionBuilt(sectionIndex) {
  const build = getSectionBuilder(sectionIndex);
  if (!build || builtSections[sectionIndex]) return;

  builtSections[sectionIndex] = 1;
  build();

  if (sectionIndex === 1 || sectionIndex === 2 || sectionIndex === 6) {
    layoutKeys[sectionIndex] = String(innerWidth < 700 ? 1 : 0);
  }

  applyPortraitPhoto();
  applyThemeBlend(themeBlend);
}

// A short text describing the current responsive layout. When it changes, the scene is rebuilt.
function layoutKeyFor(sectionIndex) {
  const isNarrow = innerWidth < 700;

  if (sectionIndex < 3) return String(isNarrow ? 1 : 0);
  if (sectionIndex === 3) return columnsFor(3) + '|' + isNarrow;
  if (sectionIndex === 4) return columnsFor(4) + '|' + isNarrow;
  return isNarrow ? 1 : 0;
}

// Rebuilds a built section when the screen size crosses a layout breakpoint.
function rebuildForResize() {
  for (let i = 1; i < SECTIONS.length; i++) {
    if (!builtSections[i] || String(layoutKeys[i]) === layoutKeyFor(i)) continue;

    removeAnimationsOf(i);

    if (SECTIONS[i].layoutFunction) {
      // Card grids keep their group and only lay the cards out again.
      disposeGroup(slabGroups[i]);
      sectionGroups[i].remove(slabGroups[i]);
      slabGroups[i] = null;
      window[SECTIONS[i].layoutFunction]();
    } else {
      layoutKeys[i] = String(innerWidth < 700 ? 1 : 0);
      disposeGroup(sectionGroups[i]);
      interactiveObjects[i] = [];
      getSectionBuilder(i)();
    }

    applyPortraitPhoto();
    applyThemeBlend(themeBlend);

    if (activeSection === i) {
      gridPage = 0;
      if (entranceAnimations[i]) entranceAnimations[i]();
    }
  }
}

// Removes the per-frame animation callbacks that belong to one section.
function removeAnimationsOf(sectionIndex) {
  for (let k = animationCallbacks.length; k--;) {
    if (animationCallbacks[k][0] === sectionIndex) animationCallbacks.splice(k, 1);
  }
}
