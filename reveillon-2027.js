'use strict';
const $=id=>document.getElementById(id);
const on=(id,fn)=>$(id).addEventListener('click',fn);
const rand=n=>Math.floor(Math.random()*n);
const pad=n=>String(n).padStart(2,'0');
const minuit='/public-media/minuit/';
const songs=[
 ['Passe le micro','Hommage • JoeyStarr en archive','/public-media/vague/hommage.mp4','2:20','/public-media/son/affiche.webp','/public-media/vague/hommage.vtt'],
 ['Passe le micro','Première version • Dub et hip-hop','/public-media/son/micro.mp4','2:20','/public-media/son/affiche.webp','/public-media/son/micro.vtt'],
 ['À fleur de basse','Club Duck • Le nouveau clip','club-2027.mp4','3:40'],
 ['Le Fil rouge','Dream Psy Dub • Version longue','fil-rouge.mp3','10:00'],
 ['Voyage dub psychédélique','Vertical • 9:16','voyage.mp4','0:36'],
 ['À fleur de basse','Club Duck • Mix long','club.mp3','10:00'],
 ['Pourquoi toi ?','Aksel Bgayet','/public-media/POURQUOI_TOI_CLIP_FINAL_SYNC.mp4','2:25','/public-media/pourquoi-toi-affiche.webp'],
 ['À fleur de basse','Les danseurs néon','neon.mp4','10:00'],
 ['Dub psychédélique','Version originale','dub.mp3','0:36'],
 ['À fleur de basse','Club Duck • Clip long','club.mp4','10:00'],
 ['À fleur de basse','Single • 2027','single.mp3','3:40'],
 ['Marée de minuit','Refuges sonores','/media/refuges-sonores/maree-de-minuit.mp4','1:15','/media/refuges-sonores/maree-de-minuit.webp'],
 ['À fleur de basse','Mix original','basse.mp3','10:00'],
 ['Les Sept Étincelles','Fond magique','etincelles.mp3','10:00','/media/noel-thofou.webp'],
 ['Le canard de la fierté','Fiction','/media/canard.mp4','0:36','/media/canard.webp'],
 ['L’IA a pris la confiance','Fiction','/media/confiance.mp4','0:30','/media/confiance.webp'],
 ['Le mystère de ThoFou','Fiction audio','/media/mystere-thofou.mp3','1:00','/media/noel-thofou.webp'],
 ['IA ou PAS IA ?','Le film','/media/le-film.mp4','1:09','/media/le-film.webp','/media/le-film.vtt'],
 ['Dans le studio','Coulisses','/media/studio-demo.mp4','0:17','/media/studio-poster.webp','/media/studio-demo.vtt'],
 ['Passe le micro','Hommage • Version audio','/public-media/vague/hommage.mp3','2:20','/public-media/son/affiche.webp'],
 ['Passe le micro','Première version • Audio','/public-media/son/micro.mp3','2:20','/public-media/son/affiche.webp'],
 ['Les Sept Étincelles','À l’atelier • Sans son','/media/atelier-avent/les-sept-etincelles-atelier.mp4','0:22','/media/noel-thofou.webp']
].map(([title,version,file,time,poster,captions],i)=>({title,version,file:file.startsWith('/')?file:minuit+file,time,poster:poster||minuit+(title==='À fleur de basse'?'cover.webp':'les-djs.webp'),captions,i,type:file.endsWith('mp4')?'Clip':'Son'}));
const media=$('media');
let queue=songs, current=0, loop=true;
function highlight(){
 const list=$('list');
 for(const el of list.children){
  const active=+el.dataset.i===current;
  el.setAttribute('aria-current',String(active));
  if(active){
   const delta=el.getBoundingClientRect().top-list.getBoundingClientRect().top;
   if(delta<0||delta+el.offsetHeight>list.clientHeight)list.scrollTop+=delta;
  }
 }
}
function populate(){
 $('count').textContent=queue.length+' titres';
 $('list').replaceChildren(...queue.map(({title,version,type,time,i},n)=>{
  const el=document.createElement('button');
  el.className='track';el.dataset.i=i;
  el.innerHTML='<span>'+pad(n+1)+'</span><span><strong>'+title+'</strong><small>'+type+' · '+version+'</small></span><time>'+time+'</time>';
  el.onclick=()=>load(i,true);
  return el;
 }));
 highlight();
}
function play(){
 $('error').textContent='';
 media.play().catch(e=>{if(e.name!=='AbortError'&&!media.error)$('error').textContent='Appuie sur Lecture dans le lecteur pour lancer ce titre.';});
}
function load(i,start){
 const track=songs[i];current=i;media.pause();
 media.replaceChildren();media.poster=track.poster;
 $('now').textContent=track.title;
 $('kind').textContent=track.type+' · '+track.version;
 $('error').textContent='';
 media.setAttribute('aria-label',track.title+' — '+track.version);
 if(track.captions){
  const t=document.createElement('track');
  Object.assign(t,{kind:'subtitles',srclang:'fr',label:'Français',src:track.captions});
  media.append(t);
 }
 media.src=track.file;highlight();if(start)play();
}
function step(n,auto=false){
 const idx=queue.findIndex(t=>t.i===current);
 if(auto&&!loop&&idx===queue.length-1)return;
 let next=idx<0?(n<0?queue.length-1:0):(idx+n+queue.length)%queue.length;
 // L’extrait muet reste disponible à la demande sans interrompre la musique.
 if(auto && queue[next].version.includes('Sans son')){
  if(!loop && next===queue.length-1)return;
  next=(next+1)%queue.length;
 }
 load(queue[next].i,true);
}
function toggle(){if(media.paused)play();else media.pause();}
function state(){
 const paused=media.paused;
 $('toggle').setAttribute('aria-label',paused?'Lecture':'Pause');
 $('toggle').querySelector('use').setAttribute('href',paused?'#play':'#pause');
 $('dj').textContent=paused?'♫   Lancer le son':'Ⅱ   Mettre le son en pause';
 $('listen').innerHTML='<svg><use href="'+(paused?'#play':'#pause')+'"/></svg>'+(paused?'Lancer le son':'Pause');
}
media.addEventListener('error',()=>{
 if(songs[current].file.endsWith('neon.mp4')){
  load(songs.find(t=>t.file.endsWith('basse.mp3')).i,true);
  $('error').textContent='Ce navigateur ne lit pas la vidéo néon. Voici le mix audio.';
  return;
 }
 $('error').textContent='Lecture impossible sur ce navigateur. Essaie le titre suivant ou la version audio.';});
