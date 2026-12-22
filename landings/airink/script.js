const pad = document.querySelector('#pad');
const ink = document.querySelector('#drawing');
let stroke;
let active;

function point(event) {
  const pos = new DOMPoint(event.clientX, event.clientY).matrixTransform(pad.getScreenCTM().inverse());
  return Math.round(pos.x) + ' ' + Math.round(pos.y);
}

pad.addEventListener('pointerdown', event => {
  if (active !== undefined || event.button !== 0) return;
  active = event.pointerId;
  pad.setPointerCapture(active);
  stroke = document.createElementNS(pad.namespaceURI, 'path');
  stroke.setAttribute('d', 'M' + point(event) + 'l0 0');
  ink.append(stroke);
});
pad.addEventListener('pointermove', event => {
  if (event.pointerId === active) {
    stroke.setAttribute('d', stroke.getAttribute('d') + 'L' + point(event));
  }
});
pad.addEventListener('lostpointercapture', () => { active = undefined; });
document.querySelector('#reset').addEventListener('click', () => ink.replaceChildren());

const copy = document.querySelector('#copy');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(document.querySelector('pre').textContent);
      status.textContent = 'Commands copied.';
    } catch {
      status.textContent = 'Select and copy the commands above.';
    }
  });
}
