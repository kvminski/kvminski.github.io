"use strict";
const links = [...document.querySelectorAll('a.js-lightbox')];
const dialog = document.createElement('dialog');
dialog.className = 'photo-dialog';
dialog.setAttribute('aria-label', 'Photo gallery');
const image = document.createElement('img');
const caption = document.createElement('p');
const controls = document.createElement('div');
let current = 0;
function show(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  image.src = link.href;
  image.alt = link.title;
  caption.textContent = link.title;
}
function button(label, action) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = label; b.addEventListener('click', action); controls.append(b);
}
button('Previous', () => show(current - 1));
button('Close', () => dialog.close());
button('Next', () => show(current + 1));
dialog.append(image, caption, controls);
document.body.append(dialog);
links.forEach((link, index) => link.addEventListener('click', event => {
  if (typeof dialog.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault(); show(index); dialog.showModal();
}));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