media.addEventListener('play',state);media.addEventListener('pause',state);
media.addEventListener('ended',()=>step(1,true));
on('next',()=>step(1));on('prev',()=>step(-1));on('toggle',toggle);on('dj',toggle);
on('loop',()=>{loop=!loop;$('loop').setAttribute('aria-pressed',String(loop));$('loop').textContent=loop?'↻   En boucle':'⇥   Arrêt à la fin';});
on('listen',()=>{toggle();$('son').scrollIntoView();});
document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 queue=songs.filter(t=>btn.dataset.filter==='Tous'||t.type===btn.dataset.filter);
 populate();
 if(media.paused&&!queue.some(t=>t.i===current))load(queue[0].i,false);
});
populate();load(0,false);

// Les équipes jouent à tour de rôle sur le même appareil. Rien n'est envoyé.
const game=$('game'),board=$('board'),teams=['Robots','Œufs'];
const decks=[
 ['Mime mystère',[
  'Un DJ qui essaie de chasser une mouche sans rater la transition.',
  'Un astronaute qui ouvre une bouteille d’eau pétillante en apesanteur.',
  'Un réveil qui sonne et qui regrette aussitôt sa décision.',
  'Un robot qui essaie de faire une crêpe et la colle au plafond.',
  'Un canard qui apprend à faire du patin à glace.',
  'Un serveur qui apporte une tour de verres sur un bateau en pleine tempête.'
 ],'Un joueur lit en secret et mime sans parler. Son équipe doit deviner le personnage et ce qui lui arrive.'],
 ['IA ou pas IA ?',[
  ['Une appli mélange les morceaux en tirant simplement un numéro au hasard.','Pas IA','Un tirage aléatoire suffit.'],
  ['Un logiciel a appris sur des milliers de voix à transformer un texte en chant.','IA','Le modèle a appris à produire une voix à partir d’exemples.'],
  ['La boule à facettes tourne dès que le minuteur atteint zéro.','Pas IA','Un minuteur et un moteur suffisent.'],
  ['Un modèle entraîné sur des photos imagine notre salon en station spatiale.','IA','La scène est générée par un modèle appris.'],
  ['Une cabine ajoute les mêmes oreilles de lapin au même endroit sur chaque photo, même quand elle est vide. Elle utilise un simple calque fixe.','Pas IA','Le calque est posé à des coordonnées fixes.'],
  ['Un modèle apprend à distinguer nos applaudissements de nos rires à partir d’enregistrements.','IA','La distinction a été apprise à partir de sons étiquetés.']
 ],'Répondez à voix haute avant de dévoiler la réponse.'],
 ['Bluff de minuit',[
  'Ton excuse pour être rentré à 5 h du matin','Ce que tu as trouvé dans une poche après une fête','Un cadeau dont tu n’as jamais su quoi faire','La plus belle gaffe que tu aies faite en soirée','Une chose que tu sais faire les yeux fermés','Une peur improbable que tu avais enfant'
 ],'Un joueur lit la consigne secrète et raconte une histoire. L’autre équipe vote « vrai » ou « inventé ». Si elle se trompe, tu marques !'],
 ['Tous en piste',[
  'Un joueur invente quatre gestes. Les autres doivent les reproduire à l’envers, du dernier au premier.',
  'Formez un groupe de rock. Chacun mime un instrument différent. Changez tous d’instrument trois fois au signal du public.',
  'Inventez une danse assise avec trois gestes. Répétez-la tous ensemble trois fois sans vous tromper.',
  'Enchaînez un pas de robot, un tour de DJ, une pose de star. Toute l’équipe doit finir immobile pendant cinq secondes.',
  'Faites une vague aller-retour avec vos bras puis terminez tous sur le même cri de victoire.',
  'Un meneur danse au ralenti, son équipe fait le miroir. Échangez les rôles au milieu sans casser le rythme.'
 ],'L’équipe adverse arbitre. On peut tout faire assis.']
];
let round=0, scores=[0,0], cards=[],phase='intro',seconds=30,ticker=null,deadline=0;
function shuffle(list){
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]];}
 return a;
}
function reset(){
 stop();round=0;scores=[0,0];cards=decks.flatMap(([label,choices,rule],type)=>shuffle(choices).slice(0,2).map(text=>({label,text,rule,type,truth:rand(2)?'VRAI':'INVENTÉ'})));
 render('intro');
}
function stop(){if(ticker!==null)clearInterval(ticker);ticker=null;}
function drawTimer(){if($('time'))$('time').textContent=seconds?seconds+' s':'Temps écoulé !';}
function clock(){
 seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));drawTimer();
 if(!seconds){stop();$('freeze').hidden=true;}
}
function run(){
 if(!seconds||ticker!==null)return;
 deadline=Date.now()+seconds*1000;ticker=setInterval(clock,200);$('freeze').textContent='Pause';
}
function pause(){
 if(ticker!==null){clock();stop();$('freeze').textContent='Reprendre';}
}
function action(id,text,fn,style='primary'){
 const el=document.createElement('button');el.id=id;el.className=style;el.textContent=text;el.onclick=fn;
 $('controls').append(el);
}
function render(next){
 stop();phase=next;
 const team=round%2,c=cards[round];
 const heading=next==='intro'?'À vous de jouer !':next==='end'?(scores[0]===scores[1]?'Égalité parfaite !':'Victoire des '+teams[Number(scores[1]>scores[0])]+' !'):c.label;
 board.innerHTML='<div class="eyebrow">'+(next==='intro'?'LES HUIT DÉFIS':next==='end'?'FIN DE LA PARTIE':'DÉFI '+(round+1)+' / 8 &nbsp; • &nbsp; AUX '+teams[team].toUpperCase()+' DE JOUER')+'</div><h2 tabindex="-1" id="gameTitle">'+heading+'</h2><div class="points"><span>Robots <b>'+scores[0]+'</b></span><span>Œufs <b>'+scores[1]+'</b></span></div><div id="brief"></div><div class="actions" id="controls"></div>';
 const box=$('brief');
 if(next==='intro'){
  box.innerHTML='<p>Formez deux équipes. À tour de rôle, relevez un défi en 30 secondes. Chaque équipe joue une fois par catégorie. Chaque réussite vaut un point.</p><p><small>Pour le mime et le bluff, seul le joueur qui fait deviner regarde l’écran. Vous pouvez passer un défi à tout moment.</small></p>';
  action('begin','C’est parti !',()=>render('ready'));
 }else if(next==='end'){
  box.innerHTML='<p>'+(scores[0]===scores[1]?'La victoire se partage. Les deux équipes inventent ensemble le premier pas de danse de 2027 !':'Les gagnants choisissent le prochain morceau. Tout le monde sur la piste !')+'</p>';
  action('replay','Rejouer',()=>{reset();render('ready');});
  action('shareScore','Défier mes amis',()=>shareBal('Robots '+scores[0]+' – '+scores[1]+' Œufs au Bal du pyjama ! À vous de jouer en huit défis.', $('score-note')),'outline');
  const note=document.createElement('p');note.id='score-note';note.setAttribute('role','status');box.append(note);
  action('toMusic','Choisir le son',()=>{game.close();$('son').scrollIntoView();},'outline');confetti(game);
 }else if(next==='ready'){
  const secret=c.type===0||c.type===2;
  box.innerHTML='<p>'+c.rule+'</p><p><small>'+(secret?'Passez le téléphone au joueur. Les autres, fermez les yeux !':'Toute l’équipe peut regarder l’écran.')+'</small></p>';
  action('show','Voir le défi · 30 s',()=>{seconds=30;render('live');run();});
  action('skipTurn','Passer · 0 pt',()=>score(0),'outline');
 }else if(next==='live'){
  const question=c.type===1?c.text[0]:c.type===2?c.text+' — '+c.truth+'.':c.text;
  box.innerHTML='<p id="task">'+question+'</p><output id="time" class="timer"></output>';
  drawTimer();
  action('freeze','Pause',()=>{if(ticker===null)run();else pause();},'outline');
  action('answer',c.type===1?'Voir la réponse':c.type===2?'Révéler le bluff':'Donner le verdict',()=>render('judge'));
 }else{
  box.innerHTML='<p id="task">'+(c.type===1?c.text[1]+' ! '+c.text[2]:c.type===2?'C’était '+c.truth+' ! Les adversaires se sont trompés ?':'Défi réussi dans les temps ?')+'</p>';
  action('good','Oui · +1 pt',()=>score(1));action('miss','Non · 0 pt',()=>score(0),'outline');
 }
 if(game.open){$('gameTitle').focus({preventScroll:true});game.scrollTop=0;}
}
function score(n){scores[round%2]+=n;round++;render(round===8?'end':'ready');}
reset();
document.querySelectorAll('.launch').forEach(button=>button.onclick=()=>{game.showModal();$('gameTitle').focus();});
game.addEventListener('close',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
document.querySelectorAll('.close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
on('openLetter',()=>$('letter').showModal());
function confetti(parent){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(let i=0;i<78;i++){
  const el=document.createElement('i');el.className='confetti';el.setAttribute('aria-hidden','true');
  el.style.background=['#ffc86a','#ff3548','#fff5e3','#4ee6dc'][i%4];
  el.style.left=rand(99)+'%';parent.append(el);
  const a=el.animate([{transform:'translate(0,0)'},{transform:'translate('+(rand(160)-80)+'px,108vh) rotate('+rand(940)+'deg)'}],{duration:1900+rand(1900),delay:rand(500)});
  a.onfinish=()=>el.remove();
 }
}
// Le programme de Paris est commun à l’accueil et au bal.
const danceRoom=$('dance-room'), film=$('dance-film');
const dancePrompt=$('dance-help').textContent;
function startDance(){
 media.pause();
 $('dance-help').textContent=dancePrompt;
 film.currentTime=0;
 film.play().catch(e=>{
  if(e.name!=='AbortError') $('dance-help').textContent='Appuie sur Lecture, ou retrouve le titre dans la sélection musicale.';
 });
}
on('dance',()=>{danceRoom.showModal();startDance();});
on('again',startDance);
on('revenge',()=>{danceRoom.close();$('match').click();});
danceRoom.addEventListener('close',()=>film.pause());
film.addEventListener('ended',()=>{
 $('dance-help').textContent='Bien joué ! Défi bonus : mime un canard qui apprend à patiner.';
 confetti(danceRoom);
});
on('clock',()=>$('big').showModal());on('celebrate',()=>confetti($('big')));
async function shareBal(text, status) {
 const url = document.querySelector('link[rel="canonical"]').href;
 try {
  if (navigator.share) {
   await navigator.share({title:'Le Bal du pyjama',text,url});
   return;
  }
  const msg = text + '\n' + url;
  await navigator.clipboard.writeText(msg);
  status.textContent = 'Invitation copiée !';
  setTimeout(()=>{status.textContent='';},3000);
 } catch(e) {
  if(e.name !== 'AbortError')window.prompt('Copie ton invitation',text + ' ' + url);
 }
}
on('shareLink',()=>shareBal('Robot ou Œuf ? 27 secondes pour danser et huit défis à jouer ensemble !', $('toast')));
