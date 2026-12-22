const scene = document.querySelector('#scene');
const sample = document.querySelector('#sample');
const inpaintSetup = document.querySelector('#inpaint-setup');
const steps = {
  generate: [sample.textContent, scene.alt],
  edit: [`import { ImageClient } from '@rishabhbothra/imagery';
import { readFile } from 'node:fs/promises';

const client = ImageClient.fromEnv();
const data = await readFile('sunset.png');

const result = await client.images.edit({
  provider: 'openai',
  model: 'gpt-image-2',
  inputImages: [{ data, mediaType: 'image/png' }],
  prompt: 'Turn sunset into a starry, moonlit night.',
});`, 'A full moon over blue mountains under a starry sky'],
  inpaint: [`import { ImageClient } from '@rishabhbothra/imagery';
import { readFile, writeFile } from 'node:fs/promises';

const client = ImageClient.fromEnv();
const data = await readFile('edit.webp');

const result = await client.images.inpaint({
  provider: 'google',
  model: 'gemini-nano-banana-3',
  image: { data, mediaType: 'image/webp' },
  prompt: 'Replace the full moon with a crescent.',
  semanticMask: 'Change only the moon.',
});

const image = result.images[0];
if (!image) throw new Error('Gemini did not return an image.');
const extension = image.mediaType === 'image/png' ? 'png'
  : image.mediaType === 'image/jpeg' ? 'jpg'
  : image.mediaType === 'image/webp' ? 'webp'
  : undefined;
if (!extension) throw new Error('Unexpected image format.');
await writeFile('crescent.' + extension, image.data);`, 'A crescent moon in the same night landscape']
};

function showExample(op) {
  const [code, alt] = steps[op];
  inpaintSetup.hidden = op !== 'inpaint';
  scene.src = op + '.webp';
  scene.alt = alt;
  document.querySelector('#counter').textContent = '0' + (Object.keys(steps).indexOf(op) + 1) + ' / 03';
  document.querySelector('#filename').textContent = op + '.ts';
  sample.replaceChildren();
  for (const token of code.split(/('[^']*'|\b(?:import|from|const|await)\b)/g)) {
    if (/^'|^(import|from|const|await)$/.test(token)) {
      const element = document.createElement(token.startsWith("'") ? 'span' : 'b');
      element.textContent = token;
      sample.append(element);
    } else sample.append(token);
  }
  for (const button of document.querySelectorAll('[data-op]')) {
    button.setAttribute('aria-pressed', String(button.dataset.op === op));
  }
}
for (const button of document.querySelectorAll('[data-op]')) {
  button.onclick = () => showExample(button.dataset.op);
}
showExample('generate');

let timeout;
for (const button of document.querySelectorAll('[data-copy]')) {
  button.onclick = async () => {
    const target = document.getElementById(button.dataset.copy);
    const status = document.querySelector('#status');
    try {
      await navigator.clipboard.writeText(target.textContent);
      status.textContent = 'Copied to clipboard';
    } catch {
      window.getSelection().selectAllChildren(target);
      status.textContent = 'Text selected. Copy it manually.';
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => { status.textContent = ''; }, 2500);
  };
}
