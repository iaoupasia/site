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
  let last = -1;
  function refresh() {
    const now = Date.now();
    const phase = phases.findIndex(([limit]) => now < limit);
    const [target, title, counter, info] = phases[phase];
    if (last !== phase) {
      if (badge) {
        badge.textContent = title + (phase === 0 || phase === 2 ? '  •  HEURE DE PARIS' : '  •  2027');
        badge.closest('a').classList.toggle('xp-bal-past', phase === 4);
      } else {
        byId('when').textContent = counter;
        byId('bal-call').textContent = info;
        byId('big-when').textContent = counter;
        byId('big-caption').textContent = info;
        byId('bal-actions').classList.toggle('games-first', phase === 3);
        if (last !== -1 && (phase === 1 || phase === 3)) {
          confetti(document.querySelector('dialog[open]') || document.body);
        }
      }
      last = phase;
    }
    if (digits) {
      const t = Number.isFinite(target) ? Math.ceil((target - now) / 1000) : 0;
      const clock = [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60]
        .map(n => String(n).padStart(2, '0')).join(' : ');
      const value = phase === 4 ? '27 SECONDES' : phase === 1 ? 'DANSE !' : clock;
      if (value !== digits.textContent) {
        digits.textContent = value;
        byId('bigTime').textContent = value;
        byId('clock').setAttribute('aria-label', counter + ' ' + value + ' • Agrandir');
      }
    }
    if (phase < 4) setTimeout(refresh, badge ? Math.min(30000, target - now) : 1000 - now % 1000);
  }
  refresh();
})();
