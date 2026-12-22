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
const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduced.matches;
let visible = false;
let frame, lastTime, elapsed = 0;
let width, height, samples;

function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#2949ff';
  // Cache the envelope so only the moving curves need updating each frame.
  const steps = Math.min(480, Math.ceil(width / 2));
  samples = Array.from({ length: steps + 1 }, (_, i) => {
    const u = i / steps;
    const d = Math.abs(u - .5) * 2;
    const bell = (center, spread) => exp(-(((d - center) / spread) ** 2));
    const amp = .025 + .16 * bell(.32,.11) + .43 * bell(.69,.17) + .15 * bell(1,.09);
    return { x: u * width, u, amp };
  });
  draw();
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  for (let line = 0; line < 48; line++) {
    const t = line / 47;
    ctx.globalAlpha = .35 + .35 * t;
    ctx.beginPath();
    for (const { x, u, amp } of samples) {
      const phase = u * 38 + 2.9 * t - elapsed * 1.8
        + 1.5 * sin(u * 15 + t * 3 - elapsed * .65);
      const y = amp * (.83 * sin(phase) + .17 * cos(phase * 2 + t * 4))
        + .065 * sin(19 * u + t * 5 + elapsed);
      ctx.lineTo(x, height * (.5 + .88 * y));
    }
    ctx.stroke();
  }
}

function animate(now) {
  elapsed += Math.min(now - lastTime, 64) / 1000;
  lastTime = now;
  draw();
  frame = requestAnimationFrame(animate);
}

function syncMotion() {
  cancelAnimationFrame(frame);
  motion.setAttribute('aria-label', paused ? 'Play waveform' : 'Pause waveform');
  motion.querySelector('path').setAttribute('d', paused
    ? 'M4 2l10 6-10 6z' : 'M4 3h3v10H4zm5 0h3v10H9z');
  if (visible && !paused && !document.hidden) {
    lastTime = performance.now();
    frame = requestAnimationFrame(animate);
  }
}

motion.hidden = false;
motion.onclick = () => {
  paused = !paused;
  syncMotion();
};
reduced.addEventListener('change', () => {
  paused = reduced.matches;
  syncMotion();
});
document.addEventListener('visibilitychange', syncMotion);
resize();
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncMotion();
}).observe(canvas);
