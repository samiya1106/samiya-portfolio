/*
 * Shared card-grid engine used by Projects, Skills and Internships:
 * 3D card slabs, text rendering, image panels, row scrolling and hover/tilt animation.
 */

const PIXELS_PER_UNIT = 200,
  columnsFor = st => {
    const w = innerWidth;
    return st === 3 ? (w >= 1000 ? 3 : w >= 700 ? 2 : 1) : st === 4 ? (w >= 1300 ? 4 : w >= 1000 ? 3 : w >= 700 ? 2 : 1) : 1;
  };
// Font size (in canvas pixels) that appears as about 13.5 real screen pixels on a card.
const bodyFontPx = (W, real = 13.5) => Math.max(20, Math.min(64, real * PIXELS_PER_UNIT * (W + 1.6) / innerWidth));

// Texture shown when an image file is missing: a labelled placeholder.
function placeholderTexture(placeholderText) {
  return makeCanvasTexture(
    640,
    480,
    (x, w, h) => {
      x.fillStyle = '#16384f';
      x.fillRect(0, 0, w, h);
      x.strokeStyle = '#8cb3d6';
      x.setLineDash([14, 10]);
      x.lineWidth = 3;
      x.strokeRect(24, 24, w - 48, h - 48);
      x.setLineDash([]);
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.font = '600 36px Manrope,Arial';
      x.fillText('PLACEHOLDER', w / 2, 200);
      x.font = '400 26px Manrope,Arial';
      x.fillText(placeholderText, w / 2, 250);
    }
  );
}

// Creates a picture panel that loads an image file (keeping its aspect ratio) or shows a labelled placeholder.
function makeImagePanel(url, placeholderText, w, h) {
  const mt = new T.MeshBasicMaterial({ map: placeholderTexture(placeholderText), toneMapped: false }),
    o = new T.Mesh(new T.PlaneGeometry(w, h), mt);
  new T.TextureLoader().load(
    url,
    t => {
      if (!o.parent) return;
      t.encoding = T.sRGBEncoding;
      t.anisotropy = maxAnisotropy;
      const a = t.image.width / t.image.height;
      let pw = w, ph = h;
      a > w / h ? ph = w / a : pw = h * a;
      o.scale.set(pw / w, ph / h, 1);
      mt.map = t;
      mt.needsUpdate = true;
    },
    undefined,
    () => {}
  );
  return o;
}

// Draws the text of a card (kicker, title, description, rows, bullet list) and returns false if it does not fit.
function drawCardText(x, w, h, isLightCard, d, b) {
  x.fillStyle = isLightCard ? '#fff' : '#0c1e2f';
  x.fillRect(0, 0, w, h);
  x.textBaseline = 'top';
  const P = b * 1.1,
    fg = isLightCard ? '#000' : '#fff',
    mu = isLightCard ? '#4d4d4d' : '#dce6f0',
    ac = isLightCard ? '#2e75b5' : '#8cb3d6',
    w0 = w - 2 * P;
  let y = P, full = true;
  const put = (s, f, c, l, gap) => {
    if (!s) return;
    x.font = f;
    x.fillStyle = c;
    let ln = '';
    const ls = [];
    s.split(' ').forEach(wd => {
      const t = ln + wd + ' ';

      if (x.measureText(t).width > w0 && ln) {
        ls.push(ln);
        ln = wd + ' ';
      } else ln = t;
    });
    ls.push(ln);
    ls.forEach(L => {
      if (y + l > h - P * .6) {
        full = false;
        return;
      }

      x.fillText(L, P, y);
      y += l;
    });
    y += gap;
  };
  const M = 'px Manrope,Arial', lh = b * 1.38;
  put(d.kick, '600 ' + b * .88 + M, ac, lh * .95, 0);
  put(d.title, '600 ' + b * 1.95 + 'px Georgia,serif', fg, b * 2.15, b * .1);
  put(d.sub, '600 ' + b + M, ac, lh, b * .25);
  put(d.desc, '400 ' + b + M, mu, lh, b * .2);
  (d.rows || []).forEach(r => {
    put(r[0], '600 ' + b * .85 + M, ac, lh * .9, 0);
    put(r[1], '400 ' + b + M, fg, lh, b * .2);
  });
  put(d.listH, '600 ' + b * .85 + M, ac, lh * .9, 0);
  (d.list || []).forEach(s => put('• ' + s, '400 ' + b + M, mu, lh, b * .05));
  put(d.foot, '400 ' + b * .85 + M, ac, lh, 0);
  return full;
}

// Draws the card text, shrinking the font until everything fits.
function makeCardTextTexture(W, H, isLightCard, d, b0, sc) {
  const c = document.createElement('canvas');
  c.width = Math.min(4096, Math.ceil(W * sc));
  c.height = Math.min(4096, Math.ceil(H * sc));
  const x = c.getContext('2d');
  x.scale(c.width / W, c.height / H);

  for (let k = 1; k > .5; k -= .07) if (drawCardText(x, W, H, isLightCard, d, b0 * k)) break;

  const t = new T.CanvasTexture(c);
  t.encoding = T.sRGBEncoding;
  t.anisotropy = maxAnisotropy;
  return crispTexture(t);
}

