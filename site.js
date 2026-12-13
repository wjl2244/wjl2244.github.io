const dialog = document.querySelector('#citation-dialog');
const citationText = dialog.querySelector('pre');
const citationDownload = dialog.querySelector('.citation-download');
const copyStatus = dialog.querySelector('.copy-status');
let citationTrigger;
document.querySelectorAll('[data-citation]').forEach(button => {
  button.addEventListener('click', () => {
    citationTrigger = button;
    const id = button.dataset.citation;
    citationText.textContent = document.querySelector(`#bib-${id}`).content.textContent.trim();
    citationDownload.href = `bibtex/${id}.bib`;
    copyStatus.textContent = '';
    dialog.showModal();
  });
});
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener('close', () => citationTrigger?.focus());
dialog.querySelector('.copy-citation').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citationText.textContent);
    copyStatus.textContent = 'Copied to clipboard.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citationText);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Citation selected. Press Ctrl+C / ⌘C to copy.';
  }
});
