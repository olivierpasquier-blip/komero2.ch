import { HomeView, type HomeCopy, type HomePlanView } from '../components/home/HomeView';
import { RadarInlineForm } from '../components/RadarInlineForm';
import { SITE_CONFIG, type Language } from '../config/siteConfig';
import { getFeaturedLatestBlogArticles } from '../data/blogArticles';
import { getPricingFaq, getPricingPlans } from '../data/komeroContent';
import { useLanguage } from '../i18n/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';
import { trackReserveSpotClick } from '../lib/analytics';
import { WHATSAPP_COPY, getWhatsAppUrl } from '../lib/whatsapp';

type LocalCopy = Omit<HomeCopy, 'h1' | 'intro' | 'premiumLine' | 'primaryCta' | 'trialCta' | 'whatsappUrl' | 'whatsappLabel'>;

const OFFER_MEDIA = {
  quotidien: { image: '/assets/komero-salon-coiffure-repondeur-sms.webp' },
  referencement: { image: '/assets/komero-boulangerie-avis-google.webp' },
} as const;

const PHONE = {
  phoneDisplay: SITE_CONFIG.contactPhoneDisplay,
  phoneE164: SITE_CONFIG.contactPhoneE164,
} as const;

const HOME_COPY: Record<Language, LocalCopy> = {
  fr: {
    proof: 
      'Imaginé près de Lyon par deux associés complémentaires\u00a0: 15 ans d’expérience dans le commerce et un expert logiciel qui rend l’outil invisible.',
    demo: {
      label: 'Exemple\u00a0: la journée d’un salon de coiffure',
      dailyLabel: 'Votre quotidien, simplifié',
      rankingLabel: 'Votre référencement, propulsé',
      reviewTitle: 'Nouvel avis Google',
      reviewTime: '9\u00a0h 12',
      starsLabel: '5 étoiles sur 5',
      review: '«\u00a0Coupe parfaite, accueil adorable. »',
      reply:
        'Merci Claire\u00a0! Toute l’équipe est ravie que votre coupe vous plaise. À bientôt au salon.',
      approve: 'Valider la réponse',
      approved: 'Réponse validée',
      postTitle: 'Votre photo devient un post',
      postTime: '12\u00a0h 40',
      postAlt: 'Photo prise au salon',
      post: '«\u00a0Nouvelle coupe, nouvelle énergie. Il reste deux créneaux vendredi. »',
      callTitle: 'Appel manqué, SMS envoyé',
      callTime: '16\u00a0h 05',
      sms: 'Bonjour, en quoi consistait votre appel\u00a0? Pouvons-nous vous aider\u00a0?',
    },
    premiumTag: 'Premium',
    offerTitle:
      'Un quotidien plus simple, un commerce mieux référencé',
    offerIntro:
      'Une seule application sur votre téléphone pour gagner du temps et être trouvé plus facilement.',
    offers: [
      {
        id: 'quotidien',
        ...OFFER_MEDIA.quotidien,
        title: 'Votre quotidien, simplifié',
        text:
          'Komero prépare, vous validez entre deux clients. Vos soirées restent à vous.',
        imageAlt: 'Coiffeur consultant son téléphone dans son salon',
        items: [
          {
            label: 'Vos avis',
            text: 'Une réponse personnalisée est prête pour chacun. Vous relisez, vous validez.',
            href: '/avis-google-ia',
          },
          {
            label: 'Vos posts',
            text: 'Envoyez une photo, Komero écrit le texte pour Instagram et Facebook.',
            href: '/reseaux-sociaux',
          },
          {
            label: 'Vos appels manqués',
            text: 'Un SMS part tout de suite, avec votre texte. Vous gardez votre numéro.',
            href: '/repondeur-sms-whatsapp',
            premium: true,
          },
          {
            label: 'Vos promotions',
            text: 'Un SMS à vos clients inscrits, en quelques minutes.',
            href: '/campagnes-sms-flash',
            premium: true,
          },
        ],
      },
      {
        id: 'referencement',
        ...OFFER_MEDIA.referencement,
        title: 'Votre référencement, propulsé',
        text:
          'Pour classer les commerces du quartier, Google regarde notamment leur fiche et leurs avis. Komero travaille les deux.',
        imageAlt: 'Boulanger montrant son téléphone à une cliente',
        items: [
          {
            label: 'Une fiche Google toujours à jour',
            text: 'Horaires, jours fériés et description, sans y penser.',
            href: '/gestion-fiche-google',
          },
          {
            label: 'Plus d’avis de vos clients',
            text: 'Un QR code au comptoir les invite à donner leur avis en quelques secondes.',
            href: '/avis-google-ia',
          },
          {
            label: 'Vos meilleurs avis mis en avant',
            text: 'Ils deviennent des publications à vos couleurs.',
            href: '/avis-google-ia',
          },
          {
            label: 'Votre visibilité suivie de près',
            text: 'Votre place dans le quartier, face aux commerces voisins, et un bilan chaque mois.',
            href: '/veille-concurrence',
            premium: true,
          },
        ],
      },
    ],
    controlTitle: 'Rien n’est publié sans votre accord',
    controlText:
      'Vous avez le dernier mot sur chaque réponse et chaque post. Seul le SMS d’appel manqué part automatiquement, avec le texte que vous avez choisi.',
    steps: [
      {
        title: 'Vous reliez vos comptes',
        text: 'Votre fiche Google, Instagram et Facebook. Environ dix minutes, et nous pouvons le faire avec vous.',
      },
      {
        title: 'Komero prépare',
        text: 'Un avis arrive, vous envoyez une photo\u00a0: le texte est rédigé, avec le ton de votre commerce.',
      },
      {
        title: 'Vous validez',
        text: 'Une notification, un coup d’œil, un geste. Vous corrigez si vous le souhaitez.',
      },
    ],
    reportTitle: 'Sur Google, où en êtes\u2011vous face à vos voisins\u00a0?',
    reportText:
      'Votre note, vos avis et votre fiche Google, comparés aux commerces voisins du même type. Olivier vous présente le résultat par téléphone, en 5 minutes.',
    reportExampleLabel: 'Exemple fictif, nombre d’avis Google et note',
    reportRows: [
      { name: 'Voisin A', reviews: 81, rating: '4,7' },
      { name: 'Voisin B', reviews: 62, rating: '4,5' },
      { name: 'Voisin C', reviews: 53, rating: '4,4' },
      { name: 'Vous', reviews: 47, rating: '4,3', isYou: true },
    ],
    reviewsWord: 'avis',
    formTitle: 'Mon bilan Google gratuit',
    teamTitle: 'Un gestionnaire de magasin et un spécialiste de l’informatique',
    teamIntro:
      'L’un connaît vos journées, l’autre sait les simplifier. Komero réunit les deux métiers.',
    forYou: 'Pour vous\u00a0:',
    team: [
      {
        title: 'Le magasin\u00a0: un outil qui suit votre rythme',
        text: 'Olivier a 15 ans d’expérience dans le commerce spécialisé\u00a0: des magasins en France, puis des commerces à Genève et à Vésenaz. Il sait qu’entre la caisse, les livraisons et les clients, les avis et les posts passent toujours après.',
        benefit:
          'seulement les fonctions utiles, des mots simples, et des textes qui parlent à vos clients comme vous le feriez.',
      },
      {
        title: 'L’informatique\u00a0: zéro technique pour vous',
        text: 'Mathieu, directeur technique, développe l’application. Il relie Google, Instagram, Facebook et vos SMS au même endroit.',
        benefit:
          'rien de compliqué à installer, une seule application à ouvrir, et la personne qui l’a construite pour régler un problème.',
      },
    ],
    questionLabel: 'Une question\u00a0?',
    questionText: 'Vous parlez directement à l’équipe au',
    ...PHONE,
    aboutLink: 'Qui sommes-nous',
    pricingTitle: 'Deux formules, sans engagement',
    pricingIntro:
      'Les 5 premiers commerces suisses ont 30 jours offerts, sans carte bancaire. L’essai s’arrête tout seul.',
    pricingLink: 'Voir le détail des formules',
    faqTitle: 'Vos questions avant de commencer',
    guidesTitle: 'Nos derniers guides',
    guidesAll: 'Voir tous les articles',
    finalTitle:
      'Commencez par savoir où vous en êtes sur Google.',
  },
  de: {
    proof: 
      'In der Nähe von Lyon erdacht von zwei Partnern, die sich ergänzen: 15 Jahre Erfahrung im Detailhandel und ein Software-Experte, der die Technik unsichtbar macht.',
    demo: {
      label: 'Beispiel: ein Tag im Coiffeursalon',
      dailyLabel: 'Ihr Alltag, vereinfacht',
      rankingLabel: 'Ihre Sichtbarkeit, gestärkt',
      reviewTitle: 'Neue Google-Bewertung',
      reviewTime: '9.12 Uhr',
      starsLabel: '5 von 5 Sternen',
      review: '«Perfekter Schnitt, herzlicher Empfang.»',
      reply:
        'Danke, Claire! Das ganze Team freut sich, dass Ihnen der Schnitt gefällt. Bis bald im Salon.',
      approve: 'Antwort freigeben',
      approved: 'Antwort freigegeben',
      postTitle: 'Ihr Foto wird zum Beitrag',
      postTime: '12.40 Uhr',
      postAlt: 'Im Salon aufgenommenes Foto',
      post: '«Neuer Schnitt, neue Energie. Am Freitag sind noch zwei Termine frei.»',
      callTitle: 'Verpasster Anruf, SMS gesendet',
      callTime: '16.05 Uhr',
      sms: 'Guten Tag, worum ging es bei Ihrem Anruf? Können wir Ihnen helfen?',
    },
    premiumTag: 'Premium',
    offerTitle:
      'Ein einfacherer Alltag, ein besser sichtbares Geschäft',
    offerIntro:
      'Eine einzige App auf Ihrem Handy, um Zeit zu gewinnen und leichter gefunden zu werden.',
    offers: [
      {
        id: 'quotidien',
        ...OFFER_MEDIA.quotidien,
        title: 'Ihr Alltag, vereinfacht',
        text:
          'Komero bereitet vor, Sie geben zwischen zwei Kunden frei. Ihre Abende gehören Ihnen.',
        imageAlt: 'Coiffeur schaut in seinem Salon auf sein Handy',
        items: [
          {
            label: 'Ihre Bewertungen',
            text: 'Für jede liegt eine persönliche Antwort bereit. Sie lesen sie und geben sie frei.',
            href: '/avis-google-ia',
          },
          {
            label: 'Ihre Beiträge',
            text: 'Sie senden ein Foto, Komero schreibt den Text für Instagram und Facebook.',
            href: '/reseaux-sociaux',
          },
          {
            label: 'Ihre verpassten Anrufe',
            text: 'Sofort geht eine SMS mit Ihrem Text raus. Sie behalten Ihre Nummer.',
            href: '/repondeur-sms-whatsapp',
            premium: true,
          },
          {
            label: 'Ihre Aktionen',
            text: 'Eine SMS an Ihre angemeldeten Kunden, in wenigen Minuten.',
            href: '/campagnes-sms-flash',
            premium: true,
          },
        ],
      },
      {
        id: 'referencement',
        ...OFFER_MEDIA.referencement,
        title: 'Ihre Sichtbarkeit, gestärkt',
        text:
          'Für die Reihenfolge der Geschäfte im Quartier schaut Google unter anderem auf Profil und Bewertungen. Komero kümmert sich um beides.',
        imageAlt: 'Bäcker zeigt einer Kundin sein Handy',
        items: [
          {
            label: 'Ein stets aktuelles Google-Profil',
            text: 'Öffnungszeiten, Feiertage und Beschreibung, ohne dass Sie daran denken müssen.',
            href: '/gestion-fiche-google',
          },
          {
            label: 'Mehr Bewertungen Ihrer Kundschaft',
            text: 'Ein QR-Code an der Theke lädt dazu ein, in wenigen Sekunden eine Bewertung abzugeben.',
            href: '/avis-google-ia',
          },
          {
            label: 'Ihre besten Bewertungen im Rampenlicht',
            text: 'Sie werden zu Beiträgen in Ihren Farben.',
            href: '/avis-google-ia',
          },
          {
            label: 'Ihre Sichtbarkeit im Blick',
            text: 'Ihr Platz im Quartier neben den Nachbargeschäften, mit einem Bericht jeden Monat.',
            href: '/veille-concurrence',
            premium: true,
          },
        ],
      },
    ],
    controlTitle: 'Nichts wird ohne Ihre Zustimmung veröffentlicht',
    controlText:
      'Sie haben bei jeder Antwort und jedem Beitrag das letzte Wort. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit dem von Ihnen gewählten Text.',
    steps: [
      {
        title: 'Sie verbinden Ihre Konten',
        text: 'Google-Profil, Instagram und Facebook. Das dauert etwa zehn Minuten, auf Wunsch machen wir es mit Ihnen.',
      },
      {
        title: 'Komero bereitet vor',
        text: 'Eine Bewertung trifft ein oder Sie senden ein Foto: Der Text ist geschrieben, im Ton Ihres Geschäfts.',
      },
      {
        title: 'Sie geben frei',
        text: 'Eine Mitteilung, ein Blick, ein Klick. Wenn Sie möchten, passen Sie den Text an.',
      },
    ],
    reportTitle: 'Wo stehen Sie auf Google im Vergleich zu Ihren Nachbarn?',
    reportText:
      'Ihre Note, Ihre Bewertungen und Ihr Google-Profil im Vergleich zu ähnlichen Geschäften in der Nähe. Olivier stellt Ihnen das Ergebnis in 5 Minuten am Telefon vor.',
    reportExampleLabel: 'Fiktives Beispiel, Anzahl Google-Bewertungen und Note',
    reportRows: [
      { name: 'Nachbar A', reviews: 81, rating: '4,7' },
      { name: 'Nachbar B', reviews: 62, rating: '4,5' },
      { name: 'Nachbar C', reviews: 53, rating: '4,4' },
      { name: 'Sie', reviews: 47, rating: '4,3', isYou: true },
    ],
    reviewsWord: 'Bew.',
    formTitle: 'Mein kostenloser Google-Check',
    teamTitle: 'Ein Ladenprofi und ein Informatikspezialist',
    teamIntro:
      'Der eine kennt Ihren Alltag, der andere kann ihn vereinfachen. Komero vereint beide Berufe.',
    forYou: 'Für Sie:',
    team: [
      {
        title: 'Der Laden: ein Werkzeug in Ihrem Rhythmus',
        text: 'Olivier hat 15 Jahre Erfahrung im Fachhandel: Filialen in Frankreich, danach Geschäfte in Genf und Vésenaz. Er weiss: Zwischen Kasse, Lieferungen und Kundschaft kommen Bewertungen und Beiträge immer zuletzt.',
        benefit:
          'nur nützliche Funktionen, einfache Worte und Texte, die Ihre Kundschaft so ansprechen, wie Sie es tun würden.',
      },
      {
        title: 'Die Informatik: null Technik für Sie',
        text: 'Mathieu, technischer Leiter, entwickelt die App. Er bringt Google, Instagram, Facebook und Ihre SMS an einem Ort zusammen.',
        benefit:
          'keine komplizierte Installation, eine einzige App und bei Problemen direkt die Person, die sie gebaut hat.',
      },
    ],
    questionLabel: 'Eine Frage?',
    questionText: 'Sie sprechen direkt mit dem Team unter',
    ...PHONE,
    aboutLink: 'Über uns',
    pricingTitle: 'Zwei Pakete, ohne Vertragsbindung',
    pricingIntro:
      'Die ersten 5 Schweizer Geschäfte erhalten 30 Tage gratis, ohne Kreditkarte. Der Test endet von selbst.',
    pricingLink: 'Paketdetails ansehen',
    faqTitle: 'Ihre Fragen vor dem Start',
    guidesTitle: 'Unsere neuesten Ratgeber',
    guidesAll: 'Alle Artikel ansehen',
    finalTitle: 'Finden Sie zuerst heraus, wo Sie auf Google stehen.',
  },
  en: {
    proof: 
      'Created near Lyon by two complementary partners: 15 years of retail experience, and a software expert who makes the tool invisible.',
    demo: {
      label: 'Example: a day at a hair salon',
      dailyLabel: 'Your day, made simpler',
      rankingLabel: 'Your local ranking, boosted',
      reviewTitle: 'New Google review',
      reviewTime: '9:12',
      starsLabel: '5 out of 5 stars',
      review: '“Perfect cut, lovely welcome.”',
      reply: 'Thank you, Claire! The whole team is delighted you like your cut. See you soon.',
      approve: 'Approve reply',
      approved: 'Reply approved',
      postTitle: 'Your photo becomes a post',
      postTime: '12:40',
      postAlt: 'Photo taken at the salon',
      post: '“New cut, new energy. Two slots left on Friday.”',
      callTitle: 'Missed call, SMS sent',
      callTime: '16:05',
      sms: 'Hello, what was your call about? Can we help you?',
    },
    premiumTag: 'Premium',
    offerTitle:
      'A simpler day, a shop that ranks better',
    offerIntro:
      'One app on your phone to save time and be found more easily.',
    offers: [
      {
        id: 'quotidien',
        ...OFFER_MEDIA.quotidien,
        title: 'Your day, made simpler',
        text:
          'Komero prepares, you approve between two customers. Your evenings stay yours.',
        imageAlt: 'Hairdresser checking his phone in his salon',
        items: [
          {
            label: 'Your reviews',
            text: 'A personal reply is ready for each one. You read it, you approve it.',
            href: '/avis-google-ia',
          },
          {
            label: 'Your posts',
            text: 'Send a photo, Komero writes the text for Instagram and Facebook.',
            href: '/reseaux-sociaux',
          },
          {
            label: 'Your missed calls',
            text: 'An SMS goes out right away, with your text. You keep your number.',
            href: '/repondeur-sms-whatsapp',
            premium: true,
          },
          {
            label: 'Your promotions',
            text: 'An SMS to your subscribed customers, in a few minutes.',
            href: '/campagnes-sms-flash',
            premium: true,
          },
        ],
      },
      {
        id: 'referencement',
        ...OFFER_MEDIA.referencement,
        title: 'Your local ranking, boosted',
        text:
          'To rank neighborhood shops, Google looks at their profile and reviews, among other things. Komero works on both.',
        imageAlt: 'Baker showing his phone to a customer',
        items: [
          {
            label: 'A Google profile that is always up to date',
            text: 'Opening hours, public holidays and description, without a second thought.',
            href: '/gestion-fiche-google',
          },
          {
            label: 'More reviews from your customers',
            text: 'A QR code on the counter invites them to leave a review in seconds.',
            href: '/avis-google-ia',
          },
          {
            label: 'Your best reviews in the spotlight',
            text: 'They become posts in your colors.',
            href: '/avis-google-ia',
          },
          {
            label: 'Your visibility, tracked',
            text: 'Your place in the neighborhood next to nearby shops, with a report every month.',
            href: '/veille-concurrence',
            premium: true,
          },
        ],
      },
    ],
    controlTitle: 'Nothing is published without your approval',
    controlText:
      'You have the final say on every reply and every post. Only the missed-call SMS goes out automatically, with the text you chose.',
    steps: [
      {
        title: 'You connect your accounts',
        text: 'Your Google profile, Instagram and Facebook. About ten minutes, and we can do it with you.',
      },
      {
        title: 'Komero prepares',
        text: 'A review comes in or you send a photo: the text is written, in the tone of your shop.',
      },
      {
        title: 'You approve',
        text: 'One notification, one glance, one tap. Edit it if you like.',
      },
    ],
    reportTitle: 'Where do you stand on Google compared to your neighbors?',
    reportText:
      'Your rating, reviews and Google profile compared to nearby shops of the same type. Olivier walks you through the result by phone, in 5 minutes.',
    reportExampleLabel: 'Fictional example, number of Google reviews and rating',
    reportRows: [
      { name: 'Shop A', reviews: 81, rating: '4.7' },
      { name: 'Shop B', reviews: 62, rating: '4.5' },
      { name: 'Shop C', reviews: 53, rating: '4.4' },
      { name: 'You', reviews: 47, rating: '4.3', isYou: true },
    ],
    reviewsWord: 'reviews',
    formTitle: 'My free Google report',
    teamTitle: 'A shop manager and an IT specialist',
    teamIntro:
      'One knows your days, the other knows how to simplify them. Komero brings both together.',
    forYou: 'For you:',
    team: [
      {
        title: 'The shop: a tool that follows your pace',
        text: 'Olivier has 15 years of experience in specialty retail: stores in France, then shops in Geneva and Vésenaz. He knows that between the till, deliveries and customers, reviews and posts always come last.',
        benefit:
          'only the features you need, plain words, and texts that speak to your customers the way you would.',
      },
      {
        title: 'The IT: zero tech for you',
        text: 'Mathieu, Chief Technology Officer, builds the app. He brings Google, Instagram, Facebook and your SMS together in one place.',
        benefit:
          'nothing complicated to install, a single app to open, and the person who built it to fix any problem.',
      },
    ],
    questionLabel: 'A question?',
    questionText: 'Talk directly to the team on',
    ...PHONE,
    aboutLink: 'About us',
    pricingTitle: 'Two plans, no commitment',
    pricingIntro:
      'The first 5 Swiss shops get 30 days free, no credit card. The trial stops by itself.',
    pricingLink: 'See plan details',
    faqTitle: 'Your questions before you start',
    guidesTitle: 'Our latest guides',
    guidesAll: 'View all articles',
    finalTitle: 'Start by finding out where you stand on Google.',
  },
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
        'Posts Instagram et Facebook à partir d’une photo',
        'Vos meilleurs avis transformés en posts',
        'QR code à poser au comptoir pour récolter des avis, offert',
      ],
      cta: 'Essayer Essentiel',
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
      cta: 'Essayer Premium',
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
        'Instagram- und Facebook-Beiträge aus einem Foto',
        'Ihre besten Bewertungen als Beiträge',
        'QR-Code für die Theke, um Bewertungen zu sammeln, gratis',
      ],
      cta: 'Basis testen',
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
      cta: 'Premium testen',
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
        'Instagram and Facebook posts from a photo',
        'Your best reviews turned into posts',
        'Free counter QR code to collect reviews',
      ],
      cta: 'Try Essential',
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
      cta: 'Try Premium',
    },
  },
};

const HOME_FAQ_IDS = [
  'changer-numero',
  'aise-informatique',
  'fin-essai',
  'combien-coute',
  'publie-a-ma-place',
  'hebergement-donnees',
] as const;

export function HomePage() {
  const { language } = useLanguage();
  const home = TRANSLATIONS[language].home;
  const planCopy = PLAN_COPY[language];

  const copy: HomeCopy = {
    ...HOME_COPY[language],
    h1: home.h1,
    intro: home.baseline,
    premiumLine: home.heroOfferLine,
    primaryCta: home.primaryCta,
    trialCta: home.trialCta,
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

  const allFaq = getPricingFaq(language);
  const faq = HOME_FAQ_IDS.map((id) => allFaq.find((item) => item.id === id)).filter(
    (item): item is (typeof allFaq)[number] => Boolean(item)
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
      onTrialClick={(location) =>
        trackReserveSpotClick(location === 'hero' ? 'home_hero' : location)
      }
    />
  );
}
