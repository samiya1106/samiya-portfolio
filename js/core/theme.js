/*
 * Light / dark theme: colour blending for 3D materials, backgrounds and fog.
 */

// Registers a material so its colour changes with the theme: themed(material, darkHex, lightHex).
const themed = (m, d, l) => {
  themedColors.push([m.color, new T.Color(d), new T.Color(l)]);
  return m;
};
// The ONE background palette used by every page (deep navy -> muted blue in dark mode,
// white -> powder grey-blue in light mode). Change colours here to restyle all seven pages at once.
const BACKGROUND_PALETTE = {
  topDark: 0x07182a,      // deep navy
  bottomDark: 0x1d4468,   // muted blue
  glowDark: 0x8cb3d6,     // powder blue (very soft key light)
  floorDark: 0x14324f,
  midDark: 0x10304b,      // flat colour used for fog, loader and page sweep

  topLight: 0xf8fafc,     // white
  bottomLight: 0xcad9e8,  // powder grey-blue
  glowLight: 0xffffff,
  floorLight: 0xa9bccf,   // muted blue-grey so the floor reads clearly against the light background
  midLight: 0xe1eaf3
};

// Same value for every section, so the background looks identical on every page.
const BACKGROUND_DARK = new Array(7).fill(BACKGROUND_PALETTE.midDark);
const BACKGROUND_LIGHT = new Array(7).fill(BACKGROUND_PALETTE.midLight);

// Only how far the fog reaches differs per section (it depends on the size of the scene).
const FOG_RANGES = [[14, 50], [30, 90], [26, 90], [30, 90], [30, 90], [30, 100], [20, 70]];
const darkColor = new T.Color(), lightColor = new T.Color();

// Blends every registered colour between its dark and light value (k = 0 dark ... 1 light).
function applyThemeBlend(k) {
  themedColors.forEach(a => a[0].copy(a[1]).lerp(a[2], k));
  darkColor.setHex(BACKGROUND_DARK[currentEnvironment]);
  lightColor.setHex(BACKGROUND_LIGHT[currentEnvironment]);
  scene.background.copy(darkColor).lerp(lightColor, k);
  scene.fog.color.copy(scene.background);
  hemisphereLight.intensity = .5 + .45 * k;
  mainLight.intensity = .9 + .2 * k;
  renderer.shadowMap.needsUpdate = true;
}

// Switches the colour theme with a smooth animation and remembers the choice.
function setTheme(l, instant) {
  const o = { k: themeBlend };
  document.body.dataset.th = l ? 'light' : 'dark';
  query('#th').setAttribute('aria-label', l ? 'Switch to dark mode' : 'Switch to light mode');

  try {
    localStorage.setItem('th', l ? 'light' : 'dark');
  } catch (e) {}

  keepRendering(1200);
  gsap.to(
    o,
    {
      k: l ? 1 : 0,
      duration: instant || REDUCED_MOTION ? .01 : .7,
      ease: 'power2.inOut',
      overwrite: true,
      onUpdate: () => {
        themeBlend = o.k;
        applyThemeBlend(o.k);
      }
    }
  );
}
/* gradient wall: professional backdrop instead of a flat colour */
