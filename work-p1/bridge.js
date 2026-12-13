(()=>{'use strict';const soon='Média original en cours de transfert';const fallback=(el,msg)=>{if(!el||!el.parentElement)return;const box=document.createElement('div');box.className='media-indisponible';box.setAttribute('role','status');box.textContent=msg;el.replaceWith(box)};document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('img[src]').forEach(img=>{img.addEventListener('error',()=>fallback(img,img.alt?img.alt+' — '+soon:soon),{once:true});if(img.complete&&!img.naturalWidth)fallback(img,img.alt?img.alt+' — '+soon:soon)});document.querySelectorAll('video[src],audio[src]').forEach(v=>{v.addEventListener('error',()=>{if(v.querySelector('source'))return;fallback(v,soon)},{once:true})});document.querySelectorAll('.nf-event').forEach(el=>{if(Date.now()>Date.parse('2026-12-09T23:59:59+01:00'))el.innerHTML='<b>La magie de Noël à ThoFou</b> <span>Découvrez notre vitrine et les Sept Étincelles</span>'});document.querySelectorAll('template[data-revelation]').forEach(t=>{if(Date.now()>=Date.parse(t.dataset.revelation)){const parent=t.parentElement;parent.replaceChildren(t.content.cloneNode(true));parent.hidden=false}});});async function updateEpisodes(){const cards=[5,6];let data={};try{const r=await fetch('/media/calendrier.json',{cache:'no-store'});if(r.ok)data=await r.json()}catch{}for(const n of cards){const card=document.querySelector('[data-episode-video="/media/etincelles-episode-'+n+'.mp4"]');if(!card)continue;const url=data?.videos?.[n],status=card.querySelector('.nf-status'),slot=card.querySelector('.nf-slot');if(!url||!slot||!status)continue;const v=document.createElement('video');v.controls=true;v.preload='metadata';v.playsInline=true;v.src=url;v.setAttribute('aria-label','Les Sept Étincelles, épisode '+n);slot.replaceChildren(v);status.textContent='✦ Avant-première disponible sur IAouPASIA.com'}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',updateEpisodes);else updateEpisodes();})();
document.addEventListener('DOMContentLoaded', () => {
  for (const logo of document.querySelectorAll('header.entete a.logo-petit, header.nav a.brand')) {
    logo.setAttribute('href', '/');
    logo.setAttribute('aria-label', 'IA ou PAS IA ? — Accueil');
  }

  const labNav = document.querySelector('header.nav nav[aria-label="Navigation principale"]');
  const studioNav = document.querySelector('header.studio-header nav.studio-nav');
  for (const nav of [labNav, studioNav]) {
    if (!nav || nav.querySelector('a[href="/boutique.html"]')) continue;
    const shopLink = document.createElement('a');
    shopLink.href = '/boutique.html';
    shopLink.textContent = 'Boutique';
    // Le Lab masque les liens ordinaires de son menu sur mobile.
    if (nav === labNav) shopLink.classList.add('mini-btn');
    nav.prepend(shopLink);
  }
});
