(() => {
  const offres = {
    voix: ['f-creative', 'formule', 'Voix off — demande de devis'],
    clip: ['f-creative', 'formule', 'Clip court — demande de devis'],
    son: ['f-creative', 'formule', 'Son — projet sur devis'],
    image: ['f-creative', 'formule', 'Image — projet sur devis'],
    video: ['f-creative', 'formule', 'Vidéo — projet sur devis'],
    refuge: ['f-creative', 'formule', 'Refuge sonore — ambiance sur mesure'],
    trust: ['f-trust', 'niveau', 'Trust Flash (10\u00a0IAcoins)'],
    atlas: ['f-boutique', 'produit', 'Lanterne Atlas Noël (49\u00a0€)'],
    'grand-pere-noel': ['f-boutique', 'produit', 'Grand Père Noël 20\u00a0cm (24,90\u00a0€)'],
    delire3d: ['f-boutique', 'produit', 'Mon délire en 3D (devis)'],
    pro10: ['f-pro', 'besoin', 'Session découverte de 2\u00a0h (10\u00a0€)'],
    pro100: ['f-pro', 'besoin', 'Palier 100 € — demande d’informations'],
    pro300: ['f-pro', 'besoin', 'Palier 300 € — demande d’informations'],
    vip: ['f-pro', 'besoin', 'VIP — demande d’informations'],
    gold: ['f-pro', 'besoin', 'GOLD — demande d’informations'],
    public10: ['f-pro', 'besoin', 'IA et réseaux sociaux — offre grand public 10 €'],
    public100: ['f-pro', 'besoin', 'IA et réseaux sociaux — offre grand public 100 €'],
    public1000: ['f-pro', 'besoin', 'IA et réseaux sociaux — offre grand public 1 000 €'],
    pro15: ['f-pro', 'besoin', 'Recherche du vrai et du faux — offre Pro 15 €'],
    pro150: ['f-pro', 'besoin', 'Recherche du vrai et du faux — offre Pro 150 €'],
    pro1500: ['f-pro', 'besoin', 'Recherche du vrai et du faux — offre Pro 1 500 €'],
  };
  const boutique = document.getElementById('f-boutique');
  const produits = boutique.elements.namedItem('produit');
  const livraison = boutique.elements.namedItem('livraison');
  const finition = boutique.elements.namedItem('finition');
  const profil = document.getElementById('f-pro').elements.namedItem('profil');

  function actualiserRetrait() {
    const calendrier = Boolean(produits.selectedOptions[0]?.dataset.offre);
    document.getElementById('retrait-avent').hidden = !calendrier;
    document.getElementById('finition-retrait').hidden = !calendrier;
    finition.disabled = !calendrier;
    for (const option of Array.from(livraison.options).slice(1)) option.disabled = calendrier;
    if (calendrier) livraison.selectedIndex = 0;
  }

  const demande = new URLSearchParams(location.search).get('offre');
  const id = demande === 'quinze-faux' ? 'pro15' : demande;
  const figurines = Array.from(produits.querySelectorAll('option[data-offre]'));
  for (const option of figurines) {
    if (option.dataset.revelation && Date.now() >= Date.parse(option.dataset.revelation)) {
      option.disabled = false;
      option.hidden = false;
    }
  }
  if (Object.hasOwn(offres, id)) {
    const [formulaire, champ, valeur] = offres[id];
    if (location.hash === '#' + formulaire) {
      const choix = document.getElementById(formulaire).elements.namedItem(champ);
      if (Array.from(choix.options).some(option => option.value === valeur)) choix.value = valeur;
      if (['public10', 'public100', 'public1000'].includes(id)) profil.value = 'Particulier ou famille';
    }
  } else if (location.hash === '#f-boutique') {
    const option = figurines.find(option => option.dataset.offre === id && !option.disabled);
    if (option) produits.value = option.value;
  }
  actualiserRetrait();
  produits.addEventListener('change', actualiserRetrait);
  boutique.addEventListener('submit', actualiserRetrait, { capture: true });
})();
