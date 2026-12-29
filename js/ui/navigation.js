/*
 * Navigation: menu links, the sliding indicator, the theme button and page changes.
 *
 * The menu is real HTML (<a> links in every page), so each page can also be opened directly.
 * Clicking a link plays the exit animation (camera pulls back, a sweep covers the screen)
 * and then opens the next page, which continues the sweep (see animation/arrival.js).
 */

const nav = query('#nav');
const navIndicator = query('#ind');
const navLinks = Array.from(nav.querySelectorAll('a'));

// Section the visitor came from, used to slide the indicator across page loads.
let previousSectionIndex = null;
try {
  const stored = JSON.parse(sessionStorage.getItem(TRANSITION_KEY));
  if (stored) previousSectionIndex = stored.from;
} catch (error) {
  previousSectionIndex = null;
}

// Moves the highlighted pill under the active menu item.
function moveNavIndicator(sectionIndex = activeSection) {
  const link = navLinks[sectionIndex];
  if (!link) return;

  navIndicator.style.width = link.offsetWidth + 'px';
  navIndicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';

  if (nav.scrollWidth > nav.clientWidth) {
    nav.scrollTo({
      left: link.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2,
      behavior: 'smooth'
    });
  }
}

// Places the indicator under the previous page's item first (without animating),
// then slides it to the current item, so the menu feels continuous between pages.
function startNavIndicator() {
  const hasPrevious = previousSectionIndex !== null && previousSectionIndex !== activeSection && navLinks[previousSectionIndex];

  if (!hasPrevious) {
    moveNavIndicator();
    return;
  }

  navIndicator.style.transition = 'none';
  moveNavIndicator(previousSectionIndex);
  navIndicator.getBoundingClientRect(); // force layout so the jump is applied before the slide
  navIndicator.style.transition = '';
  requestAnimationFrame(function () {
    moveNavIndicator();
  });
}

// Navigation links and brand: animate out, then open the page.
navLinks.forEach(function (link, index) {
  link.addEventListener('click', function (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    goToSection(index);
  });
});

query('#brand').addEventListener('click', function (event) {
  event.preventDefault();
  goToSection(0);
});

// Theme toggle (moon in light mode, sun in dark mode - handled by CSS).
query('#th').addEventListener('click', function () {
  setTheme(document.body.dataset.th === 'dark');
});

// Prepares the 3D scene and the menu for the section shown on this page.
function activateSection(sectionIndex) {
  ensureSectionBuilt(sectionIndex);

  // Only the current section is drawn (saves GPU time).
  sectionGroups.forEach(function (group, index) {
    group.visible = index === sectionIndex;
  });

  activeSection = sectionIndex;
  gridPage = 0;
  currentEnvironment = sectionIndex;
  scene.fog.near = FOG_RANGES[sectionIndex][0];
  scene.fog.far = FOG_RANGES[sectionIndex][1];
  applyThemeBlend(themeBlend);

  navLinks.forEach(function (link, index) {
    link.classList.toggle('on', index === sectionIndex);
    if (index === sectionIndex) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  startNavIndicator();

  if (hoveredObject) {
    hoveredObject = null;
    tooltip.style.opacity = 0;
  }

  if (entranceAnimations[sectionIndex]) entranceAnimations[sectionIndex]();
}

// Leaves the current page: camera pulls back, a sweep covers the screen, then the next page opens.
function goToSection(sectionIndex) {
  sectionIndex = Math.max(0, Math.min(SECTIONS.length - 1, sectionIndex));
  if (sectionIndex === activeSection || isTransitioning || !isIntroDone) return;

  isTransitioning = true;
  keepRendering(6000);
  closeInfoPanel(false);

  const direction = sectionIndex > activeSection ? 1 : -1;

  try {
    sessionStorage.setItem(TRANSITION_KEY, JSON.stringify({ from: activeSection, direction: direction }));
  } catch (error) {
    // If storage is blocked the next page simply opens without the continued sweep.
  }

  gsap.set('#wipe', { xPercent: direction * 100, opacity: 1 });

  gsap.timeline({
    onComplete: function () {
      window.location.href = SECTIONS[sectionIndex].page;
    }
  })
    .to(cameraRig, { pz: cameraRig.pz - 3, duration: motionDuration(.7), ease: 'power2.in', overwrite: true })
    .to('#wipe', { xPercent: 0, duration: motionDuration(.6), ease: 'power2.inOut' }, .15);
}
