import type { BeforeAfterCopy, TradesCopy } from '../components/home/HomeExamples';
import type { Language } from '../config/siteConfig';

/** Textes du Radar Quartier et des exemples (FR, DE, EN) : un seul endroit à modifier. */

interface RadarHomeCopy {
  introNote: string;
  reassurance: string;
  pricesLink: string;
  beforeAfter: BeforeAfterCopy;
  trades: TradesCopy;
}

export const RADAR_BOX: Record<
  Language,
  { title: string; contactTitle: string; items: readonly string[] }
> = {
  fr: {
    title: 'Ce que contient votre Radar Quartier',
    contactTitle: 'Votre Radar Quartier gratuit, sous 24\u00a0h',
    items: [
      'Votre note et votre nombre d’avis face à 3 concurrents proches.',
      'Une réponse prête à copier-coller pour un de vos avis récents.',
      'Le point le plus utile à corriger en premier sur votre fiche Google.',
    ],
  },
  de: {
    title: 'Das steht in Ihrem Google-Check',
    contactTitle: 'Ihr kostenloser Google-Check, innert 24 Stunden',
    items: [
      'Ihre Note und die Anzahl Ihrer Bewertungen im Vergleich zu 3 Mitbewerbern in der Nähe.',
      'Eine Antwort auf eine Ihrer neuesten Bewertungen, fertig zum Kopieren.',
      'Der wichtigste Punkt, den Sie in Ihrem Google-Profil zuerst verbessern sollten.',
    ],
  },
  en: {
    title: 'What your free report contains',
    contactTitle: 'Your free Google report, within 24 hours',
    items: [
      'Your rating and number of reviews next to 3 nearby competitors.',
      'A reply to one of your recent reviews, ready to copy and paste.',
      'The most useful thing to fix first on your Google profile.',
    ],
  },
};

const LINKS = {
  bakery: '/metiers/boulangerie-patisserie',
  salon: '/metiers/salon-coiffure-beaute',
  restaurant: '/metiers/restaurant-cafe',
  shop: '/metiers/boutique-independante',
} as const;

