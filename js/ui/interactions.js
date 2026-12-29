/*
 * Pointer interaction: picking, hover tooltip and click handling.
 */

const raycaster = new T.Raycaster(),
  pointerNdc = new T.Vector2(),
  tooltip = query('#tip');

// Finds which clickable object is under the pointer.
function pickObject(x, y) {
  pointerNdc.set(x / innerWidth * 2 - 1, -(y / innerHeight * 2 - 1));
  raycaster.setFromCamera(pointerNdc, camera);
  const h = raycaster.intersectObjects(interactiveObjects[activeSection] || [], true)[0];
  if (!h) return null;
  let o = h.object;
  while (o && !o.userData.info) o = o.parent;
  return o;
}

addEventListener(
  'pointermove',
  e => {
    pointerX = e.clientX / innerWidth * 2 - 1;
    pointerY = -(e.clientY / innerHeight * 2 - 1);
    keepRendering(3000);

    if (e.pointerType !== 'touch') pendingPointer = { x: e.clientX, y: e.clientY };

    tooltip.style.left = e.clientX + 'px';
    tooltip.style.top = e.clientY + 'px';
  },
  { passive: true }
);

// Updates the hover effect and tooltip (checked once per frame, only when the pointer moved).
function updateHover() {
  if (!pendingPointer) return;
  const o = pickObject(pendingPointer.x, pendingPointer.y);
  pendingPointer = null;
  if (o === hoveredObject) return;

  // Back to the object's own resting size (userData.bs, 1 unless the object is built at another scale).
  if (hoveredObject) {
    const rest = hoveredObject.userData.bs || 1;
    gsap.to(
      hoveredObject.scale,
      { x: rest, y: rest, z: rest, duration: .35, ease: 'power2.out', overwrite: true }
    );
  }

  hoveredObject = o;

  if (o) {
    const s = (o.userData.bs || 1) * (o.userData.hs || 1.05);
    gsap.to(o.scale, { x: s, y: s, z: s, duration: .35, ease: 'power2.out', overwrite: true });
  }

  query('#gl').style.cursor = o ? 'pointer' : 'default';
  tooltip.textContent = o ? o.userData.label : '';
  tooltip.style.opacity = o ? 1 : 0;
}

query('#gl').addEventListener(
  'click',
  e => {
    if (isTransitioning) return;
    keepRendering();
    const o = pickObject(e.clientX, e.clientY);

    if (o) {
      if (o.userData.nf) {
        o.userData.on();
        return;
      }

      if (o.userData.info.zoom) {
        zoomToObject(o);
        return;
      }

      focusObject(o);
    } else if (infoPanel.classList.contains('on') || zoomedObject) closeInfoPanel(true);
  }
);
