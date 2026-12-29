/*
 * Home page opening sequence:
 *   1. the name SAMIYA SHAIKH appears,
 *   2. the name moves to the left while the 3D portrait descends and settles,
 *   3. the heading, paragraph and navigation header fade in.
 * The sequence plays once per browser session; later visits to Home use a short arrival instead.
 */

let introFinished = false;
let introTimeline = null;

// Jumps to the final state of the opening (also used when the intro is not played).
function finishIntro() {
  if (introFinished) return;
  introFinished = true;
  isIntroDone = true;

  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch (error) {
    // Storage blocked: the intro may play again next time.
  }

  if (introTimeline) introTimeline.kill();

  portraitPendulum.position.y = 13;
  swingState.a = 0;

  gsap.set('#intro h1 span', { yPercent: 0 });
  gsap.set('#intro', { x: 0, y: 0 });
  gsap.set('#intro h1', { scale: 1, opacity: 1 });
  gsap.set('#intro h2,#intro p', { opacity: 1 });
  gsap.set('#hd', { y: 0, opacity: 1 });

  const pose = getCameraPose(0);
  Object.assign(cameraRig, {
    px: pose[0][0],
    py: pose[0][1],
    pz: pose[0][2],
    tx: pose[1][0],
    ty: pose[1][1]
  });
  moveNavIndicator();
}

// Plays the cinematic opening.
function beginIntro() {
  const pose = getCameraPose(0);

  if (REDUCED_MOTION) {
    finishIntro();
    return;
  }

  keepRendering(9000);

  // Start with the big name centred on screen.
  const heading = query('#intro h1').getBoundingClientRect();
  const offsetX = innerWidth / 2 - (heading.left + heading.width / 2);
  const offsetY = innerHeight / 2 - (heading.top + heading.height / 2);

  gsap.set('#intro', { x: offsetX, y: offsetY });
  gsap.set('#intro h1', { scale: 1.35, transformOrigin: '50% 50%', opacity: 1 });
  gsap.set('#intro h1 span', { yPercent: 115 });
  gsap.set('#hd', { y: -30, opacity: 0 });

  Object.assign(cameraRig, {
    px: pose[0][0],
    py: pose[0][1] + 1,
    pz: pose[0][2] + 7,
    tx: pose[1][0],
    ty: pose[1][1]
  });

  introTimeline = gsap.timeline({ onComplete: finishIntro });

  introTimeline
    // name letters rise
    .to('#intro h1 span', { yPercent: 0, duration: 1.3, stagger: .18, ease: 'expo.out' }, .2)
    // name moves to its final place
    .to('#intro', { x: 0, y: 0, duration: 1.3, ease: 'power3.inOut' }, 1.8)
    .to('#intro h1', { scale: 1, duration: 1.3, ease: 'power3.inOut' }, 1.8)
    // portrait descends, then its swing dies down
    .to(portraitPendulum.position, { y: 13, duration: 2.2, ease: 'power3.out' }, 1.8)
    .fromTo(swingState, { a: .14 }, { a: 0, duration: 3.6, ease: 'power2.out' }, 1.9)
    // camera settles
    .to(cameraRig, { py: pose[0][1], pz: pose[0][2], duration: 2.6, ease: 'power2.inOut' }, 1.7)
    // text and header appear
    .to('#intro h2,#intro p', { opacity: 1, duration: .9, stagger: .15, ease: 'power2.out' }, 3.3)
    .to('#hd', { y: 0, opacity: 1, duration: .9, ease: 'power3.out' }, 3.6);
}
