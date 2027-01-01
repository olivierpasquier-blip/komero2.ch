import { HomeView, type HomeCopy, type HomeFaqView, type HomePlanView } from '../components/home/HomeView';
import { RadarInlineForm } from '../components/RadarInlineForm';
import { RADAR_HOME } from '../data/radarCopy';
import { SITE_CONFIG, type Language } from '../config/siteConfig';
import { getFeaturedLatestBlogArticles } from '../data/blogArticles';
import { getPricingFaq, getPricingPlans } from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { trackDemo, trackReserveSpotClick } from '../lib/analytics';
import { WHATSAPP_COPY, getWhatsAppUrl } from '../lib/whatsapp';

type LocalCopy = Omit<
  HomeCopy,
  'intro' | 'premiumLine' | 'primaryCta' | 'whatsappUrl' | 'whatsappLabel'
>;

const PHONE = {
  phoneDisplay: SITE_CONFIG.contactPhoneDisplay,
  phoneE164: SITE_CONFIG.contactPhoneE164,
} as const;

const HOME_COPY: Record<Language, LocalCopy> = {
  fr: {
    h1Start: 'Avis Google, posts, appels manqués\u00a0:',
    h1End: 'ne laissez plus vos clients partir en face.',
    ...RADAR_HOME.fr,
    tryCta: 'Essayer la démo',
    tryTitle: 'Essayez Komero en trente secondes',
    tryText: 'D’un côté, votre téléphone. De l’autre, ce que voit votre client. Appuyez, et regardez ce qui change.',
    benefits: [
      'Soyez trouvé quand un habitant cherche près de chez lui',
      'Montrez vos nouveautés, et faites revenir vos habitués',
      'Ne laissez plus un appel manqué sans réponse (formule Premium)',
      'Voyez ce que vos concurrents font mieux que vous',
    ],
    origin:
      'Créé près de Lyon par un commerçant passé par Genève et un ingénieur logiciel. Dès 24\u00a0CHF par mois, sans engagement.',
    reportTitle: 'Sur Google, où en êtes\u2011vous face à vos voisins\u00a0?',
    reportText:
      'Votre note, vos avis et votre fiche Google, comparés aux commerces voisins du même type.',
    stepsTitle: 'Vous voyez d’abord. Vous décidez après.',
    steps: [
      {
        title: 'D’abord\u00a0: votre bilan',
        text: 'Votre place dans le quartier, noir sur blanc. Olivier le relit, puis vous l’envoie par e-mail.',
      },
      {
        title: 'Puis, si vous voulez\u00a0: 15 minutes au téléphone',
        text: 'Olivier vous présente le résultat et répond à vos questions. Vous ne vous engagez à rien.',
      },
      {
        title: 'Ensuite\u00a0: 30 jours d’essai',
        text: 'Pour les 5 premiers commerces suisses, sans carte bancaire. L’essai s’arrête tout seul.',
      },
    ],
    dayTitle: 'Un samedi en boutique, avec Komero',
    dayText:
      'La caisse, les paquets cadeaux, une livraison qui tombe mal. Le reste attend toujours le soir. Voici ce qui n’attend plus.',
    dayImageAlt: 'Commerçante au comptoir de sa boutique',
    review: {
      title: '9\u00a0h\u00a012. Un avis arrive avant l’ouverture',
      text: 'La réponse est prête, avec les mots de votre client. Vous relisez, vous validez.',
      reply:
        'Merci Julie\u00a0! Toute l’équipe est ravie que le cadeau ait plu à votre maman. À bientôt à la boutique.',
      approve: 'Valider la réponse',
      approved: 'Réponse validée. Cela vous a pris un geste.',
      link: { label: 'Les réponses aux avis Google', href: '/avis-google-ia' },
    },
    post: {
      title: '11\u00a0h\u00a040. Le carton que vous attendiez est là',
      text: 'Une exclusivité, en petite quantité. Vous prenez une photo, Komero écrit le post Instagram, vous validez. Vos clients le savent avant midi.',
      account: 'laboutiquedeclaire',
      imageAlt: 'Image d’exemple\u00a0: tasses en grès émaillé sur une table en bois',
      caption:
        'Tout juste déballées\u00a0! Nos tasses en grès, une exclusivité de la boutique. Il y en a douze, pas une de plus.',
      hashtags:
        '#nouveauté #exclusivité #grèsartisanal #commercelocal #boutiquelausanne #nomdevotreboutique',
      link: { label: 'Les posts Instagram et Facebook', href: '/reseaux-sociaux' },
    },
    call: {
      title: '16\u00a0h\u00a005. Le téléphone sonne, vous encaissez',
      text: 'Un SMS part tout de suite, avec votre texte. Vous gardez votre numéro.',
      premium: 'Formule Premium',
      sms: "Bonjour, ici La Boutique de Claire. Je suis avec un client, je n'ai pas pu décrocher. Écrivez-moi ici, je vous réponds dès que possible.",
      link: { label: 'Le SMS d’appel manqué', href: '/repondeur-sms-whatsapp' },
    },
    closing: {
      title: '18\u00a0h. Vous fermez, c’est fini',
      text: 'Les avis ont leur réponse, le post est en ligne, les clients qui ont appelé ont eu un message. Rien ne vous attend à la maison.',
    },
    listingTitle: 'Une fiche Google bien tenue favorise votre référencement',
    listingLead:
      'Google le dit lui-même\u00a0: une fiche complète et exacte a plus de chances d’apparaître quand un client cherche près de chez lui.',
    listingText:
      'Komero la tient à jour avec vous\u00a0: jours fériés de votre canton, horaires exceptionnels, description, actualités. Avant chaque jour férié, vous confirmez vos horaires en un geste.',
    listingStrong: 'Et personne ne trouve porte close',
    listingEnd: 'alors que Google affichait «\u00a0ouvert\u00a0».',
    listingLink: { label: 'La gestion de la fiche Google', href: '/gestion-fiche-google' },
    hours: {
      label: 'Exemple',
      title: 'Vos prochains horaires particuliers',
      rows: [
        { day: 'Fête nationale, 1er août', value: 'Fermé' },
        { day: 'Dernier samedi avant Noël', value: '9\u00a0h - 18\u00a0h' },
      ],
      confirm: 'Confirmer mes horaires',
      confirmed: 'Horaires confirmés. Votre fiche est à jour.',
    },
    teamTitle: 'L’un a tenu la boutique. L’autre a construit l’outil.',
    teamIntro:
      'Komero est né de la rencontre de deux métiers. Il fallait les deux pour créer un outil pertinent, qui devient vite indispensable.',
    team: [
      {
        title: 'Olivier, le commerce',
        text: '15 ans d’expérience dans le commerce spécialisé\u00a0: des magasins en France, puis des commerces à Genève et à Vésenaz. Les avis, les posts, les rappels\u00a0: il sait qu’on les garde pour après la fermeture, et qu’ils passent souvent à la trappe.',
        strong: 'Il décide de ce qui vous est utile',
        end: ', et laisse le reste de côté.',
      },
      {
        title: 'Mathieu, la technique',
        text: 'Directeur technique, il développe l’application. Il relie Google, Instagram, Facebook et vos SMS au même endroit, et veille sur vos données.',
        strong: 'Il rend tout cela simple',
        end: '\u00a0: une assistance IA pas à pas, sans connaissance particulière.',
      },
    ],
    questionText: 'Une question\u00a0? Appelez-nous entre deux rushs\u00a0:',
    ...PHONE,
    aboutLink: 'Qui sommes-nous',
    proofTitle: 'Komero démarre. Jugez sur pièces.',
    proofText:
      'Nous cherchons nos 5 premiers commerces suisses. Voici à quoi nous nous engageons avec eux.',
    proofs: [
      {
        title: 'Un avant et un après',
        text: 'Votre note et vos avis le premier jour, puis au bout de 30 jours. Vous voyez ce qui a changé.',
      },
      {
        title: 'Rien de publié sans vous',
        text: 'Vous validez chaque réponse et chaque post. Seul le SMS d’appel manqué part seul, avec votre texte.',
      },
      {
        title: 'La mise en route avec vous',
        text: 'Environ dix minutes pour relier vos comptes. Nous pouvons le faire ensemble.',
      },
      {
        title: 'Un numéro, pas un robot',
        text: 'Vous appelez l’équipe, ou vous lui écrivez sur WhatsApp. C’est nous qui répondons.',
      },
    ],
    pricingTitle: 'Votre téléphone sonne souvent pendant que vous servez\u00a0?',
    pricingIntro:
      'Si oui, prenez Premium. Sinon, Essentiel suffit. Vous changez ou vous arrêtez quand vous voulez.',
    pricingLink: 'Voir le détail des formules',
    faqTitle: 'Ce que l’on se demande avant de dire oui',
    guidesTitle: 'Nos derniers guides',
    guidesAll: 'Voir tous les articles',
    finalTitle: 'Commencez par savoir où vous en êtes dans votre quartier.',
  },
  de: {
    h1Start: 'Google-Bewertungen, Beiträge, verpasste Anrufe:',
    h1End: 'Verlieren Sie keine Kunden mehr an die Konkurrenz.',
    ...RADAR_HOME.de,
    tryCta: 'Demo ausprobieren',
    tryTitle: 'Probieren Sie Komero in dreissig Sekunden aus',
    tryText: 'Auf der einen Seite Ihr Handy, auf der anderen das, was Ihr Kunde sieht. Tippen Sie, und schauen Sie, was sich ändert.',
    benefits: [
      'Werden Sie gefunden, wenn jemand in der Nähe sucht',
      'Zeigen Sie Neuheiten, und holen Sie Stammkunden zurück',
      'Lassen Sie keinen verpassten Anruf mehr unbeantwortet (Paket Premium)',
      'Sehen Sie, was Ihre Konkurrenz besser macht',
    ],
    origin:
      'Entwickelt bei Lyon von einem Detailhändler mit Genfer Erfahrung und einem Softwareingenieur. Ab 24 CHF pro Monat, ohne Vertragsbindung.',
    reportTitle: 'Wo stehen Sie auf Google im Vergleich zu Ihren Nachbarn?',
    reportText:
      'Ihre Note, Ihre Bewertungen und Ihr Google-Profil im Vergleich zu ähnlichen Geschäften in der Nähe.',
    stepsTitle: 'Zuerst sehen. Dann entscheiden.',
    steps: [
      {
        title: 'Zuerst: Ihr Google-Check',
        text: 'Ihr Platz im Quartier, schwarz auf weiss. Olivier prüft ihn und schickt ihn Ihnen per E-Mail.',
      },
      {
        title: 'Dann, wenn Sie möchten: 15 Minuten am Telefon',
        text: 'Olivier zeigt Ihnen das Ergebnis und beantwortet Ihre Fragen. Ganz unverbindlich.',
      },
      {
        title: 'Danach: 30 Tage testen',
        text: 'Für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte. Der Test endet von selbst.',
      },
    ],
    dayTitle: 'Ein Samstag im Laden, mit Komero',
    dayText:
      'Die Kasse, die Geschenkpakete, eine Lieferung im falschen Moment. Alles andere wartet sonst bis zum Abend. Das hier wartet nicht mehr.',
    dayImageAlt: 'Ladenbesitzerin an der Theke ihres Geschäfts',
    review: {
      title: '9.12 Uhr. Eine Bewertung kommt vor der Öffnung',
      text: 'Die Antwort liegt bereit und greift die Worte Ihrer Kundin auf. Sie lesen, Sie geben frei.',
      reply:
        'Danke, Julia! Das ganze Team freut sich, dass Ihrer Mutter das Geschenk gefallen hat. Bis bald im Laden.',
      approve: 'Antwort freigeben',
      approved: 'Antwort freigegeben. Ein Klick hat genügt.',
      link: { label: 'Antworten auf Google-Bewertungen', href: '/avis-google-ia' },
    },
    post: {
      title: '11.40 Uhr. Die erwartete Lieferung ist da',
      text: 'Exklusiv und in kleiner Menge. Sie machen ein Foto, Komero schreibt den Instagram-Beitrag, Sie geben frei. Ihre Kundschaft weiss es noch vor dem Mittag.',
      account: 'claireslaedeli',
      imageAlt: 'Beispielbild: glasierte Steinguttassen auf einem Holztisch',
      caption:
        'Frisch ausgepackt! Unsere Steinguttassen gibt es nur bei uns im Laden. Zwölf Stück, keine mehr.',
      hashtags: '#neuheit #exklusiv #keramik #handwerk #quartierladen #ihrgeschäft',
      link: { label: 'Beiträge für Instagram und Facebook', href: '/reseaux-sociaux' },
    },
    call: {
      title: '16.05 Uhr. Das Telefon klingelt, Sie stehen an der Kasse',
      text: 'Sofort geht eine SMS mit Ihrem Text raus. Sie behalten Ihre Nummer.',
      premium: 'Paket Premium',
      sms: 'Guten Tag, hier ist Claires Lädeli. Ich bin gerade bei einem Kunden und konnte nicht abnehmen. Schreiben Sie mir hier, ich antworte Ihnen so bald wie möglich.',
      link: { label: 'Die SMS bei verpasstem Anruf', href: '/repondeur-sms-whatsapp' },
    },
    closing: {
      title: '18 Uhr. Sie schliessen, und es ist erledigt',
      text: 'Die Bewertungen sind beantwortet, der Beitrag ist online, wer angerufen hat, hat eine Nachricht erhalten. Zu Hause wartet nichts mehr auf Sie.',
    },
    listingTitle: 'Ein gepflegtes Google-Profil stärkt Ihre Sichtbarkeit',
    listingLead:
      'Google sagt es selbst: Ein vollständiges und korrektes Profil erscheint eher, wenn jemand in der Nähe sucht.',
    listingText:
      'Komero hält es mit Ihnen aktuell: Feiertage Ihres Kantons, Sonderöffnungszeiten, Beschreibung, Neuigkeiten. Vor jedem Feiertag bestätigen Sie Ihre Zeiten mit einem Klick.',
    listingStrong: 'So steht niemand vor verschlossener Tür,',
    listingEnd: 'während Google «geöffnet» anzeigt.',
    listingLink: { label: 'Die Pflege des Google-Profils', href: '/gestion-fiche-google' },
    hours: {
      label: 'Beispiel',
      title: 'Ihre nächsten Sonderöffnungszeiten',
      rows: [
        { day: 'Bundesfeier, 1. August', value: 'Geschlossen' },
        { day: 'Letzter Samstag vor Weihnachten', value: '9 - 18 Uhr' },
      ],
      confirm: 'Zeiten bestätigen',
      confirmed: 'Zeiten bestätigt. Ihr Profil ist aktuell.',
    },
    teamTitle: 'Der eine führte den Laden. Der andere baute das Werkzeug.',
    teamIntro:
      'Komero ist aus zwei Berufen entstanden. Es brauchte beide, um ein Werkzeug zu schaffen, das im Alltag wirklich hilft.',
    team: [
      {
        title: 'Olivier, der Handel',
        text: '15 Jahre Erfahrung im Fachhandel: Filialen in Frankreich, danach Geschäfte in Genf und Vésenaz. Bewertungen, Beiträge, Rückrufe: Er weiss, dass man sie auf den Feierabend verschiebt und dass sie dann oft liegen bleiben.',
        strong: 'Er entscheidet, was Ihnen nützt',
        end: ', und lässt den Rest weg.',
      },
      {
        title: 'Mathieu, die Technik',
        text: 'Als technischer Leiter entwickelt er die App. Er bringt Google, Instagram, Facebook und Ihre SMS an einem Ort zusammen und achtet auf Ihre Daten.',
        strong: 'Er macht das alles einfach',
        end: ': KI-Hilfe Schritt für Schritt, ohne Vorkenntnisse.',
      },
    ],
    questionText: 'Eine Frage? Sie sprechen direkt mit dem Team:',
    ...PHONE,
    aboutLink: 'Über uns',
    proofTitle: 'Komero startet. Urteilen Sie selbst.',
    proofText:
      'Wir suchen unsere ersten 5 Schweizer Geschäfte. Das versprechen wir ihnen.',
    proofs: [
      {
        title: 'Ein Vorher und ein Nachher',
        text: 'Ihre Note und Ihre Bewertungen am ersten Tag und nach 30 Tagen. Sie sehen, was sich verändert hat.',
      },
      {
        title: 'Nichts ohne Ihre Freigabe',
        text: 'Sie geben jede Antwort und jeden Beitrag frei. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem Text.',
      },
      {
        title: 'Wir richten es mit Ihnen ein',
        text: 'Etwa zehn Minuten, um Ihre Konten zu verbinden. Auf Wunsch machen wir es gemeinsam.',
      },
      {
        title: 'Eine Nummer, kein Roboter',
        text: 'Sie rufen das Team an oder schreiben ihm auf WhatsApp. Wir antworten persönlich.',
      },
    ],
    pricingTitle: 'Klingelt Ihr Telefon oft, während Sie bedienen?',
    pricingIntro:
      'Wenn ja, nehmen Sie Premium. Sonst genügt Basis. Sie wechseln oder hören auf, wann Sie möchten.',
    pricingLink: 'Paketdetails ansehen',
    faqTitle: 'Was man sich vor dem Ja fragt',
    guidesTitle: 'Unsere neuesten Ratgeber',
    guidesAll: 'Alle Artikel ansehen',
    finalTitle: 'Finden Sie zuerst heraus, wo Sie in Ihrem Quartier stehen.',
  },
  en: {
    h1Start: 'Google reviews, posts, missed calls:',
    h1End: 'stop losing customers to the shop across the street.',
    ...RADAR_HOME.en,
    tryCta: 'Try the demo',
    tryTitle: 'Try Komero in thirty seconds',
    tryText: 'On one side, your phone. On the other, what your customer sees. Tap, and watch what changes.',
    benefits: [
      'Be found when someone searches nearby',
      'Show what is new, and bring your regulars back',
      'Never leave a missed call unanswered again (Premium plan)',
      'See what your competitors do better than you',
    ],
    origin:
      'Created near Lyon by a retailer who has worked in Geneva and a software engineer. From 24 CHF per month, no commitment.',
    reportTitle: 'Where do you stand on Google compared to your neighbors?',
    reportText:
      'Your rating, reviews and Google profile compared to nearby shops of the same type.',
    stepsTitle: 'See first. Decide later.',
    steps: [
      {
        title: 'First: your report',
        text: 'Your place in the neighborhood, in black and white. Olivier checks it, then emails it to you.',
      },
      {
        title: 'Then, if you like: 15 minutes by phone',
        text: 'Olivier walks you through the result and answers your questions. No strings attached.',
      },
      {
        title: 'After that: a 30-day trial',
        text: 'For the first 5 Swiss shops, no credit card. The trial stops by itself.',
      },
    ],
    dayTitle: 'A Saturday in the shop, with Komero',
    dayText:
      'The till, the gift wrapping, a delivery at the wrong moment. Everything else usually waits until the evening. Here is what no longer waits.',
    dayImageAlt: 'Shop owner at the counter of her shop',
    review: {
      title: '9:12. A review comes in before opening',
      text: 'The reply is ready and picks up your customer’s own words. You read it, you approve it.',
      reply:
        'Thank you, Julie! The whole team is delighted your mother liked the gift. See you soon in the shop.',
      approve: 'Approve reply',
      approved: 'Reply approved. It took one tap.',
      link: { label: 'Replies to Google reviews', href: '/avis-google-ia' },
    },
    post: {
      title: '11:40. The box you were waiting for is here',
      text: 'An exclusive, in small quantity. You take a photo, Komero writes the Instagram post, you approve. Your customers know before noon.',
      account: 'clairesboutique',
      imageAlt: 'Example image: glazed stoneware cups on a wooden table',
      caption:
        'Just unpacked! Our stoneware cups, only available in our shop. There are twelve of them, not one more.',
      hashtags: '#newin #exclusive #stoneware #shoplocal #lausanne #yourshopname',
      link: { label: 'Instagram and Facebook posts', href: '/reseaux-sociaux' },
    },
    call: {
      title: '16:05. The phone rings while you are at the till',
      text: 'An SMS goes out right away, with your text. You keep your number.',
      premium: 'Premium plan',
      sms: "Hello, this is Claire's Boutique. I am with a customer and could not answer. Write to me here, I will reply as soon as possible.",
      link: { label: 'The missed-call SMS', href: '/repondeur-sms-whatsapp' },
    },
    closing: {
      title: '18:00. You close, and it is done',
      text: 'The reviews have their replies, the post is online, the customers who called got a message. Nothing is waiting for you at home.',
    },
    listingTitle: 'A well-kept Google profile helps your ranking',
    listingLead:
      'Google says so itself: a complete and accurate profile is more likely to show up when a customer searches nearby.',
    listingText:
      'Komero keeps it up to date with you: public holidays in your canton, special hours, description, news. Before each public holiday, you confirm your hours in one tap.',
    listingStrong: 'And nobody finds a closed door',
    listingEnd: 'while Google says “open”.',
    listingLink: { label: 'Google profile management', href: '/gestion-fiche-google' },
    hours: {
      label: 'Example',
      title: 'Your next special hours',
      rows: [
        { day: 'Swiss National Day, 1 August', value: 'Closed' },
        { day: 'Last Saturday before Christmas', value: '9:00 - 18:00' },
      ],
      confirm: 'Confirm my hours',
      confirmed: 'Hours confirmed. Your profile is up to date.',
    },
    teamTitle: 'One ran the shop. The other built the tool.',
    teamIntro:
      'Komero was born from two trades. It took both to create a tool that really helps, day after day.',
    team: [
      {
        title: 'Olivier, the shop side',
        text: '15 years of experience in specialty retail: stores in France, then shops in Geneva and Vésenaz. Reviews, posts, callbacks: he knows they get left until after closing, and often never get done.',
        strong: 'He decides what is useful to you',
        end: ', and leaves the rest out.',
      },
      {
        title: 'Mathieu, the technical side',
        text: 'Chief Technology Officer, he builds the app. He brings Google, Instagram, Facebook and your SMS together in one place, and looks after your data.',
        strong: 'He makes it all simple',
        end: ': step-by-step AI help, no special knowledge needed.',
      },
    ],
    questionText: 'A question? You talk directly to the team:',
    ...PHONE,
    aboutLink: 'About us',
    proofTitle: 'Komero is just starting. Judge for yourself.',
    proofText: 'We are looking for our first 5 Swiss shops. Here is what we commit to with them.',
    proofs: [
      {
        title: 'A before and an after',
        text: 'Your rating and reviews on day one, then after 30 days. You see what has changed.',
      },
      {
        title: 'Nothing published without you',
        text: 'You approve every reply and every post. Only the missed-call SMS goes out on its own, with your text.',
      },
      {
        title: 'We set it up with you',
        text: 'About ten minutes to connect your accounts. We can do it together.',
      },
      {
        title: 'A number, not a robot',
        text: 'You call the team, or write to us on WhatsApp. We are the ones who reply.',
      },
    ],
    pricingTitle: 'Does your phone often ring while you are serving?',
    pricingIntro:
      'If so, choose Premium. If not, Essential is enough. You change or stop whenever you like.',
    pricingLink: 'See plan details',
    faqTitle: 'What people ask before saying yes',
    guidesTitle: 'Our latest guides',
    guidesAll: 'View all articles',
    finalTitle: 'Start by finding out where you stand in your neighborhood.',
  },
};

