const initiativeEmail = 'mailto:labrech44@iaoupasia.com?subject=Proposer%20une%20initiative%20citoyenne';
const reportEmail = 'mailto:labrech44@iaoupasia.com?subject=Signaler%20un%20contenu%20%C3%A0%20v%C3%A9rifier';
const nistSource = 'https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content';

export function citizenBody() {
  return `
<section class="ed-section">
  <div class="ed-container">
    <p class="ed-kicker">La Voix citoyenne · IA OU PAS IA</p>
    <h1 class="ed-display">Libres de penser.<br>Ensemble pour agir.</h1>
    <p class="ed-lead">Comprendre une actualité. Vérifier une vidéo. Découvrir une cause. Prendre position en connaissance de cause. Nous rendons l’information lisible et donnons de la visibilité aux voix citoyennes.</p>
    <div class="ed-values" aria-label="Nos valeurs">
      <span class="ed-chip">Paix</span><span class="ed-chip">Amour</span><span class="ed-chip">Liberté</span><span class="ed-chip">Égalité</span><span class="ed-chip">Fraternité</span>
    </div>
    <p><a class="ed-button" href="#manifeste">Lire notre manifeste</a> <a class="ed-button ed-button-light" href="#plateformes">Explorer les plateformes</a></p>
    <p class="ed-muted">Première édition · <time datetime="2026-12-22">22 décembre 2026</time></p>
  </div>
</section>

<section class="ed-section" id="manifeste" aria-labelledby="manifeste-title">
  <div class="ed-container ed-manifesto">
    <p class="ed-kicker">Notre manifeste</p>
    <h2 id="manifeste-title">Des voix libres.<br>Des faits solides.</h2>
    <div class="ed-prose">
      <p>Nous croyons à la force des voix qui chantent, questionnent et se mobilisent pour plus de solidarité. Nous voulons un espace où l’on peut débattre avec respect, examiner les preuves et garder la liberté de changer d’avis.</p>
      <p>Notre boussole est humaine : la dignité, l’égalité, la paix et les libertés. Notre indépendance partisane est un engagement : aucun parti ni candidat ne parle au nom d’IA OU PAS IA. Lorsque nous soutenons une cause, nous expliquons pourquoi.</p>
      <p>Nous appliquons la même exigence à toutes les affirmations. Le pluralisme demande d’écouter les désaccords et d’évaluer leur niveau de preuve. Il ne demande pas de donner le même poids à une rumeur et à un fait établi.</p>
      <p><strong>Les faits sont sourcés. Les opinions sont identifiées. Les incertitudes sont visibles.</strong></p>
    </div>
  </div>
</section>

<section class="ed-section" id="charte" aria-labelledby="charte-title">
  <div class="ed-container">
    <div class="ed-section-head"><p class="ed-kicker">Notre charte</p><h2 id="charte-title">Six engagements qui nous obligent.</h2></div>
    <div class="ed-grid">
      <article class="ed-card"><h3>Des sources accessibles</h3><p>Les informations factuelles renvoient à leurs sources. Une date indique quand elles ont été vérifiées.</p></article>
      <article class="ed-card"><h3>Des critères constants</h3><p>Nous examinons les actes, les déclarations et leur contexte. Qualifier un propos d’extrémiste, de haineux ou de manipulé demande une justification explicite.</p></article>
      <article class="ed-card"><h3>Des désaccords honnêtes</h3><p>Nous présentons les arguments pertinents, leurs limites et les preuves disponibles. Nous distinguons désaccord politique, radicalité et incitation à la haine.</p></article>
      <article class="ed-card"><h3>Des soutiens transparents</h3><p>Relais informatif, analyse et soutien éditorial sont signalés. Les liens politiques, commerciaux ou associatifs connus sont indiqués.</p></article>
      <article class="ed-card"><h3>Le respect des personnes</h3><p>Nous refusons les appels à la violence et au harcèlement. Nous limitons les données personnelles diffusées et respectons les droits des créateurs.</p></article>
      <article class="ed-card"><h3>Des corrections visibles</h3><p>Une erreur reconnue est corrigée avec une date et une explication. Une preuve nouvelle peut faire évoluer une conclusion.</p></article>
    </div>
  </div>
</section>

<section class="ed-section" aria-labelledby="agir-title">
  <div class="ed-container">
    <div class="ed-section-head"><p class="ed-kicker">Pétitions · Dons · Mobilisations</p><h2 id="agir-title">Comprendre avant de s’engager.</h2><p class="ed-lead">Chaque initiative présentée doit permettre de savoir qui agit, pour quoi et sur quelles bases.</p></div>
    <div class="ed-table-wrap"><table>
      <caption>Notre grille de lecture des initiatives citoyennes</caption>
      <thead><tr><th scope="col">Question</th><th scope="col">Ce que nous documentons</th></tr></thead>
      <tbody>
        <tr><th scope="row">Qui organise ?</th><td>Nom, statut, responsables publics et liens connus.</td></tr>
        <tr><th scope="row">Pour quoi faire ?</th><td>Demande exacte, destinataire, objectif et éventuelles controverses.</td></tr>
        <tr><th scope="row">Sur quelles bases ?</th><td>Sources des principales affirmations et points restant incertains.</td></tr>
        <tr><th scope="row">Où et quand agir ?</th><td>Page officielle, échéance, statut de l’initiative et date du contrôle.</td></tr>
        <tr><th scope="row">S’il y a un don ?</th><td>Bénéficiaire, usage annoncé des fonds et frais connus.</td></tr>
        <tr><th scope="row">Quelles données ?</th><td>Informations demandées et politique de confidentialité.</td></tr>
        <tr><th scope="row">Quel rôle pour nous ?</th><td>Information, analyse ou soutien éditorial explicite.</td></tr>
      </tbody>
    </table></div>
    <p class="ed-note">Une origine confirmée ne garantit ni toutes les affirmations d’une campagne, ni son résultat. Chacun reste libre de lire, vérifier et décider. Signatures et dons s’effectuent directement auprès des organismes concernés.</p>
  </div>
</section>

<section class="ed-section" id="plateformes" aria-labelledby="plateformes-title">
  <div class="ed-container">
    <div class="ed-section-head"><p class="ed-kicker">Participer à la vie publique</p><h2 id="plateformes-title">Trois portes d’entrée officielles.</h2><p>Des ressources pour découvrir les démarches possibles et leurs conditions.</p></div>
    <div class="ed-grid">
      <article class="ed-card"><span class="ed-pill">Institution</span><h3>Assemblée nationale</h3><p>Consulter les pétitions adressées à l’Assemblée et comprendre leur parcours.</p><a class="ed-button ed-button-light" href="https://petitions.assemblee-nationale.fr/">Consulter la plateforme</a></article>
      <article class="ed-card"><span class="ed-pill">Institution</span><h3>Sénat</h3><p>Parcourir les pétitions adressées au Sénat et leurs modalités de participation.</p><a class="ed-button ed-button-light" href="https://petitions.senat.fr/">Consulter la plateforme</a></article>
      <article class="ed-card"><span class="ed-pill">Institution</span><h3>CESE</h3><p>Découvrir les dispositifs de participation citoyenne et les pétitions du Conseil économique, social et environnemental.</p><a class="ed-button ed-button-light" href="https://participez.lecese.fr/">Découvrir les démarches</a></article>
    </div>
    <p class="ed-muted">Sources : plateformes institutionnelles liées ci-dessus, consultées le <time datetime="2026-12-22">22 décembre 2026</time>. Ces liens ne constituent pas un soutien à l’ensemble des pétitions qu’elles accueillent.</p>
  </div>
</section>

<section class="ed-section" aria-labelledby="voix-artistes-title">
  <div class="ed-container ed-prose">
    <p class="ed-kicker">La musique ouvre la discussion</p><h2 id="voix-artistes-title">Une voix, une histoire, un contexte.</h2>
    <p>Dans <a href="/vibrations/">Vibrations &amp; Vérité</a>, nous explorons les parcours et les messages des artistes. Leurs déclarations et nos interprétations sont distinguées. Toute position attribuée doit être sourcée. Leur présence sur le site ne signifie aucun partenariat ni soutien à nos prises de position.</p>
  </div>
</section>

<section class="ed-section" aria-labelledby="proposer-title">
  <div class="ed-container ed-cta">
    <h2 id="proposer-title">Une initiative à faire connaître ?</h2>
    <p>Envoyez son lien officiel, le nom de l’organisateur et les éléments utiles à sa compréhension. Chaque proposition sera examinée avant un éventuel relais.</p>
    <a class="ed-button" href="${initiativeEmail}">Proposer une initiative par e-mail</a>
    <p class="ed-muted">Ce lien ouvre votre messagerie. Votre proposition est envoyée uniquement lorsque vous validez l’e-mail.</p>
  </div>
</section>`;
}

