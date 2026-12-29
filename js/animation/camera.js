/*
 * Camera rig: poses that frame each section and smooth camera flights.
 */

const cameraRig = { px: 0, py: 5, pz: 22, tx: 0, ty: 3.5, tz: 0 };
const cameraPoses = [[3.5, 9.5, 4.4, 1.5, 1], 0, 0, 0, 0, 0, [3.4, 12.5, 2, 1.4, 1]];

// For grids taller than the screen: which row is currently shown.
function gridPageInfo(L) {
  const a = innerWidth / innerHeight,
    d = (L.w + 1.6) / (.768 * a),
    n = L.rowY.length;

  if (L.total + 1.8 <= .768 * d) return { n: 1, y: -L.total / 2, h: L.total };

  const k = Math.min(gridPage, n - 1);
  return { n, y: L.rowY[k], h: L.rowH[k] };
}

// Returns the camera position and look-at target that frames a section on the current screen size.
function getCameraPose(i) {
  ensureSectionBuilt(i);
  const X = i * 120,
    m = isMobile(),
    a = innerWidth / innerHeight,
    L = gridLayouts[i],
    F = sceneFraming[i];

  if (L) {
    const p = gridPageInfo(L),
      d = Math.max((p.h + 2.4) / .768, (L.w + 1.6) / (.768 * a));
    return [[X, p.y + .3, d], [X, p.y, 0]];
  }

  if (F) {
    const d = Math.max((F.h + 2.6) / .768, (F.w + 1.2) / (.768 * a));
    return [[X, F.cy + .4, d], [X, F.cy - F.sh, 0]];
  }

  const p = cameraPoses[i],
    s = i === 0 && !m ? 3.9 : 0,
    f = m ? p[4] : 1;
  return [[X - s, p[0] * f, p[1] * (m ? p[3] : 1)], [X - s, i === 0 && m ? 1.6 : p[2] * f, 0]];
}

// Smoothly moves the camera to a new position / target.
function flyCameraTo(P, d = 1.8) {
  keepRendering(d * 1000 + 800);
  gsap.to(
    cameraRig,
    {
      px: P[0][0],
      py: P[0][1],
      pz: P[0][2],
      tx: P[1][0],
      ty: P[1][1],
      tz: P[1][2],
      duration: motionDuration(d),
      ease: 'power3.inOut',
      overwrite: true
    }
  );
}