/** Questions propres à l’accueil, en plus de celles de la page Tarifs. */
const HOME_ONLY_FAQ: Record<Language, readonly HomeFaqView[]> = {
  fr: [
    {
      id: 'et-chatgpt',
      question: 'Pourquoi ne pas utiliser ChatGPT, gratuitement\u00a0?',
      answer:
        'Si vous aimez écrire vos réponses avec ChatGPT et les recopier sur Google, continuez. Komero vous évite le reste\u00a0: il voit l’avis arriver, prépare la réponse et la publie après votre accord. Il fait de même pour vos posts, vos horaires et vos appels manqués. Et vous pouvez nous appeler.',
    },
    {
      id: 'ton-des-reponses',
      question: 'Les réponses vont-elles sonner «\u00a0robot\u00a0»\u00a0?',
      answer:
        'Chaque réponse part de ce que le client a écrit et reprend votre ton. Vous pouvez tout modifier avant de valider.',
    },
    {
      id: 'premier-sur-google',
      question: 'Je serai premier sur Google\u00a0?',
      answer:
        'Personne ne peut le garantir. Nous travaillons ce que Google regarde\u00a0: votre fiche, vos avis et vos réponses. Et nous mesurons.',
    },
  ],
  de: [
    {
      id: 'et-chatgpt',
      question: 'Warum nicht einfach ChatGPT, gratis?',
      answer:
        'Wenn Sie Ihre Antworten gern mit ChatGPT schreiben und auf Google einfügen, bleiben Sie dabei. Komero nimmt Ihnen den Rest ab: Es sieht die Bewertung, bereitet die Antwort vor und veröffentlicht sie nach Ihrer Freigabe. Ebenso bei Beiträgen, Öffnungszeiten und verpassten Anrufen. Und Sie können uns anrufen.',
    },
    {
      id: 'ton-des-reponses',
      question: 'Klingen die Antworten nach Roboter?',
      answer:
        'Jede Antwort geht von dem aus, was die Kundin oder der Kunde geschrieben hat, und übernimmt Ihren Ton. Vor der Freigabe können Sie alles ändern.',
    },
    {
      id: 'premier-sur-google',
      question: 'Bin ich dann auf Platz eins bei Google?',
      answer:
        'Das kann niemand garantieren. Wir arbeiten an dem, was Google anschaut: Ihr Profil, Ihre Bewertungen und Ihre Antworten. Und wir messen.',
    },
  ],
  en: [
    {
      id: 'et-chatgpt',
      question: 'Why not just use ChatGPT for free?',
      answer:
        'If you enjoy writing your replies with ChatGPT and pasting them into Google, carry on. Komero saves you the rest: it sees the review come in, drafts the reply and publishes it once you approve. It does the same for your posts, your hours and your missed calls. And you can call us.',
    },
    {
      id: 'ton-des-reponses',
      question: 'Will the replies sound like a robot?',
      answer:
        'Each reply starts from what the customer wrote and follows your tone. You can change anything before approving.',
    },
    {
      id: 'premier-sur-google',
      question: 'Will I be first on Google?',
      answer:
        'Nobody can guarantee that. We work on what Google looks at: your profile, your reviews and your replies. And we measure.',
    },
  ],
};

