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

const focusCard = document.getElementById('vague-focus');
if (focusCard) {
  const date = new Intl.DateTimeFormat('fr-FR', { timeZone:'Europe/Paris', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
  const day = Number(date.slice(0, 2));
  if (date.endsWith('/01/2027') && day <= 27) {
    const row = document.querySelector('[data-etape="' + day + '"]');
    if (row) {
      focusCard.querySelector('.ed-kicker').textContent = row.querySelector('b').textContent;
      focusCard.querySelector('h3').textContent = row.querySelector('a').textContent;
      focusCard.querySelector('p:not(.ed-kicker)').textContent = row.querySelector('span').textContent;
      focusCard.querySelector('a').href = row.querySelector('a').href;
      for (const group of document.querySelectorAll('#la-vague details')) group.open = group.contains(row);
    }
  }
}
