// Category filter buttons
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const tags = (card.dataset.tags || '').split(' ');
      card.classList.toggle('is-hidden', filter !== 'all' && !tags.includes(filter));
    });
  });
});

// Image lightbox zoom for schematics, PCBs, and hardware photos
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('img[data-zoom]').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    const cap = img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt;
    lightboxCaption.textContent = cap;
    lightbox.hidden = false;
  });
});

const closeLightbox = () => {
  lightbox.hidden = true;
  lightboxImg.src = '';
};

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
});
