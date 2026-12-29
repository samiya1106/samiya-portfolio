/*
 * The shared background of every scene (identical on all seven pages).
 *
 * It is drawn in screen space, so it does not depend on the size of a scene:
 *   - a vertical gradient (deep navy / white at the top, muted blue / powder grey at the bottom),
 *   - one very soft key light from the upper right,
 *   - a faint film grain that prevents colour banding.
 * Colours come from BACKGROUND_PALETTE in core/theme.js.
 */

// Creates the shared background wall (and an optional floor) for a section.
// The colour parameters are kept so existing calls still work, but the colours always
// come from BACKGROUND_PALETTE so that every page has exactly the same background.
function addGradientRoom(g, r, h, tD, tL, bD, bL, fD, fL, fr, fm, y = 0) {
  const palette = BACKGROUND_PALETTE;
  const uniforms = {
    uTop: { value: new T.Color() },
    uBottom: { value: new T.Color() },
    uGlow: { value: new T.Color() },
    uResolution: { value: new T.Vector2(1, 1) }
  };

  themedColors.push(
    [uniforms.uTop.value, new T.Color(palette.topDark), new T.Color(palette.topLight)],
    [uniforms.uBottom.value, new T.Color(palette.bottomDark), new T.Color(palette.bottomLight)],
    [uniforms.uGlow.value, new T.Color(palette.glowDark), new T.Color(palette.glowLight)]
  );

  const material = new T.ShaderMaterial({
    uniforms: uniforms,
    side: T.BackSide,
    depthWrite: false,
    vertexShader: [
      'void main() {',
      '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      '}'
    ].join('\n'),
    fragmentShader: [
      'uniform vec3 uTop, uBottom, uGlow;',
      'uniform vec2 uResolution;',
      'float hash(vec2 p) {',
      '  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);',
      '}',
      'void main() {',
      '  vec2 uv = gl_FragCoord.xy / uResolution;',
      '  float aspect = uResolution.x / uResolution.y;',
      '  vec3 color = mix(uBottom, uTop, smoothstep(0.0, 1.0, uv.y));',
      // one soft key light from the upper right
      '  float light = 1.0 - smoothstep(0.0, 0.9, length((uv - vec2(0.68, 0.82)) * vec2(aspect, 1.0)));',
      '  color = mix(color, uGlow, light * 0.14);',
      // faint grain
      '  color += (hash(gl_FragCoord.xy) - 0.5) / 128.0;',
      '  gl_FragColor = vec4(color, 1.0);',
      '}'
    ].join('\n')
  });

  const wall = new T.Mesh(new T.CylinderGeometry(r, r, h, 48, 1, true), material);
  wall.position.y = h / 2 + y;
  wall.renderOrder = -1;
  g.add(wall);

  // Keep the shader in step with the canvas size (also when the pixel ratio changes).
  const sectionIndex = sectionGroups.indexOf(g);
  renderer.getDrawingBufferSize(uniforms.uResolution.value);
  addAnimation(sectionIndex, function () {
    renderer.getDrawingBufferSize(uniforms.uResolution.value);
  });

  if (fD != null) {
    const floorMaterial = themed(makeMaterial(0xffffff, fr, fm), palette.floorDark, palette.floorLight);
    const floor = new T.Mesh(new T.CircleGeometry(r, 48), floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = y;
    floor.receiveShadow = true;
    g.add(floor);
  }
}