export const RADAR_HOME: Record<Language, RadarHomeCopy> = {
  fr: {
    introNote: 'Seul le SMS d’appel manqué part tout seul, avec votre texte (formule Premium).',
    reassurance: 'Votre bilan Google sous 24\u00a0h • Sans carte bancaire • Sans engagement',
    pricesLink: 'Voir les tarifs',
    beforeAfter: {
      title: 'La même boutique, avant et après',
      label: 'Exemple fictif',
      beforeTitle: 'Avant',
      before: [
        'Un avis sans réponse depuis 3 semaines',
        'Un appel manqué, sans suite',
        'Des horaires incomplets sur Google',
      ],
      afterTitle: 'Avec Komero',
      after: [
        'Une réponse prête, que vous validez',
        'Un SMS envoyé après l’appel manqué (formule Premium)',
        'Des horaires à jour et un post du quartier publié',
      ],
    },
    trades: {
      title: 'Et dans votre métier\u00a0?',
      label: 'Exemple fictif',
      tabsLabel: 'Choisir un métier',
      items: [
        {
          id: 'boulangerie',
          tab: 'Boulangerie, alimentaire',
          problem: 'Samedi matin, la file est dehors et personne ne répond aux avis.',
          messageLabel: 'La réponse préparée',
          message:
            'Merci Julie\u00a0! Ravis que le pain au levain vous ait plu. Il sort du four vers 11\u00a0h le samedi, à bientôt.',
          link: { label: 'Komero pour les boulangeries', href: LINKS.bakery },
        },
        {
          id: 'salon',
          tab: 'Salon, beauté',
          problem: 'Vous avez les mains dans la couleur, le téléphone sonne.',
          messageLabel: 'Le SMS d’appel manqué (formule Premium)',
          message:
            'Bonjour, nous sommes en rendez-vous et n’avons pas pu décrocher. Dites-nous par SMS ce que vous souhaitez, on vous rappelle. STOP pour ne plus recevoir de SMS.',
          link: { label: 'Komero pour les salons', href: LINKS.salon },
        },
        {
          id: 'restaurant',
          tab: 'Restaurant, café',
          problem: 'Un avis 3 étoiles tombe en plein service.',
          messageLabel: 'La réponse préparée',
          message:
            'Merci pour votre retour, Marc. L’attente était trop longue vendredi, nous en sommes désolés. Nous espérons vous accueillir à nouveau dans de meilleures conditions.',
          link: { label: 'Komero pour les restaurants', href: LINKS.restaurant },
        },
        {
          id: 'boutique',
          tab: 'Boutique, commerce',
          problem: 'La nouvelle collection est arrivée, mais personne ne le sait.',
          messageLabel: 'Le post préparé',
          message:
            'Les nouveautés sont en rayon\u00a0! Passez les découvrir cette semaine, on vous conseille avec plaisir.',
          link: { label: 'Komero pour les boutiques', href: LINKS.shop },
        },
      ],
    },
  },
  de: {
    introNote:
      'Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem Text (Paket Premium).',
    reassurance: 'Ihr Google-Check innert 24 Stunden • Ohne Kreditkarte • Unverbindlich',
    pricesLink: 'Preise ansehen',
    beforeAfter: {
      title: 'Derselbe Laden, vorher und nachher',
      label: 'Erfundenes Beispiel',
      beforeTitle: 'Vorher',
      before: [
        'Eine Bewertung, seit 3 Wochen ohne Antwort',
        'Ein verpasster Anruf, und nichts passiert',
        'Unvollständige Öffnungszeiten auf Google',
      ],
      afterTitle: 'Mit Komero',
      after: [
        'Eine fertige Antwort, die Sie freigeben',
        'Eine SMS nach dem verpassten Anruf (Paket Premium)',
        'Aktuelle Öffnungszeiten und ein Beitrag aus dem Quartier',
      ],
    },
    trades: {
      title: 'Und in Ihrer Branche?',
      label: 'Erfundenes Beispiel',
      tabsLabel: 'Branche wählen',
      items: [
        {
          id: 'boulangerie',
          tab: 'Bäckerei, Lebensmittel',
          problem: 'Samstagmorgen, die Schlange reicht bis auf die Strasse, und niemand beantwortet die Bewertungen.',
          messageLabel: 'Die vorbereitete Antwort',
          message:
            'Danke, Julia! Schön, dass Ihnen unser Sauerteigbrot schmeckt. Am Samstag kommt es gegen 11 Uhr aus dem Ofen. Bis bald!',
          link: { label: 'Komero für Bäckereien', href: LINKS.bakery },
        },
        {
          id: 'salon',
          tab: 'Coiffeur, Kosmetik',
          problem: 'Sie sind mitten in einer Coloration, und das Telefon klingelt.',
          messageLabel: 'Die SMS bei verpasstem Anruf (Paket Premium)',
          message:
            'Guten Tag, wir sind gerade bei einem Termin und konnten nicht abnehmen. Schreiben Sie uns per SMS, was Sie wünschen, wir rufen zurück. STOP, um keine SMS mehr zu erhalten.',
          link: { label: 'Komero für Salons', href: LINKS.salon },
        },
        {
          id: 'restaurant',
          tab: 'Restaurant, Café',
          problem: 'Mitten im Service kommt eine Bewertung mit 3 Sternen.',
          messageLabel: 'Die vorbereitete Antwort',
          message:
            'Danke für Ihre Rückmeldung, Marc. Die Wartezeit am Freitag war zu lang, das tut uns leid. Wir würden Sie gern wieder begrüssen und es besser machen.',
          link: { label: 'Komero für Restaurants', href: LINKS.restaurant },
        },
        {
          id: 'boutique',
          tab: 'Boutique, Laden',
          problem: 'Die neue Kollektion ist da, aber niemand weiss es.',
          messageLabel: 'Der vorbereitete Beitrag',
          message:
            'Die Neuheiten sind im Laden! Schauen Sie diese Woche vorbei, wir beraten Sie gern.',
          link: { label: 'Komero für Boutiquen', href: LINKS.shop },
        },
      ],
    },
  },
  en: {
    introNote: 'Only the missed-call SMS goes out by itself, with your text (Premium plan).',
    reassurance: 'Your Google report within 24 hours • No credit card • No commitment',
    pricesLink: 'See prices',
    beforeAfter: {
      title: 'The same shop, before and after',
      label: 'Made-up example',
      beforeTitle: 'Before',
      before: [
        'A review left unanswered for 3 weeks',
        'A missed call, and nothing after it',
        'Incomplete opening hours on Google',
      ],
      afterTitle: 'With Komero',
      after: [
        'A reply ready for you to approve',
        'An SMS sent after the missed call (Premium plan)',
        'Up-to-date hours and a local post published',
      ],
    },
    trades: {
      title: 'And in your trade?',
      label: 'Made-up example',
      tabsLabel: 'Choose a trade',
      items: [
        {
          id: 'boulangerie',
          tab: 'Bakery, food',
          problem: 'Saturday morning, the queue is out the door and nobody is answering reviews.',
          messageLabel: 'The reply, ready to approve',
          message:
            'Thank you, Julie! We are glad you liked the sourdough. On Saturdays it comes out of the oven around 11. See you soon.',
          link: { label: 'Komero for bakeries', href: LINKS.bakery },
        },
        {
          id: 'salon',
          tab: 'Salon, beauty',
          problem: 'You are in the middle of a color, and the phone rings.',
          messageLabel: 'The missed-call SMS (Premium plan)',
          message:
            'Hello, we are with a client and could not answer. Text us what you need and we will call you back. Reply STOP to receive no more SMS.',
          link: { label: 'Komero for salons', href: LINKS.salon },
        },
        {
          id: 'restaurant',
          tab: 'Restaurant, café',
          problem: 'A 3-star review lands in the middle of service.',
          messageLabel: 'The reply, ready to approve',
          message:
            'Thank you for your feedback, Marc. The wait was too long on Friday, and we are sorry. We hope to welcome you again and do better.',
          link: { label: 'Komero for restaurants', href: LINKS.restaurant },
        },
        {
          id: 'boutique',
          tab: 'Boutique, shop',
          problem: 'The new collection has arrived, but nobody knows.',
          messageLabel: 'The post, ready to approve',
          message: 'The new arrivals are in store! Come and see them this week, we are happy to help you choose.',
          link: { label: 'Komero for boutiques', href: LINKS.shop },
        },
      ],
    },
  },
};
