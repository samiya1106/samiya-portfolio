/*
 * WebGL renderer, scene, camera, image-based lighting and the two main lights.
 */

let renderer = new T.WebGLRenderer({ canvas: query('#gl'), antialias: devicePixelRatio < 2, powerPreference: 'default' });
const maxPixelRatio = Math.min(devicePixelRatio, isMobile() ? 1.5 : 2);
let pixelRatio = maxPixelRatio;
renderer.setPixelRatio(pixelRatio);
renderer.shadowMap.enabled = false;
/* real-time shadow maps removed (big CPU/GPU saving); soft blob shadows are used instead */
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.outputEncoding = T.sRGBEncoding;
const scene = new T.Scene();
// Starting colour only; core/theme.js (BACKGROUND_PALETTE) takes over as soon as the theme is applied.
scene.background = new T.Color(0x10304b);
scene.fog = new T.Fog(0x10304b, 14, 50);
const camera = new T.PerspectiveCamera(42, 1, .1, 200);
const environmentScene = new T.Scene();
environmentScene.add(new T.Mesh(
  new T.SphereGeometry(20, 24, 12),
  new T.MeshBasicMaterial({ color: 0x9db6dc, side: T.BackSide })
));
[[0, 9, 0, 10, .2, 10, 3], [-9, 3, 3, .3, 6, 6, 2], [9, 3, -3, .3, 6, 6, 1.5]].forEach(a => {
  const m = new T.Mesh(
    new T.BoxGeometry(a[3], a[4], a[5]),
    new T.MeshBasicMaterial({ color: new T.Color(0xffffff).multiplyScalar(a[6]) })
  );
  m.position.set(a[0], a[1], a[2]);
  environmentScene.add(m);
});
scene.environment = new T.PMREMGenerator(renderer).fromScene(environmentScene, .04).texture;
const hemisphereLight = new T.HemisphereLight(0xeaf2ff, 0x7f94b8, .5),
  mainLight = new T.DirectionalLight(0xffffff, 1);
scene.add(hemisphereLight, mainLight, mainLight.target);
