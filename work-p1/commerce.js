(async () => {
  try {
    const response = await fetch('/media/calendrier.json');
    if (!response.ok) return;
    const { photos } = await response.json();
    for (const cadre of document.querySelectorAll('[data-photo-box]')) {
      const url = photos?.[cadre.dataset.photoBox];
      if (!url) continue;
      const image = new Image();
      image.loading = 'lazy';
      image.alt = 'Photo de l’atelier · ' + cadre.dataset.photoBox.replaceAll('-', ' ');
      image.onload = () => cadre.replaceChildren(image);
      image.src = url;
    }
  } catch {
    // Les fiches restent accessibles si le catalogue média est indisponible.
  }
})();
