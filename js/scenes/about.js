/*
 * ABOUT scene: ropes, descending portrait, four hanging circles and the full-screen name interaction.
 * Content comes from data/about.js.
 */

// Builds the About scene: ropes, descending portrait and four hanging circles.
function buildAbout() {
  const g1 = sectionGroups[1], m = innerWidth < 700, TOP = 16;
  addGradientRoom(g1, 34, 44, 0x0d2236, 0xeaf1f8, 0x174567, 0xd6e4f2, 0x14324f, 0xdbe6f2, .35, .1, -2);
  [6, 9, 12].forEach(r => {
    const o = new T.Mesh(
      new T.RingGeometry(r, r + .07, 80),
      new T.MeshBasicMaterial({ color: 0x2e75b5, transparent: true, opacity: .4 })
    );
    o.rotation.x = -Math.PI / 2;
    o.position.y = -1.98;
    g1.add(o);
  });
  const FW = m ? 3.4 : 5,
    FH = m ? 4.5 : 6.6,
    BR = m ? 1.7 : 2.65,
    fy = m ? 8.2 : 6;
  const fP = new T.Group();
  fP.position.set(0, TOP, 0);
  g1.add(fP);
  const aF = addPictureFrame(fP, FW, FH, placeholderPortraitTexture, 0, -(TOP - fy), 0, SILVER);
  portraitFrames.push(aF);
  const LF = TOP - (fy + FH / 2 + .12),
    fR = [-1, 1].map(s => {
      const rg = new T.Group();
      rg.position.x = s * FW * .32;
      fP.add(rg);
      addCylinder(rg, .014, LF, SILVER, 0, -LF / 2, 0, 6);
      return rg;
    });
  registerInteractive(aF, 1, 'Click', { name: 1 }, 0, showName);
  aF.userData.nf = true;
  const pos = m ? [[-1.95, 3.4], [1.95, 3.4], [-1.95, -.2], [1.95, -.2]] : [[-7.6, 8.2], [-5.9, 2.6], [7.6, 8.2], [5.9, 2.6]];
  const U = [];
  ABOUT_ORBS.forEach((a, i) => {
    const [x, y] = pos[i], L = TOP - y - BR, u = new T.Group();
    u.position.set(x, TOP, 0);
    g1.add(u);
    const rg = new T.Group();
    u.add(rg);
    addCylinder(rg, .014, L, SILVER, 0, -L / 2, 0, 6);
    const b = new T.Group(),
      bl = markShadow(new T.Mesh(new T.SphereGeometry(BR, 36, 24), makeMaterial(0x2e75b5, .3, .35)));
    bl.scale.z = .4;
    b.add(bl);
    const lt = makeCanvasTexture(
      512,
      512,
      (c, w, h) => {
        const g = c.createRadialGradient(256, 200, 40, 256, 256, 300);
        g.addColorStop(0, '#3b86c8');
        g.addColorStop(1, '#1d5a94');
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#fff';
        c.textAlign = 'center';
        const n = a.titleLines.length,
          sk = a.subtitleLines.length > 1,
          ts = sk ? 54 : 62,
          ss = sk ? 36 : 34;
        c.font = '600 ' + ts + 'px Manrope,Arial';
        const th = n * (ts + 8),
          sh2 = a.subtitleLines.length * (ss + 10),
          y0 = 256 - (th + sh2) / 2 + ts * .8;
        a.titleLines.forEach((s, k) => c.fillText(s, 256, y0 + k * (ts + 8)));
        c.font = '400 ' + ss + 'px Manrope,Arial';
        a.subtitleLines.forEach((s, k) => c.fillText(s, 256, y0 + th + k * (ss + 10) + (sk ? -4 : 6)));
      }
    );
    const p = new T.Mesh(
      new T.CircleGeometry(BR * .9, 48),
      new T.MeshBasicMaterial({ map: crispTexture(lt), toneMapped: false })
    );
    p.position.z = BR * .4 + .02;
    b.add(p);
    b.position.y = -(TOP - y);
    u.add(b);
    registerInteractive(b, 1, a.label, Object.assign({ k: 'About' }, a.panel), BR * 2.2, () => popIn(b));
    U.push({ u, rg, b, L, d: TOP - y, am: { a: 0 } });
  });
  const fs = { u: 1 }, fa = { a: 0 };

  function setF() {
    const dY = (TOP - fy) * fs.u;
    aF.position.y = -dY;
    const len = Math.max(.001, dY - FH / 2 - .12);
    fR.forEach(r => r.scale.y = Math.max(.001, len / LF));
    fP.visible = fs.u > .01;
  }

  function setB(o, u) {
    const L = o.d * u - BR;
    o.b.position.y = -o.d * u;
    o.rg.scale.y = Math.max(.001, L / o.L);
    o.u.visible = u > .01;
  }

  const bs = U.map(() => ({ u: 1 }));
  sceneFraming[1] = { w: m ? 7.3 : 21, h: m ? 12.4 : 11, cy: m ? 4.3 : 5.4, sh: 0 };
  entranceAnimations[1] = () => {
    if (REDUCED_MOTION) return;
    gsap.killTweensOf([fs, fa, ...bs, ...U.map(o => o.am)]);
    fs.u = 0;
    fa.a = .05;
    setF();
    bs.forEach((b, i) => {
      b.u = 0;
      setB(U[i], 0);
      U[i].am.a = 0;
    });
    const tl = gsap.timeline({ delay: .45 });
    tl.to(fs, { u: 1, duration: 1.9, ease: 'power2.out', onUpdate: setF }).to(
      fa,
      { a: 0, duration: 3, ease: 'power2.out' },
      .9
    );
    bs.forEach((b, i) => {
      tl.to(
        b,
        { u: 1, duration: 1.5, ease: 'power2.out', onUpdate: () => setB(U[i], b.u) },
        1.3 + i * .45
      ).fromTo(
        U[i].am,
        { a: .07 },
        { a: 0, duration: 3, ease: 'power2.out' },
        1.5 + i * .45
      );
    });
  };
  addAnimation(
    1,
    t => {
      fP.rotation.z = (fa.a + .008 * MOTION_FACTOR) * Math.sin(t * 1.1);
      U.forEach((o, i) => {
        o.u.rotation.z = (o.am.a + .012 * MOTION_FACTOR) * Math.sin(t * 1.25 + i * 1.9);
        o.b.lookAt(camera.position);
      });
    }
  );
  setF();

  if (!REDUCED_MOTION) { /* start hidden until entrance runs */ }
}

