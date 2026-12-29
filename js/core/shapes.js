/*
 * Small helpers for building 3D shapes: boxes, cylinders, planes, picture frames, rounded boxes.
 */

// Adds a box mesh to a parent object at the given position.
function addBox(p, w, h, d, m, x, y, z) {
  const o = markShadow(new T.Mesh(new T.BoxGeometry(w, h, d), m));
  o.position.set(x, y, z);
  p.add(o);
  return o;
}

// Adds a cylinder mesh to a parent object at the given position.
function addCylinder(p, r, h, m, x, y, z, s = 28) {
  const o = markShadow(new T.Mesh(new T.CylinderGeometry(r, r, h, s), m));
  o.position.set(x, y, z);
  p.add(o);
  return o;
}
/* SHARP TEXT: canvases are rendered at device-pixel density (DPT x oversample), full anisotropy, drawn in logical units via ctx.scale */

function addPlane(p, w, h, t, x, y, z) {
  const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false }));
  o.position.set(x, y, z);
  p.add(o);
  return o;
}

// Creates a framed picture; the picture plane is stored in userData.pl so the photo can be swapped later.
function addPictureFrame(p, w, h, t, x, y, z, fm) {
  const g = new T.Group(), b = .12;
  addBox(g, w + 2 * b, h + 2 * b, .1, fm, 0, 0, -.05);
  [
    [0, h / 2 + b / 2, w + 2 * b, b],
    [0, -h / 2 - b / 2, w + 2 * b, b],
    [-w / 2 - b / 2, 0, b, h],
    [w / 2 + b / 2, 0, b, h]
  ].forEach(a => addBox(g, a[2], a[3], .16, fm, a[0], a[1], 0));
  const pl = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: t, roughness: .5 }));
  pl.position.z = .02;
  g.add(pl);
  g.userData.pl = pl;
  g.position.set(x, y, z);
  p.add(g);
  return g;
}

// Creates a box with rounded, bevelled edges by extruding a rounded rectangle.
function makeRoundedBox(w, h, d, r, m) {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const g = new T.ExtrudeGeometry(
    s,
    {
      depth: d,
      bevelEnabled: true,
      bevelThickness: .05,
      bevelSize: .05,
      bevelSegments: 3,
      curveSegments: 8
    }
  );
  g.translate(0, 0, -d / 2);
  return markShadow(new T.Mesh(g, m));
}

// Draws a rounded rectangle path on a 2D canvas.
function roundedRectPath(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
