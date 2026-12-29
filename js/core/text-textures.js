/*
 * Canvas textures: sharp text/icons for 3D objects, blob shadows, labels and the portrait placeholder.
 */

const cappedDevicePixelRatio = Math.min(2, devicePixelRatio || 1),
  maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()),
  textSupersample = Math.max(1.25, cappedDevicePixelRatio * 1.25);

// Draws on a canvas and turns it into a texture. Rendered at device-pixel density so text stays sharp.
function makeCanvasTexture(w, h, f, sc) {
  sc = sc || textSupersample;
  const c = document.createElement('canvas');
  c.width = Math.min(4096, Math.ceil(w * sc));
  c.height = Math.min(4096, Math.ceil(h * sc));
  const x = c.getContext('2d');
  x.scale(c.width / w, c.height / h);
  f(x, w, h);
  const t = new T.CanvasTexture(c);
  t.encoding = T.sRGBEncoding;
  t.anisotropy = maxAnisotropy;
  return t;
}

// Turns off mip-map blending for a texture so small text is not blurred.
const crispTexture = t => {
  t.minFilter = T.LinearFilter;
  t.generateMipmaps = false;
  return t;
};
// Chooses the canvas resolution for card text from the size the card has on screen when zoomed.
const textureScaleFor = (w, h) => Math.max(
  .6,
  Math.min(
    2.4,
    Math.min(innerHeight / (h + .9), innerWidth / (w + .9)) * cappedDevicePixelRatio * 1.05 / PIXELS_PER_UNIT
  )
);
let blobTexture;
// Adds a cheap soft shadow (a dark gradient plane) behind an object, instead of real-time shadows.
const addBlobShadow = (p, w, h, x, y, z, o) => {
  blobTexture = blobTexture || makeCanvasTexture(
    128,
    128,
    c => {
      const g = c.createRadialGradient(64, 64, 6, 64, 64, 64);
      g.addColorStop(0, 'rgba(0,10,25,.9)');
      g.addColorStop(.55, 'rgba(0,10,25,.35)');
      g.addColorStop(1, 'rgba(0,10,25,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    },
    1
  );
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: blobTexture, transparent: true, opacity: o, depthWrite: false, fog: false })
  );
  m.position.set(x, y, z);
  m.raycast = () => {};
  p.add(m);
  return m;
};

const placeholderPortraitTexture = makeCanvasTexture(
  384,
  512,
  (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#cfdcf0');
    g.addColorStop(1, '#5f82c0');
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffffff90';
    x.beginPath();
    x.arc(w / 2, 200, 70, 0, 7);
    x.fill();
    x.beginPath();
    x.ellipse(w / 2, 440, 140, 110, 0, 0, 7);
    x.fill();
    x.fillStyle = '#0c1e2f';
    x.font = '600 22px Manrope,Arial';
    x.textAlign = 'center';
    x.fillText('PHOTO PLACEHOLDER', w / 2, 60);
    x.font = '400 16px Manrope,Arial';
    x.fillText('add photo.jpg', w / 2, 86);
  }
);

// Creates a text label (sprite) that always faces the camera.
function addLabel(p, text, x, y, z, s = 1) {
  const m = themed(
    new T.SpriteMaterial({
      map: makeCanvasTexture(
        512,
        128,
        (c, w, h) => {
          c.fillStyle = '#fff';
          c.font = '600 64px Manrope,Arial';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(text, 256, 64);
        }
      ),
      transparent: true,
      toneMapped: false
    }),
    0xffffff,
    0x000000
  );
  const o = new T.Sprite(m);
  o.scale.set(3.4 * s, .85 * s, 1);
  o.position.set(x, y, z);
  p.add(o);
  return o;
}
