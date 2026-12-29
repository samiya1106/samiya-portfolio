/*
 * Side info panel and camera focus / zoom on clicked objects.
 */

// Opens the side panel with the details of the clicked object.
function showInfoPanel(info) {
  const subtitle = info.s ? `<h4>${info.s}</h4>` : '';
  const paragraphs = (info.p || []).map(text => `<p>${text}</p>`).join('');
  const bulletList = info.l ? `<ul>${info.l.map(text => `<li>${text}</li>`).join('')}</ul>` : '';
  const buttons = (info.a || [])
    .map(([label, url]) => `<a class="bt" href="${url}" target="_blank" rel="noopener">${label}</a>`)
    .join('');

  infoPanel.innerHTML =
    '<button id="x" aria-label="Close">×</button>' +
    `<p class="k">${info.k || ''}</p>` +
    `<h3>${info.t}</h3>` +
    subtitle +
    paragraphs +
    bulletList +
    buttons;

  infoPanel.classList.add('on');
  query('#x').onclick = () => closeInfoPanel(true);
}

// Closes the info panel (and flies the camera back when requested).
function closeInfoPanel(back) {
  infoPanel.classList.remove('on');
  zoomedObject = null;
  if (back) flyCameraTo(getCameraPose(activeSection), 1.4);
}

// Moves the camera next to an object and opens its info panel.
function focusObject(o) {
  const w = new T.Vector3();
  new T.Box3().setFromObject(o).getCenter(w);
  const f = o.userData.f, m = isMobile(), s = m ? 0 : f * .42;

  if (!o.userData.nm) flyCameraTo([[w.x + s, w.y + .6, w.z + f], [w.x + s, w.y + (m ? -.9 : .1), w.z]], 1.5);

  showInfoPanel(o.userData.info);
  o.userData.on && o.userData.on();
}

// Zooms the camera to fill the screen with a card (click again to go back).
function zoomToObject(o) {
  if (zoomedObject === o) {
    closeInfoPanel(true);
    return;
  }

  zoomedObject = o;
  infoPanel.classList.remove('on');
  const w = new T.Vector3();
  o.getWorldPosition(w);
  const a = innerWidth / innerHeight,
    d = Math.max((o.userData.zh + .9) / .768, (o.userData.zw + .9) / (.768 * a));
  flyCameraTo([[w.x, w.y + .2, w.z + d], [w.x, w.y, w.z]], 1.3);
}
