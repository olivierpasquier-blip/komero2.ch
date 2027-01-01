export type BlogArticlePath =
  | '/blog/jours-feries-vaud-lausanne-horaires-google'
  | '/blog/referencement-google-maps-lausanne'
  | '/blog/avis-google-valais-commerces-bilingues'
  | '/blog/recolter-avis-google-suisse-romande'
  | '/blog/jours-feries-geneve-horaires-google'
  | '/blog/repondre-avis-google-lausanne'
  | '/blog/commerce-fribourg-francais-allemand';

export type BlogRoutePath = '/blog' | BlogArticlePath;

export interface BlogImageAsset {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface OptionalStorefrontImage {
  src: string;
  alt: string;
  caption: string;
  /**
   * True uniquement lorsque le fichier photo réel existe dans public/images/blog/.
   * Tant qu'il est absent, rien n'est rendu (aucun cadre vide, aucune image cassée).
   */
  available: boolean;
}

export interface BlogSampleModel {
  heading: string;
  text: string;
}

export interface BlogTableData {
  headers: [string, string];
  rows: Array<[string, string]>;
}

export interface BlogArticleSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  listItems?: string[];
  listOrdered?: boolean;
  table?: BlogTableData;
  paragraphsAfterTable?: string[];
  paragraphsAfterList?: string[];
  models?: BlogSampleModel[];
  inlineImage?: BlogImageAsset;
  optionalStorefrontImage?: OptionalStorefrontImage;
}

export interface BlogFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogArticle {
  path: BlogArticlePath;
  slug: string;
  city: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  dateLabelFr: string;
  readingTimeMinutes: number;
  headerImage: BlogImageAsset;
  transparencyNotice?: string;
  /** Encart affiché juste après l'introduction, vers le bilan gratuit de l'accueil. */
  topCallout?: { title: string; text: string; ctaLabel: string };
  intro: string;
  /** Mot de l'auteur, affiché juste après l'introduction. */
  authorNote?: string;
  sections: BlogArticleSection[];
  faq?: BlogFaqItem[];
}

export const BLOG_INDEX_PATH: BlogRoutePath = '/blog';

/**
 * Formats an ISO 8601 date or datetime (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss+01:00)
 * into French numeric DD/MM/YYYY format so visible article dates stay identical to JSON-LD.
 */
