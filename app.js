const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia('(min-width: 801px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

const gallery = document.querySelector('.gallery-grid');
if (gallery && typeof HTMLDialogElement !== 'undefined') {
  const links = [...gallery.querySelectorAll('a')];
  gallery.querySelectorAll('.production-photo-link img').forEach(img => {
    const markMissing = () => { img.classList.add('is-missing'); img.closest('a').classList.add('is-missing'); };
    img.addEventListener('error', markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
  });
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  const labels = { ru: ['Просмотр фотографий', 'Закрыть просмотр', 'Предыдущее фото', 'Следующее фото'], en: ['Photo viewer', 'Close viewer', 'Previous photo', 'Next photo'], fr: ['Visionneuse de photos', 'Fermer', 'Photo précédente', 'Photo suivante'] }[document.documentElement.lang] || ['Просмотр фотографий', 'Закрыть просмотр', 'Предыдущее фото', 'Следующее фото'];
  dialog.setAttribute('aria-label', labels[0]);
  dialog.innerHTML = '<div class="lightbox-content"><button class="lightbox-close" type="button" aria-label="Закрыть просмотр">×</button><button class="lightbox-prev" type="button" aria-label="Предыдущее фото">‹</button><img class="lightbox-image" alt=""><button class="lightbox-next" type="button" aria-label="Следующее фото">›</button><p class="lightbox-count" aria-live="polite"></p></div>';
  dialog.querySelector('.lightbox-close').setAttribute('aria-label', labels[1]);
  dialog.querySelector('.lightbox-prev').setAttribute('aria-label', labels[2]);
  dialog.querySelector('.lightbox-next').setAttribute('aria-label', labels[3]);
  document.body.append(dialog);
  const image = dialog.querySelector('.lightbox-image');
  const count = dialog.querySelector('.lightbox-count');
  let current = 0;
  let opener = null;
  function availableLinks() { return links.filter(link => !link.classList.contains('is-missing')); }
  function show(index) {
    const available = availableLinks();
    current = (index + available.length) % available.length;
    const thumbnail = available[current].querySelector('img');
    image.src = available[current].href;
    image.alt = thumbnail.alt;
    count.textContent = `${current + 1} / ${available.length}`;
  }
  gallery.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !gallery.contains(link)) return;
    event.preventDefault();
    if (link.classList.contains('is-missing')) return;
    opener = link;
    show(availableLinks().indexOf(link));
    dialog.showModal();
  });
  dialog.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  image.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
  });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
}
