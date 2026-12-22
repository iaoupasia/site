// Progressive enhancement: every dossier and navigation link works without JavaScript.
const controls = document.querySelector('[data-search-controls]');
const search = document.querySelector('#artist-search');
if (controls && search) {
  controls.hidden = false;
  const cards = [...document.querySelectorAll('[data-artist]')];
  const result = document.querySelector('#artist-results');
  const normalized = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  search.addEventListener('input', () => {
    const words = normalized(search.value).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const visible = words.every(word => normalized(card.dataset.artist).includes(word));
      card.hidden = !visible;
      if (visible) count++;
    }
    result.textContent = count ? `${count} dossier${count>1?'s':''} à découvrir` : 'Aucun dossier ne correspond. Essaie un autre nom ou efface la recherche.';
  });
}
