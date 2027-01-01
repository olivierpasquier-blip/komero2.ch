import type { Language } from '../../config/siteConfig';

/** Textes de la démonstration. Commerces, clients et messages sont inventés. */
export type JobId = 'coiffeur' | 'boulanger' | 'restaurateur';
export interface Review {
  name: string;
  count: string;
  when: string;
  stars: number;
  text: string;
  /** Extrait mot pour mot, repris sur le visuel quand l’avis a 5 étoiles. */
  quote?: string;
  /** Deux propositions : « Régénérer » passe de l’une à l’autre. */
  replies: [string, string];
}
export interface Job {
  label: string;
  shop: string;
  note: string;
  total: number;
  handle: string;
  reviews: [Review, Review];
  sms: string;
  ask: string;
  answer: string;
  photo: string;
  photoAlt: string;
  post: string;
  tags: string;
  usual: string;
  morning: string;
  offer: string;
}

export interface DemoUi {
  open: string;
  close: string;
  starsAria: string;
  reviewOn: string;
  reviewsWord: string;
  holidayAsk: string;
  closed: string;
  iClose: string;
  iOpen: string;
  chars: string;
  thanks: string;
  trade: string;
  youAre: string;
  pickReview: string;
  happy: string;
  mixed: string;
  starsWord: string;
  situation: string;
  doneTag: string;
  phoneTitle: string;
  clientTitle: string;
  reviewsTitle: string;
  pending: string;
  replyLabel: string;
  regenerate: string;
  publish: string;
  replyDone: string;
  replyDoneText: string;
  nextReview: string;
  noPost: string;
  showIt: string;
  showItText: string;
  prepare: string;
  postDone: string;
  postDoneText: string;
  messages: string;
  rings: string;
  ringsText: string;
  letRing: string;
  missed: string;
  smsSent: string;
  premium: string;
  seeAnswer: string;
  received: string;
  draft: string;
  sendSms: string;
  answerDone: string;
  answerDoneText: string;
  today: string;
  profile: string;
  holidayNear: string;
  profileDone: string;
  profileDoneText: string;
  posts: string;
  writeCaption: string;
  captionLabel: string;
  promo: string;
  promoLabel: string;
  send: string;
  promoDone: string;
  promoDoneText: string;
  again: string;
  tabs: string;
  ownerReply: string;
  now: string;
  calling: string;
  noAnswer: string;
  hours: string;
  hoursOk: string;
  hoursKo: string;
  lastPost: string;
  noMessage: string;
  disclaimer: string;
  nav: string[];
  days: string[];
  scenes: Record<'avis' | 'appel' | 'ferie' | 'photo' | 'offre', string>;
}

