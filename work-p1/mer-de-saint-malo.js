const film = document.getElementById('film');
const bouton = document.getElementById('nuit');
const etat = document.getElementById('etat-nuit');
const repetitions = 15;
let tours = 0;
let dernierePosition = 0;
let nuit = false;

bouton.addEventListener('click', async () => {
  if (nuit) {
    nuit = false;
    film.loop = false;
    film.pause();
    bouton.textContent = 'Lancer les 3 h de mer';
    etat.textContent = 'Mode nuit arrêté.';
    return;
  }
  tours = 0;
  dernierePosition = 0;
  film.currentTime = 0;
  film.loop = true;
  nuit = true;
  try {
    await film.play();
    bouton.textContent = 'Arrêter le mode nuit';
    etat.textContent = 'Boucle 1 sur 15 · la diffusion s’arrête après la dernière.';
  } catch {
    nuit = false;
    film.loop = false;
    etat.textContent = 'Le film n’a pas démarré. Réessaie ou ouvre le fichier téléchargé.';
  }
});

film.addEventListener('timeupdate', () => {
  if (!nuit || !Number.isFinite(film.duration)) return;
  const position = film.currentTime;
  if (dernierePosition >= film.duration - 1 && position < 1) {
    tours += 1;
    film.loop = tours < repetitions - 1;
    etat.textContent = 'Boucle ' + (tours + 1) + ' sur ' + repetitions + '.';
  }
  dernierePosition = position;
});

film.addEventListener('ended', () => {
  if (!nuit) return;
  nuit = false;
  bouton.textContent = 'Lancer les 3 h de mer';
  etat.textContent = 'Les trois heures de mer sont terminées.';
});
