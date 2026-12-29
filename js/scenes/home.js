/*
 * HOME scene: studio, hanging gimbal portrait with a 3D flip (back side shows "A TECH GIRL FROM MUMBAI, MAHARASHTRA").
 */

// Builds the Home scene: gradient studio, hanging portrait with a flip, rings and the shared background.
function buildHome() {
  const g0 = sectionGroups[0];
  addGradientRoom(g0, 24, 18, 0x0a1a28, 0xf4f8fc, 0x16405f, 0xdce8f4, 0x14324f, 0xe1eaf4, .12, .7);
  portraitPendulum = new T.Group();
  portraitPendulum.position.set(0, 26, 0);
  g0.add(portraitPendulum);
  const gim = new T.Group();
  gim.position.y = -9.8;
  portraitPendulum.add(gim);
  homePortrait = addPictureFrame(gim, 2.2, 2.9, placeholderPortraitTexture, 0, 0, 0, SILVER);
  portraitFrames.push(homePortrait);
  [-1.1, 1.1].forEach(s => addCylinder(portraitPendulum, .016, 8.23, SILVER, s, -4.115, 0, 6));
  const bt0 = makeCanvasTexture(
    440,
    580,
    (x, w, h) => {
      const g = x.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#2e75b5');
      g.addColorStop(1, '#1d4f7d');
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      x.strokeStyle = '#ffffffcc';
      x.lineWidth = 3;
      x.strokeRect(22, 22, w - 44, h - 44);
      x.lineWidth = 1;
      x.strokeRect(34, 34, w - 68, h - 68);
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.font = '600 46px Georgia,serif';
      ['A TECH GIRL', 'FROM MUMBAI,', 'MAHARASHTRA'].forEach((t, i) => x.fillText(t, w / 2, 238 + i * 62));
      x.fillRect(w / 2 - 50, 170, 100, 3);
      x.fillRect(w / 2 - 50, 450, 100, 3);
    }
  );
  const bk0 = new T.Mesh(new T.PlaneGeometry(2.2, 2.9), new T.MeshBasicMaterial({ map: bt0, toneMapped: false }));
  bk0.position.z = -.12;
  bk0.rotation.y = Math.PI;
  homePortrait.add(bk0);
  const fl = { v: 0 };
  swingState = { a: 0 };
  let fb = 0;
  registerInteractive(
    homePortrait,
    0,
    'Click to flip',
    { flip: 1 },
    0,
    () => {
      fb = fb ? 0 : Math.PI;
      gsap.to(fl, { v: fb, duration: motionDuration(1.5), ease: 'power3.inOut', overwrite: true });
    }
  );
  homePortrait.userData.nf = true;
  const r1 = markShadow(new T.Mesh(new T.TorusGeometry(2.5, .04, 16, 100), SILVER)),
    r2 = markShadow(new T.Mesh(new T.TorusGeometry(2.1, .035, 16, 100), SILVER));
  gim.add(r1, r2);
  const pool = new T.Mesh(new T.CircleGeometry(3.6, 40), glassMaterial(0x2e75b5));
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = .02;
  g0.add(pool);
  addAnimation(
    0,
    t => {
      r1.rotation.x = t * .3 * MOTION_FACTOR;
      r2.rotation.y = t * .4 * MOTION_FACTOR;
      portraitPendulum.rotation.z = swingState.a * Math.sin(t * 2.1) + (isIntroDone ? Math.sin(t * .6) * .01 * MOTION_FACTOR : 0);

      if (isIntroDone) {
        homePortrait.rotation.y = fl.v + (REDUCED_MOTION ? 0 : Math.sin(t * .5) * .18 + parallaxX * .25);
        gim.position.y = -9.8 + (REDUCED_MOTION ? 0 : Math.sin(t) * .05);
      }
    }
  );
}