// Shows the full-screen shimmering name for about five seconds, then fades it out.
function showName() {
  if (isNameShowing) return;
  isNameShowing = true;
  keepRendering(6500);
  const nm = query('#nm'), h = nm.querySelector('h1');
  nm.querySelectorAll('i').forEach(e => e.remove());
  nm.style.visibility = 'visible';
  const r = h.getBoundingClientRect();

  for (let i = 0; i < 30; i++) {
    const e = document.createElement('i'), s = 5 + Math.random() * 9;
    const left = r.left + Math.random() * r.width - nm.getBoundingClientRect().left;
    const top = r.top + Math.random() * r.height;
    e.style.cssText = [
      'left:' + left + 'px',
      'top:' + top + 'px',
      'width:' + s + 'px',
      'height:' + s + 'px',
      'animation-delay:' + Math.random() * 1.8 + 's',
      'animation-duration:' + (1.4 + Math.random() * 1.2) + 's'
    ].join(';');
    nm.append(e);
  }

  gsap.timeline({ onComplete: () => {
    isNameShowing = false;
    nm.style.visibility = 'hidden';
  } })
    .fromTo(
      nm,
      { opacity: 0 },
      { opacity: 1, duration: .9, ease: 'power2.out' }
    )
    .fromTo(
      h,
      { scale: .94 },
      { scale: 1, duration: 1.8, ease: 'power3.out' },
      0
    )
    .to(
      nm,
      { opacity: 0, duration: .9, ease: 'power2.inOut' },
      4.1
    );
}