export function verificationBody() {
  return `
<section class="ed-section">
  <div class="ed-container">
    <p class="ed-kicker">Vérification · IA OU PAS IA</p>
    <h1 class="ed-display">Le doute mérite<br>des preuves.</h1>
    <p class="ed-lead">Une voix familière. Une image spectaculaire. Une citation qui tourne partout. Nous remontons aux sources pour comprendre ce qu’un contenu permet réellement d’affirmer.</p>
    <p><a class="ed-button" href="${reportEmail}">Signaler un contenu par e-mail</a> <a class="ed-button ed-button-light" href="#methode">Découvrir notre méthode</a></p>
    <p class="ed-muted">Le signalement ouvre votre messagerie ; aucun envoi n’est automatique.</p>
  </div>
</section>

<section class="ed-section" aria-label="État de la rubrique">
  <div class="ed-container ed-note">
    <p><strong>Première édition · <time datetime="2026-12-22">22 décembre 2026</time>.</strong> Notre méthode est publique. Aucun verdict de cas individuel n’est publié dans cette rubrique à ce stade. Les futures analyses devront présenter leurs preuves, leur périmètre et leurs limites.</p>
  </div>
</section>

<section class="ed-section" id="methode" aria-labelledby="methode-title">
  <div class="ed-container">
    <div class="ed-section-head"><p class="ed-kicker">Notre méthode</p><h2 id="methode-title">Remonter à la source.<br>Rendre le raisonnement visible.</h2></div>
    <ol class="ed-steps">
      <li><h3>Définir la question</h3><p>Que prétend montrer le contenu ? Nous relevons le lien, la date et l’affirmation précise à examiner.</p></li>
      <li><h3>Retrouver l’origine</h3><p>Nous recherchons la publication initiale, son auteur et, si possible, la séquence complète.</p></li>
      <li><h3>Restituer le contexte</h3><p>Lieu, époque, montage, traduction : nous comparons les éléments disponibles avec des sources indépendantes.</p></li>
      <li><h3>Examiner les indices</h3><p>Les outils techniques peuvent compléter l’enquête. Un score de détecteur IA ne suffit jamais, seul, à rendre notre verdict.</p></li>
      <li><h3>Expliquer et corriger</h3><p>La conclusion précise les preuves, les inconnues et sa date. Une correction doit rester visible.</p></li>
    </ol>
  </div>
</section>

<section class="ed-section" aria-labelledby="conclusions-title">
  <div class="ed-container">
    <div class="ed-section-head"><p class="ed-kicker">Des conclusions lisibles</p><h2 id="conclusions-title">Dire ce que l’on sait.<br>Montrer ce qui manque.</h2></div>
    <div class="ed-grid">
      <article class="ed-card"><span class="ed-pill">Origine établie</span><h3>Authenticité documentée</h3><p>L’origine est établie dans le périmètre examiné. Cela ne rend pas automatiquement vraies toutes les affirmations du contenu.</p></article>
      <article class="ed-card"><span class="ed-pill">Preuves présentées</span><h3>Manipulation démontrée</h3><p>Des éléments probants établissent une modification trompeuse ou une fabrication.</p></article>
      <article class="ed-card"><span class="ed-pill">Contexte rétabli</span><h3>Hors contexte</h3><p>Le contenu existe, mais sa présentation déforme son sens, sa date ou sa situation.</p></article>
      <article class="ed-card"><span class="ed-pill">Incertitude explicite</span><h3>Indéterminé</h3><p>Les éléments disponibles ne permettent pas de conclure. L’incertitude reste affichée.</p></article>
    </div>
  </div>
</section>

<section class="ed-section" aria-labelledby="limites-title">
  <div class="ed-container ed-prose">
    <p class="ed-kicker">Comprendre les limites</p><h2 id="limites-title">Un indice demande du contexte.</h2>
    <p>Le <a href="${nistSource}">rapport du NIST sur la transparence des contenus numériques</a> décrit les approches de détection, leurs limites et les risques des faux positifs. Notre règle éditoriale : croiser les éléments et exposer l’incertitude.</p>
    <p class="ed-muted">Référence méthodologique : NIST AI 100-4 (2024), consultée le <time datetime="2026-12-22">22 décembre 2026</time>.</p>
    <div class="ed-faq">
      <details><summary>Un contenu généré par IA est-il forcément trompeur ?</summary><p>Non. Une création annoncée comme telle peut être parfaitement légitime. Nous examinons aussi la façon dont elle est présentée.</p></details>
      <details><summary>Une vidéo authentique peut-elle induire en erreur ?</summary><p>Oui : une ancienne séquence présentée comme récente ou un extrait privé de son contexte peut déformer les faits.</p></details>
    </div>
  </div>
</section>

<section class="ed-section" id="corrections" aria-labelledby="signaler-title">
  <div class="ed-container ed-cta">
    <h2 id="signaler-title">Vous avez un doute ?</h2>
    <p>Transmettez le lien d’origine et la question à vérifier, sans données personnelles inutiles. Un signalement ne vaut ni validation ni promesse de publication.</p>
    <a class="ed-button" href="${reportEmail}">Signaler un contenu par e-mail</a>
    <p><a href="/voix-citoyenne/">Lire notre charte citoyenne</a> · <a href="/vibrations/">Explorer les artistes</a></p>
  </div>
</section>`;
}
