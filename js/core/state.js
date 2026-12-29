/*
 * Shared constants and state.
 * All scripts share one global scope, so these values are visible everywhere.
 * Short names: T = THREE, query() = document.querySelector, motionDuration() = animation length that respects "reduce motion".
 */

const currentSectionIndex = Math.max(0, SECTIONS.findIndex(section => section.id === document.body.dataset.section));

// Short helper: finds one element in the page (like document.querySelector).
const query = s => document.querySelector(s),
  T = THREE,
  REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches,
  isMobile = () => innerWidth < 800,
  motionDuration = x => REDUCED_MOTION ? .01 : x,
  MOTION_FACTOR = REDUCED_MOTION ? 0 : 1;

let activeSection = currentSectionIndex,
  pointerX = 0,
  pointerY = 0,
  hoveredObject = null,
  isTransitioning = false,
  isIntroDone = false;
const interactiveObjects = {},
  portraitFrames = [],
  arrivalHooks = {},
  infoPanel = query('#pn');
let portraitPendulum, homePortrait, swingState;

const themedColors = [];
let themeBlend = 0,
  currentEnvironment = 0,
  parallaxX = 0,
  parallaxY = 0,
  gridPage = 0,
  zoomedObject = null,
  isNameShowing = false,
  renderUntil = 0,
  portraitTexture = null,
  pendingPointer = null;
// Asks the render loop to run at full speed for the next few milliseconds.
const keepRendering = (ms = 3500) => {
  renderUntil = Math.max(renderUntil, performance.now() + ms);
};

const sceneFraming = {},
  gridLayouts = {},
  entranceAnimations = {},
  slabLists = { 3: [], 4: [], 5: [] },
  slabGroups = {},
  builtSections = {},
  layoutKeys = {};