type PlanCopy = Pick<HomePlanView, 'name' | 'tagline' | 'features' | 'cta'>;

const PLAN_COPY: Record<
  Language,
  { unit: string; billing: string; noCommitment: string; essentiel: PlanCopy; premium: PlanCopy }
> = {
  fr: {
    unit: 'par mois',
    billing: 'Facturé chaque mois. Vous arrêtez quand vous voulez.',
    noCommitment: 'Sans engagement',
    essentiel: {
      name: 'Essentiel',
      tagline: 'Pour être visible et répondre à vos avis.',
      features: [
        'Réponses à vos avis Google',
        'Fiche Google tenue à jour',
        'Jusqu’à 30 posts Instagram et Facebook par mois, à partir d’une photo',
        'Vos meilleurs avis transformés en posts',
        'QR code à poser au comptoir pour récolter des avis, offert',
      ],
      cta: 'Essayer Essentiel 30 jours',
    },
    premium: {
      name: 'Premium',
      tagline: 'Pour ne plus perdre un client qui appelle.',
      features: [
        'Tout Essentiel',
        'SMS automatique après un appel manqué',
        'Promotions par SMS à vos clients inscrits',
        '150 SMS par mois inclus, sans dépassement facturé',
        'Suivi de votre visibilité locale et de votre quartier',
        'Bilan de votre activité chaque mois',
      ],
      cta: 'Essayer Premium 30 jours',
    },
  },
  de: {
    unit: 'pro Monat',
    billing: 'Monatliche Abrechnung. Sie hören auf, wann Sie möchten.',
    noCommitment: 'Ohne Vertragsbindung',
    essentiel: {
      name: 'Basis',
      tagline: 'Sichtbar sein und auf Ihre Bewertungen antworten.',
      features: [
        'Antworten auf Ihre Google-Bewertungen',
        'Immer aktuelles Google-Profil',
        'Bis zu 30 Instagram- und Facebook-Beiträge pro Monat, aus einem Foto',
        'Ihre besten Bewertungen als Beiträge',
        'QR-Code für die Theke, um Bewertungen zu sammeln, gratis',
      ],
      cta: 'Basis 30 Tage testen',
    },
    premium: {
      name: 'Premium',
      tagline: 'Damit Sie keinen Anrufer mehr verlieren.',
      features: [
        'Alles aus Basis',
        'Automatische SMS nach einem verpassten Anruf',
        'SMS-Aktionen an Ihre angemeldeten Kunden',
        '150 SMS pro Monat inklusive, ohne Zusatzkosten',
        'Beobachtung Ihrer lokalen Sichtbarkeit und Ihres Quartiers',
        'Monatlicher Bericht über Ihre Aktivität',
      ],
      cta: 'Premium 30 Tage testen',
    },
  },
  en: {
    unit: 'per month',
    billing: 'Billed monthly. Stop whenever you like.',
    noCommitment: 'No commitment',
    essentiel: {
      name: 'Essential',
      tagline: 'Be visible and reply to your reviews.',
      features: [
        'Replies to your Google reviews',
        'Google profile kept up to date',
        'Up to 30 Instagram and Facebook posts a month, from a photo',
        'Your best reviews turned into posts',
        'Free counter QR code to collect reviews',
      ],
      cta: 'Try Essential for 30 days',
    },
    premium: {
      name: 'Premium',
      tagline: 'Never lose a customer who calls.',
      features: [
        'Everything in Essential',
        'Automatic SMS after a missed call',
        'SMS promotions to your subscribed customers',
        '150 SMS per month included, no overage billed',
        'Tracking of your local visibility and neighborhood',
        'Monthly report on your activity',
      ],
      cta: 'Try Premium for 30 days',
    },
  },
};

