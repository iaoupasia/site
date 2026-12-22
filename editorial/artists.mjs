// Première édition, fondée sur les sources consultées le 22 décembre 2026.
// Aucun compteur, partenariat ou verdict d'authenticité n'est déduit de ces fiches.
export const reviewed = '2026-12-22';
export const artists = [
  {
    slug: 'dub-inc', name: 'Dub Inc', type: 'MusicGroup', tag: 'Reggae · Dancehall · Métissage',
    line: 'Deux voix. Une énergie collective.',
    short: 'Bouchkour, Komlan et une aventure indépendante qui fait se rencontrer les langues et les cultures.',
    official: 'https://www.dub-inc.com/fr/', officialLabel: 'Le site du groupe',
    paragraphs: [
      {text: 'Ancré à Saint-Étienne, Dub Inc fait se rencontrer reggae, dancehall et influences kabyles. Bouchkour et Komlan portent des chansons en français, en anglais et en kabyle. Le groupe revendique son indépendance depuis 1998 : la scène et le métissage occupent une place centrale dans sa présentation officielle.', sources: [0,1]},
      {text: 'Atlas, sorti le 28 novembre 2025, est son neuvième album studio. Ses douze titres accueillent Kabaka Pyramid sur Break the silence et Marcus Gad sur Mémoires. Le disque a été enregistré au Greenlab, à Saint-Étienne.', sources: [2]},
      {text: 'L’album mêle notamment reggae, cumbia et sonorités orientales. Son communiqué crédite Fabien Cornut (642) et Judith Chomel pour la pochette : une occasion de s’intéresser aux personnes et aux métiers derrière chaque création.', sources: [2]}
    ],
    take: 'Ce qui nous touche : l’énergie collective, les rencontres entre cultures et la place de l’humain. C’est notre regard de passionnés. Les prises de position du groupe restent celles qu’il exprime lui-même.',
    note: 'Le repère « indépendant depuis 1998 » suit la biographie du groupe. Il ne faut pas le confondre avec une date de première rencontre entre les musiciens.',
    albums: [[2003,'Diversité'],[2005,'Dans le décor'],[2008,'Afrikya'],[2010,'Hors contrôle'],[2013,'Paradise'],[2016,'So What'],[2019,'Millions'],[2022,'Futur'],[2025,'Atlas']],
    albumSource: 1,
    people: ['Hakim « Bouchkour » Meridja · chant, percussions','Aurélien « Komlan » Zohou · chant, percussions','Jérémie Gregeois · guitare','Grégory « Zigo » Mavridorakis · batterie','Frédéric Peyron · claviers, accordéon','Idir Derdiche · claviers','Moritz Von Korff · basse','Benjamin Jouve · ingénieur son'],
    sources: [
      {label:'Biographie officielle de Dub Inc', url:'https://www.dub-inc.com/fr/bio', scope:'Indépendance depuis 1998, voix, langues et influences.'},
      {label:'Dossier de presse du groupe', url:'https://www.dub-inc.com/fr/presse', scope:'Membres et chronologie des neuf albums studio.'},
      {label:'Atlas : communiqué et crédits officiels', url:'https://www.dub-inc.com/fr/presse/atlas', scope:'Sortie le 28 novembre 2025, enregistrement, invités et création graphique.'}
    ]
  },
  {
    slug:'danakil', name:'Danakil', type:'MusicGroup', tag:'Reggae · Collectif · Indépendance',
    line:'Des chansons qui traversent les générations.',
    short:'Un collectif, des textes engagés et une histoire construite autour des concerts.',
    official:'https://bacomusic.fr/artistes/danakil/', officialLabel:'Danakil chez Baco Music',
    paragraphs:[
      {text:'Né au début des années 2000, Danakil a construit son parcours autour des concerts et de l’indépendance. Balik est le chanteur historique du collectif. Le groupe s’est doté de son propre label, Baco Records, en 2011.',sources:[0]},
      {text:'Demain peut-être est sorti le 27 septembre 2024. Le 11 avril 2025, Demain peut-être Reload en propose une relecture avec des invités, dont Clinton Fearon, Queen Omega, Flavia Coelho et Yaniss Odua.',sources:[0]}
    ],
    take:'Ce que nous voulons transmettre : la force d’un collectif et le lien qui se crée entre une chanson et son public. Pour parler d’un engagement précis, nous repartons des mots et des publications du groupe.',
    note:'Les dates de concerts restent à vérifier auprès de l’organisateur. Une annonce de tournée ne constitue pas un compte rendu du concert.',
    albums:[[2024,'Demain peut-être'],[2025,'Demain peut-être Reload']], albumSource:0, albumHeading:'Deux repères pour entrer dans leur univers',
    sources:[{label:'Danakil : biographie et discographie, Baco Music',url:'https://bacomusic.fr/artistes/danakil/',scope:'Histoire du collectif, label, chanteur et dates des deux albums présentés.'}]
  },
  {
    slug:'manu-chao',name:'Manu Chao',type:'Person',tag:'Chanson · Reggae · Rencontres',
    line:'Des langues qui se croisent. Des chansons qui voyagent.',
    short:'Un univers musical ouvert sur les rencontres, à retrouver dans ses publications originales.',
    official:'https://manuchao.net/',officialLabel:'Le site de Manu Chao',
    paragraphs:[
      {text:'Manu Chao fait se croiser les langues et les influences musicales. Son label, Because Music, présente le partage et la fraternité comme des fils conducteurs de son parcours et de l’album Viva Tu.',sources:[0]},
      {text:'Le site de l’artiste annonce Viva Tu dans une publication datée du 20 septembre 2024. Cette page d’origine est un repère concret pour retrouver le projet et éviter de confondre une reprise, une réédition ou un montage avec une nouvelle annonce.',sources:[1]}
    ],
    take:'Notre point d’entrée : la circulation des chansons, les rencontres et la liberté. Une phrase virale mérite toujours d’être reliée à sa source avant d’être attribuée à l’artiste.',
    note:'Les nouveautés sont à consulter sur ses canaux officiels. Cette fiche datée n’est pas un flux d’actualité en temps réel.',
    sources:[{label:'Manu Chao chez Because Music',url:'https://www.because.tv/artists/manu-chao/',scope:'Présentation de l’artiste et de Viva Tu par son label.'},{label:'Viva Tu : publication de Manu Chao',url:'https://manuchao.net/news/viva-tu-album',scope:'Annonce originale datée du 20 septembre 2024.'}]
  },
  {
    slug:'bob-marley',name:'Bob Marley',type:'Person',tag:'Reggae · Histoire · Transmission',
    line:'Une œuvre vivante. Une histoire à transmettre.',
    short:'Retrouver les archives, replacer les paroles dans leur contexte et faire vivre la mémoire du reggae.',
    official:'https://www.bobmarley.com/',officialLabel:'Le site consacré à Bob Marley',
    paragraphs:[
      {text:'Né en Jamaïque le 6 février 1945 et mort le 11 mai 1981, Bob Marley a donné une portée internationale au reggae avec les Wailers. La biographie de son site officiel retrace un parcours musical lié aux réalités sociales jamaïcaines et à la volonté de changement.',sources:[0]},
      {text:'Notre démarche commence par les enregistrements et les archives identifiables. La date d’un morceau, celle d’une réédition et celle d’un extrait remis en circulation sont des informations différentes. Les distinguer permet de transmettre cette histoire avec précision.',sources:[]}
    ],
    take:'Notre envie : faire découvrir les chansons et leur histoire, sans transformer les images de l’artiste en supports de citations sans origine. L’émotion a toute sa place ; l’attribution demande une preuve.',
    note:'Une voix ressemblante ou un portrait accompagné d’une phrase ne suffit pas à établir l’origine d’une citation. Aucun cas particulier n’est déclaré faux sur cette fiche.',
    sources:[{label:'Bob Marley : History / Life & Legacy',url:'https://www.bobmarley.com/history/',scope:'Dates biographiques, parcours avec les Wailers et contexte musical.'}]
  },
  {
    slug:'raggasonic',name:'Raggasonic',type:'MusicGroup',tag:'Ragga · Reggae · Hip-hop',
    line:'Deux voix. Une empreinte dans le ragga français.',
    short:'Big Red et Daddy Mory : remonter aux sources pour raconter les titres et les archives.',
    official:'https://maximumsound.co.uk/digital-store/',officialLabel:'Le catalogue de Maximum Sound',
    paragraphs:[
      {text:'Raggasonic réunit Big Red et Daddy Mory. La Bibliothèque nationale de France situe la naissance du duo en 1990 et le décrit au croisement du hip-hop et du reggae.',sources:[0]},
      {text:'Le catalogue de Maximum Sound référence Raggasonic, Raggasonic 2 et Raggasonic 3 parmi les albums français comprenant des titres produits par Frenchie. Ces références permettent de retrouver les enregistrements sans confondre les éditions.',sources:[1]}
    ],
    take:'Ce qui nous intéresse : la voix, le rythme et ce que les chansons racontent de leur époque. Nous distinguons le texte d’origine, son contexte et le regard que nous portons dessus aujourd’hui.',
    note:'Cette première fiche présente des repères documentés. Les dates de chaque édition et les crédits détaillés doivent être vérifiés titre par titre.',
    sources:[{label:'Raggasonic : notice d’autorité de la BnF',url:'https://catalogue.bnf.fr/ark:/12148/cb13982773d',scope:'Identité du duo, membres et repère de 1990.'},{label:'Maximum Sound : catalogue du producteur',url:'https://maximumsound.co.uk/digital-store/',scope:'Les trois albums référencés parmi les productions de Frenchie.'}]
  }
];
