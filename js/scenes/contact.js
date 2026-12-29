/*
 * CONTACT scene: wireframe globe, email envelope and three matching cubes (GitHub, Phone, LinkedIn).
 * Details come from SITE in config.js.
 */

// Builds the Contact scene: wireframe globe, email envelope and three matching cubes.
function buildContact() {
  const g6 = sectionGroups[6],
    m = innerWidth < 700,
    CS = m ? 1.6 : 2,
    GX = m ? 1.9 : 3.5,
    CY = m ? 2.2 : 2.3,
    EW = m ? 4.6 : 3.6,
    EH = m ? 2.9 : 2.3,
    EY = m ? 6.1 : 5.7,
    EM = SITE.email;
  addGradientRoom(g6, 70, 100, 0x050e17, 0xeaf1f8, 0x123049, 0xcfe0f0, null, null, 0, 0, -30);
  addCylinder(g6, 4.8, .3, themed(makeMaterial(0xffffff, .12, .9), 0x1c3d5c, 0xa9bccf), 0, 0, 0, 56);
  addCylinder(g6, 4.9, .08, SILVER, 0, .17, 0, 56);
  const pr = new T.Mesh(new T.CircleGeometry(4.6, 40), glassMaterial(0x2e75b5));
  pr.rotation.x = -Math.PI / 2;
  pr.position.y = .2;
  g6.add(pr);
  /* envelope: email is printed on the front, centred; flap + letter animate without covering it */
  const ev = new T.Group();
  ev.position.set(0, EY, 0);
  g6.add(ev);
  addBox(ev, EW, EH, .08, PAPER, 0, 0, 0);
  const lt = new T.Mesh(
    new T.PlaneGeometry(EW - .5, EH - .3),
    new T.MeshStandardMaterial({
      map: makeCanvasTexture(
        256,
        160,
        (x, w, h) => {
          x.fillStyle = '#fff';
          x.fillRect(0, 0, w, h);
          x.fillStyle = '#2e75b5';
          x.fillRect(24, 16, w * .5, 5);
          x.fillStyle = '#c9d4e2';
          [34, 46, 58].forEach(y => x.fillRect(24, y, w - 48, 3));
        }
      ),
      roughness: .8
    })
  );
  lt.position.z = -.02;
  ev.add(lt);
  const emTex = makeCanvasTexture(
    Math.round(EW * 190),
    Math.round(EH * 190),
    (x, w, h) => {
      x.fillStyle = '#f4f6fb';
      x.fillRect(0, 0, w, h);
      x.strokeStyle = '#c9d4e2';
      x.lineWidth = 2;
      x.strokeRect(10, 10, w - 20, h - 20);
      let s = 46;
      x.font = '700 ' + s + 'px Manrope,Arial';

      while (x.measureText(EM).width > w - 64 && s > 14) {
        s -= 2;
        x.font = '700 ' + s + 'px Manrope,Arial';
      }

      x.fillStyle = '#0c1e2f';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(EM, w / 2, h * .52);
      x.fillStyle = '#2e75b5';
      x.fillRect(w / 2 - 36, h * .52 + s * .85, 72, 3);
    }
  );
  addPlane(ev, EW - .1, EH - .1, crispTexture(emTex), 0, 0, .05);
  const fpv = new T.Group();
  fpv.position.set(0, EH / 2, .06);
  ev.add(fpv);
  const tri = new T.Shape();
  tri.moveTo(-EW / 2, 0);
  tri.lineTo(EW / 2, 0);
  tri.lineTo(0, -EH * .36);
  fpv.add(new T.Mesh(
    new T.ShapeGeometry(tri),
    new T.MeshStandardMaterial({ color: 0xdbe6f2, side: T.DoubleSide, roughness: .7 })
  ));
  let evO = false;
  const open = () => {
    if (evO) return;
    evO = true;
    gsap.to(fpv.rotation, { x: Math.PI * .96, duration: motionDuration(1.2), ease: 'power3.inOut' });
    gsap.to(
      lt.position,
      { y: EH * .3, duration: motionDuration(1.1), delay: motionDuration(.6), ease: 'power2.inOut' }
    );
  };
  registerInteractive(
    ev,
    6,
    'Email',
    { k: 'Contact', t: 'Email', p: [EM], a: [['Write an email', 'mailto:' + EM]] },
    5,
    open
  );
  /* three matching cubes: icon + name/number printed on the front face, no labels underneath */
  // Official GitHub mark (24 x 24 SVG path), drawn with Path2D.
  const GH = [
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577',
    '0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633',
    '17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809',
    '1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93',
    '0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267',
    '1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24',
    '2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81',
    '1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592',
    '24 12.297c0-6.627-5.373-12-12-12'
  ].join(' '),
    bodyM = makeMaterial(0x1d4f80, .35, .25);
  // Telephone handset glyph (24 x 24 SVG path), drawn with Path2D.
  const HANDSET = [
    'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57',
    '3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0',
    '1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z'
  ].join(' ');
  let spin = () => {};
  let revealPhone = () => {};
  const face = k => crispTexture(makeCanvasTexture(
    512,
    512,
    c => {
      c.fillStyle = '#fff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';

      if (k === 0) {
        c.save();
        c.translate(154, 68);
        c.scale(8.6, 8.6);
        c.fill(new Path2D(GH));
        c.restore();
        c.font = '700 84px Manrope,Arial';
        c.fillText('GitHub', 256, 410);
      } else if (k === 1) {
        c.font = '700 84px Manrope,Arial';
        c.fillText('Phone', 256, 410);
      } else {
        roundedRectPath(c, 156, 70, 200, 200, 38);
        c.fill();
        c.fillStyle = '#1d4f80';
        c.font = '800 138px Manrope,Arial';
        c.fillText('in', 256, 176);
        c.fillStyle = '#fff';
        c.font = '700 84px Manrope,Arial';
        c.fillText('LinkedIn', 256, 410);
      }
    }
  ));
  const cubes = [
    ['GitHub', SITE.github],
    ['Phone', 'tel:' + SITE.phone],
    ['LinkedIn', SITE.linkedin]
  ];
  cubes.forEach((a, i) => {
    const o = new T.Group();
    o.position.set((i - 1) * GX, CY, .8);
    g6.add(o);
    o.add(makeRoundedBox(CS, CS, CS, .3, bodyM));
    addPlane(o, CS * .94, CS * .94, face(i), 0, 0, CS / 2 + .065).material.transparent = true;

    if (i === 1) {
      /* telephone handset icon (Material "call" glyph, 24 x 24 path) */
      const pi = addPlane(
        o,
        CS * .6,
        CS * .6,
        crispTexture(makeCanvasTexture(
          256,
          256,
          c => {
            c.fillStyle = '#fff';
            c.translate(16, 16);
            c.scale(9.33, 9.33);
            c.fill(new Path2D(HANDSET));
          }
        )),
        0,
        CS * .168,
        CS / 2 + .08
      );
      pi.material.transparent = true;
      /* exactly one clockwise (to the right) 360-degree turn, then back upright and stop */
      let busy = false;
      spin = () => {
        if (busy) return;
        busy = true;
        pi.rotation.z = 0;
        gsap.to(
          pi.rotation,
          {
            z: -Math.PI * 2,
            duration: motionDuration(1.7),
            ease: 'power2.inOut',
            overwrite: true,
            onComplete: () => {
              pi.rotation.z = 0;
              busy = false;
            }
          }
        );
      };
    }

    if (i === 1) {
      /* the number is hidden until the cube is clicked, then it fades in over the "Phone" label */
      const labelPlane = o.children[1];
      const numberPlane = addPlane(
        o,
        CS * .94,
        CS * .94,
        crispTexture(makeCanvasTexture(
          512,
          512,
          c => {
            c.fillStyle = '#fff';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.font = '700 70px Manrope,Arial';
            c.fillText(SITE.phone, 256, 410);
          }
        )),
        0,
        0,
        CS / 2 + .066
      );
      numberPlane.material.transparent = true;
      numberPlane.material.depthWrite = false;
      numberPlane.material.opacity = 0;
      numberPlane.visible = false; /* not drawn at all until the cube is clicked, so it can never hide the label */
      numberPlane.position.y = -CS * .04;
      let shown = false;
      revealPhone = () => {
        if (shown) return;
        shown = true;
        numberPlane.visible = true;
        gsap.to(labelPlane.material, { opacity: 0, duration: motionDuration(.4), ease: 'power2.out' });
        gsap.to(labelPlane.position, { y: CS * .04, duration: motionDuration(.4), ease: 'power2.out' });
        gsap.to(numberPlane.material, { opacity: 1, duration: motionDuration(.6), delay: motionDuration(.25), ease: 'power2.out' });
        gsap.to(numberPlane.position, { y: 0, duration: motionDuration(.6), delay: motionDuration(.25), ease: 'power2.out' });
        keepRendering(1500);
      };
    }

    const info = i === 1 ? {
      k: 'Contact',
      t: 'Phone',
      p: [SITE.phone],
      a: [['Call ' + SITE.phone, 'tel:' + SITE.phone], ['Email', 'mailto:' + EM]]
    } : { k: 'Contact', t: a[0], p: [a[1]], a: [['Open ' + a[0], a[1]]] };
    registerInteractive(o, 6, a[0], info, 4.2, i === 1 ? () => { spin(); revealPhone(); } : undefined);
    addAnimation(
      6,
      t => {
        o.position.y = CY + (REDUCED_MOTION ? 0 : Math.sin(t * .9 + i * 2) * .08);
        o.rotation.y = REDUCED_MOTION ? 0 : Math.sin(t * .5 + i) * .14;
      }
    );
  });
  arrivalHooks[6] = () => {
    open();
    setTimeout(spin, 500);
  };
  sceneFraming[6] = {
    w: Math.max(2 * GX + CS + .8, EW + .6),
    h: EY + EH / 2 + EH * .36 + .4,
    cy: (EY + EH / 2 + EH * .36 + .4) / 2 + .3,
    sh: 0
  };
  addAnimation(
    6,
    t => {
      ev.position.y = EY + (REDUCED_MOTION ? 0 : Math.sin(t * .8) * .06);
    }
  );
}