// Creates one 3D card: rounded body with real thickness, text panel, image and soft shadow.
function addCardSlab(P, st, x, y, w, h, o) {
  const g = new T.Group(),
    ti = new T.Group(),
    I = o.style === 'i',
    bt = !!o.btn;
  g.position.set(x, y, 0);
  g.add(ti);
  P.add(g);
  addBlobShadow(g, w * 1.2, h * 1.18, .2, -.35, -.6, .42);
  ti.add(makeRoundedBox(
    w,
    h,
    .5,
    .3,
    themed(makeMaterial(0xffffff, .3, .3), I ? 0x1c4a73 : 0x16384f, I ? 0xffffff : 0xdfe9f3)
  ));
  const mh = h - (bt ? 1.05 : .7), y0 = bt ? -.175 : 0;

  if (o.single) addPlane(ti, w - .5, h - .5, o.single, 0, 0, .31); else {
    let L, Rr;

    if (o.split) {
      const tw = (w - 1) * .46, iw = w - 1 - tw;
      Rr = [tw, mh, -w / 2 + .35 + tw / 2, y0];
      L = [iw, mh, w / 2 - .35 - iw / 2, y0];
    } else {
      const ih = o.ih, th = mh - ih - .15;
      L = [w - .7, ih, 0, y0 + mh / 2 - ih / 2];
      Rr = [w - .7, th, 0, y0 + mh / 2 - ih - .15 - th / 2];
    }

    addBox(
      ti,
      L[0] + (I ? .3 : .12),
      L[1] + (I ? .3 : .12),
      .05,
      themed(makeMaterial(0xffffff, .4, .6), 0xaeabab, 0xb8c2cd),
      L[2],
      L[3],
      .3
    );

    if (I) addBox(ti, L[0] + .1, L[1] + .1, .06, PAPER, L[2], L[3], .31);

    const im = makeImagePanel(o.img, o.ph, L[0], L[1]);
    im.position.set(L[2], L[3], .36);
    ti.add(im);
    addBox(ti, Rr[0] + .1, Rr[1] + .1, .05, I ? PAPER : NAVY, Rr[2], Rr[3], .3);
    addPlane(
      ti,
      Rr[0],
      Rr[1],
      makeCardTextTexture(
        Math.round(Rr[0] * PIXELS_PER_UNIT),
        Math.round(Rr[1] * PIXELS_PER_UNIT),
        I,
        o.d,
        o.bp,
        textureScaleFor(w, h)
      ),
      Rr[2],
      Rr[3],
      .34
    );
  }

  if (I) {
    const rb = makeRoundedBox(2.3, .5, .2, .16, BLUE);
    rb.position.set(-w / 2 + 1.6, h / 2 + .02, .1);
    ti.add(rb);
    addPlane(
      rb,
      2,
      .42,
      makeCanvasTexture(
        256,
        56,
        (c, W, H) => {
          c.fillStyle = '#fff';
          c.font = '600 26px Manrope,Arial';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText('INTERNSHIP', W / 2, H / 2);
        }
      ),
      0,
      0,
      .11
    );
  } else if (!o.single) addBox(ti, w * .4, .06, .06, BLUE, -w * .25, -h / 2 + .3, .3);

  if (bt) {
    const b = makeRoundedBox(2.3, .5, .22, .18, BLUE);
    b.position.set(w / 2 - 1.5, -h / 2 + .4, .28);
    ti.add(b);
    addPlane(
      b,
      2.1,
      .42,
      makeCanvasTexture(
        300,
        60,
        (c, W, H) => {
          c.fillStyle = '#fff';
          c.font = '600 28px Manrope,Arial';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText('View on GitHub', W / 2, H / 2);
        }
      ),
      0,
      0,
      .13
    );
    registerInteractive(b, st, 'GitHub', o.btn, 3);
    b.userData.nm = true;
  }

  registerInteractive(g, st, o.label, { zoom: true }, 0);
  Object.assign(g.userData, { zw: w, zh: h, hs: 1.03 });
  slabLists[st].push({ g, ti });
  return g;
}

// Calculates card positions for a grid with the given number of columns.
function planGridLayout(st, sizes, cols, w, gap) {
  const rows = [];

  for (let i = 0; i < sizes.length; i += cols) rows.push(sizes.slice(i, i + cols));

  let top = 0;
  const pos = [], rowY = [], rowH = [];
  rows.forEach(r => {
    const rh = Math.max(...r);
    rowH.push(rh);
    rowY.push(top - rh / 2);
    r.forEach((h, c) => pos.push([(c - (r.length - 1) / 2) * (w + gap), top - h / 2]));
    top -= rh + gap;
  });
  gridLayouts[st] = { w: cols * w + (cols - 1) * gap, total: -top - gap, rowY, rowH };
  return pos;
}

// Creates the group, scrolling rows and hover/tilt animation shared by all card grids.
function initGrid(st, g) {
  slabGroups[st] = new T.Group();
  g.add(slabGroups[st]);
  slabLists[st] = [];
  interactiveObjects[st] = [];
  entranceAnimations[st] = () => {
    if (REDUCED_MOTION) return;
    slabLists[st].forEach((s, i) => {
      gsap.killTweensOf([s.g.position, s.g.rotation]);
      s.g.position.z = -5;
      s.g.rotation.x = .45;
      gsap.to(s.g.position, { z: 0, duration: 1.5, delay: .14 * i, ease: 'power3.out' });
      gsap.to(s.g.rotation, { x: 0, duration: 1.5, delay: .14 * i, ease: 'power3.out' });
    });
  };
  addAnimation(
    st,
    () => slabLists[st].forEach(s => {
      const h = hoveredObject === s.g;
      s.ti.rotation.y += ((h ? parallaxX * .12 : 0) - s.ti.rotation.y) * .12;
      s.ti.rotation.x += ((h ? -parallaxY * .1 : 0) - s.ti.rotation.x) * .12;
      s.ti.position.z += ((h ? .45 : 0) - s.ti.position.z) * .12;
    })
  );
}
