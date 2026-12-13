for (const revelation of document.querySelectorAll('template[data-revelation]')) {
  if (Date.now() >= Date.parse(revelation.dataset.revelation)) {
    const emplacement = revelation.parentElement;
    emplacement.replaceChildren(revelation.content.cloneNode(true));
    emplacement.hidden = false;
  }
}
