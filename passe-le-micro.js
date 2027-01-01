'use strict';
const video = document.querySelector('video');
const track = document.querySelector('audio');
const watch = document.querySelector('#watch');
const listen = document.querySelector('#audioSwitch');
const share = document.querySelector('.share');
const statusLine = document.querySelector('#state');
watch.hidden = listen.hidden = share.hidden = false;
video.controls = false;
let active = video;
function switchTo(target, from) {
  statusLine.textContent = '';
  if (target === video) video.controls = true;
  if (active === from && from.currentTime) target.currentTime = from.ended ? 0 : from.currentTime;
  from.pause();
  target.play().catch(err => {
    if (err.name !== 'AbortError') {
      video.controls = true;
      watch.hidden = true;
      statusLine.textContent = 'Appuie sur Lecture ou utilise le lien MP3.';
    }
  });
}
const jump = document.querySelector('#jump');
if (jump) {
  jump.hidden = false;
  jump.addEventListener('click', () => {
    track.pause();
    active = video;
    video.currentTime = 70;
    switchTo(video, track);
  });
}
watch.addEventListener('click', () => switchTo(video, track));
listen.addEventListener('click', () => {
  if (!track.paused) { track.pause(); return; }
  track.hidden = false;
  switchTo(track, video);
});
video.addEventListener('play', () => {
  active = video;
  track.pause();
  track.hidden = watch.hidden = true;
  listen.textContent = 'Écouter sans la vidéo';
});
track.addEventListener('play', () => {
  active = track;
  video.pause();
  video.controls = false;
  track.hidden = watch.hidden = false;
  watch.innerHTML = '<span>▶</span> Retour au clip';
  listen.textContent = 'Pause audio';
});
track.addEventListener('pause', () => {listen.textContent = 'Écouter sans la vidéo';});
share.addEventListener('click', async () => {
  const url = document.querySelector('link[rel="canonical"]').href;
  try {
    if (navigator.share) {
      await navigator.share({title:'Passe le micro', text:'Si ma voix couvre la tienne, baisse-moi d’un cran. Le son du soir d’IA ou PAS IA ?',url});
    } else {
      await navigator.clipboard.writeText(url);
      share.textContent = 'Lien copié';
      setTimeout(() => {share.textContent='Partager';}, 2500);
    }
  } catch (err) {
    if (err.name !== 'AbortError') window.prompt('Copie le lien du clip',url);
  }
});