export const DEMO_UI: Record<Language, DemoUi> = {
  fr: {
    open: '«\u00a0',
    close: '\u00a0»',
    starsAria: '{n} étoiles sur 5',
    reviewOn: 'avis Google',
    reviewsWord: 'avis Google',
    holidayAsk: 'Google vous affiche ouvert, {h}. Que faites-vous ce jour-là\u00a0?',
    closed: 'Fermé',
    iClose: 'Je ferme',
    iOpen: 'J’ouvre, {h}',
    chars: '{n} caractères sur 160.',
    thanks: 'Merci {n} pour ces mots. Toute l’équipe les a lus ce matin.',
    nav: ['Accueil', 'Avis', 'Posts', 'Messages', 'SMS', 'Veille'],
    days: ['Mercredi', 'Jeudi de l’Ascension', 'Vendredi', 'Samedi'],
    scenes: { avis: 'Un avis arrive', appel: 'Vous manquez un appel', ferie: 'Un jour férié approche', photo: 'Faites venir vos clients', offre: 'Une offre par SMS' },
    trade: 'Votre métier',
    youAre: 'Vous êtes',
    pickReview: 'Avis à traiter',
    happy: 'Un client ravi',
    mixed: 'Un client mitigé',
    starsWord: 'étoiles',
    situation: 'Situation',
    doneTag: 'Fait',
    phoneTitle: 'Votre téléphone, avec Komero',
    clientTitle: 'Ce que voit votre client',
    reviewsTitle: 'Avis Google',
    pending: 'en attente',
    replyLabel: 'Proposition de réponse, modifiable avant validation',
    regenerate: 'Régénérer',
    publish: 'Valider et publier',
    replyDone: 'Réponse publiée',
    replyDoneText: 'Elle est visible sous l’avis, sur Google.',
    nextReview: 'Avis suivant',
    noPost: 'Pas de post pour cet avis. Komero n’en propose que pour les avis 5 étoiles.',
    showIt: 'Un avis 5 étoiles, ça se montre',
    showItText: 'Komero peut en faire un post pour Instagram et Facebook.',
    prepare: 'Préparer le post',
    postDone: 'Post publié',
    postDoneText: 'Sur Instagram et Facebook.',
    messages: 'Messages clients',
    rings: 'Le téléphone sonne',
    ringsText: 'Vous avez les mains prises, vous ne pouvez pas décrocher.',
    letRing: 'Laisser sonner',
    missed: 'Appel manqué',
    smsSent: 'SMS envoyé automatiquement, avec votre texte',
    premium: 'Formule Premium',
    seeAnswer: 'Voir la réponse du client',
    received: 'Message reçu du client',
    draft: 'Brouillon de réponse, à relire',
    sendSms: 'Valider et envoyer le SMS',
    answerDone: 'Réponse envoyée',
    answerDoneText: 'Vous avez répondu quand vous étiez libre.',
    today: 'À faire en priorité aujourd’hui',
    profile: 'Fiche Google',
    holidayNear: 'L’Ascension approche',
    profileDone: 'Fiche Google à jour',
    profileDoneText: 'Vos horaires habituels reviennent tout seuls le lendemain.',
    posts: 'Posts réseaux',
    writeCaption: 'Écrire la légende',
    captionLabel: 'Légende proposée',
    promo: 'Promo flash SMS',
    promoLabel: 'Votre SMS, à vos clients inscrits',
    send: 'Valider et envoyer',
    promoDone: 'SMS envoyé',
    promoDoneText: 'Seulement à ceux qui ont accepté d’en recevoir.',
    again: 'Recommencer',
    tabs: 'Onglets de l’appli',
    ownerReply: 'Réponse du propriétaire',
    now: 'à l’instant',
    calling: 'Appel en cours…',
    noAnswer: 'Appel sans réponse, il y a quelques secondes',
    hours: 'Horaires',
    hoursOk: 'Votre client sait quand venir. Personne ne trouve porte close.',
    hoursKo: 'Si vous fermez ce jour-là, votre client se déplace pour rien.',
    lastPost: 'Dernière publication il y a trois semaines.',
    noMessage: 'Aucun message.',
    disclaimer: 'Commerces, clients et messages inventés. Photos créées par IA pour la démonstration.',
  },
  de: {
    open: '«',
    close: '»',
    starsAria: '{n} von 5 Sternen',
    reviewOn: 'Google-Bewertung',
    reviewsWord: 'Google-Bewertungen',
    holidayAsk: 'Google zeigt Sie als geöffnet an, {h}. Was machen Sie an diesem Tag?',
    closed: 'Geschlossen',
    iClose: 'Ich schliesse',
    iOpen: 'Ich öffne, {h}',
    chars: '{n} von 160 Zeichen.',
    thanks: 'Danke {n} für diese Worte. Das ganze Team hat sie heute Morgen gelesen.',
    nav: ['Start', 'Sterne', 'Beiträge', 'Chats', 'SMS', 'Umfeld'],
    days: ['Mittwoch', 'Donnerstag, Auffahrt', 'Freitag', 'Samstag'],
    scenes: { avis: 'Eine Bewertung kommt', appel: 'Sie verpassen einen Anruf', ferie: 'Ein Feiertag steht bevor', photo: 'Kunden in den Laden holen', offre: 'Ein Angebot per SMS' },
    trade: 'Ihr Beruf',
    youAre: 'Sie führen',
    pickReview: 'Bewertung auswählen',
    happy: 'Begeistert',
    mixed: 'Gemischt',
    starsWord: 'Sterne',
    situation: 'Situation',
    doneTag: 'Erledigt',
    phoneTitle: 'Ihr Handy, mit Komero',
    clientTitle: 'Was Ihr Kunde sieht',
    reviewsTitle: 'Google-Bewertungen',
    pending: 'offen',
    replyLabel: 'Antwortvorschlag, vor der Freigabe änderbar',
    regenerate: 'Neu schreiben',
    publish: 'Freigeben und veröffentlichen',
    replyDone: 'Antwort veröffentlicht',
    replyDoneText: 'Sie steht unter der Bewertung, auf Google.',
    nextReview: 'Nächste Bewertung',
    noPost: 'Kein Beitrag zu dieser Bewertung. Komero schlägt ihn nur bei 5 Sternen vor.',
    showIt: '5 Sterne darf man zeigen',
    showItText: 'Komero kann daraus einen Beitrag für Instagram und Facebook machen.',
    prepare: 'Beitrag vorbereiten',
    postDone: 'Beitrag veröffentlicht',
    postDoneText: 'Auf Instagram und Facebook.',
    messages: 'Kundennachrichten',
    rings: 'Das Telefon klingelt',
    ringsText: 'Sie haben keine Hand frei und können nicht abnehmen.',
    letRing: 'Klingeln lassen',
    missed: 'Verpasster Anruf',
    smsSent: 'SMS automatisch gesendet, mit Ihrem Text',
    premium: 'Paket Premium',
    seeAnswer: 'Antwort des Kunden ansehen',
    received: 'Nachricht des Kunden',
    draft: 'Antwortentwurf, bitte lesen',
    sendSms: 'Freigeben und SMS senden',
    answerDone: 'Antwort gesendet',
    answerDoneText: 'Sie haben geantwortet, als Sie Zeit hatten.',
    today: 'Heute zuerst',
    profile: 'Google-Profil',
    holidayNear: 'Auffahrt steht bevor',
    profileDone: 'Google-Profil aktuell',
    profileDoneText: 'Am nächsten Tag gelten wieder Ihre üblichen Zeiten.',
    posts: 'Beiträge',
    writeCaption: 'Text schreiben lassen',
    captionLabel: 'Vorgeschlagener Text',
    promo: 'Angebot per SMS',
    promoLabel: 'Ihre SMS an angemeldete Kunden',
    send: 'Freigeben und senden',
    promoDone: 'SMS gesendet',
    promoDoneText: 'Nur an Personen, die zugestimmt haben.',
    again: 'Nochmals',
    tabs: 'Tabs der App',
    ownerReply: 'Antwort des Inhabers',
    now: 'gerade eben',
    calling: 'Anruf läuft…',
    noAnswer: 'Anruf nicht beantwortet, vor wenigen Sekunden',
    hours: 'Öffnungszeiten',
    hoursOk: 'Ihr Kunde weiss, wann er kommen kann. Niemand steht vor verschlossener Tür.',
    hoursKo: 'Wenn Sie schliessen, kommt Ihr Kunde vergebens.',
    lastPost: 'Letzter Beitrag vor drei Wochen.',
    noMessage: 'Keine Nachricht.',
    disclaimer: 'Geschäfte, Kunden und Nachrichten sind erfunden. Fotos mit KI für die Demonstration erstellt.',
  },
  en: {
    open: '“',
    close: '”',
    starsAria: '{n} stars out of 5',
    reviewOn: 'Google review',
    reviewsWord: 'Google reviews',
    holidayAsk: 'Google shows you as open, {h}. What are you doing that day?',
    closed: 'Closed',
    iClose: 'I am closing',
    iOpen: 'I am open, {h}',
    chars: '{n} of 160 characters.',
    thanks: 'Thank you {n} for these words. The whole team read them this morning.',
    nav: ['Home', 'Reviews', 'Posts', 'Messages', 'SMS', 'Nearby'],
    days: ['Wednesday', 'Thursday, Ascension Day', 'Friday', 'Saturday'],
    scenes: { avis: 'A review comes in', appel: 'You miss a call', ferie: 'A public holiday is coming', photo: 'Bring customers in', offre: 'An offer by SMS' },
    trade: 'Your trade',
    youAre: 'You run a',
    pickReview: 'Review to handle',
    happy: 'A delighted customer',
    mixed: 'A mixed review',
    starsWord: 'stars',
    situation: 'Situation',
    doneTag: 'Done',
    phoneTitle: 'Your phone, with Komero',
    clientTitle: 'What your customer sees',
    reviewsTitle: 'Google reviews',
    pending: 'pending',
    replyLabel: 'Suggested reply, editable before approval',
    regenerate: 'Rewrite',
    publish: 'Approve and publish',
    replyDone: 'Reply published',
    replyDoneText: 'It shows under the review, on Google.',
    nextReview: 'Next review',
    noPost: 'No post for this review. Komero only suggests one for 5-star reviews.',
    showIt: 'A 5-star review is worth showing',
    showItText: 'Komero can turn it into a post for Instagram and Facebook.',
    prepare: 'Prepare the post',
    postDone: 'Post published',
    postDoneText: 'On Instagram and Facebook.',
    messages: 'Customer messages',
    rings: 'The phone rings',
    ringsText: 'Your hands are full, you cannot pick up.',
    letRing: 'Let it ring',
    missed: 'Missed call',
    smsSent: 'SMS sent automatically, with your text',
    premium: 'Premium plan',
    seeAnswer: 'See the customer’s reply',
    received: 'Message from the customer',
    draft: 'Draft reply, for you to check',
    sendSms: 'Approve and send the SMS',
    answerDone: 'Reply sent',
    answerDoneText: 'You replied when you were free.',
    today: 'First things today',
    profile: 'Google profile',
    holidayNear: 'Ascension Day is coming up',
    profileDone: 'Google profile up to date',
    profileDoneText: 'Your usual hours come back by themselves the next day.',
    posts: 'Social posts',
    writeCaption: 'Write the caption',
    captionLabel: 'Suggested caption',
    promo: 'SMS offer',
    promoLabel: 'Your SMS, to your subscribed customers',
    send: 'Approve and send',
    promoDone: 'SMS sent',
    promoDoneText: 'Only to people who agreed to receive them.',
    again: 'Start again',
    tabs: 'App tabs',
    ownerReply: 'Reply from the owner',
    now: 'just now',
    calling: 'Calling…',
    noAnswer: 'Unanswered call, a few seconds ago',
    hours: 'Opening hours',
    hoursOk: 'Your customer knows when to come. Nobody finds a closed door.',
    hoursKo: 'If you close that day, your customer comes for nothing.',
    lastPost: 'Last post three weeks ago.',
    noMessage: 'No messages.',
    disclaimer: 'Shops, customers and messages are invented. Photos created with AI for the demonstration.',
  },
};

