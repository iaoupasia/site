(() => {
  const offres = {
    voix: ['f-creative', 'formule', 'Voix off — demande de devis'],
    video: ['f-pro', 'besoin', 'Visuels ou vidéo pour mon activité'],
    clip: ['f-creative', 'formule', 'Clip court — demande de devis'],
    trust: ['f-trust', 'niveau', 'Trust Flash (10\u00a0IAcoins)'],
    atlas: ['f-boutique', 'produit', 'Lanterne Atlas Noël (49\u00a0€)'],
    pro10: ['f-pro', 'besoin', 'Session découverte de 2\u00a0h (10\u00a0€)'],
    pro100: ['f-pro', 'besoin', 'Palier 100 € — demande d’informations'],
    pro300: ['f-pro', 'besoin', 'Palier 300 € — demande d’informations'],
    vip: ['f-pro', 'besoin', 'VIP — demande d’informations'],
    gold: ['f-pro', 'besoin', 'GOLD — demande d’informations'],
  };
  const id = new URLSearchParams(location.search).get('offre');
  if (!Object.hasOwn(offres, id)) return;
  const [formulaire, champ, valeur] = offres[id];
  if (location.hash !== '#' + formulaire) return;
  const choix = document.getElementById(formulaire)?.elements.namedItem(champ);
  if (choix && Array.from(choix.options).some(option => option.value === valeur)) {
    choix.value = valeur;
  }
})();
