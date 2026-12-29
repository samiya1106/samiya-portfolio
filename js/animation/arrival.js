/*
 * Arrival animation for every page except the very first Home visit.
 *
 * - Coming from another page: the sweep that started on the previous page slides away
 *   while the camera glides in.
 * - Opening the page directly: the camera glides in without the sweep.
 */

// Reads (and clears) the note left by the previous page.
function takePendingTransition() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(TRANSITION_KEY));
    sessionStorage.removeItem(TRANSITION_KEY);
    return stored;
  } catch (error) {
    return null;
  }
}

function beginArrival() {
  const transition = takePendingTransition();
  const pose = getCameraPose(activeSection);

  gsap.set('#hd', { y: 0, opacity: 1 });
  isIntroDone = true;
  isTransitioning = true;
  keepRendering(5000);

  if (transition) {
    // Start slightly closer and higher, exactly like the end of a page exit.
    Object.assign(cameraRig, {
      px: pose[0][0],
      py: pose[0][1] + 1.6,
      pz: pose[0][2] + 6,
      tx: pose[1][0],
      ty: pose[1][1],
      tz: 0
    });

    gsap.set('#wipe', { opacity: 1, xPercent: 0 });

    gsap.timeline({
      onComplete: function () {
        isTransitioning = false;
        gsap.set('#wipe', { opacity: 0 });
      }
    })
      .to('#wipe', { xPercent: -transition.direction * 100, duration: motionDuration(.9), ease: 'power2.inOut' })
      .to(cameraRig, {
        py: function () { return getCameraPose(activeSection)[0][1]; },
        pz: function () { return getCameraPose(activeSection)[0][2]; },
        duration: motionDuration(2.4),
        ease: 'power3.out'
      }, '<');
  } else {
    // Direct visit: gentle dolly-in.
    Object.assign(cameraRig, {
      px: pose[0][0],
      py: pose[0][1] + 1,
      pz: pose[0][2] + 7,
      tx: pose[1][0],
      ty: pose[1][1],
      tz: 0
    });

    gsap.to(cameraRig, {
      py: pose[0][1],
      pz: pose[0][2],
      duration: motionDuration(2.2),
      ease: 'power2.inOut',
      onComplete: function () { isTransitioning = false; }
    });
  }

  if (arrivalHooks[activeSection]) setTimeout(arrivalHooks[activeSection], REDUCED_MOTION ? 0 : 2200);
}
