const preview = document.getElementById('preview');
const previewImage = document.getElementById('preview-image');
const caption = document.getElementById('caption');
let opener;
document.querySelectorAll('[data-preview]').forEach(button => {
  button.addEventListener('click', () => {
    opener = button;
    previewImage.src = button.dataset.preview;
    previewImage.alt = button.dataset.caption;
    caption.textContent = button.dataset.caption;
    preview.showModal();
  });
});
document.getElementById('close').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => { if (event.target === preview) preview.close(); });
preview.addEventListener('close', () => {
  previewImage.removeAttribute('src');
  if (opener) opener.focus();
});
document.getElementById('year').textContent = String(new Date().getFullYear());
