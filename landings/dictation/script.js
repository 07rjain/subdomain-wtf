const copy = document.querySelector('#copy');
const statusText = copy.querySelector('span');
let timer;
copy.onclick = async () => {
  const command = copy.querySelector('code');
  try {
    await navigator.clipboard.writeText(command.textContent);
    statusText.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    statusText.textContent = 'Select Copy to finish';
  }
  clearTimeout(timer);
  timer = setTimeout(() => statusText.textContent = '', 2000);
};

const transcript = document.querySelector('.example p');
const clean = transcript.textContent;
const modes = document.querySelectorAll('.switch button');
modes.forEach((button, index) => {
  button.onclick = () => {
    modes.forEach(mode => mode.setAttribute('aria-pressed', mode === button));
    transcript.textContent = index ? clean : '“Um, let’s move the design review to Thursday, actually Friday at three.”';
  };
});

// Layer phase-shifted curves under a shared amplitude envelope.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const { sin, cos, exp } = Math;
function draw() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#2949ff';
  ctx.lineWidth = 1;
  for (let line = 0; line < 48; line++) {
    const t = line / 47;
    ctx.globalAlpha = .35 + .35 * t;
    ctx.beginPath();
    for (let x = 0; x <= w; x++) {
      const u = x / w;
      const d = Math.abs(u - .5) * 2;
      const bell = (center, width) => exp(-(((d - center) / width) ** 2));
      const amp = .025 + .16 * bell(.32,.11) + .43 * bell(.69,.17) + .15 * bell(1,.09);
      const phase = u * 38 + 2.9 * t + 1.5 * sin(u * 15 + t * 3);
      const y = amp * (.83 * sin(phase) + .17 * cos(phase * 2 + t * 4)) + .065 * sin(19*u + t*5);
      ctx.lineTo(x, h * (.5 + .90 * y));
    }
    ctx.stroke();
  }
}
new ResizeObserver(draw).observe(canvas);
