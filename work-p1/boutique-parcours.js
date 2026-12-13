const pagination = document.querySelector('[data-pagination]');
const cards = [...document.querySelectorAll('[data-figurine]')];
const pageSize = 6;

if (pagination && cards.length > pageSize) {
  const previous = pagination.querySelector('[data-page-precedente]');
  const next = pagination.querySelector('[data-page-suivante]');
  const status = pagination.querySelector('[data-page-etat]');
  const heading = document.getElementById('titre-figurines');
  const total = Math.ceil(cards.length / pageSize);
  let page = 1;

  function showPage() {
    cards.forEach((card, index) => {
      card.hidden = Math.floor(index / pageSize) !== page - 1;
    });
    status.textContent = `Page ${page} sur ${total}`;
    previous.disabled = page === 1;
    next.disabled = page === total;
  }

  function changePage(step) {
    page += step;
    showPage();
    heading.focus();
  }

  previous.addEventListener('click', () => changePage(-1));
  next.addEventListener('click', () => changePage(1));
  showPage();
  pagination.hidden = false;
}

const paymentStatus = document.querySelector('[data-etat-paiement]');

if (paymentStatus) {
  fetch('/api/catalogue-state', {headers: {accept: 'application/json'}, cache: 'no-store'})
    .then(response => {
      if (!response.ok) throw new Error('État du paiement indisponible');
      return response.json();
    })
    .then(state => {
      if (!state.checkoutEnabled || !Array.isArray(state.availableSkus) || !state.availableSkus.length) return;
      paymentStatus.textContent = 'Le paiement par carte est proposé sur les fiches marquées « Achat par carte ». Le retrait se fait sur rendez-vous.';
      document.querySelectorAll('[data-sku]').forEach(link => {
        if (state.availableSkus.includes(link.dataset.sku)) {
          link.append(' · Achat par carte');
        }
      });
    })
    .catch(() => {
      paymentStatus.textContent = 'Le statut du paiement est momentanément indisponible. Consultez la fiche pour demander le prix et le délai.';
    });
}