export function formatIsoDateToFrNumeric(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(isoDate.trim());
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export const BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    path: '/blog/jours-feries-vaud-lausanne-horaires-google',
    slug: 'jours-feries-vaud-lausanne-horaires-google',
    city: 'Vaud',
    category: 'Fiche Google',
    seoTitle: '2 janvier 2027 férié dans le canton de Vaud : magasins fermés',
    seoDescription:
      'Magasins ouverts le 31 décembre, le 1er et le 2 janvier 2027 à Lausanne ? La réponse date par date, puis les neuf jours fériés vaudois de 2027.',
    keywords: [
      'jours fériés Vaud 2027',
      '2 janvier férié Vaud',
      'magasins ouverts 2 janvier 2027',
      'magasins 31 décembre Lausanne',
      'lundi du Jeûne 2027',
      'magasins ouverts jour férié Lausanne',
      'horaires Google Lausanne',
    ],
    h1: 'Jours fériés dans le canton de Vaud : le 2 janvier, les dates 2027 et vos horaires Google',
    excerpt:
      'Le 2 janvier est férié dans le canton de Vaud, le 31 décembre ne l’est pas. Les neuf dates de 2027, les règles à Lausanne et une méthode pour garder des horaires Google exacts.',
    datePublished: '2026-12-28',
    dateModified: '2026-12-30',
    dateLabelFr: '28 décembre 2026',
    readingTimeMinutes: 3,
    headerImage: {
      src: '/images/blog/vaud-jours-feries-2027.png',
      alt: 'Illustration du vignoble de Lavaux au bord du Léman avec un calendrier au 2 janvier 2027',
      caption: 'Dans le canton de Vaud, l’année commence par deux jours fériés',
      width: 1600,
      height: 900,
    },
    transparencyNotice: "Transparence : Komero publie l'un des outils évoqués.",
    topCallout: {
      title: 'Vous tenez un commerce dans le canton de Vaud\u00a0?',
      text: 'Vos clients vérifient vos horaires sur Google avant de se déplacer. Demandez un bilan gratuit de votre fiche : vous le recevez par e-mail sous 24 h, sans engagement.',
      ctaLabel: 'Recevoir mon Radar Quartier gratuit',
    },
    intro:
      'Oui, le samedi 2 janvier 2027 est férié dans le canton de Vaud, comme le vendredi 1er : à Lausanne, la plupart des magasins sont fermés ces deux jours. Le jeudi 31 décembre 2026, lui, n’est pas férié et les magasins ouvrent. Voici la réponse date par date, les neuf jours fériés de 2027 et comment mettre votre fiche Google à jour.',
    sections: [
      {
        id: 'magasins-31-decembre-1er-et-2-janvier',
        heading: 'Magasins ouverts le 31 décembre, le 1er et le 2 janvier ?',
        table: {
          headers: ['Date', 'Magasins à Lausanne'],
          rows: [
            ['Jeudi 31 décembre 2026 (non férié)', 'Ouverts, fermeture souvent avancée vers 17 h ou 18 h'],
            ['Vendredi 1er janvier 2027 (férié)', 'Fermés en règle générale'],
            ['Samedi 2 janvier 2027 (férié)', 'Fermés en règle générale'],
            ['Dimanche 3 janvier 2027', 'Fermés en règle générale'],
          ],
        },
        paragraphsAfterTable: [
          'Exemple : à Lausanne, Globus annonce une fermeture à 17 h le 31 décembre et Coop City à 18 h. Les deux enseignes sont fermées le 1er et le 2 janvier. Horaires relevés le 30 décembre 2026 : vérifiez-les avant de vous déplacer.',
          'Les boulangeries, les pâtisseries et les magasins de fleurs peuvent ouvrir les jours fériés à Lausanne. Certains magasins, notamment en gare, suivent d’autres horaires.',
          'À Genève, c’est l’inverse : le 31 décembre est férié, le 2 janvier ne l’est pas. Voir [les horaires des magasins à Genève](/blog/jours-feries-geneve-horaires-google).',
        ],
      },
      {
        id: 'les-neuf-jours-feries-2027',
        heading: 'Les neuf jours fériés vaudois en 2027',
        table: {
          headers: ['Jour férié', 'Date en 2027'],
          rows: [
            ['Nouvel An', 'vendredi 1er janvier'],
            ['2 janvier', 'samedi 2 janvier'],
            ['Vendredi saint', 'vendredi 26 mars'],
            ['Lundi de Pâques', 'lundi 29 mars'],
            ['Ascension', 'jeudi 6 mai'],
            ['Lundi de Pentecôte', 'lundi 17 mai'],
            ['Fête nationale', 'dimanche 1er août'],
            ['Lundi du Jeûne', 'lundi 20 septembre'],
            ['Noël', 'samedi 25 décembre'],
          ],
        },
        paragraphsAfterTable: [
          'Ces dates sont celles publiées par l’Etat de Vaud, page consultée le 28 décembre 2026.',
        ],
      },
      {
        id: 'les-dates-qui-piegent',
        heading: 'Les trois dates qui piègent les commerçants',
        listItems: [
          'Le 2 janvier est férié. En 2027, il tombe un samedi, un jour où beaucoup de clients comptent faire leurs achats.',
          'Le lundi du Jeûne est férié, le jeudi du Jeûne genevois ne l’est pas. Si vous avez aussi une boutique à Genève, les deux calendriers diffèrent : voir [les jours fériés à Genève](/blog/jours-feries-geneve-horaires-google).',
          'Le 26 décembre et le 31 décembre ne figurent pas dans la liste vaudoise. En 2027, le 26 tombe toutefois un dimanche.',
        ],
      },
      {
        id: 'magasins-a-lausanne',
        heading: 'À Lausanne, quels magasins peuvent ouvrir un jour férié ?',
        paragraphs: [
          'Les horaires dépendent du règlement de chaque commune. À Lausanne, la Ville indique que les magasins sont fermés les dimanches et les jours fériés. Les autres jours, ils peuvent ouvrir de 6 h à 19 h du lundi au vendredi, et de 6 h à 18 h le samedi.',
          'Certains commerces ont un régime plus souple. Toujours selon la Ville, les boulangeries, pâtisseries et confiseries, ainsi que les magasins de fleurs, peuvent ouvrir de 6 h à 19 h les dimanches et les jours fériés.',
          'Votre commerce est ailleurs dans le canton, ou vous employez du personnel ce jour-là ? Vérifiez auprès de votre commune et de l’inspection du travail avant de fixer vos horaires.',
        ],
      },
      {
        id: 'mettre-a-jour-votre-fiche-google',
        heading: 'Mettre à jour votre fiche Google, étape par étape',
        listOrdered: true,
        listItems: [
          'Maintenant : ajoutez un horaire exceptionnel pour le 1er et le 2 janvier, « fermé » ou vos heures réelles.',
          'En janvier : reportez les sept autres dates dans votre agenda, avec un rappel une semaine avant chacune.',
          'Une semaine avant chaque date : saisissez l’horaire exceptionnel dans votre fiche, puis vérifiez-le sur Google Maps depuis votre téléphone.',
          'Le lendemain : lisez les nouveaux avis. Un client qui a trouvé porte close mérite une réponse rapide. Notre guide sur la [gestion des avis Google à Lausanne](/blog/repondre-avis-google-lausanne) propose des modèles.',
        ],
      },
      {
        id: 'ou-komero-vous-aide',
        heading: 'Où Komero vous aide',
        paragraphs: [
          'Komero tient un calendrier cantonal et vous alerte à l’avance pour confirmer vos horaires Google. Rien n’est publié sans votre validation. Voir [la gestion de la fiche Google](/gestion-fiche-google) et [les tarifs](/tarifs).',
        ],
      },
    ],
    faq: [
      {
        id: 'magasins-ouverts-2-janvier-lausanne',
        question: 'Les magasins sont-ils ouverts le 2 janvier 2027 à Lausanne ?',
        answer:
          'Non, en règle générale : le samedi 2 janvier est férié dans le canton de Vaud. Les boulangeries, pâtisseries et magasins de fleurs peuvent ouvrir.',
      },
      {
        id: 'le-2-janvier-est-il-ferie-vaud',
        question: 'Le 2 janvier est-il férié dans le canton de Vaud ?',
        answer: 'Oui. L’Etat de Vaud compte le 1er et le 2 janvier parmi ses jours fériés officiels.',
      },
      {
        id: 'le-31-decembre-est-il-ferie-vaud',
        question: 'Le 31 décembre est-il férié dans le canton de Vaud ?',
        answer:
          'Non, il ne figure pas dans la liste officielle vaudoise. Il est férié à Genève, où l’on célèbre la Restauration de la République.',
      },
      {
        id: 'date-lundi-du-jeune-2027',
        question: 'Quand tombe le lundi du Jeûne en 2027 ?',
        answer: 'Le lundi 20 septembre 2027, au lendemain du Jeûne fédéral.',
      },
      {
        id: 'boulangeries-jours-feries-lausanne',
        question: 'Les boulangeries peuvent-elles ouvrir un jour férié à Lausanne ?',
        answer: 'Oui, de 6 h à 19 h selon la Ville de Lausanne. Chaque commerce choisit ses heures.',
      },
    ],
  },
  {
    path: '/blog/referencement-google-maps-lausanne',
    slug: 'referencement-google-maps-lausanne',
    city: 'Lausanne',
    category: 'Fiche Google',
    seoTitle: 'Google Maps à Lausanne : 7 actions pour mieux ressortir',
    seoDescription:
      'Commerçant à Lausanne ? 7 actions concrètes pour optimiser votre fiche Google et apparaître plus souvent dans Google Maps.',
    keywords: [
      'Google Maps Lausanne',
      'référencement local Lausanne',
      'fiche Google commerçant Lausanne',
      'visibilité Google Maps Suisse romande',
    ],
    h1: 'Google Maps à Lausanne : 7 actions pour que votre commerce ressorte',
    excerpt:
      'Commerçant à Lausanne ? 7 actions concrètes, dans l’ordre, pour optimiser votre fiche Google Business Profile et apparaître plus souvent dans Google Maps.',
    datePublished: '2026-12-20T09:00:00+01:00',
    dateModified: '2026-12-20T09:00:00+01:00',
    dateLabelFr: '20 décembre 2026',
    readingTimeMinutes: 4,
    headerImage: {
      src: '/images/blog/lausanne-google-maps-commerce.jpg',
      alt: 'Illustration d’une rue commerçante de Lausanne avec la cathédrale, le lac Léman et un repère Google Maps',
      caption: 'Lausanne : 7 actions concrètes pour votre fiche Google Maps',
      width: 1376,
      height: 768,
    },
    transparencyNotice: "Transparence : Komero publie l'un des outils évoqués.",
    intro:
      "Quand un client cherche « boulangerie », « coiffeur » ou « restaurant » à Lausanne, Google Maps affiche quelques fiches seulement. Personne ne peut promettre une place précise, mais certaines habitudes aident vraiment votre fiche à être choisie. Voici les 7 actions à faire, dans l'ordre.",
    sections: [
      {
        id: 'completez-votre-fiche-google-a-100',
        heading: '1. Complétez votre fiche Google à 100 %',
        paragraphs: [
          "Nom exact de l'enseigne, adresse précise, numéro de téléphone, site, catégorie principale bien choisie, catégories secondaires, description claire de votre activité. Une fiche complète est plus facile à comprendre pour Google et plus rassurante pour le client.",
        ],
      },
      {
        id: 'gardez-vos-horaires-toujours-justes',
        heading: '2. Gardez vos horaires toujours justes',
        paragraphs: [
          "Horaires habituels, mais aussi horaires de jours fériés et de vacances. Un client qui trouve porte close à cause d'un horaire erroné laisse rarement un bon avis. Voir notre guide [jours fériés et horaires Google à Genève](/blog/jours-feries-geneve-horaires-google), valable aussi pour les autres cantons romands.",
        ],
      },
      {
        id: 'ajoutez-regulierement-de-vraies-photos',
        heading: '3. Ajoutez régulièrement de vraies photos',
        paragraphs: [
          "Devanture, intérieur, produits, équipe. Quelques nouvelles photos par mois montrent que le commerce est actif. Évitez les images de banque d'images.",
        ],
      },
      {
        id: 'recoltez-des-avis-et-repondez-a-chacun',
        heading: '4. Récoltez des avis et répondez à chacun',
        paragraphs: [
          "Les avis sont l'un des signaux de visibilité locale. Demandez-les à tous vos clients sans contrepartie et répondez à chaque avis. Voir notre guide : [gestion des avis Google à Lausanne](/blog/repondre-avis-google-lausanne).",
        ],
      },
      {
        id: 'soyez-coherent-partout-sur-le-web',
        heading: '5. Soyez cohérent partout sur le web',
        paragraphs: [
          'Nom, adresse et téléphone doivent être identiques sur votre site, votre fiche Google et les annuaires suisses comme local.ch ou search.ch. Les incohérences brouillent les signaux.',
        ],
      },
      {
        id: 'publiez-des-actualites-sur-votre-fiche',
        heading: '6. Publiez des actualités sur votre fiche',
        paragraphs: [
          'Nouveauté, événement de quartier, offre de saison : une courte publication Google montre que votre fiche vit.',
        ],
      },
      {
        id: 'mesurez-ce-qui-se-passe',
        heading: '7. Mesurez ce qui se passe',
        paragraphs: [
          "Dans Google Business Profile, regardez les appels, les demandes d'itinéraire et les clics vers votre site. Notez-les chaque mois pour voir ce qui progresse.",
        ],
      },
      {
        id: 'comment-komero-vous-aide',
        heading: 'Comment Komero vous aide',
        paragraphs: [
          'Komero vérifie vos avis Google toutes les deux heures et prépare dès qu’un avis arrive un brouillon de réponse, que vous validez avant publication, et vous aide à garder votre fiche à jour. Voir [la gestion de la fiche Google](/gestion-fiche-google), [les avis Google](/avis-google-ia) et [les tarifs](/tarifs).',
        ],
      },
    ],
    faq: [
      {
        id: 'combien-de-temps-google-maps',
        question: 'Combien de temps pour mieux ressortir sur Google Maps ?',
        answer:
          'Cela dépend de la concurrence de votre quartier. Une fiche complète et des avis réguliers donnent généralement des effets visibles en quelques semaines, sans garantie de position.',
      },
      {
        id: 'faut-il-payer-google-maps',
        question: 'Faut-il payer pour apparaître dans Google Maps ?',
        answer:
          'Non. La fiche Google Business Profile est gratuite. Seule la publicité Google Ads est payante.',
      },
      {
        id: 'fiche-google-en-double',
        question: 'Que faire si ma fiche est en double ?',
        answer:
          'Demandez la fusion ou la suppression du doublon depuis Google Business Profile, pour éviter de diviser vos avis.',
      },
    ],
  },
  {
    path: '/blog/avis-google-valais-commerces-bilingues',
    slug: 'avis-google-valais-commerces-bilingues',
    city: 'Valais',
    category: 'Avis Google',
    seoTitle: 'Gestion des avis Google en Valais : français et allemand',
    seoDescription:
      'Commerçant en Valais ? Une méthode simple pour gérer vos avis Google en français et en allemand, avec 8 modèles prêts à adapter.',
    keywords: [
      'gestion avis Google Valais',
      'avis Google Valais',
      'commerce bilingue Valais',
      'répondre avis Google français allemand',
      'modèles réponses avis Google Valais',
    ],
    h1: 'Gestion des avis Google en Valais : répondre en français et en allemand',
    excerpt:
      'Commerçant en Valais ? Comment répondre aux avis Google en français et en allemand, avec huit modèles prêts à adapter et les bonnes pratiques saisonnières.',
    datePublished: '2026-12-20T09:00:00+01:00',
    dateModified: '2026-12-31T18:00:00+01:00',
    dateLabelFr: '20 décembre 2026',
    readingTimeMinutes: 6,
    headerImage: {
      src: '/images/blog/valais-commerces-bilingues.jpg',
      alt: 'Illustration du canton du Valais avec les collines de Valère et Tourbillon, le vignoble et des commerces locaux',
      caption: 'Valais / Wallis : accueillir et répondre dans les deux langues',
      width: 1376,
      height: 768,
    },
    transparencyNotice: "Transparence : Komero publie l'un des outils évoqués.",
    topCallout: {
      title: 'Vous tenez un commerce en Valais\u00a0?',
      text: 'Recevez gratuitement votre note et votre nombre d’avis Google, comparés à ceux des commerces proches. Le bilan arrive par e-mail sous 24 h, sans engagement.',
      ctaLabel: 'Recevoir mon Radar Quartier gratuit',
    },
    intro:
      'Le Valais est un canton bilingue, et vos clients, locaux comme touristes, écrivent leurs avis dans la langue qui leur vient. Répondre dans la bonne langue montre du respect et rassure les prochains visiteurs. Voici comment faire sans y passer des heures.',
    sections: [
      {
        id: 'quelle-langue-selon-votre-region',
        heading: 'Quelle langue attendre selon votre région ?',
        paragraphs: [
          "Le français est la langue principale de 66,8 % des habitants du canton, l'allemand de 23,5 % (Etat du Valais, chiffres 2023). Mais ces deux langues ne se mélangent pas partout : la frontière passe entre Sierre et Loèche, au bois de Finges.",
        ],
        table: {
          headers: ['Votre commerce est à…', 'Ce que cela change pour vos avis'],
          rows: [
            ['Monthey, Martigny, Sion', "Avis surtout en français. Gardez deux modèles en allemand pour les visiteurs."],
            ['Sierre et environs', 'À deux pas de la frontière des langues : préparez vos modèles dans les deux langues.'],
            ['Viège, Brigue, Loèche', "Avis surtout en allemand. Une réponse en français reste appréciée des clients romands."],
            ['En station', "Clientèle de passage : ajoutez un modèle court en anglais."],
          ],
        },
      },
      {
        id: 'gerer-ses-avis-en-quinze-minutes-par-semaine',
        heading: 'Gérer ses avis Google en quinze minutes par semaine',
        listOrdered: true,
        listItems: [
          "Choisissez un créneau fixe, par exemple le lundi matin avant l'ouverture.",
          "Commencez par les avis négatifs : ce sont ceux que les futurs clients lisent en premier.",
          "Répondez ensuite aux avis positifs, en reprenant un détail écrit par le client.",
          "Vérifiez la langue de l'avis avant d'envoyer, puis relisez une fois à voix haute.",
          "Notez ce qui revient souvent (attente, horaires, stationnement) : c'est votre liste de choses à améliorer.",
        ],
      },
      {
        id: 'repondez-dans-la-langue-de-lavis',
        heading: "Répondez dans la langue de l'avis",
        paragraphs: [
          'Un avis en allemand reçoit une réponse en allemand, un avis en français une réponse en français. Pour un avis dans une autre langue, répondez simplement en français ou en anglais, en restant court.',
        ],
      },
      {
        id: 'modeles-de-reponse-a-adapter',
        heading: 'Modèles de réponse à adapter',
        models: [
          {
            heading: 'Avis positif en français',
            text: '« Merci beaucoup pour votre retour, ravis de vous avoir accueillis. À très bientôt ! »',
          },
          {
            heading: 'Avis positif en allemand',
            text: '« Vielen Dank für Ihre Bewertung! Es freut uns, dass es Ihnen gefallen hat. Wir freuen uns auf Ihren nächsten Besuch. »',
          },
          {
            heading: 'Avis négatif en français',
            text: "« Merci d'avoir pris le temps de nous écrire. Nous sommes désolés que votre expérience n'ait pas été à la hauteur. Contactez-nous directement pour que nous trouvions une solution. »",
          },
          {
            heading: 'Avis négatif en allemand',
            text: '« Vielen Dank für Ihre Rückmeldung. Es tut uns leid, dass Ihr Besuch nicht Ihren Erwartungen entsprochen hat. Bitte kontaktieren Sie uns direkt, damit wir eine Lösung finden. »',
          },
        ],
      },
      {
        id: 'modeles-par-metier',
        heading: 'Quatre modèles de plus, selon votre métier',
        models: [
          {
            heading: 'Restaurant, avis sur l’attente (français)',
            text: "« Merci pour votre message. Vous avez raison, l'attente a été trop longue ce soir-là, et nous en sommes désolés. Nous espérons vous accueillir à nouveau dans de meilleures conditions. »",
          },
          {
            heading: 'Restaurant, avis sur l’attente (allemand)',
            text: '« Vielen Dank für Ihre Nachricht. Sie haben recht, die Wartezeit war an diesem Abend zu lang. Das tut uns leid. Wir würden uns freuen, Sie wieder bei uns begrüssen zu dürfen. »',
          },
          {
            heading: 'Boutique ou magasin de sport, conseil apprécié (allemand)',
            text: '« Herzlichen Dank! Es freut uns, dass Ihnen unsere Beratung geholfen hat. Wir wünschen Ihnen viel Freude mit Ihrem Einkauf und bis bald. »',
          },
          {
            heading: 'Avis sans commentaire, seulement des étoiles (bilingue)',
            text: '« Merci pour votre note, à bientôt ! / Vielen Dank für Ihre Bewertung und bis bald! »',
          },
        ],
      },
      {
        id: 'commerces-saisonniers-horaires-a-jour',
        heading: 'Commerces saisonniers : gardez vos horaires à jour',
        paragraphs: [
          "Si votre commerce change d'horaires selon la saison, mettez à jour la fiche Google avant chaque période. Un client qui arrive devant une porte fermée laisse souvent un avis négatif qu'on aurait pu éviter.",
        ],
      },
      {
        id: 'demandez-des-avis-dans-les-deux-langues',
        heading: 'Demandez des avis dans les deux langues',
        paragraphs: [
          'Un QR code au comptoir avec une phrase en français et en allemand facilite la démarche pour tous les clients. Respectez les règles de Google : aucune contrepartie, demandez à tous. Voir [récolter des avis Google](/blog/recolter-avis-google-suisse-romande) et [répondre aux avis en plusieurs langues à Fribourg](/blog/commerce-fribourg-francais-allemand).',
        ],
      },
      {
        id: 'comment-komero-vous-aide',
        heading: 'Comment Komero vous aide',
        paragraphs: [
          'Komero prépare des brouillons de réponses que vous validez avant publication. Voir [les avis Google](/avis-google-ia) et [les tarifs](/tarifs).',
        ],
      },
    ],
    faq: [
      {
        id: 'repondre-tous-les-avis-allemand',
        question: 'Faut-il répondre à tous les avis, même en allemand ?',
        answer:
          'Oui, dans la mesure du possible. Une réponse courte dans la langue du client suffit.',
      },
      {
        id: 'repondre-francais-avis-allemand',
        question: 'Peut-on répondre en français à un avis en allemand ?',
        answer:
          "C'est possible, mais répondre dans la langue de l'avis est mieux perçu et plus rassurant pour les futurs clients.",
      },
      {
        id: 'traducteur-automatique-suffisant',
        question: 'Un traducteur automatique est-il suffisant ?',
        answer:
          'Pour une réponse simple, oui, à condition de relire le résultat. Évitez les tournures trop littérales.',
      },
    ],
  },
  {
    path: '/blog/recolter-avis-google-suisse-romande',
    slug: 'recolter-avis-google-suisse-romande',
    city: 'Suisse romande',
    category: 'Avis Google',
    seoTitle: 'Récolter des avis Google en Suisse romande : guide pratique',
    seoDescription:
      'Comment demander des avis Google à vos clients en Suisse romande : lien, QR code, bon moment et règles de Google.',
    keywords: [
      'récolter avis Google Suisse romande',
      'demander avis Google QR code',
      'lien avis Google commerçant',
      'règles Google avis clients',
    ],
    h1: 'Récolter des avis Google en Suisse romande : le guide pour commerçants',
    excerpt:
      'Lien direct, QR code au comptoir, bon moment pour demander et règles de Google : la méthode simple pour récolter des avis Google en Suisse romande.',
    datePublished: '2026-12-20T09:00:00+01:00',
    dateModified: '2026-12-20T09:00:00+01:00',
    dateLabelFr: '20 décembre 2026',
    readingTimeMinutes: 3,
    headerImage: {
      src: '/images/blog/suisse-romande-recolter-avis.jpg',
      alt: 'Illustration d’une place commerçante de Suisse romande au bord du lac avec boutiques et terrasses',
      caption: 'Récolter des avis Google simplement au comptoir en Suisse romande',
      width: 1376,
      height: 768,
    },
    transparencyNotice: "Transparence : Komero publie l'un des outils évoqués.",
    intro:
      'Les clients regardent les avis Google avant de pousser votre porte, en Suisse comme ailleurs. Une méthode simple suffit pour en récolter régulièrement.',
    sections: [
      {
        id: 'creez-votre-lien-davis',
        heading: "1. Créez votre lien d'avis",
        paragraphs: [
          "Depuis Google Business Profile, copiez le lien direct qui ouvre la fenêtre d'avis et testez-le sur votre téléphone.",
        ],
      },
      {
        id: 'affichez-un-qr-code-a-la-caisse',
        heading: '2. Affichez un QR code à la caisse',
        paragraphs: [
          'Imprimez le QR code et placez-le près de la caisse, sur le comptoir ou sur le ticket, avec une phrase courte. Si vous avez une clientèle de touristes ou de frontaliers, ajoutez la phrase en deux langues.',
        ],
      },
      {
        id: 'demandez-au-bon-moment',
        heading: '3. Demandez au bon moment',
        paragraphs: [
          "Après un bon conseil, un compliment, un remerciement. Pas pendant la file d'attente.",
        ],
      },
      {
        id: 'respectez-les-regles-de-google',
        heading: '4. Respectez les règles de Google',
        paragraphs: [
          "Aucune réduction ni cadeau en échange d'un avis, demandez à tous vos clients, ne filtrez pas les avis négatifs.",
        ],
      },
      {
        id: 'repondez-a-chaque-avis',
        heading: '5. Répondez à chaque avis',
        paragraphs: [
          'Remerciez, citez un détail, restez calme. Voir notre guide : [gestion des avis Google à Lausanne](/blog/repondre-avis-google-lausanne).',
        ],
      },
      {
        id: 'par-type-de-commerce',
        heading: 'Par type de commerce',
        paragraphs: [
          'Exemples pour la [boulangerie](/metiers/boulangerie-patisserie), le [salon de coiffure](/metiers/salon-coiffure-beaute), le [restaurant](/metiers/restaurant-cafe), le [caviste](/metiers/caviste-epicerie-fine) et la [boutique indépendante](/metiers/boutique-independante).',
        ],
      },
      {
        id: 'comment-komero-vous-aide',
        heading: 'Comment Komero vous aide',
        paragraphs: [
          'Le Starter Pack fournit un QR code à imprimer et un lien pour le comptoir, et Komero prépare des brouillons de réponses que vous validez avant publication. Voir [les avis Google](/avis-google-ia) et [les tarifs](/tarifs).',
        ],
      },
    ],
    faq: [
      {
        id: 'offrir-rabais-echange-avis',
        question: "Peut-on offrir un rabais en échange d'un avis ?",
        answer: "Non, Google l'interdit et les avis concernés peuvent être supprimés.",
      },
      {
        id: 'demander-a-tous-les-clients',
        question: 'Faut-il demander à tous les clients ?',
        answer: 'Oui, à tous, pas seulement aux plus satisfaits.',
      },
      {
        id: 'avis-aident-ressortir-google-maps',
        question: 'Les avis aident-ils à ressortir dans Google Maps ?',
        answer:
          "Ils font partie des signaux de visibilité locale, parmi d'autres. Aucun résultat précis ne peut être garanti.",
      },
    ],
  },
  {
    path: '/blog/jours-feries-geneve-horaires-google',
    slug: 'jours-feries-geneve-horaires-google',
    city: 'Genève',
    category: 'Fiche Google',
    seoTitle: '31 décembre 2026 à Genève : férié, magasins jusqu’à 17 h',
    seoDescription:
      'Oui, le jeudi 31 décembre 2026 est férié à Genève. Les magasins peuvent ouvrir jusqu’à 17 h. Horaires du 1er et du 2 janvier, et jours fériés 2027.',
    keywords: [
      '31 décembre Genève jour férié',
      'jours fériés Genève 2027',
      'jours fériés Genève commerces',
      'horaires Google Genève',
      'Jeûne genevois fiche Google',
      'Restauration de la République 31 décembre',
    ],
    h1: 'Jours fériés à Genève : le 31 décembre, les dates 2027 et vos horaires Google',
    excerpt:
      'Le 31 décembre est férié à Genève. Ce que cela change pour votre commerce, les neuf jours fériés du canton, les dates 2027 et une méthode pour garder des horaires Google exacts.',
    datePublished: '2026-12-19',
    dateModified: '2026-12-29',
    dateLabelFr: '19 décembre 2026',
    readingTimeMinutes: 3,
    headerImage: {
      src: '/images/blog/geneve-jet-d-eau-quais.png',
      alt: 'Illustration des quais de Genève et du Jet d’eau',
      caption: 'Genève, d’où viennent vos clients',
      width: 1600,
      height: 900,
    },
    topCallout: {
      title: 'Vous tenez un commerce à Genève\u00a0?',
      text: 'Vos clients vérifient vos horaires sur Google avant de se déplacer. Demandez un bilan gratuit de votre fiche : vous le recevez par e-mail sous 24 h, sans engagement.',
      ctaLabel: 'Recevoir mon Radar Quartier gratuit',
    },
    intro:
      'Oui, le jeudi 31 décembre 2026 est un jour férié officiel dans le canton de Genève : on y célèbre la Restauration de la République. Les magasins ont tout de même le droit d’ouvrir ce jour-là, jusqu’à 17 h. Pour un commerçant, le piège est ailleurs : un client qui se déplace pour trouver une porte fermée alors que Google annonçait « ouvert » ne revient pas toujours. À Genève, le risque est plus grand qu’ailleurs en Suisse : le canton a deux jours fériés qu’on ne trouve pas chez ses voisins, le Jeûne genevois et le 31 décembre. Cet article fait le tour des jours fériés qui comptent pour un commerce genevois et d’une méthode simple pour que votre fiche Google ne vous trahisse pas.',
    sections: [
      {
        id: 'le-31-decembre-a-geneve',
        heading: 'Le 31 décembre à Genève : ouvert ou fermé ?',
        table: {
          headers: ['Date', 'Magasins à Genève'],
          rows: [
            ['Jeudi 31 décembre 2026 (férié)', 'Ouverture possible jusqu’à 17 h'],
            ['Vendredi 1er janvier 2027 (férié)', 'Fermés en règle générale'],
            ['Samedi 2 janvier 2027 (non férié)', 'Horaires habituels du samedi'],
          ],
        },
        paragraphsAfterTable: [
          'Sources : canton de Genève, communiqué du 3 novembre 2026 sur l’ouverture des commerces pendant les fêtes, et liste officielle des jours fériés (ge.ch). Certains magasins, notamment en gare, suivent d’autres horaires.',
        ],
        paragraphs: [
          'En règle générale, les magasins genevois restent fermés les jours fériés. Le 31 décembre fait exception : la loi cantonale sur les heures d’ouverture des magasins autorise l’ouverture jusqu’à 17 h. Rien ne vous y oblige, c’est à vous de décider.',
          'Dans les deux cas, indiquez-le sur votre fiche Google avec un horaire exceptionnel : « fermé », ou votre heure de fermeture réelle. Si vous faites travailler du personnel ce jour-là, vérifiez les conditions auprès de l’inspection cantonale du travail (OCIRT).',
        ],
      },
      {
        id: 'les-neuf-jours-feries-du-canton-de-geneve',
        heading: 'Les neuf jours fériés du canton de Genève',
        paragraphs: [
          'La loi genevoise sur les jours fériés en déclare neuf : le 1er janvier, le Vendredi saint, le lundi de Pâques, l’Ascension, le lundi de Pentecôte, le 1er août, le Jeûne genevois, Noël et le 31 décembre. Sur ces neuf jours, deux sont propres à Genève.',
        ],
        listItems: [
          'Le Jeûne genevois tombe le jeudi qui suit le premier dimanche de septembre. Il ne concerne que le canton de Genève. Les autres cantons romands ont un autre repère en septembre, le Jeûne fédéral.',
          'La Restauration de la République se fête le 31 décembre, le même jour que la Saint-Sylvestre, et c’est un jour férié à Genève. Beaucoup de commerçants pensent à Noël et au 1er janvier, et oublient que la veille est fériée elle aussi.',
        ],
      },
      {
        id: 'le-calendrier-2027-pour-votre-fiche-google',
        heading: 'Le calendrier 2027 pour votre fiche Google',
        table: {
          headers: ['Jour férié', 'Date en 2027'],
          rows: [
            ['Nouvel An', 'vendredi 1er janvier'],
            ['Vendredi saint', 'vendredi 26 mars'],
            ['Lundi de Pâques', 'lundi 29 mars'],
            ['Ascension', 'jeudi 6 mai'],
            ['Lundi de Pentecôte', 'lundi 17 mai'],
            ['1er août', 'dimanche 1er août'],
            ['Jeûne genevois', 'jeudi 9 septembre'],
            ['Noël', 'samedi 25 décembre'],
            ['Restauration de la République', 'vendredi 31 décembre'],
          ],
        },
        paragraphsAfterTable: [
          'Ces dates sont celles publiées par la Ville de Genève. Vérifiez toujours le calendrier officiel avant de les reporter dans votre fiche.',
        ],
      },
      {
        id: 'pourquoi-les-horaires-google-comptent-autant',
        heading: 'Pourquoi les horaires Google comptent autant',
        paragraphs: [
          'Quand quelqu’un cherche « boulangerie ouverte » ou « coiffeur près de moi », Google affiche directement dans les résultats si un commerce est ouvert ou fermé. Des horaires faux ont un double effet : le client déçu laisse parfois un avis à une étoile, et vous perdez la visite de celui qui aurait poussé votre porte.',
        ],
        optionalStorefrontImage: {
          src: '/images/blog/commerce-geneve-vitrine-ferme.jpg',
          alt: 'Panneau d’horaires exceptionnels sur la vitrine d’un commerce à Genève',
          caption: 'Un panneau ne remplace pas la fiche Google',
          available: false,
        },
      },
      {
        id: 'une-methode-en-trois-temps',
        heading: 'Une méthode en trois temps',
        listOrdered: true,
        listItems: [
          'Une fois par an, en janvier. Reportez les jours fériés de l’année dans votre agenda et repérez ceux qui tombent un jour d’ouverture habituel.',
          'Une semaine avant chaque jour férié. Ouvrez votre fiche Google, ajoutez les horaires exceptionnels du jour (fermé ou horaires réduits) et vérifiez qu’ils s’affichent.',
          'Le lendemain. Repérez les avis du week-end ou du pont : un client qui s’est plaint d’une porte fermée mérite une réponse polie et rapide.',
        ],
        inlineImage: {
          src: '/images/blog/fiche-google-horaires-exceptionnels.png',
          alt: 'Exemple d’horaires exceptionnels ajoutés sur une fiche Google',
          caption:
            'Les horaires exceptionnels dans Google (exemple illustratif, valeurs fictives)',
          width: 1200,
          height: 675,
        },
      },
      {
        id: 'ou-komero-vous-aide',
        heading: 'Où Komero vous aide',
        paragraphs: [
          'Komero tient un calendrier cantonal et vous alerte à l’avance pour confirmer vos horaires Google en un clic. Rien n’est publié sans votre validation. Vous gardez la main, et l’oubli du Jeûne genevois ne se produit plus.',
        ],
      },
    ],
    faq: [
      {
        id: 'le-31-decembre-est-il-ferie-a-geneve',
        question: 'Le 31 décembre est-il férié à Genève ?',
        answer:
          'Oui, y compris le jeudi 31 décembre 2026. Le canton de Genève célèbre ce jour-là la Restauration de la République. C’est l’un de ses neuf jours fériés officiels.',
      },
      {
        id: 'magasins-ouverts-31-decembre-geneve',
        question: 'Les magasins sont-ils ouverts le 31 décembre à Genève ?',
        answer:
          'Ils peuvent ouvrir jusqu’à 17 h, mais chaque commerce choisit. Vérifiez l’horaire du magasin avant de vous déplacer.',
      },
      {
        id: 'le-2-janvier-est-il-ferie-a-geneve',
        question: 'Le 2 janvier est-il férié à Genève ?',
        answer:
          'Non, sauf quand le 1er janvier tombe un dimanche. En 2027, le 1er janvier est un vendredi : le samedi 2 janvier est un jour ordinaire à Genève. Dans le canton de Vaud, en revanche, il est férié.',
      },
      {
        id: 'date-jeune-genevois-2027',
        question: 'Quelle est la date du Jeûne genevois en 2027 ?',
        answer:
          'Le jeudi 9 septembre 2027. Il tombe chaque année le jeudi qui suit le premier dimanche de septembre.',
      },
      {
        id: 'indiquer-jour-ferie-fiche-google',
        question: 'Comment indiquer un jour férié sur sa fiche Google ?',
        answer:
          'Ouvrez votre fiche Google, modifiez les horaires, puis ajoutez un horaire exceptionnel à la date voulue : fermé ou horaires réduits.',
      },
    ],
  },
  {
    path: '/blog/repondre-avis-google-lausanne',
    slug: 'repondre-avis-google-lausanne',
    city: 'Lausanne',
    category: 'Avis Google',
    seoTitle: 'Gestion des avis Google à Lausanne : méthode et modèles',
    seoDescription:
      'Gérer vos avis Google à Lausanne : seul, avec un outil ou une agence ? Méthode en quinze minutes par semaine, huit modèles et faux avis.',
    keywords: [
      'gestion avis Google Lausanne',
      'avis Google Lausanne',
      'répondre avis Google commerce',
      'modèles réponses avis Google',
      'faux avis Google commerce',
    ],
    h1: 'Gestion des avis Google à Lausanne : la méthode pour les commerçants',
    excerpt:
      'Une routine de quinze minutes par semaine, huit modèles de réponses à adapter et la marche à suivre face à un avis injuste, pour les commerces lausannois.',
    datePublished: '2026-12-19',
    dateModified: '2026-12-31',
    dateLabelFr: '19 décembre 2026',
    readingTimeMinutes: 10,
    headerImage: {
      src: '/images/blog/lausanne-cathedrale-vue-ville.png',
      alt: 'Illustration de Lausanne avec sa cathédrale, la colline et le lac Léman',
      caption: 'Lausanne, ses commerçants et leurs clients',
      width: 1600,
      height: 900,
    },
    transparencyNotice: "Transparence : Komero publie l'un des outils évoqués.",
    topCallout: {
      title: 'Vous tenez un commerce à Lausanne\u00a0?',
      text: 'Recevez gratuitement votre note et votre nombre d’avis Google, comparés à ceux des commerces proches. Le bilan arrive par e-mail sous 24 h, sans engagement.',
      ctaLabel: 'Recevoir mon Radar Quartier gratuit',
    },
    intro:
      'Entre Saint-François, le Flon et Ouchy, un avis Google arrive souvent en plein service, quand personne n’a le temps d’y répondre. Le soir, l’énergie manque, et trois jours plus tard la réponse paraît tardive. Gérer ses avis Google à Lausanne demande surtout une habitude : un créneau fixe, une méthode courte et quelques modèles. Voici les trois.',
    authorNote:
      'Je suis Olivier, cofondateur de Komero. J’ai passé quinze ans dans le commerce spécialisé et j’ai encadré des magasins en Suisse romande, à Genève et à Vésenaz. Je sais ce qu’est une journée où l’on n’a pas une minute pour ouvrir Google. La méthode ci-dessous part de là : peu de temps, mais chaque semaine.',
    sections: [
      {
        id: 'en-bref',
        heading: 'La gestion des avis Google, en bref',
        paragraphs: [
          'Gérer ses avis Google, c’est faire quatre choses régulièrement. Pour un commerce de quartier, quinze minutes par semaine suffisent souvent.',
        ],
        listItems: [
          'Suivre : savoir qu’un avis vient d’arriver, sans ouvrir votre fiche dix fois par jour.',
          'Répondre : à tous si possible, aux avis critiques d’abord.',
          'Récolter : demander un avis à vos clients, sans rien offrir en échange.',
          'Signaler : les avis qui ne respectent pas le règlement de Google, et seulement ceux-là.',
        ],
      },
      {
        id: 'seul-avec-un-outil-ou-une-agence',
        heading: 'Seul, avec un outil ou avec une agence : que choisir à Lausanne ?',
        paragraphs: [
          'Tout dépend du nombre d’avis que vous recevez et du temps dont vous disposez. Commencez par la solution la plus simple : vous pourrez toujours en changer.',
        ],
        table: {
          headers: ['Votre situation', 'Ce qui convient le mieux'],
          rows: [
            ['Quelques avis par mois, et un moment calme dans la semaine', 'Le faire vous-même. C’est gratuit depuis votre fiche Google, avec la méthode et les modèles de cet article.'],
            ['Des avis chaque semaine, mais pas le temps d’y répondre', 'Un outil qui prépare les réponses. Vous gardez la main : vous relisez et vous validez. Komero en fait partie, dès 24 CHF par mois.'],
            ['Plusieurs adresses, ou une réputation à redresser', 'Une agence qui s’occupe de tout. C’est plus cher en général, mais vous déléguez aussi la stratégie.'],
          ],
        },
        paragraphsAfterTable: [
          'Avant de signer avec un prestataire, posez trois questions. Qui valide les réponses avant leur publication ? Restez-vous propriétaire de votre fiche Google ? Pouvez-vous arrêter quand vous voulez ? Et passez votre chemin si l’on vous propose d’acheter des avis ou si l’on vous garantit la première place.',
        ],
      },
      {
        id: 'pourquoi-repondre-meme-a-un-bon-avis',
        heading: 'Pourquoi répondre, même à un bon avis',
        paragraphs: [
          'Votre réponse s’adresse à l’auteur de l’avis, mais aussi à tous ceux qui hésitent encore à pousser votre porte. Elle montre que quelqu’un tient la maison et écoute, ce que les étoiles seules ne disent pas.',
          'Avant de commencer, vérifiez que votre fiche Google est bien validée : sans cette étape, Google ne permet pas de répondre aux avis.',
        ],
        optionalStorefrontImage: {
          src: '/images/blog/commerce-lausanne-comptoir.jpg',
          alt: 'Commerçant lausannois qui consulte un avis Google sur son téléphone',
          caption: 'Quelques minutes suffisent avec une méthode',
          available: false,
        },
      },
      {
        id: 'quels-clients-selon-votre-quartier',
        heading: 'Adaptez vos réponses à votre clientèle lausannoise',
        paragraphs: [
          'À Lausanne, 43 % des habitants sont de nationalité étrangère (Ville de Lausanne, chiffres 2025), et la ville accueille aussi des étudiants et des visiteurs. Vos avis n’arrivent donc pas tous en français. Le bon réflexe : répondre dans la langue du client quand vous le pouvez, sinon en français simple.',
        ],
        table: {
          headers: ['Votre clientèle', 'Ce qu’il faut préparer'],
          rows: [
            ['Des habitués du quartier', 'Un ton chaleureux et un détail personnel, jamais un texte passe-partout.'],
            ['Des clients de passage au centre-ville', 'Des réponses courtes, et des horaires toujours justes sur votre fiche.'],
            ['Des touristes, à Ouchy ou près de la gare', 'Un modèle court en anglais, prêt à adapter.'],
            ['Des étudiants', 'Une réponse simple et directe, en français ou en anglais.'],
          ],
        },
      },
      {
        id: 'avis-selon-votre-quartier',
        heading: 'Vos avis changent selon votre quartier',
        paragraphs: [
          'Un commerce d’Ouchy et un salon de Sous-Gare ne parlent pas aux mêmes clients. Voici où porter votre attention.',
        ],
        table: {
          headers: ['Votre emplacement et vos clients', 'Ce que votre réponse doit montrer'],
          rows: [
            ['Centre, Palud, rue de Bourg : passants, clients des jours de marché', 'Vos horaires et vos moments calmes'],
            ['Flon : sorties, soirées, groupes', 'L’accueil et l’attente aux heures de pointe'],
            ['Ouchy : touristes, promeneurs du week-end', 'Une réponse dans la langue du client'],
            ['Sous-Gare : habitués du quartier', 'Un ton personnel, un détail de la visite'],
            ['Proche des hautes écoles : étudiants, clientèle internationale', 'Une réponse courte, en français ou en anglais'],
          ],
        },
        paragraphsAfterTable: [
          'Citez votre quartier quand c’est naturel, par exemple « au plaisir de vous revoir à Ouchy ». Inutile de le répéter dans chaque réponse : vos clients le remarqueraient.',
        ],
      },
      {
        id: 'gerer-ses-avis-en-quinze-minutes-par-semaine',
        heading: 'Gérer ses avis Google en quinze minutes par semaine',
        listOrdered: true,
        listItems: [
          'Choisissez un créneau fixe et calme, par exemple le mardi matin avant l’ouverture.',
          'Commencez par les avis critiques : ce sont ceux qui inquiètent le plus un futur client.',
          'Répondez ensuite aux avis positifs, en reprenant un mot du client.',
          'Notez ce qui revient souvent (attente, horaires, accueil au téléphone) : vous tenez votre liste d’améliorations.',
          'Terminez en demandant un avis à quelques clients satisfaits de la semaine, sans rien offrir en échange. Voir [récolter des avis Google en Suisse romande](/blog/recolter-avis-google-suisse-romande).',
        ],
      },
      {
        id: 'exemple-quinze-minutes',
        heading: 'Exemple : quinze minutes un lundi matin',
        paragraphs: ['Prenons une boutique fictive du centre, avec quatre nouveaux avis.'],
        listOrdered: true,
        listItems: [
          'Deux étoiles, « personne pour me conseiller samedi ». On commence par lui : « Merci de nous l’avoir dit. Samedi, nous n’étions pas assez nombreux pour bien vous conseiller, et j’en suis désolé. Passez me voir en semaine, je prendrai le temps qu’il faut. »',
          'Cinq étoiles, avec un commentaire sur un cadeau. On reprend le détail : « Ravi que le cadeau ait plu ! Merci d’avoir pris le temps de nous l’écrire. »',
          'Cinq étoiles en anglais. On répond en anglais, en une ou deux phrases.',
          'Quatre étoiles sans texte. Un simple merci suffit.',
        ],
        paragraphsAfterList: [
          'Reste une note à garder : si l’attente du samedi revient trois fois dans le mois, le problème n’est plus l’avis, c’est le planning.',
        ],
      },
      {
        id: 'repondre-depuis-votre-fiche-google',
        heading: 'Où répondre à un avis sur Google, pas à pas',
        listOrdered: true,
        listItems: [
          'Connectez-vous au compte Google qui gère votre commerce, puis ouvrez votre fiche d’établissement.',
          'Choisissez « Voir les avis ».',
          'À côté de l’avis, sélectionnez « Répondre », écrivez votre texte, puis validez.',
          'Patientez : Google vérifie chaque réponse avant de l’afficher. C’est souvent l’affaire de quelques minutes, parfois beaucoup plus. Vous pourrez ensuite la corriger ou la supprimer.',
          'Le client est prévenu de votre réponse et peut modifier sa note. Un mot juste peut donc tout changer.',
        ],
      },
      {
        id: 'la-methode-en-quatre-etapes',
        heading: 'Écrire une bonne réponse en quatre étapes',
        listOrdered: true,
        listItems: [
          'Remerciez en citant un détail. « Merci pour votre passage » ne suffit pas. Reprenez un mot du client : la coupe, le plat, l’accueil.',
          'Reconnaissez le problème sans vous justifier. Dites ce que vous avez compris, sans accuser le client ni vous défendre point par point.',
          'Proposez une suite concrète : un contact direct, un geste, une invitation à revenir. Ne promettez que ce que vous pouvez tenir.',
          'Restez court : trois à cinq phrases, sans coordonnées du client ni détails sur sa visite.',
        ],
      },
      {
        id: 'huit-modeles-a-adapter',
        heading: 'Huit modèles de réponses à adapter',
        paragraphs: [
          'Ces textes sont des points de départ. Changez au moins un détail à chaque fois : une réponse copiée-collée se repère vite.',
        ],
        models: [
          {
            heading: 'Avis positif',
            text: '« Merci beaucoup pour votre message. Votre mot sur l’accueil fera plaisir à toute l’équipe. Au plaisir de vous revoir bientôt ! »',
          },
          {
            heading: 'Étoiles seules, sans commentaire',
            text: '« Merci d’avoir pris un instant pour nous noter. Si quelque chose vous a particulièrement plu, ou manqué, nous serons heureux de le savoir. À bientôt ! »',
          },
          {
            heading: 'Restaurant ou café, attente trop longue',
            text: '« Merci de nous l’avoir écrit. L’attente a été trop longue ce jour-là, et nous en sommes désolés. Nous revoyons notre organisation aux heures de pointe et espérons vous accueillir dans de meilleures conditions. »',
          },
          {
            heading: 'Boutique, article indisponible',
            text: '« Merci pour votre retour, et désolés que vous soyez reparti sans votre article. Appelez-nous avant votre prochaine visite : nous vérifierons le stock et le mettrons de côté si nous l’avons. »',
          },
          {
            heading: 'Salon de coiffure ou institut, résultat décevant',
            text: '« Merci pour votre franchise. Nous sommes désolés que le résultat ne corresponde pas à votre attente. Contactez-nous directement : nous aimerions en parler avec vous et trouver une solution. »',
          },
          {
            heading: 'Avis mitigé',
            text: '« Merci pour cet avis, qui nous aide à progresser. Nous retenons votre remarque sur les horaires. Contents que le reste de votre visite se soit bien passé, et à bientôt nous l’espérons. »',
          },
          {
            heading: 'Avis positif en anglais',
            text: '« Thank you for your kind words! We are delighted you enjoyed your visit. We hope to see you again next time you are in Lausanne. »',
          },
          {
            heading: 'Avis critique en anglais',
            text: '« Thank you for your feedback. We are sorry your visit did not meet your expectations. Please contact us directly so that we can make things right. »',
          },
        ],
        inlineImage: {
          src: '/images/blog/avis-google-exemple-reponse.png',
          alt: 'Exemple de réponse à un avis Google',
          caption: 'Un avis et sa réponse (exemple illustratif, valeurs fictives)',
          width: 1200,
          height: 675,
        },
      },
      {
        id: 'que-faire-face-a-un-faux-avis',
        heading: 'Que faire face à un avis injuste ou faux ?',
        paragraphs: [
          'Un avis sévère n’est pas forcément un faux avis. Google ne retire pas un avis parce qu’il déplaît, seulement s’il ne respecte pas son règlement. Vous pouvez alors le signaler depuis votre fiche.',
        ],
        listOrdered: true,
        listItems: [
          'Cherchez d’abord s’il correspond à une vraie visite : date, produit, membre de l’équipe cité.',
          'Si rien ne correspond, répondez calmement : « Nous ne retrouvons pas votre visite. Pouvez-vous nous contacter directement ? »',
          'Signalez l’avis à Google s’il est injurieux, hors sujet ou manifestement faux, et gardez une capture d’écran.',
          'N’accusez jamais l’auteur en public. Les prochains clients jugeront votre calme.',
        ],
      },
      {
        id: 'chantage-aux-avis',
        heading: 'On vous réclame de l’argent pour retirer des avis ?',
        paragraphs: [
          'Une série d’avis à une étoile tombe d’un coup, puis un message propose de les effacer contre paiement : c’est du chantage. Google demande de ne pas payer et de ne pas répondre à l’auteur du message.',
        ],
        listItems: [
          'Faites tout de suite des captures d’écran des messages, avec la date, l’heure et l’expéditeur.',
          'Copiez le lien de chaque avis suspect.',
          'Remplissez le formulaire de Google réservé à l’extorsion, dans l’aide de Google Business Profile.',
        ],
      },
      {
        id: 'les-erreurs-a-eviter',
        heading: 'Les erreurs à éviter',
        listItems: [
          'Coller le même texte sous tous les avis.',
          'Répondre à chaud, le soir d’une mauvaise journée.',
          'Citer le nom complet du client ou les détails de sa commande : c’est une question de protection des données.',
          'Offrir une remise contre un avis, ce que Google interdit.',
          'Laisser un avis critique sans réponse pendant des semaines.',
        ],
      },
      {
        id: 'ce-que-komero-prend-en-charge',
        heading: 'Ce que Komero prend en charge',
        paragraphs: [
          'Komero est un outil de gestion des avis Google pour les commerces indépendants, à Lausanne et en Suisse romande. Il prépare un brouillon de réponse pour chaque avis. Vous relisez, vous ajustez si besoin et vous publiez. Rien ne part sans votre validation. Voir [les réponses aux avis Google](/avis-google-ia) et [les tarifs](/tarifs).',
          'Concrètement, cela se passe en trois temps. Vous recevez d’abord [un bilan gratuit](/#audit-gratuit) par e-mail, sous 24 h. Nous en parlons ensuite quinze minutes au téléphone, si vous le souhaitez. Vous pouvez alors essayer Komero : les 5 premiers commerces suisses ont [30 jours offerts](/lancement), sans carte bancaire, et l’essai s’arrête tout seul.',
          'Komero démarre : nous n’avons pas encore de résultats de clients à vous montrer. L’essai sert à juger avec vos propres chiffres.',
          'Pour aller plus loin, suivez aussi nos [7 actions pour mieux ressortir sur Google Maps à Lausanne](/blog/referencement-google-maps-lausanne).',
        ],
      },
    ],
    faq: [
      {
        id: 'cout-gestion-avis-google-lausanne',
        question: 'Combien coûte la gestion des avis Google à Lausanne ?',
        answer:
          'Rien si vous le faites vous-même : répondre depuis votre fiche Google est gratuit. Un outil comme Komero coûte dès 24 CHF par mois, sans engagement. Pour une agence, demandez un devis qui précise le nombre de réponses et qui les valide.',
      },
      {
        id: 'repondre-a-tous-les-avis',
        question: 'Faut-il répondre à tous les avis Google ?',
        answer:
          'Oui, dans la mesure du possible. Si le temps manque, commencez par les avis critiques, puis par les plus récents.',
      },
      {
        id: 'delai-pour-repondre',
        question: 'En combien de temps faut-il répondre ?',
        answer:
          'Visez deux jours pour un avis critique et une semaine pour les autres. Une réponse tardive vaut mieux que pas de réponse.',
      },
      {
        id: 'supprimer-un-avis-negatif',
        question: 'Peut-on faire supprimer un avis négatif ?',
        answer:
          'Seulement s’il ne respecte pas le règlement de Google, et c’est Google qui décide. Sinon, une réponse posée reste votre meilleure option.',
      },
      {
        id: 'avis-et-classement-google-maps',
        question: 'Répondre aux avis améliore-t-il ma place sur Google Maps ?',
        answer:
          'Personne ne peut garantir une position. Des avis réguliers et des réponses soignées rendent surtout votre fiche plus convaincante pour ceux qui la consultent.',
      },
      {
        id: 'confier-avis-a-un-collaborateur',
        question: 'Puis-je confier mes avis Google à un collaborateur ?',
        answer:
          'Oui. Ajoutez-le comme gestionnaire de votre fiche Google : il répond avec son propre compte, sans connaître votre mot de passe. Vous pouvez retirer son accès à tout moment. Convenez avec lui des avis qu’il traite seul et de ceux qu’il vous montre avant.',
      },
      {
        id: 'langue-de-reponse-lausanne',
        question: 'Dans quelle langue répondre à Lausanne ?',
        answer:
          'Dans celle de l’avis, si vous le pouvez. Sinon, répondez en français simple : la plupart des clients pourront le traduire. Relisez toujours une traduction automatique avant de publier.',
      },
    ],
  },
  {
    path: '/blog/commerce-fribourg-francais-allemand',
    slug: 'commerce-fribourg-francais-allemand',
    city: 'Fribourg',
    category: 'Réseaux sociaux et avis',
    seoTitle: 'Commerce à Fribourg : avis et posts en deux langues',
    seoDescription:
      'Fribourg est bilingue : comment répondre à vos avis Google et publier sur les réseaux en français et en allemand, sans doubler votre temps de travail.',
    keywords: [
      'commerce Fribourg bilingue',
      'avis Google français allemand Fribourg',
      'posts réseaux sociaux bilingues Suisse',
      'Fribourg Freiburg commerçants',
    ],
    h1: 'Commerce à Fribourg : répondre en français et en allemand, sans doubler votre travail',
    excerpt:
      'La règle d’or pour répondre aux avis Google et publier sur Instagram et Facebook en français et en allemand à Fribourg, sans doubler votre charge de travail.',
    datePublished: '2026-12-19',
    dateModified: '2026-12-20',
    dateLabelFr: '19 décembre 2026',
    readingTimeMinutes: 3,
    headerImage: {
      src: '/images/blog/fribourg-vieille-ville-pont.png',
      alt: 'Illustration de la vieille ville de Fribourg, de son pont et de la Sarine',
      caption: 'Fribourg / Freiburg, une ville, deux langues',
      width: 1600,
      height: 900,
    },
    intro:
      'Fribourg s’écrit Freiburg en allemand, et les deux versions sont officielles. Pour un commerçant de la ville ou du canton, cela change une chose très concrète : vos clients vous écrivent en français ou en allemand, et ils remarquent la langue de votre réponse. Cet article propose une règle simple pour tenir les deux langues sans y passer vos soirées.',
    sections: [
      {
        id: 'un-canton-a-deux-langues',
        heading: 'Un canton à deux langues',
        paragraphs: [
          'Le canton de Fribourg a deux langues officielles, le français et l’allemand. En 2024, 68,3 % de sa population avait le français comme langue principale et 25,1 % l’allemand ou le suisse allemand. Un quart des clients potentiels lit donc en allemand, et le canton est l’un des trois cantons officiellement bilingues de Suisse, avec Berne et le Valais.',
          'Pour un commerce, cela veut dire une chose simple : répondre dans la langue du client est la marque d’attention la plus visible que vous puissiez faire. Pour vous organiser au quotidien, reprenez la méthode de notre guide sur la [gestion des avis Google à Lausanne](/blog/repondre-avis-google-lausanne) : elle vaut aussi à Fribourg.',
        ],
      },
      {
        id: 'la-regle-dor-la-langue-de-lavis',
        heading: 'La règle d’or : la langue de l’avis',
        listItems: [
          'Avis en français, réponse en français. Avis en allemand, réponse en allemand. Pas de traduction dans l’autre langue, qui allonge la réponse et ne sert à personne.',
          'Allemand standard à l’écrit. Même si le client écrit en dialecte, une réponse en allemand standard est la norme à l’écrit.',
          'Vouvoiement dans les deux langues. Le « vous » et le « Sie » sont la valeur sûre pour un commerce.',
        ],
        optionalStorefrontImage: {
          src: '/images/blog/commerce-fribourg-vitrine-bilingue.jpg',
          alt: 'Panneau bilingue français-allemand sur la vitrine d’un commerce à Fribourg',
          caption: 'Le bilinguisme se voit dès la vitrine',
          available: false,
        },
      },
      {
        id: 'un-modele-de-reponse-dans-les-deux-langues',
        heading: 'Un modèle de réponse dans les deux langues',
        models: [
          {
            heading: 'En français (exemple).',
            text: 'Merci beaucoup pour votre retour. Nous sommes ravis que l’accueil vous ait plu. Au plaisir de vous revoir bientôt.',
          },
          {
            heading: 'En allemand (Beispiel).',
            text: 'Vielen Dank für Ihre Rückmeldung. Wir freuen uns sehr, dass Ihnen der Empfang gefallen hat. Wir freuen uns auf Ihren nächsten Besuch.',
          },
        ],
        inlineImage: {
          src: '/images/blog/avis-google-bilingue-exemple.png',
          alt: 'Exemple de réponses à un avis en français et à un avis en allemand',
          caption:
            'Chaque avis reçoit une réponse dans sa langue (exemple illustratif, valeurs fictives)',
          width: 1200,
          height: 675,
        },
      },
      {
        id: 'vos-posts-une-langue-ou-deux',
        heading: 'Vos posts : une langue ou deux ?',
        paragraphs: [
          'Pour un post Instagram ou Facebook, deux approches fonctionnent. La première : une seule langue par post, en alternant d’un post à l’autre. La seconde : le même post en deux blocs courts, français puis allemand, séparés par une ligne vide. La seconde est plus longue à écrire mais ne laisse personne de côté. Choisissez-en une et tenez-la pendant un mois avant de juger.',
        ],
      },
      {
        id: 'ce-que-komero-fait-pour-vous',
        heading: 'Ce que Komero fait pour vous',
        paragraphs: [
          'Komero prépare vos réponses aux avis Google dans la langue du client, en français, en allemand, en italien ou en anglais, et vous les validez avant publication. Pour les réseaux, vous partez d’une photo et recevez un post prêt à valider. Rien n’est publié sans votre accord.',
        ],
      },
    ],
  },
];