export const DEMO_JOBS: Record<Language, Record<JobId, Job>> = {
fr: {
  coiffeur: {
    label: 'Coiffeur', shop: 'Atelier Lumière', note: '4,3', total: 86, handle: 'atelier.lumiere',
    reviews: [
      {
        name: 'Camille D.', count: '7 avis', when: 'il y a 2 jours', stars: 3,
        text: 'Venue pour un cuivré, avec trois photos à l’appui. La couleur est exactement ce que je voulais, lumineuse et pas orange, bravo à Inès. Par contre j’avais rendez-vous à 14\u00a0h et je suis passée au bac à 14\u00a0h\u00a035, sans un mot. À 145 francs la prestation, c’est dommage.',
        replies: [
          'Bonjour Camille, merci pour Inès, elle sera ravie que ce cuivré vous plaise. Pour l’attente, vous avez raison\u00a0: trente-cinq minutes sans un mot, ce n’est pas notre façon de recevoir. Nous en avons parlé avec l’équipe. Au plaisir de vous revoir pour l’entretien de la couleur.',
          'Bonjour Camille, heureux que la couleur soit celle de vos photos. Nous aurions dû vous prévenir du retard dès votre arrivée, et nous vous présentons nos excuses. Appelez-nous si vous souhaitez en parler.',
        ],
      },
      {
        name: 'Michel R.', count: '23 avis', when: 'il y a 4 jours', stars: 5,
        text: 'Je me fais couper les cheveux depuis quarante ans et c’est la première fois qu’on me demande comment je me coiffe le matin. Coupe nette, pas de blabla, café offert. J’ai repris rendez-vous dans cinq semaines.',
        quote: 'Coupe nette, pas de blabla, café offert.',
        replies: [
          'Bonjour Michel, quarante ans, il était temps qu’on vous pose la question\u00a0! Merci pour votre confiance. Le café sera prêt dans cinq semaines.',
          'Bonjour Michel, merci pour ce message qui fait plaisir à toute l’équipe. Une coupe réussie, c’est celle qui se coiffe facilement chez soi. À très vite.',
        ],
      },
    ],
    sms: 'Bonjour, ici Atelier Lumière. Nous sommes avec une cliente. Écrivez-nous ici la prestation et le jour qui vous arrangent.',
    ask: 'Bonjour, coupe et brushing pour un mariage samedi, c’est encore possible le matin\u00a0?',
    answer: 'Bonjour, oui, il reste 9\u00a0h\u00a030 samedi avec Inès. Je vous le garde\u00a0? Pensez à venir avec une photo de la tenue.',
    photo: '/assets/komero-demo-coiffeur.webp', photoAlt: 'Carré cuivré vu de dos, dans un salon de coiffure',
    post: 'Du châtain au cuivré en une matinée. Inès a posé quelques mèches plus claires autour du visage pour garder la lumière. Envie de changer pour le printemps\u00a0? Écrivez-nous, on en parle avant de toucher à quoi que ce soit.',
    tags: '#cuivré #coloration #coiffeurlausanne #carré',
    usual: '9\u00a0h - 19\u00a0h', morning: '9\u00a0h - 12\u00a0h',
    offer: 'Atelier Lumière\u00a0: 2 places demain après-midi, soin offert avec la coupe. Réservez en répondant à ce SMS. STOP pour ne plus en recevoir.',
  },
  boulanger: {
    label: 'Boulanger', shop: 'Boulangerie du Parc', note: '4,4', total: 173, handle: 'boulangerieduparc',
    reviews: [
      {
        name: 'Thomas B.', count: '31 avis', when: 'hier', stars: 2,
        text: 'Le pain de campagne est sans doute le meilleur du quartier, on fait le détour pour lui. Mais deux samedis de suite, plus une seule tresse à 11\u00a0h\u00a030, et la dame devant moi est repartie les mains vides elle aussi. Se lever pour rien, ça agace.',
        replies: [
          'Bonjour Thomas, merci de faire le détour pour notre campagne. Deux samedis sans tresse à 11\u00a0h\u00a030, nous comprenons votre agacement. Un appel ou un message la veille, et nous vous en mettons de côté à votre nom. À samedi, nous l’espérons.',
          'Bonjour Thomas, vous avez raison, le samedi part plus vite que nous ne cuisons. Dites-nous simplement la veille ce qu’il vous faut, votre pain vous attendra.',
        ],
      },
      {
        name: 'Fatou N.', count: '4 avis', when: 'il y a 3 jours', stars: 5,
        text: 'Gâteau commandé la veille pour douze personnes, parce que je m’y étais prise n’importe comment. Prêt à 9\u00a0h. Framboise pistache, pas trop sucré, mon fils en a repris trois fois. Merci à la dame aux lunettes rouges, elle m’a sauvé la journée\u00a0!',
        quote: 'Framboise pistache, pas trop sucré, mon fils en a repris trois fois.',
        replies: [
          'Bonjour Fatou, la dame aux lunettes rouges, c’est Sylvie, et elle a souri toute la matinée en vous lisant. Bon anniversaire à votre fils. Trois parts, c’est le plus beau des compliments.',
          'Bonjour Fatou, merci pour ce message, nous l’avons lu à toute l’équipe. Ravis que la fête ait été réussie. À bientôt à la boulangerie.',
        ],
      },
    ],
    sms: 'Bonjour, ici la Boulangerie du Parc. Nous sommes au comptoir. Écrivez-nous ici votre commande et l’heure de passage.',
    ask: 'Bonjour, une tarte aux pommes pour 8 et deux campagnes tranchés, ce soir vers 18\u00a0h\u00a030\u00a0?',
    answer: 'Bonjour, c’est noté pour 18\u00a0h\u00a030\u00a0: une tarte aux pommes pour 8 et deux campagnes tranchés. Quel nom pour la commande\u00a0?',
    photo: '/assets/komero-demo-boulanger.webp', photoAlt: 'Pains de campagne sur une grille, à la sortie du four',
    post: '7\u00a0h\u00a010, le campagne sort du four. Farine du canton, levain de la maison, et vingt heures de repos avant la cuisson. Il se garde quatre jours, si vous arrivez à ne pas le finir ce soir.',
    tags: '#paindecampagne #levain #boulangerielausanne #faitmaison',
    usual: '7\u00a0h - 19\u00a0h', morning: '7\u00a0h - 13\u00a0h',
    offer: 'Boulangerie du Parc\u00a0: samedi, une brioche achetée, la 2e à moitié prix. Réservez en répondant à ce SMS. STOP pour ne plus en recevoir.',
  },
  restaurateur: {
    label: 'Restaurateur', shop: 'Bistrot des Halles', note: '4,5', total: 241, handle: 'bistrotdeshalles',
    reviews: [
      {
        name: 'Élodie M.', count: '12 avis', when: 'il y a 2 jours', stars: 3,
        text: 'Paleron fondant, jus bien réduit, 26 francs le plat à midi, c’est honnête. En revanche, vingt-cinq minutes entre le plat et le café, alors qu’on avait prévenu qu’on reprenait à 14\u00a0h. On a fini par payer au comptoir, sans dessert.',
        replies: [
          'Bonjour Élodie, merci pour le paleron, le chef y passe sa matinée. Vous nous aviez prévenus et nous n’avons pas suivi, c’est bien à nous de nous excuser. La prochaine fois, dites-le-nous à la commande et le café arrivera avec l’addition.',
          'Bonjour Élodie, vous reprenez à 14\u00a0h et vous repartez sans dessert\u00a0: nous ne sommes pas fiers de ce midi-là. Merci de l’avoir écrit, l’équipe en a parlé.',
        ],
      },
      {
        name: 'Jean-Marc P.', count: '58 avis', when: 'il y a 5 jours', stars: 5,
        text: 'Petite salle, carte courte, tout est fait sur place et ça se sent. Le chef est sorti de cuisine pour nous expliquer d’où venaient ses légumes. Demandez la table près de la fenêtre, c’est la meilleure. On revient avec les enfants.',
        quote: 'Petite salle, carte courte, tout est fait sur place et ça se sent.',
        replies: [
          'Bonjour Jean-Marc, vous venez de révéler notre meilleure table, elle va devenir difficile à réserver\u00a0! Merci pour ce message. Nous vous la gardons volontiers pour venir avec les enfants.',
          'Bonjour Jean-Marc, merci, le chef parle de ses maraîchers avec plaisir, vous l’avez vu. À bientôt en famille.',
        ],
      },
    ],
    sms: 'Bonjour, ici le Bistrot des Halles. Nous sommes en plein service. Écrivez-nous ici le jour, l’heure et le nombre de couverts.',
    ask: 'Bonsoir, une table pour 4 vendredi à 20\u00a0h\u00a0? Avec une poussette si possible.',
    answer: 'Bonsoir, c’est possible vendredi à 20\u00a0h pour 4. Nous vous mettons la table du fond, il y a la place pour la poussette. À quel nom\u00a0?',
    photo: '/assets/komero-demo-restaurateur.webp', photoAlt: 'Paleron braisé, carottes et pommes grenaille sur une table de bistrot',
    post: 'Sept heures de cuisson, et il se coupe à la cuillère. Paleron braisé, carottes fanes et grenaille, à l’ardoise ce midi et demain. Il y en a vingt-deux portions, pas une de plus.',
    tags: '#platdujour #bistrotlausanne #faitmaison #paleron',
    usual: '12\u00a0h - 22\u00a0h', morning: '12\u00a0h - 15\u00a0h',
    offer: 'Bistrot des Halles\u00a0: jeudi soir, dessert offert avec le menu. Réservez en répondant à ce SMS. STOP pour ne plus en recevoir.',
  },
},
de: {
  coiffeur: {
    label: 'Coiffeursalon', shop: 'Atelier Lichtblick', note: '4,3', total: 86, handle: 'atelier.lichtblick',
    reviews: [
      {
        name: 'Sandra K.', count: '7 Bewertungen', when: 'vor 2 Tagen', stars: 3,
        text: 'Ich wollte ein Kupfer und hatte drei Fotos dabei. Die Farbe ist genau so geworden, leuchtend und nicht orange, ein Kompliment an Ines. Mein Termin war aber um 14 Uhr, und am Waschbecken war ich erst um 14.35 Uhr, ohne ein Wort. Bei 145 Franken ist das schade.',
        replies: [
          'Guten Tag Sandra, danke für das Kompliment an Ines, sie wird sich über Ihr Kupfer freuen. Beim Warten haben Sie recht: 35 Minuten ohne ein Wort, so möchten wir niemanden empfangen. Wir haben im Team darüber gesprochen. Wir freuen uns, Sie zur Farbauffrischung wiederzusehen.',
          'Guten Tag Sandra, schön, dass die Farbe Ihren Fotos entspricht. Wir hätten Ihnen die Verspätung gleich bei der Ankunft sagen müssen und entschuldigen uns dafür. Rufen Sie uns gern an, wenn Sie darüber sprechen möchten.',
        ],
      },
      {
        name: 'Urs R.', count: '23 Bewertungen', when: 'vor 4 Tagen', stars: 5,
        text: 'Ich lasse mir seit vierzig Jahren die Haare schneiden, und zum ersten Mal hat mich jemand gefragt, wie ich mich am Morgen frisiere. Sauberer Schnitt, kein Geschwätz, Kaffee inklusive. Den nächsten Termin in fünf Wochen habe ich schon.',
        quote: 'Sauberer Schnitt, kein Geschwätz, Kaffee inklusive.',
        replies: [
          'Guten Tag Urs, nach vierzig Jahren war es Zeit für diese Frage! Danke für Ihr Vertrauen. In fünf Wochen steht der Kaffee bereit.',
          'Guten Tag Urs, danke für diese Zeilen, das ganze Team hat sich gefreut. Ein guter Schnitt ist einer, der auch zu Hause sitzt. Bis bald.',
        ],
      },
    ],
    sms: 'Guten Tag, hier ist das Atelier Lichtblick. Wir sind gerade bei einer Kundin. Schreiben Sie uns hier, was Sie wünschen und welcher Tag Ihnen passt.',
    ask: 'Guten Tag, Schneiden und Föhnen für eine Hochzeit am Samstag, geht das am Morgen noch?',
    answer: 'Guten Tag, ja, am Samstag um 9.30 Uhr ist bei Ines noch etwas frei. Soll ich es Ihnen reservieren? Bringen Sie gern ein Foto des Kleides mit.',
    photo: '/assets/komero-demo-coiffeur.webp', photoAlt: 'Kupferfarbener Bob von hinten, in einem Coiffeursalon',
    post: 'Von Kastanienbraun zu Kupfer an einem Morgen. Ines hat rund ums Gesicht ein paar hellere Strähnen gesetzt, damit das Licht bleibt. Lust auf etwas Neues? Schreiben Sie uns, wir reden zuerst darüber.',
    tags: '#kupfer #haarfarbe #coiffeurbern #bob',
    usual: '9 - 19 Uhr', morning: '9 - 12 Uhr',
    offer: 'Atelier Lichtblick: morgen Nachmittag 2 freie Termine, Pflege gratis zum Schnitt. Antworten Sie auf diese SMS. Keine SMS mehr: STOP.',
  },
  boulanger: {
    label: 'Bäckerei', shop: 'Bäckerei am Park', note: '4,4', total: 173, handle: 'baeckereiampark',
    reviews: [
      {
        name: 'Thomas B.', count: '31 Bewertungen', when: 'gestern', stars: 2,
        text: 'Das Sauerteigbrot ist wohl das beste im Quartier, dafür machen wir einen Umweg. Aber zwei Samstage hintereinander war um 11.30 Uhr kein einziger Zopf mehr da, und die Frau vor mir ging auch mit leeren Händen. Umsonst aufstehen, das ärgert.',
        replies: [
          'Guten Tag Thomas, danke, dass Sie für unser Brot einen Umweg machen. Zwei Samstage ohne Zopf um 11.30 Uhr, das verstehen wir. Ein Anruf oder eine Nachricht am Vortag, und wir legen Ihnen einen auf Ihren Namen zurück. Hoffentlich bis Samstag.',
          'Guten Tag Thomas, Sie haben recht, am Samstag geht der Zopf schneller weg, als wir backen. Sagen Sie uns einfach am Vortag, was Sie brauchen, dann wartet er auf Sie.',
        ],
      },
      {
        name: 'Priya N.', count: '4 Bewertungen', when: 'vor 3 Tagen', stars: 5,
        text: 'Torte erst am Vortag für zwölf Personen bestellt, weil ich viel zu spät dran war. Um 9 Uhr war sie fertig. Himbeer-Pistazie, nicht zu süss, mein Sohn hat dreimal genommen. Danke an die Frau mit der roten Brille, sie hat mir den Tag gerettet!',
        quote: 'Himbeer-Pistazie, nicht zu süss, mein Sohn hat dreimal genommen.',
        replies: [
          'Guten Tag Priya, die Frau mit der roten Brille ist Silvia, und sie hat den ganzen Morgen gelächelt. Alles Gute Ihrem Sohn. Drei Stücke, ein schöneres Kompliment gibt es nicht.',
          'Guten Tag Priya, danke für diese Nachricht, wir haben sie dem ganzen Team vorgelesen. Schön, dass das Fest gelungen ist. Bis bald in der Bäckerei.',
        ],
      },
    ],
    sms: 'Guten Tag, hier ist die Bäckerei am Park. Wir bedienen gerade. Schreiben Sie uns hier Ihre Bestellung und wann Sie vorbeikommen.',
    ask: 'Guten Tag, eine Apfelwähe für 8 und zwei geschnittene Sauerteigbrote, heute gegen 18.30 Uhr?',
    answer: 'Guten Tag, das geht für 18.30 Uhr: eine Apfelwähe für 8 und zwei geschnittene Sauerteigbrote. Auf welchen Namen?',
    photo: '/assets/komero-demo-boulanger.webp', photoAlt: 'Sauerteigbrote auf einem Gitter, frisch aus dem Ofen',
    post: '7.10 Uhr, das Sauerteigbrot kommt aus dem Ofen. Mehl aus dem Kanton, eigener Sauerteig und zwanzig Stunden Ruhe vor dem Backen. Es hält vier Tage, falls heute Abend etwas übrig bleibt.',
    tags: '#sauerteig #bäckereibern #hausgemacht #brot',
    usual: '7 - 19 Uhr', morning: '7 - 13 Uhr',
    offer: 'Bäckerei am Park: Am Samstag beim Kauf eines Zopfs den 2. zum halben Preis. Reservation per Antwort auf diese SMS. Keine SMS mehr: STOP.',
  },
  restaurateur: {
    label: 'Restaurant', shop: 'Beiz am Markt', note: '4,5', total: 241, handle: 'beizammarkt',
    reviews: [
      {
        name: 'Nadine M.', count: '12 Bewertungen', when: 'vor 2 Tagen', stars: 3,
        text: 'Schmorbraten butterzart, Sauce schön eingekocht, 26 Franken am Mittag, das ist fair. Aber 25 Minuten zwischen Hauptgang und Kaffee, obwohl wir gesagt hatten, dass wir um 14 Uhr zurück sein müssen. Am Ende haben wir an der Theke bezahlt, ohne Dessert.',
        replies: [
          'Guten Tag Nadine, danke für das Lob, am Schmorbraten steht der Koch den ganzen Morgen. Sie hatten uns Bescheid gesagt, und wir waren zu langsam, dafür entschuldigen wir uns. Sagen Sie es uns nächstes Mal bei der Bestellung, dann kommt der Kaffee mit der Rechnung.',
          'Guten Tag Nadine, Sie mussten um 14 Uhr zurück und gingen ohne Dessert: Auf diesen Mittag sind wir nicht stolz. Danke, dass Sie es geschrieben haben, wir haben im Team darüber gesprochen.',
        ],
      },
      {
        name: 'Beat P.', count: '58 Bewertungen', when: 'vor 5 Tagen', stars: 5,
        text: 'Kleiner Raum, kurze Karte, alles hausgemacht, und das schmeckt man. Der Koch kam aus der Küche und erzählte uns, woher sein Gemüse kommt. Fragen Sie nach dem Tisch am Fenster, das ist der beste. Wir kommen mit den Kindern wieder.',
        quote: 'Kleiner Raum, kurze Karte, alles hausgemacht, und das schmeckt man.',
        replies: [
          'Guten Tag Beat, jetzt haben Sie unseren besten Tisch verraten, der wird schwer zu reservieren! Danke für diese Zeilen. Für den Besuch mit den Kindern halten wir ihn gern frei.',
          'Guten Tag Beat, danke, unser Koch erzählt gern von seinen Gemüsebauern, das haben Sie gemerkt. Bis bald mit der Familie.',
        ],
      },
    ],
    sms: 'Guten Tag, hier ist die Beiz am Markt. Wir sind mitten im Service. Schreiben Sie uns hier Tag, Uhrzeit und Anzahl Personen.',
    ask: 'Guten Abend, ein Tisch für 4 am Freitag um 20 Uhr? Wenn möglich mit Platz für einen Kinderwagen.',
    answer: 'Guten Abend, am Freitag um 20 Uhr geht das für 4. Wir geben Ihnen den Tisch hinten, dort hat der Kinderwagen Platz. Auf welchen Namen?',
    photo: '/assets/komero-demo-restaurateur.webp', photoAlt: 'Schmorbraten mit Karotten und kleinen Kartoffeln auf einem Wirtshaustisch',
    post: 'Sieben Stunden im Ofen, und man braucht nur einen Löffel. Schmorbraten mit Bundkarotten und kleinen Kartoffeln, heute und morgen Mittag auf der Tafel. Zweiundzwanzig Portionen, keine mehr.',
    tags: '#tagesmenü #restaurantbern #hausgemacht #schmorbraten',
    usual: '12 - 22 Uhr', morning: '12 - 15 Uhr',
    offer: 'Beiz am Markt: Am Donnerstagabend Dessert gratis zum Menü. Reservation per Antwort auf diese SMS. Keine SMS mehr: STOP.',
  },
},
en: {
  coiffeur: {
    label: 'Hair salon', shop: 'Atelier Lumière', note: '4.3', total: 86, handle: 'atelier.lumiere',
    reviews: [
      {
        name: 'Camille D.', count: '7 reviews', when: '2 days ago', stars: 3,
        text: 'I came in for a copper tone, with three photos to show. The color is exactly what I wanted, bright and not orange, well done Inès. But my appointment was at 2 p.m. and I got to the basin at 2:35, without a word. At 145 francs, that is a shame.',
        replies: [
          'Hello Camille, thank you on behalf of Inès, she will be delighted that you love the copper. You are right about the wait: thirty-five minutes without a word is not how we like to welcome people. We have talked about it as a team. We hope to see you again for the color refresh.',
          'Hello Camille, we are glad the color matches your photos. We should have told you about the delay as soon as you arrived, and we apologize. Please call us if you would like to talk about it.',
        ],
      },
      {
        name: 'Michel R.', count: '23 reviews', when: '4 days ago', stars: 5,
        text: 'I have been getting haircuts for forty years and this is the first time anyone asked how I do my hair in the morning. Clean cut, no small talk, free coffee. I have already booked again in five weeks.',
        quote: 'Clean cut, no small talk, free coffee.',
        replies: [
          'Hello Michel, after forty years it was high time someone asked! Thank you for your trust. The coffee will be ready in five weeks.',
          'Hello Michel, thank you for this message, it made the whole team smile. A good cut is one that is easy to style at home. See you soon.',
        ],
      },
    ],
    sms: 'Hello, this is Atelier Lumière. We are with a client. Write to us here with what you would like and the day that suits you.',
    ask: 'Hello, a cut and blow-dry for a wedding on Saturday, is the morning still possible?',
    answer: 'Hello, yes, 9:30 on Saturday with Inès is still free. Shall I hold it for you? Do bring a photo of the outfit.',
    photo: '/assets/komero-demo-coiffeur.webp', photoAlt: 'Copper bob seen from behind, in a hair salon',
    post: 'From chestnut to copper in one morning. Inès added a few lighter strands around the face to keep the glow. Fancy a change? Write to us, we talk it through before touching anything.',
    tags: '#copperhair #haircolor #lausannehair #bob',
    usual: '9:00 - 19:00', morning: '9:00 - 12:00',
    offer: 'Atelier Lumière: 2 slots free tomorrow afternoon, free treatment with your cut. Reply to this SMS to book. Reply STOP to opt out.',
  },
  boulanger: {
    label: 'Bakery', shop: 'Boulangerie du Parc', note: '4.4', total: 173, handle: 'boulangerieduparc',
    reviews: [
      {
        name: 'Thomas B.', count: '31 reviews', when: 'yesterday', stars: 2,
        text: 'The sourdough is probably the best in the neighborhood, we go out of our way for it. But two Saturdays in a row there was not a single butter plait left at 11:30, and the lady in front of me left empty-handed too. Getting up for nothing is annoying.',
        replies: [
          'Hello Thomas, thank you for going out of your way for our sourdough. Two Saturdays without a plait at 11:30, we understand. A call or a message the day before, and we will set one aside in your name. See you on Saturday, we hope.',
          'Hello Thomas, you are right, on Saturdays the plaits go faster than we can bake. Just tell us the day before what you need, and it will be waiting for you.',
        ],
      },
      {
        name: 'Priya N.', count: '4 reviews', when: '3 days ago', stars: 5,
        text: 'Cake ordered the day before for twelve people, because I had left it far too late. Ready at 9. Raspberry and pistachio, not too sweet, my son had three helpings. Thank you to the lady with the red glasses, she saved my day!',
        quote: 'Raspberry and pistachio, not too sweet, my son had three helpings.',
        replies: [
          'Hello Priya, the lady with the red glasses is Sylvie, and she smiled all morning after reading this. Happy birthday to your son. Three helpings, there is no better compliment.',
          'Hello Priya, thank you for this message, we read it out to the whole team. We are glad the party went well. See you soon at the bakery.',
        ],
      },
    ],
    sms: 'Hello, this is Boulangerie du Parc. We are serving at the counter. Write to us here with your order and when you will stop by.',
    ask: 'Hello, an apple tart for 8 and two sliced sourdough loaves, this evening around 6:30?',
    answer: 'Hello, that works for 6:30: an apple tart for 8 and two sliced sourdough loaves. What name should I put on the order?',
    photo: '/assets/komero-demo-boulanger.webp', photoAlt: 'Sourdough loaves on a rack, fresh from the oven',
    post: '7:10 a.m., the sourdough comes out of the oven. Flour from the canton, our own starter, and twenty hours of rest before baking. It keeps for four days, if you manage not to finish it tonight.',
    tags: '#sourdough #lausannebakery #homemade #bread',
    usual: '7:00 - 19:00', morning: '7:00 - 13:00',
    offer: 'Boulangerie du Parc: this Saturday, buy one butter plait, get the 2nd half price. Reply to this SMS to reserve. Reply STOP to opt out.',
  },
  restaurateur: {
    label: 'Restaurant', shop: 'Bistrot des Halles', note: '4.5', total: 241, handle: 'bistrotdeshalles',
    reviews: [
      {
        name: 'Élodie M.', count: '12 reviews', when: '2 days ago', stars: 3,
        text: 'Braised beef that melts, a well-reduced sauce, 26 francs for lunch, that is fair. But twenty-five minutes between the main course and the coffee, when we had said we were due back at 2 p.m. We ended up paying at the bar, without dessert.',
        replies: [
          'Hello Élodie, thank you for the kind words about the beef, the chef spends his whole morning on it. You had told us and we did not keep up, so the apology is ours. Next time, tell us when you order and the coffee will come with the bill.',
          'Hello Élodie, you were due back at 2 and you left without dessert: we are not proud of that lunch. Thank you for writing, the team has talked about it.',
        ],
      },
      {
        name: 'Jean-Marc P.', count: '58 reviews', when: '5 days ago', stars: 5,
        text: 'Small room, short menu, everything made on site and you can taste it. The chef came out of the kitchen to tell us where his vegetables come from. Ask for the table by the window, it is the best one. We will be back with the children.',
        quote: 'Small room, short menu, everything made on site and you can taste it.',
        replies: [
          'Hello Jean-Marc, you have just given away our best table, it will be hard to book now! Thank you for this message. We will gladly keep it for you when you come with the children.',
          'Hello Jean-Marc, thank you, the chef loves talking about his growers, as you saw. See you soon with the family.',
        ],
      },
    ],
    sms: 'Hello, this is Bistrot des Halles. We are in the middle of service. Write to us here with the day, time and number of people.',
    ask: 'Good evening, a table for 4 on Friday at 8 p.m.? With room for a pushchair if possible.',
    answer: 'Good evening, Friday at 8 p.m. for 4 is possible. We will give you the table at the back, there is room for the pushchair. What name, please?',
    photo: '/assets/komero-demo-restaurateur.webp', photoAlt: 'Braised beef with carrots and baby potatoes on a bistro table',
    post: 'Seven hours in the oven, and a spoon is all you need. Braised beef, bunch carrots and baby potatoes, on the board for lunch today and tomorrow. There are twenty-two portions, not one more.',
    tags: '#dishoftheday #lausannefood #homemade #bistro',
    usual: '12:00 - 22:00', morning: '12:00 - 15:00',
    offer: 'Bistrot des Halles: Thursday evening, free dessert with the set menu. Reply to this SMS to book. Reply STOP to opt out.',
  },
},
};