const HOME_FAQ_IDS = [
  'temps-demarrer',
  'changer-numero',
  'ton-des-reponses',
  'premier-sur-google',
  'et-chatgpt',
  'fin-essai',
  'hebergement-donnees',
] as const;

export function HomePage() {
  const { language } = useLanguage();
  const home = TRANSLATIONS[language].home;
  const planCopy = PLAN_COPY[language];

  const copy: HomeCopy = {
    ...HOME_COPY[language],
    intro: home.baseline,
    premiumLine: home.heroOfferLine,
    primaryCta: home.primaryCta,
    whatsappUrl: getWhatsAppUrl(language),
    whatsappLabel: WHATSAPP_COPY[language].long,
  };

  const plans: HomePlanView[] = getPricingPlans(language).map((plan) => ({
    id: plan.id,
    ...planCopy[plan.id],
    amountText: plan.price,
    unitText: planCopy.unit,
    note: plan.dailyPriceNote ?? planCopy.noCommitment,
  }));

  const allFaq: readonly HomeFaqView[] = [...getPricingFaq(language), ...HOME_ONLY_FAQ[language]];
  const faq = HOME_FAQ_IDS.map((id) => allFaq.find((item) => item.id === id)).filter(
    (item): item is HomeFaqView => Boolean(item)
  );

  return (
    <HomeView
      key={language}
      copy={copy}
      reportId="audit-gratuit"
      form={<RadarInlineForm />}
      plans={plans}
      billingNote={planCopy.billing}
      faq={faq}
      guides={getFeaturedLatestBlogArticles().map((article) => ({
        href: article.path,
        title: article.h1,
      }))}
      onDemoTry={() => trackDemo()}
      onTrialClick={(location) => trackReserveSpotClick(location)}
    />
  );
}
