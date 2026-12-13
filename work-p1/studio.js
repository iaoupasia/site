(function () {
  'use strict';

  // The form is deliberately local: no fetch, analytics, storage, upload or checkout.
  var OFFERS = {
    remix: { label: 'Remix Express', price: 49, priceLabel: '49 € indicatifs', mode: 'Texte à l’écran ; paroles originales inchangées' },
    dialogue: { label: 'Dialogue Signature', price: 99, priceLabel: '99 € indicatifs', mode: 'Nouveau dialogue accompagné ; faisabilité à confirmer' },
    original: { label: 'Création Originale', price: 290, priceLabel: 'À partir de 290 €, sur devis', mode: 'Nouvelle création, périmètre et prix à confirmer' }
  };
  var CHARACTERS = {
    distribution_originale: 'La distribution d’origine, conservée',
    heroine_rouge: 'L’Héroïne en rouge',
    emeraude: 'Émeraude',
    smoking: 'Smoking',
    conseil_studio: 'À choisir avec le Studio'
  };
  var DURATIONS = {
    source16_7: '16,7 s · scène de 13,7 s + carton final de 3 s',
    request15: 'Environ 15 s · à confirmer selon la scène',
    request30: 'Jusqu’à 30 s · à confirmer selon la scène',
    request_long: 'Plus de 30 s · devis adapté'
  };
  var FORMATS = {
    '9:16': 'Vertical · 9:16',
    '1:1': 'Carré · compatibilité à confirmer',
    '16:9': 'Horizontal · compatibilité à confirmer'
  };
  var TONES = { festif: 'Festif', complice: 'Complice', drole: 'Drôle', sobre: 'Sobre', romantique: 'Romantique', glamour: 'Glamour' };
  var VOICES = { a_proposer: 'À proposer par le Studio', chaleureuse: 'Chaleureuse', posee: 'Posée', dynamique: 'Dynamique', complice: 'Complice' };
  var SILHOUETTES = { a_definir: 'À définir ensemble', fine: 'Fine', athletique: 'Athlétique', pulpeuse: 'Pulpeuse', ronde: 'Ronde', description: 'Précisée dans les détails' };
  var NECKLINES = { a_definir: 'À définir selon la tenue', fermee: 'Fermée', ronde: 'Ronde', v_discret: 'V discret', v_ouvert: 'V ouvert élégant' };
  var SCENE_ID = 'salon_final';
  var CONTACT = 'labrech44@iaoupasia.com';
  var TERMS = 'Une livraison finale, sans aller-retour créatif inclus. Les corrections nécessaires pour respecter le brief validé restent prises en charge. Les changements de préférence après validation font l’objet d’un devis complémentaire. Vos droits légaux restent applicables.';
  var LIMITS = { goal: 180, script: 1800, wardrobe: 400, hairstyle: 300, setting: 400, character_notes: 1200, pronunciation: 500, signature: 300, website: 400, priorities: 900, exclusions: 900, references: 1000 };

  function value(input) {
    return typeof input === 'string' ? input.replace(/\r\n?/g, '\n').trim() : '';
  }

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function countWords(text) {
    var cleaned = value(text);
    return cleaned ? cleaned.split(/\s+/).length : 0;
  }

  function durationOptions(offer) {
    if (offer === 'remix') return ['source16_7'];
    if (offer === 'dialogue') return ['request15', 'request30'];
    return ['request15', 'request30', 'request_long'];
  }

  function characterOptions(offer) {
    return offer === 'remix' ? ['distribution_originale'] : ['conseil_studio', 'heroine_rouge', 'emeraude', 'smoking'];
  }

  function validateBrief(raw) {
    var errors = [];
    var offer = value(raw.offer);
    if (!has(OFFERS, offer)) errors.push({ field: 'offer', message: 'Choisissez une offre proposée.' });
    if (!value(raw.goal)) errors.push({ field: 'goal', message: 'Précisez à quoi servira la vidéo.' });
    if (!value(raw.script)) errors.push({ field: 'script', message: offer === 'remix' ? 'Ajoutez le texte exact à afficher.' : 'Ajoutez le texte exact à prononcer.' });
    if (has(OFFERS, offer) && durationOptions(offer).indexOf(value(raw.duration)) < 0) {
      errors.push({ field: 'duration', message: 'Choisissez une durée compatible avec cette offre.' });
    }
    if (!has(FORMATS, value(raw.format))) errors.push({ field: 'format', message: 'Choisissez un format proposé.' });
    if (!has(TONES, value(raw.tone))) errors.push({ field: 'tone', message: 'Choisissez un ton proposé.' });
    if (offer === 'remix' || offer === 'dialogue') {
      if (value(raw.scene_id) !== SCENE_ID) errors.push({ field: 'scene_id', message: 'Choisissez la scène de référence proposée.' });
      if (characterOptions(offer).indexOf(value(raw.character_id)) < 0) errors.push({ field: 'character_id', message: 'Choisissez un personnage compatible avec cette offre.' });
    }
    if (offer !== 'remix' && !has(VOICES, value(raw.voice_style))) errors.push({ field: 'voice_style', message: 'Choisissez une préférence de voix.' });
    if (offer === 'original') {
      if (raw.adult_characters !== true && raw.adult_characters !== 'on') errors.push({ field: 'adult_characters', message: 'Confirmez que les personnages humains demandés sont adultes.' });
      if (!has(SILHOUETTES, value(raw.silhouette))) errors.push({ field: 'silhouette', message: 'Choisissez une silhouette ou « À définir ensemble ».' });
      if (!has(NECKLINES, value(raw.neckline))) errors.push({ field: 'neckline', message: 'Choisissez une encolure ou « À définir selon la tenue ».' });
    }
    var website = value(raw.website);
    if (website) {
      try {
        var parsed = new URL(website);
        if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || !parsed.hostname || parsed.username || parsed.password) throw new Error('Invalid URL');
      } catch (error) {
        errors.push({ field: 'website', message: 'Indiquez une adresse web commençant par https:// ou http://, sans identifiant ni mot de passe.' });
      }
    }
    Object.keys(LIMITS).forEach(function (key) {
      if (value(raw[key]).length > LIMITS[key]) errors.push({ field: key, message: 'Raccourcissez ce champ à ' + LIMITS[key] + ' caractères maximum.' });
    });
    return errors;
  }

  function buildBrief(raw, createdAt) {
    var errors = validateBrief(raw);
    if (errors.length) {
      var exception = new Error('Le brief contient des champs à corriger.');
      exception.validationErrors = errors;
      throw exception;
    }
    var offer = value(raw.offer);
    var config = OFFERS[offer];
    var brief = {
      schema: 'iaoupasia.studio.brief.v1',
      created_at: createdAt || new Date().toISOString(),
      status: 'demande_a_etudier',
      project_goal: value(raw.goal),
      offer: { id: offer, label: config.label, indicative_price_eur: config.price, price_label: config.priceLabel, scope: config.mode },
      source_scene: offer === 'original' ? null : {
        id: SCENE_ID,
        label: 'Le grand salon',
        original_shot_seconds: 13.666667,
        end_card_seconds: 3,
        demo_total_seconds: 16.666667,
        demo_includes_end_card: true,
        use: offer === 'remix' ? 'Réemploi du plan original et de ses paroles ; carton adapté' : 'Référence pour une demande accompagnée ; compatibilité à confirmer',
        character_id: value(raw.character_id),
        character_label: CHARACTERS[value(raw.character_id)],
        original_images_unchanged: offer === 'remix',
        original_spoken_words_unchanged: offer === 'remix'
      },
      message: {
        kind: offer === 'remix' ? 'texte_a_afficher' : 'texte_a_prononcer',
        exact_text: value(raw.script),
        word_count: countWords(raw.script),
        tone_id: value(raw.tone),
        tone_label: TONES[value(raw.tone)],
        voice_preference: offer === 'remix' ? 'Voix et paroles originales conservées' : VOICES[value(raw.voice_style)],
        pronunciation_notes: offer === 'remix' ? null : value(raw.pronunciation)
      },
      appearance: null,
      delivery: {
        requested_duration: value(raw.duration),
        duration_label: DURATIONS[value(raw.duration)],
        requested_format: value(raw.format),
        format_label: FORMATS[value(raw.format)],
        signature: value(raw.signature),
        website_to_display: value(raw.website)
      },
      priorities: value(raw.priorities),
      exclusions: value(raw.exclusions),
      references_to_supply: value(raw.references),
      conditions: {
        price_deadline_and_feasibility_to_confirm: true,
        client_approval_required_before_production: true,
        payment_made: false,
        production_authorized: false,
        creative_delivery_terms: TERMS,
        reference_permissions_to_confirm_if_needed: true,
        content_scope: 'Personnages humains adultes ; scènes non explicites, conformes à la charte du site.'
      }
    };
    if (offer === 'original') {
      brief.appearance = {
        adult_human_characters: true,
        silhouette: SILHOUETTES[value(raw.silhouette)],
        neckline: NECKLINES[value(raw.neckline)],
        wardrobe: value(raw.wardrobe),
        hairstyle: value(raw.hairstyle),
        setting: value(raw.setting),
        character_notes: value(raw.character_notes)
      };
    }
    return brief;
  }

  function summarySections(brief) {
    var result = [{
      title: 'Votre demande',
      rows: [
        ['Objectif', brief.project_goal], ['Offre', brief.offer.label],
        ['Repère de prix', brief.offer.price_label + ' · à confirmer avant commande'],
        ['Périmètre', brief.offer.scope]
      ]
    }];
    if (brief.source_scene) {
      result.push({ title: 'La scène et les personnages', rows: [
        ['Scène de référence', brief.source_scene.label],
        ['Personnage / distribution', brief.source_scene.character_label],
        ['Utilisation', brief.source_scene.use],
        ['Apparence', 'Personnages, tenues et décor de référence conservés']
      ] });
    }
    if (brief.appearance) {
      var appearance = brief.appearance;
      result.push({ title: 'Le personnage à créer', rows: [
        ['Personnages humains', 'Adultes'], ['Silhouette', appearance.silhouette], ['Encolure', appearance.neckline],
        ['Tenue', appearance.wardrobe || 'À définir ensemble'], ['Coiffure et allure', appearance.hairstyle || 'À définir ensemble'],
        ['Décor', appearance.setting || 'À définir ensemble'], ['Détails et gestes', appearance.character_notes || 'À définir ensemble']
      ] });
    }
    result.push({ title: brief.message.kind === 'texte_a_afficher' ? 'Le texte exact à afficher' : 'Le texte exact à prononcer', script: brief.message.exact_text, rows: [] });
    var intentionRows = [['Ton', brief.message.tone_label], ['Voix', brief.message.voice_preference]];
    if (brief.message.pronunciation_notes) intentionRows.push(['Prononciations', brief.message.pronunciation_notes]);
    result.push({ title: 'L’intention et la livraison', rows: intentionRows.concat([
      ['Durée souhaitée', brief.delivery.duration_label], ['Format souhaité', brief.delivery.format_label],
      ['Signature / appel à l’action', brief.delivery.signature || 'Non précisé'], ['Adresse web affichée', brief.delivery.website_to_display || 'Non précisée']
    ]) });
    result.push({ title: 'Les points à garder en tête', rows: [
      ['Priorités', brief.priorities || 'Non précisées'], ['À éviter', brief.exclusions || 'Non précisé'], ['Références à fournir', brief.references_to_supply || 'Aucune référence indiquée']
    ] });
    return result;
  }

  function briefToText(brief) {
    var lines = ['IA ou PAS IA ? — LE STUDIO', 'BRIEF À ÉTUDIER', 'Créé le : ' + brief.created_at, ''];
    summarySections(brief).forEach(function (section) {
      lines.push(section.title.toUpperCase());
      if (section.script) lines.push(section.script);
      section.rows.forEach(function (row) { lines.push(row[0] + ' : ' + row[1]); });
      lines.push('');
    });
    lines.push('AVANT COMMANDE');
    lines.push('Faisabilité, prix total, délai et conditions à confirmer avec le Studio.');
    lines.push('Ce brief ne constitue ni un devis accepté, ni une commande, ni une autorisation de production payante.');
    lines.push(TERMS);
    lines.push('Les autorisations nécessaires pour les personnes, voix et médias de référence seront à confirmer avant production.');
    lines.push(brief.conditions.content_scope);
    lines.push('');
    lines.push('Contact : ' + CONTACT);
    return lines.join('\n');
  }

  var api = { validateBrief: validateBrief, buildBrief: buildBrief, briefToText: briefToText, summarySections: summarySections, countWords: countWords, durationOptions: durationOptions };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  var form = document.getElementById('studio-form');
  if (!form) return;
  var offerSelect = document.getElementById('studio-offer');
  var review = document.getElementById('studio-review');
  var step = document.getElementById('studio-step');
  var currentBrief = null;
  var errorsBox = document.getElementById('studio-errors');
  var scriptField = document.getElementById('studio-script');
  var characterSelect = document.getElementById('studio-character');
  var durationSelect = document.getElementById('studio-duration');

  function field(name) { return form.elements.namedItem(name); }

  function collect() {
    var data = {};
    new FormData(form).forEach(function (item, key) { data[key] = item; });
    data.adult_characters = document.getElementById('studio-adults').checked;
    return data;
  }

  function setOptions(select, keys, labels, preferred) {
    select.replaceChildren();
    keys.forEach(function (key) {
      var option = document.createElement('option');
      option.value = key;
      option.textContent = labels[key];
      select.appendChild(option);
    });
    if (preferred && keys.indexOf(preferred) >= 0) select.value = preferred;
  }

  function clearErrors() {
    errorsBox.hidden = true;
    errorsBox.replaceChildren();
    form.querySelectorAll('[aria-invalid]').forEach(function (element) { element.removeAttribute('aria-invalid'); });
  }

  function showErrors(errors) {
    clearErrors();
    var title = document.createElement('strong');
    title.textContent = 'Quelques précisions avant de relire votre brief.';
    var list = document.createElement('ul');
    errors.forEach(function (error) {
      var element = field(error.field);
      if (!element) return;
      element.setAttribute('aria-invalid', 'true');
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = '#' + element.id;
      link.textContent = error.message;
      link.addEventListener('click', function (event) { event.preventDefault(); element.focus(); });
      item.appendChild(link);
      list.appendChild(item);
    });
    errorsBox.append(title, list);
    errorsBox.hidden = false;
    errorsBox.focus();
  }

  function updateWordCount() {
    var count = countWords(scriptField.value);
    var label = count + (count > 1 ? ' mots' : ' mot');
    if (offerSelect.value !== 'remix' && count) label += ' · ≈ ' + Math.ceil(count / 2.2) + ' s de parole';
    document.getElementById('studio-word-count').textContent = label;
  }

  function setOffer() {
    var offer = offerSelect.value;
    if (!has(OFFERS, offer)) return;
    var isRemix = offer === 'remix';
    var isOriginal = offer === 'original';
    clearErrors();
    var reuse = document.getElementById('studio-reuse-fields');
    reuse.hidden = isOriginal;
    reuse.querySelectorAll('select').forEach(function (select) { select.disabled = isOriginal; });
    var appearance = document.getElementById('studio-appearance-fields');
    appearance.hidden = !isOriginal;
    appearance.disabled = !isOriginal;
    document.getElementById('studio-character-help').hidden = offer !== 'dialogue';
    document.getElementById('studio-voice-field').hidden = isRemix;
    document.getElementById('studio-voice').disabled = isRemix;
    document.getElementById('studio-pronunciation-field').hidden = isRemix;
    document.getElementById('studio-pronunciation').disabled = isRemix;
    document.getElementById('studio-script-label').textContent = isRemix ? 'Texte exact à afficher' : 'Texte exact à prononcer';
    scriptField.placeholder = isRemix ? 'Écrivez le message tel qu’il doit apparaître à l’écran.' : 'Écrivez les phrases telles qu’elles doivent être prononcées.';
    document.getElementById('studio-script-help').textContent = isRemix ? 'Ce texte ne sera pas prononcé par les personnages. Le Studio vérifiera sa lisibilité dans le temps disponible.' : 'L’estimation de parole est indicative. Nous confirmons la durée et les prononciations avant production ; votre texte n’est pas modifié automatiquement.';
    var modeNotes = {
      remix: 'Votre texte sera affiché à l’écran. Les images, les personnages et les paroles du modèle restent inchangés.',
      dialogue: 'Vous demandez de nouvelles paroles. Le Studio étudie la scène, le personnage et la voix compatibles avant de confirmer l’offre. L’apparence reste celle de la référence.',
      original: 'Vous décrivez un nouvel univers. Le prix de départ couvre jusqu’à 30 s, un personnage principal et deux plans simples ; la demande est confirmée sur devis.'
    };
    document.getElementById('studio-mode-note').textContent = modeNotes[offer];
    setOptions(characterSelect, characterOptions(offer), CHARACTERS, characterSelect.value);
    setOptions(durationSelect, durationOptions(offer), DURATIONS, durationSelect.value);
    updateWordCount();
  }

  function renderSummary(brief) {
    var summary = document.getElementById('studio-summary');
    summary.replaceChildren();
    summarySections(brief).forEach(function (section) {
      var wrapper = document.createElement('section');
      wrapper.className = 'studio-summary-section';
      var heading = document.createElement('h4');
      heading.textContent = section.title;
      wrapper.appendChild(heading);
      if (section.script) {
        var script = document.createElement('p');
        script.className = 'studio-summary-script';
        script.textContent = section.script;
        wrapper.appendChild(script);
      }
      if (section.rows.length) {
        var dl = document.createElement('dl');
        section.rows.forEach(function (row) {
          var pair = document.createElement('div');
          var dt = document.createElement('dt');
          var dd = document.createElement('dd');
          dt.textContent = row[0];
          dd.textContent = row[1];
          pair.append(dt, dd);
          dl.appendChild(pair);
        });
        wrapper.appendChild(dl);
      }
      summary.appendChild(wrapper);
    });
    var subject = 'Mon brief vidéo — ' + brief.offer.label;
    var body = 'Bonjour,\n\nJe souhaite vous présenter mon projet ' + brief.offer.label + '.\nJe joins le brief que j’ai téléchargé depuis votre page Studio.\n\nMerci de me confirmer la faisabilité, le prix total, le délai et les conditions avant commande.\n\nÀ bientôt';
    document.getElementById('studio-mail').href = 'mailto:' + CONTACT + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function returnToForm(focusOffer) {
    review.hidden = true;
    form.hidden = false;
    step.textContent = 'Étape 1 sur 2 · Préparer';
    currentBrief = null;
    document.getElementById('studio-download-status').textContent = '';
    if (focusOffer) offerSelect.focus();
  }

  function download(kind) {
    if (!currentBrief) return;
    var json = kind === 'json';
    var content = json ? JSON.stringify(currentBrief, null, 2) : '\ufeff' + briefToText(currentBrief);
    var type = json ? 'application/json;charset=utf-8' : 'text/plain;charset=utf-8';
    var date = currentBrief.created_at.slice(0, 10);
    var filename = 'iaoupasia-brief-' + currentBrief.offer.id + '-' + date + (json ? '.json' : '.txt');
    try {
      var url = URL.createObjectURL(new Blob([content], { type: type }));
      var link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      document.getElementById('studio-download-status').textContent = 'Le téléchargement de « ' + filename + ' » a été lancé. Aucun envoi au Studio n’a été effectué.';
    } catch (error) {
      document.getElementById('studio-download-status').textContent = 'Le téléchargement n’a pas pu être lancé. Vous pouvez sélectionner et copier votre récapitulatif, puis l’envoyer au Studio.';
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var raw = collect();
    var errors = validateBrief(raw);
    if (errors.length) { showErrors(errors); return; }
    clearErrors();
    currentBrief = buildBrief(raw);
    renderSummary(currentBrief);
    form.hidden = true;
    review.hidden = false;
    step.textContent = 'Étape 2 sur 2 · Relire et télécharger';
    document.getElementById('studio-review-title').focus();
  });
  offerSelect.addEventListener('change', setOffer);
  scriptField.addEventListener('input', updateWordCount);
  document.getElementById('studio-edit').addEventListener('click', function () { returnToForm(true); });
  document.getElementById('studio-download-text').addEventListener('click', function () { download('text'); });
  document.getElementById('studio-download-json').addEventListener('click', function () { download('json'); });
  document.querySelectorAll('[data-select-offer]').forEach(function (link) {
    link.addEventListener('click', function () {
      var offer = link.getAttribute('data-select-offer');
      if (!has(OFFERS, offer)) return;
      returnToForm(false);
      offerSelect.value = offer;
      setOffer();
    });
  });
  setOffer();
  form.hidden = false;
}());