export const BLOG_ARTICLE_PATHS: readonly BlogArticlePath[] = BLOG_ARTICLES.map(
  (article) => article.path
);

export const BLOG_ROUTE_PATHS: readonly BlogRoutePath[] = [
  BLOG_INDEX_PATH,
  ...BLOG_ARTICLE_PATHS,
];

const BLOG_ARTICLE_BY_PATH: Record<BlogArticlePath, BlogArticle> = {
  '/blog/jours-feries-vaud-lausanne-horaires-google': BLOG_ARTICLES[0],
  '/blog/referencement-google-maps-lausanne': BLOG_ARTICLES[1],
  '/blog/avis-google-valais-commerces-bilingues': BLOG_ARTICLES[2],
  '/blog/recolter-avis-google-suisse-romande': BLOG_ARTICLES[3],
  '/blog/jours-feries-geneve-horaires-google': BLOG_ARTICLES[4],
  '/blog/repondre-avis-google-lausanne': BLOG_ARTICLES[5],
  '/blog/commerce-fribourg-francais-allemand': BLOG_ARTICLES[6],
};

export function isBlogArticlePath(path: string): path is BlogArticlePath {
  return path in BLOG_ARTICLE_BY_PATH;
}

export function isBlogRoutePath(path: string): path is BlogRoutePath {
  return path === BLOG_INDEX_PATH || isBlogArticlePath(path);
}

