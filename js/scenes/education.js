/*
 * EDUCATION scene: three 3D buildings on a vertical timeline (right, left, right).
 * Content comes from data/education.js.
 */

// Draws a wall of windows used on the school/college buildings.
function drawFacadeTexture(c, r, wall, win) {
  const t = makeCanvasTexture(
    256,
    256,
    (x, w, h) => {
      x.fillStyle = wall;
      x.fillRect(0, 0, w, h);
      x.fillStyle = win;
      const cw = w / c, rh = h / r;

      for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) x.fillRect(i * cw + cw * .2, j * rh + rh * .2, cw * .6, rh * .55);
    }
  );
  return new T.MeshStandardMaterial({ map: t, roughness: .6 });
}

// Adds a triangular prism (roofs).
function addPrism(p, w, h, d, m, x, y, z) {
  const s = new T.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.lineTo(0, h);
  s.closePath();
  const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
  g.translate(0, 0, -d / 2);
  const o = markShadow(new T.Mesh(g, m));
  o.position.set(x, y, z);
  p.add(o);
}

const ROOF_MATERIAL = makeMaterial(0x9fb3c8, .6);

// Creates the SCHOOL building.
function school() {
  const g = new T.Group(),
    f = drawFacadeTexture(4, 2, '#f2f6fa', '#2e75b5');
  addBox(g, 2.4, 1.3, 1.7, [f, f, ROOF_MATERIAL, ROOF_MATERIAL, f, f], 0, .65, 0);
  addPrism(g, 2.7, .9, 1.9, BLUE, 0, 1.3, 0);
  addBox(g, .5, .55, .5, PAPER, 0, 2.15, 0);
  const c = markShadow(new T.Mesh(new T.ConeGeometry(.42, .5, 4), BLUE));
  c.position.y = 2.65;
  c.rotation.y = Math.PI / 4;
  g.add(c);
  addBox(g, .45, .75, .06, NAVY, 0, .4, .87);
  addBox(g, 1, .12, .45, SILVER, 0, .06, 1.05);
  return g;
}

// Creates the DIPLOMA (polytechnic) building.
function diploma() {
  const g = new T.Group(),
    f = drawFacadeTexture(8, 2, '#dbe3ec', '#12304b'),
    f2 = drawFacadeTexture(5, 2, '#dbe3ec', '#12304b');
  addBox(g, 3.2, .9, 1.7, [f, f, ROOF_MATERIAL, ROOF_MATERIAL, f, f], 0, .45, 0);
  addBox(g, 2, .9, 1.4, [f2, f2, ROOF_MATERIAL, ROOF_MATERIAL, f2, f2], -.5, 1.35, 0);
  addBox(g, 1, .07, .8, SILVER, .9, .75, 1.1);
  [.5, 1.3].forEach(x => addCylinder(g, .04, .75, SILVER, x, .38, 1.4, 8));
  addCylinder(g, .03, .9, SILVER, .2, 2.25, 0, 8);
  return g;
}

// Creates the DEGREE (college) building with its dome.
function degree() {
  const g = new T.Group(),
    f = drawFacadeTexture(5, 2, '#e9eef4', '#2e75b5');
  addBox(g, 3.4, .15, 2.2, SILVER, 0, .075, .2);
  addBox(g, 2.8, 1.3, 1.5, [f, f, ROOF_MATERIAL, ROOF_MATERIAL, f, f], 0, .8, 0);
  [-1.1, -.4, .4, 1.1].forEach(x => addCylinder(g, .11, 1.3, PAPER, x, .8, .95));
  addPrism(g, 3.1, .55, .3, PAPER, 0, 1.45, .95);
  addBox(g, 2.9, .1, 1.6, SILVER, 0, 1.5, 0);
  addCylinder(g, .55, .3, PAPER, 0, 1.7, 0, 24);
  const d = markShadow(new T.Mesh(new T.SphereGeometry(.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), BLUE));
  d.position.y = 1.85;
  g.add(d);
  addCylinder(g, .06, .35, SILVER, 0, 2.6, 0, 8);
  return g;
}

// Builds the Education scene: three buildings on a vertical timeline (right, left, right).
function buildEducation() {
  const g2 = sectionGroups[2],
    m = innerWidth < 700,
    S = m ? .75 : 1.6,
    X = m ? 2.2 : 3.9,
    sp = m ? 3.2 : 3.15,
    y0 = 1.2;
  addGradientRoom(g2, 34, 50, 0x0a1a28, 0xffffff, 0x123049, 0xe3edf7, 0x14324f, 0xdbe6f2, .3, .2, -4);
  addCylinder(g2, .05, 16, themed(makeMaterial(0xffffff, .3, .5), 0x8cb3d6, 0x2e75b5), 0, 6, 0, 10);
  const eb = [];
  EDUCATION.forEach((entry, i) => {
    const n = entry.label,
      fn = { school, diploma, degree } [entry.building],
      x = entry.side * X,
      y = y0 + (2 - i) * sp,
      info = entry.info,
      gp = new T.Group();
    gp.position.set(x, y, 0);
    gp.scale.setScalar(S);
    g2.add(gp);
    addCylinder(gp, 2.3, .2, themed(makeMaterial(0xffffff, .4, .3), 0x16384f, 0xdbe6f2), 0, -.1, 0, 40);
    addCylinder(gp, 2.4, .05, SILVER, 0, -.2, 0, 40);
    addBox(g2, Math.abs(x), .09, .09, SILVER, x / 2, y, 0);
    const timelineNode = markShadow(new T.Mesh(new T.SphereGeometry(.26, 16, 12), BLUE));
    timelineNode.position.set(0, y, 0);
    g2.add(timelineNode);
    const b = fn();
    b.rotation.y = x > 0 ? -.25 : .25;
    gp.add(b);
    addLabel(g2, n, x, y + 3 * S + .55, 0, 1.15);
    // Resting size is S (the default building size); hovering shrinks it slightly (x0.94) and it eases back on leave.
    gp.userData.bs = S;
    gp.userData.hs = .94;
    registerInteractive(gp, 2, n, info, 8, () => popIn(gp));
    eb.push([b, b.rotation.y, timelineNode]);
  });
  const topY = y0 + 2 * sp + 3.1 * S + 1.3;
  sceneFraming[2] = { w: 2 * (X + 1.7 * S) + 1, h: topY - (y0 - .6), cy: (topY + y0 - .6) / 2, sh: 1.1 };
  addAnimation(
    2,
    t => eb.forEach((o, i) => {
      o[0].rotation.y = o[1] + (REDUCED_MOTION ? 0 : Math.sin(t * .5 + i) * .06);
      o[2].scale.setScalar(1 + (REDUCED_MOTION ? 0 : Math.sin(t * 2 + i) * .08));
    })
  );
}
