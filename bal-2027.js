/* Horaires de Paris, identiques pour les participants de tous les fuseaux. */
(() => {
  const dance = Date.parse('2027-01-01T10:27:00+01:00');
  const games = Date.parse('2027-01-01T12:27:00+01:00');
  const end = Date.parse('2027-01-01T13:00:00+01:00');
  const byId = id => document.getElementById(id);
  const badge = byId('bal-home-slot');
  const digits = byId('digits');
  if (!badge && !digits) return;
  const phases = [
    [dance, 'DANSE À 10 H 27', 'DANSE DANS', 'À 10 h 27, heure de Paris, on danse 27 secondes sur « À fleur de basse ». Prêt pour une répétition ?'],
    [dance + 30000, 'À TOI DE DANSER', 'EN PISTE', 'C’est parti ! Lance le clip pour danser 27 secondes. Le décompte est dans la vidéo.'],
    [games, 'REVANCHE À 12 H 27', 'REVANCHE DANS', 'La revanche commence à 12 h 27, heure de Paris. Forme ton équipe ou rejoue la danse !'],
    [end, 'LA REVANCHE', 'FIN DU BAL DANS', 'Place aux huit défis ! Réunis deux équipes autour du même écran. On joue ensemble jusqu’à 13 h, puis à ton rythme.'],
    [Infinity, 'JEU ET CLIP EN LIBRE ACCÈS', 'À TON RYTHME', 'Le bal continue chez toi. Relance la danse de 27 secondes ou défie tes amis en huit manches !']
  ];
  const night = Date.parse('2027-01-01T19:00:00+01:00');
  const challenge = night + 27 * 60000;
  const clip = night + 3 * 3600000;
  const close = night + 8 * 3600000;
  if (Date.now() >= night - 3 * 3600000) {
    phases.splice(4, 0,
      [night, 'FACEBOOK • 19 H À 3 H', 'LE BAL DANS', 'Facebook de 19 h à 3 h, heure de Paris. Danse à 19 h 27 et clip du soir à 22 h !'],
      [challenge, 'DÉFI À 19 H 27', 'DANSE DANS', 'Rendez-vous sur Facebook. Robots contre Œufs à 19 h 27, heure de Paris. Danse 27 secondes avec nous !'],
      [challenge + 30000, 'À TOI DE DANSER', 'EN PISTE', 'C’est parti ! Lance la danse et montre-nous tes meilleurs pas en pyjama.'],
      [clip, 'LE CLIP À 22 H', 'LE CLIP DANS', 'À 22 h, heure de Paris, on regarde « Passe le micro » ensemble. En attendant, place aux huit défis !'],
      [close, 'LE BAL JUSQU’À 3 H', 'FIN DU BAL DANS', 'Le son du soir, c’est « Passe le micro ». À qui tu le passerais demain ? Donne-nous un nom et une ville sur Facebook.']
    );
  }
  const libre = phases.length - 1;
  let last = -1;
  function refresh() {
    const now = Date.now();
    const phase = phases.findIndex(([limit]) => now < limit);
    const [target, title, counter, info] = phases[phase];
    if (last !== phase) {
      if (badge) {
        badge.textContent = title + (phase === 0 || phase === 2 ? '  •  HEURE DE PARIS' : '  •  2027');
        badge.closest('a').classList.toggle('xp-bal-past', phase === libre);
      } else {
        const art = byId('bal-art');
        if (art && phase >= 4 && phase < libre) {
          art.src = '/public-media/vague/bal.webp';
          art.alt = 'Le robot et l’œuf aux platines pour le bal de nuit.';
          art.classList.toggle('night', true);
        } else if (art && last >= 4 && phase === libre) {
          art.src = '/public-media/minuit/bal-pyjama.webp';
          art.alt = 'Le robot et l’œuf mixent au petit déjeuner.';
          art.classList.toggle('night', false);
        }
        byId('when').textContent = counter;
        byId('bal-call').textContent = info;
        byId('big-when').textContent = counter;
        byId('big-caption').textContent = info;
        byId('bal-actions').classList.toggle('games-first', phase === 3);
        if (last !== -1 && (phase === 1 || phase === 3 || phase === 6)) {
          confetti(document.querySelector('dialog[open]') || document.body);
        }
      }
      last = phase;
    }
    if (digits) {
      const t = Number.isFinite(target) ? Math.ceil((target - now) / 1000) : 0;
      const clock = [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60]
        .map(n => String(n).padStart(2, '0')).join(' : ');
      const value = phase === libre ? '27 SECONDES' : (phase === 1 || phase === 6) ? 'DANSE !' : clock;
      if (value !== digits.textContent) {
        digits.textContent = value;
        byId('bigTime').textContent = value;
        byId('clock').setAttribute('aria-label', counter + ' ' + value + ' • Agrandir');
      }
    }
    if (phase < libre) setTimeout(refresh, badge ? Math.min(30000, target - now) : 1000 - now % 1000);
  }
  refresh();
})();
