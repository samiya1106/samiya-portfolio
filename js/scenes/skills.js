/*
 * SKILLS scene: a grid of content-sized 3D skill cards. Content comes from data/skills.js.
 */

// Draws the small icon for a skill category.
function drawSkillIcon(x, k, centerX, centerY) {
  x.strokeStyle = x.fillStyle = '#fff';
  x.lineWidth = 4;
  x.lineCap = 'round';
  x.textAlign = 'center';
  x.textBaseline = 'middle';

  if (k === 0) {
    x.font = '600 30px Menlo,Consolas,monospace';
    x.fillText('</>', centerX, centerY);
  } else if (k === 1) {
    [[-14, -12], [14, -12], [0, 14]].forEach(p => {
      x.beginPath();
      x.arc(centerX + p[0], centerY + p[1], 6, 0, 7);
      x.fill();
    });
    x.beginPath();
    x.moveTo(centerX - 14, centerY - 12);
    x.lineTo(centerX + 14, centerY - 12);
    x.lineTo(centerX, centerY + 14);
    x.closePath();
    x.stroke();
  } else if (k === 2) {
    x.beginPath();
    x.arc(centerX, centerY, 18, 0, 7);
    x.stroke();
    x.beginPath();
    x.ellipse(centerX, centerY, 8, 18, 0, 0, 7);
    x.stroke();
    x.beginPath();
    x.moveTo(centerX - 18, centerY);
    x.lineTo(centerX + 18, centerY);
    x.stroke();
  } else if (k === 3) {
    [-12, 0, 12].forEach(d => {
      x.beginPath();
      x.moveTo(centerX - 18, centerY + d);
      x.lineTo(centerX, centerY + d - 8);
      x.lineTo(centerX + 18, centerY + d);
      x.lineTo(centerX, centerY + d + 8);
      x.closePath();
      x.stroke();
    });
  } else if (k === 4) {
    x.beginPath();
    x.ellipse(centerX, centerY - 12, 16, 6, 0, 0, 7);
    x.stroke();
    x.beginPath();
    x.moveTo(centerX - 16, centerY - 12);
    x.lineTo(centerX - 16, centerY + 12);
    x.moveTo(centerX + 16, centerY - 12);
    x.lineTo(centerX + 16, centerY + 12);
    x.stroke();
    x.beginPath();
    x.ellipse(centerX, centerY + 12, 16, 6, 0, 0, Math.PI);
    x.stroke();
  } else if (k === 5) {
    x.beginPath();
    x.arc(centerX, centerY, 10, 0, 7);
    x.stroke();

    for (let a = 0; a < 6; a++) {
      x.beginPath();
      x.moveTo(centerX + Math.cos(a * 1.047) * 10, centerY + Math.sin(a * 1.047) * 10);
      x.lineTo(centerX + Math.cos(a * 1.047) * 19, centerY + Math.sin(a * 1.047) * 19);
      x.stroke();
    }
  } else {
    x.strokeRect(centerX - 12, centerY - 12, 24, 24);

    for (let a = -6; a <= 6; a += 12) {
      x.beginPath();
      x.moveTo(centerX + a, centerY - 12);
      x.lineTo(centerX + a, centerY - 20);
      x.moveTo(centerX + a, centerY + 12);
      x.lineTo(centerX + a, centerY + 20);
      x.stroke();
    }
  }
}

const measureContext = document.createElement('canvas').getContext('2d');

// Measures how the skill names wrap inside a card.
function layoutSkillItems(items, Wc, fs) {
  measureContext.font = '600 ' + fs + 'px Manrope,Arial';
  const pad = fs * .6, gap = fs * .3;
  let x = 0, r = 0;
  const ps = items.map(s => {
    const w = measureContext.measureText(s).width + pad * 2;

    if (x + w > Wc && x > 0) {
      x = 0;
      r++;
    }

    const p = [x, r, w];
    x += w + gap;
    return p;
  });
  return { ps, rows: r + 1, rh: fs * 1.75, pad };
}

// Draws one skill card texture and returns it with its height.
function makeSkillTile(k, i, SW, fs) {
  const Wc = Math.round((SW - .5) * PIXELS_PER_UNIT),
    head = fs * 3.1,
    ly = layoutSkillItems(k.items, Wc - 60, fs),
    Hc = Math.round(head + ly.rows * ly.rh + fs * .7);
  const t = makeCanvasTexture(
    Wc,
    Hc,
    (x, w, h) => {
      x.fillStyle = '#0c1e2f';
      x.fillRect(0, 0, w, h);
      const ir = fs * .95;
      x.fillStyle = '#2e75b5';
      x.beginPath();
      x.arc(30 + ir, fs * 1.35, ir, 0, 7);
      x.fill();
      x.save();
      x.translate(30 + ir, fs * 1.35);
      x.scale(ir / 48, ir / 48);
      drawSkillIcon(x, i, 0, 0);
      x.restore();
      x.fillStyle = '#fff';
      x.textAlign = 'left';
      x.textBaseline = 'middle';
      let tf = fs * 1.3;
      x.font = '600 ' + tf + 'px Georgia,serif';

      while (x.measureText(k.category).width > w - (60 + ir * 2 + 20) - 10 && tf > fs * .8) {
        tf -= 2;
        x.font = '600 ' + tf + 'px Georgia,serif';
      }

      x.fillText(k.category, 60 + ir * 2 + 10, fs * 1.35);
      x.fillStyle = '#2e75b5';
      x.fillRect(30, fs * 2.5, w - 60, 3);
      x.font = '600 ' + fs + 'px Manrope,Arial';
      k.items.forEach((s, j) => {
        const p = ly.ps[j], px = 30 + p[0], py = head + p[1] * ly.rh;
        roundedRectPath(x, px, py, p[2], ly.rh * .82, ly.rh * .41);
        x.fillStyle = '#1d4670';
        x.fill();
        x.strokeStyle = '#8cb3d6';
        x.lineWidth = 2;
        x.stroke();
        x.fillStyle = '#fff';
        x.fillText(s, px + ly.pad, py + ly.rh * .42);
      });
    },
    textureScaleFor(SW, Hc / PIXELS_PER_UNIT + .5)
  );
  return { t: crispTexture(t), h: Hc / PIXELS_PER_UNIT + .5 };
}

// Builds the Skills scene background.
function buildSkills() {
  const g4 = sectionGroups[4];
  addGradientRoom(g4, 36, 70, 0x0a1a28, 0xeaf1f8, 0x0e3a5a, 0xd6e4f2, 0x0e2a42, 0xdbe6f2, .2, .2, -34);
  layoutSkills();
}

// Lays out the skill cards (4 columns on wide screens, fewer on smaller ones).
function layoutSkills() {
  const g = sectionGroups[4];
  if (!slabGroups[4]) initGrid(4, g);
  const columns = columnsFor(4),
    SW = columns === 4 ? 4.6 : columns === 3 ? 5.4 : columns === 2 ? 6.2 : 5.4,
    W = columns * SW + (columns - 1) * .5,
    fs = Math.round(bodyFontPx(W) * 1.15);
  layoutKeys[4] = columns + '|' + (innerWidth < 700);
  const T4 = SKILLS.map((k, i) => makeSkillTile(k, i, SW, fs)),
    pos = planGridLayout(4, T4.map(o => o.h), columns, SW, .5);
  T4.forEach((o, i) => addCardSlab(
    slabGroups[4],
    4,
    pos[i][0],
    pos[i][1],
    SW,
    o.h,
    { label: SKILLS[i].category, single: o.t }
  ));
}