export function getBlogArticle(path: BlogArticlePath): BlogArticle {
  return BLOG_ARTICLE_BY_PATH[path];
}

export const FEATURED_LATEST_BLOG_PATHS: readonly BlogArticlePath[] = [
  '/blog/referencement-google-maps-lausanne',
  '/blog/avis-google-valais-commerces-bilingues',
  '/blog/recolter-avis-google-suisse-romande',
];

const RELATED_BLOG_ARTICLE_PATHS: Record<
  BlogArticlePath,
  readonly [BlogArticlePath, BlogArticlePath, BlogArticlePath]
> = {
  '/blog/jours-feries-vaud-lausanne-horaires-google': [
    '/blog/jours-feries-geneve-horaires-google',
    '/blog/repondre-avis-google-lausanne',
    '/blog/referencement-google-maps-lausanne',
  ],
  '/blog/referencement-google-maps-lausanne': [
    '/blog/jours-feries-geneve-horaires-google',
    '/blog/repondre-avis-google-lausanne',
    '/blog/recolter-avis-google-suisse-romande',
  ],
  '/blog/avis-google-valais-commerces-bilingues': [
    '/blog/commerce-fribourg-francais-allemand',
    '/blog/repondre-avis-google-lausanne',
    '/blog/recolter-avis-google-suisse-romande',
  ],
  '/blog/recolter-avis-google-suisse-romande': [
    '/blog/repondre-avis-google-lausanne',
    '/blog/referencement-google-maps-lausanne',
    '/blog/avis-google-valais-commerces-bilingues',
  ],
  '/blog/jours-feries-geneve-horaires-google': [
    '/blog/jours-feries-vaud-lausanne-horaires-google',
    '/blog/referencement-google-maps-lausanne',
    '/blog/recolter-avis-google-suisse-romande',
  ],
  '/blog/repondre-avis-google-lausanne': [
    '/blog/recolter-avis-google-suisse-romande',
    '/blog/referencement-google-maps-lausanne',
    '/blog/avis-google-valais-commerces-bilingues',
  ],
  '/blog/commerce-fribourg-francais-allemand': [
    '/blog/avis-google-valais-commerces-bilingues',
    '/blog/jours-feries-geneve-horaires-google',
    '/blog/recolter-avis-google-suisse-romande',
  ],
};

export function getFeaturedLatestBlogArticles(): BlogArticle[] {
  return FEATURED_LATEST_BLOG_PATHS.map((articlePath) => BLOG_ARTICLE_BY_PATH[articlePath]);
}

export function getRelatedBlogArticles(path: BlogArticlePath): BlogArticle[] {
  return RELATED_BLOG_ARTICLE_PATHS[path].map((relatedPath) => BLOG_ARTICLE_BY_PATH[relatedPath]);
}
