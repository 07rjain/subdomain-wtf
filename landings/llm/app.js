const providers = document.querySelectorAll('[data-model]');
for (const button of providers) {
  button.addEventListener('click', () => {
    for (const item of providers) item.setAttribute('aria-pressed', String(item === button));
    document.querySelector('#model').textContent = "'" + button.dataset.model + "'";
    document.querySelector('#env').textContent = button.dataset.env;
  });
}
const notice = document.querySelector('#status');
let dismiss;
for (const button of document.querySelectorAll('[data-target]')) {
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.target);
    try {
      await navigator.clipboard.writeText(source.textContent);
      notice.textContent = 'Copied to clipboard';
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(source);
      notice.textContent = 'Text selected. Copy it manually.';
    }
    clearTimeout(dismiss);
    dismiss = setTimeout(() => { notice.textContent = ''; }, 2500);
  });
}
