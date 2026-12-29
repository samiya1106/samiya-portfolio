/*
 * Shared materials (navy, silver, paper, blue ...) and the material factory.
 */

const makeMaterial = (c, r = .6, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const NAVY = makeMaterial(0x0c1e2f, .4),
  SILVER = makeMaterial(0xc5ccd8, .3, .9),
  PAPER = makeMaterial(0xf4f6fb, .8),
  BLUE = makeMaterial(0x2e75b5, .5),
  DARK = makeMaterial(0x10141f, .4, .3),
  glassMaterial = (c) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .14, depthWrite: false });
const markShadow = o => {
  o.castShadow = o.receiveShadow = true;
  return o;
};
