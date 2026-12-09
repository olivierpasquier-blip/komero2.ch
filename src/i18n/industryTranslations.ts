import type { Language } from '../config/siteConfig';
import type { FaqEntry } from '../lib/seo';

export type IndustryRoutePath =
  | '/metiers/boulangerie-patisserie'
  | '/metiers/salon-coiffure-beaute'
  | '/metiers/restaurant-cafe'
  | '/metiers/caviste-epicerie-fine'
  | '/metiers/boutique-independante';

export const INDUSTRY_ROUTE_PATHS: readonly IndustryRoutePath[] = [
  '/metiers/boulangerie-patisserie',
  '/metiers/salon-coiffure-beaute',
  '/metiers/restaurant-cafe',
  '/metiers/caviste-epicerie-fine',
  '/metiers/boutique-independante',
] as const;

export type IndustryIconId = 'bakery' | 'salon' | 'restaurant' | 'wine' | 'retail';

export interface IndustryMockupAction {
  id: string;
  tabLabel: string;
  channelTag: string;
  customerName: string;
  timestamp: string;
  incomingLabel: string;
  incomingText: string;
  aiDraftLabel: string;
  aiDraftText: string;
  metaNote: string;
  ctaIdle: string;
  ctaDone: string;
  doneSubtext: string;
}

export interface IndustryDailyMoment {
  timeBadge: string;
  title: string;
  toolBadge: string;
  beforeText: string;
  afterText: string;
  resultTag: string;
}

export interface IndustryPageCopy {
  path: IndustryRoutePath;
  icon: IndustryIconId;
  name: string;
  shortSubtitle: string;
  badge: string;
  h1: string;
  subtitle: string;
  heroHighlights: readonly [string, string, string];
  trustLine: string;
  mockup: {
    browserUrl: string;
    shopName: string;
    shopMeta: string;
    kpiA: string;
    kpiB: string;
    actions: readonly [IndustryMockupAction, IndustryMockupAction];
  };
  moments: readonly [IndustryDailyMoment, IndustryDailyMoment, IndustryDailyMoment];
  faqs: readonly [FaqEntry, FaqEntry, FaqEntry];
}

export interface IndustrySectionUi {
  radarCta: string;
  startCta: string;
  previewBadge: string;
  momentsKicker: string;
  momentsHeading: string;
  momentsSubtitle: string;
  beforeLabel: string;
  afterLabel: string;
  offerKicker: string;
  offerTitle: string;
  offerBody: string;
  offerEssentielLine: string;
  offerPremiumLine: string;
  offerRadarNote: string;
  offerFoot: string;
  faqKicker: string;
  faqHeading: string;
  otherIndustriesKicker: string;
  otherIndustriesHeading: string;
  discoverLabel: string;
}

export interface IndustryTranslationsBundle {
  ui: IndustrySectionUi;
  items: Record<IndustryRoutePath, IndustryPageCopy>;
}

export const INDUSTRY_TRANSLATIONS: Record<Language, IndustryTranslationsBundle> = {
  fr: {
    ui: {
      radarCta: 'Recevoir mon Radar Quartier gratuit',
      startCta: 'Démarrer (7 jours gratuits)',
      previewBadge: 'Aperçu de l’interface',
      momentsKicker: '3 moments clés du quotidien · Avant / Après en 2 min/jour',
      momentsHeading: 'Ce qui change concrètement dans votre commerce dès la 1re semaine',
      momentsSubtitle:
        'Pensé pour les commerçants et artisans indépendants en Suisse : zéro jargon technique, pilotable sur PC au comptoir ou sur mobile (PWA).',
      beforeLabel: 'Avant Komero',
      afterLabel: 'Avec Komero (2 min/jour)',
      offerKicker: 'Starter Pack Contacts & Avis Google offert · Radar Quartier inclus',
      offerTitle: 'Essentiel 19,90 CHF/mois ou Premium 49,90 CHF/mois — 7 jours gratuits',
      offerBody:
        'Testez librement pendant 7 jours (0 CHF débité), sans engagement et conforme à la nLPD suisse et au RGPD européen.',
      offerEssentielLine:
        'Essentiel (19,90 CHF / mois) : Gestion Fiche Google & jours fériés, Avis Google IA, Réseaux Sociaux Express & Starter Pack Contacts & Avis Google offert.',
      offerPremiumLine:
        'Premium (49,90 CHF / mois) : tout Essentiel + SMS automatique sur appel manqué en 12 s, Campagnes Promo Flash SMS (STOP inclus) & Veille Concurrence.',
      offerRadarNote:
        'Vous voulez d’abord voir où vous vous situez face aux commerces de votre NPA ? Demandez votre Radar Quartier gratuit.',
      offerFoot: 'Sans engagement · Résiliable en 1 clic · Hébergement Europe · Conforme nLPD & RGPD',
      faqKicker: 'Questions fréquentes métier',
      faqHeading: 'Les réponses claires avant de démarrer en Suisse',
      otherIndustriesKicker: 'Autres métiers accompagnés en Suisse',
      otherIndustriesHeading: 'Komero s’adapte à chaque commerce de quartier',
      discoverLabel: 'Voir la page métier',
    },
    items: {
      '/metiers/boulangerie-patisserie': {
        path: '/metiers/boulangerie-patisserie',
        icon: 'bakery',
        name: 'Boulangerie & Pâtisserie',
        shortSubtitle: 'Rush midi, paniers invendus SMS & fériés suisses',
        badge: 'Boulangerie & Pâtisserie · Suisse',
        h1: 'Rattrapez chaque commande au rush du midi et écoulez vos invendus du soir en 1 clic.',
        subtitle:
          'Pendant que vous servez au comptoir, Komero répond par SMS en 12 s aux appels manqués, vend vos paniers du soir par SMS Flash et propulse votre boulangerie dans le Top 3 Google Maps & ChatGPT de votre NPA.',
        heroHighlights: [
          'SMS appel manqué en 12 s au rush',
          'Paniers invendus écoulés par SMS Flash',
          'Starter Pack Contacts & Avis Google offert',
        ],
        trustLine:
          '19,90 ou 49,90 CHF/mois · 7 jours d’essai gratuit · Conforme nLPD & RGPD · PC & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/boulangerie',
          shopName: 'Boulangerie du Lac · 1003 Lausanne',
          shopMeta: '4,9★ Google Maps · Top 3 NPA 1003 · 184 clients SMS',
          kpiA: 'SMS appel manqué : 12 s',
          kpiB: 'Paniers soir vendus : 100 %',
          actions: [
            {
              id: 'missed-call',
              tabLabel: 'Appel manqué (12h15)',
              channelTag: 'Répondeur SMS · 12 s',
              customerName: 'Lukas M.',
              timestamp: '12h15 · Rush comptoir',
              incomingLabel: 'Appel manqué détecté + réponse client',
              incomingText:
                '« Bonjour, il vous reste une tresse au beurre et 2 tartelettes aux framboises pour 17h30 ? »',
              aiDraftLabel: 'Réponse SMS prête à valider (1 clic)',
              aiDraftText:
                'Bonjour Lukas, merci pour votre appel ! Votre tresse au beurre et vos 2 tartelettes sont réservées au comptoir jusqu’à 18h30. À tout à l’heure — Boulangerie du Lac.',
              metaNote: 'SMS envoyé automatiquement en 12 s · Conforme nLPD',
              ctaIdle: 'Envoyer la confirmation SMS',
              ctaDone: 'Confirmation envoyée à Lukas M.',
              doneSubtext: 'Commande sauvegardée · Client rassuré sans quitter la caisse',
            },
            {
              id: 'flash-sms',
              tabLabel: 'Invendus SMS Flash (17h30)',
              channelTag: 'Promo Flash SMS · 142/150 car.',
              customerName: 'Camille R. + 183 fidèles',
              timestamp: '17h30 · Fin de journée',
              incomingLabel: 'Objectif du jour',
              incomingText:
                '8 paniers surprise pains au levain & viennoiseries du jour à écouler avant 19h00.',
              aiDraftLabel: 'Campagne SMS Flash prête (STOP inclus)',
              aiDraftText:
                'Boulangerie du Lac (1003): 8 paniers anti-gaspi du soir à 12 CHF dès 17h45. Répondez OUI pour réserver le vôtre ! STOP au 36180',
              metaNote: '132 / 150 car. · Mention STOP conforme · 95 % lus en 3 min',
              ctaIdle: 'Lancer le SMS Flash (184 contacts)',
              ctaDone: 'SMS Flash envoyé à 184 clients',
              doneSubtext: '8 paniers réservés en 14 min · Zéro gaspillage',
            },
          ],
        },
        moments: [
          {
            timeBadge: '12h15 · Rush du midi',
            title: 'Appels manqués au comptoir rattrapés en 12 secondes',
            toolBadge: 'Répondeur SMS IA',
            beforeText:
              'Queue jusqu’à la porte : le téléphone sonne dans le vide, les commandes de gâteaux ou de tresses partent chez le concurrent d’à côté.',
            afterText:
              'Un SMS chaleureux part en 12 s avec vos horaires et permet au client d’écrire sa commande. Vous validez en 1 clic dès que la file se calme.',
            resultTag: '100 % des appels rattrapés sans interrompre le service',
          },
          {
            timeBadge: '17h30 · Paniers du soir',
            title: 'Écoulez vos invendus par SMS Flash (150 car. max + STOP)',
            toolBadge: 'Campagnes Promo Flash SMS',
            beforeText:
              'Pains spéciaux et pâtisseries du jour restent sur les étagères à la fermeture ou sont bradés avec de lourdes commissions sur des applis tierces.',
            afterText:
              'Vous envoyez en 1 clic un SMS court conforme STOP à votre fichier clients constitué au comptoir : vos habitués du quartier passent tout récupérer.',
            resultTag: '0 % de commission · 95 % de SMS lus en moins de 3 min',
          },
          {
            timeBadge: 'Veille de jour férié · 2 min',
            title: 'Horaires jours fériés suisses & avis Google toujours impeccables',
            toolBadge: 'Fiche Google & Avis IA',
            beforeText:
              'À l’Ascension, Pentecôte ou au 1er Août, Google affiche de mauvais horaires et vos avis 5★ restent sans réponse faute de temps.',
            afterText:
              'Horaires exceptionnels mis à jour en 1 clic sur Google Maps et réponses locales rédigées par l’IA pour grimper dans le Top 3 Google & ChatGPT.',
            resultTag: 'Signal fort Google Maps · Note 4,8★ préservée',
          },
        ],
        faqs: [
          {
            id: 'bakery-faq-1',
            question: 'Comment constituer ma liste SMS clients sans ralentir la file au comptoir ?',
            answer:
              'Le Starter Pack Contacts & Avis Google est offert dès votre inscription (Essentiel 19,90 CHF/mois ou Premium 49,90 CHF/mois). Vos clients scannent le chevalet QR code au comptoir en 15 secondes, laissent leur prénom, leur numéro (opt-in conforme nLPD) et sont guidés vers un avis Google 5★.',
          },
          {
            id: 'bakery-faq-2',
            question: 'Mes SMS Flash pour paniers invendus respectent-ils la loi suisse (nLPD & STOP) ?',
            answer:
              'Oui. Chaque campagne SMS est calibrée sous 150 caractères, inclut automatiquement la mention de désinscription STOP et s’adresse uniquement aux clients ayant donné leur accord explicite au comptoir. Toutes les données sont hébergées en Europe.',
          },
          {
            id: 'bakery-faq-3',
            question: 'Puis-je mettre à jour mes horaires d’ouverture pour les jours fériés cantonaux ?',
            answer:
              'Oui, dès la formule Essentiel à 19,90 CHF/mois : vous activez ou ajustez vos horaires pour le 1er Août, le Jeûne fédéral, l’Ascension ou vos vacances annuelles en 1 clic depuis votre téléphone, sans ouvrir la console complexe de Google.',
          },
        ],
      },

      '/metiers/salon-coiffure-beaute': {
        path: '/metiers/salon-coiffure-beaute',
        icon: 'salon',
        name: 'Salon de Coiffure & Beauté',
        shortSubtitle: 'Appels bac à shampoing, créneaux creux SMS & avant/après',
        badge: 'Salon de Coiffure & Beauté · Suisse',
        h1: 'Ne perdez plus un rendez-vous au bac à shampoing et remplissez vos créneaux creux par SMS.',
        subtitle:
          'Mains dans la couleur ou en soin ? Komero rattrape vos appels manqués par SMS en 12 s, remplit un créneau annulé en 1 clic et publie vos photos avant/après sur Instagram, Facebook & Google en 15 secondes.',
        heroHighlights: [
          'SMS appel manqué en 12 s en plein soin',
          'Créneaux creux remplis par SMS Flash',
          'Avant/après publié en 15 s sur IG, FB & Google',
        ],
        trustLine:
          '19,90 ou 49,90 CHF/mois · 7 jours d’essai gratuit · Conforme nLPD & RGPD · PC & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/coiffure',
          shopName: 'Salon Atelier Lumière · 1205 Genève',
          shopMeta: '4,9★ Google Maps · Top 3 NPA 1205 · 215 clientes SMS',
          kpiA: 'Appel rattrapé : 12 s',
          kpiB: 'Créneau rempli : 18 min',
          actions: [
            {
              id: 'shampoo-call',
              tabLabel: 'Appel en plein soin',
              channelTag: 'Répondeur SMS · 12 s',
              customerName: 'Elena V.',
              timestamp: '10h40 · Bac à shampoing',
              incomingLabel: 'Appel manqué + message reçu',
              incomingText:
                '« Bonjour ! Auriez-vous une disponibilité vendredi matin pour un balayage + coupe ? »',
              aiDraftLabel: 'Réponse SMS prête en 1 clic',
              aiDraftText:
                'Bonjour Elena, j’étais en soin ! Il me reste vendredi à 09h30 pour votre balayage + coupe. Souhaitez-vous que je vous bloque ce créneau ? — Atelier Lumière',
              metaNote: 'Lien de réservation ou réponse SMS directe · Conforme nLPD',
              ctaIdle: 'Bloquer et envoyer le SMS',
              ctaDone: 'SMS envoyé à Elena V.',
              doneSubtext: 'Rendez-vous balayage confirmé · 165 CHF de chiffre sauvegardé',
            },
            {
              id: 'before-after',
              tabLabel: 'Post Avant/Après (15 s)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Camille R. (accord photo)',
              timestamp: '14h20 · Fin de coiffage',
              incomingLabel: 'Photo prise au téléphone dans le salon',
              incomingText:
                'Balayage blond polaire naturel + brushing souple · NPA 1205 Genève',
              aiDraftLabel: 'Légende + hashtags locaux générés par l’IA',
              aiDraftText:
                'Éclat naturel & douceur au salon cette semaine ✨ Balayage sur mesure réalisé avec soin à Genève (1205). Envie de lumière pour la saison ? #CoiffeurGenève #BalayageSuisse #SalonDeQuartier',
              metaNote: 'Publié simultanément sur Instagram, Facebook et votre Fiche Google',
              ctaIdle: 'Publier sur IG, FB & Google',
              ctaDone: 'Publié sur les 3 réseaux',
              doneSubtext: 'Visibilité locale renforcée sur Google Maps & Instagram',
            },
          ],
        },
        moments: [
          {
            timeBadge: '10h40 · Mains au bac',
            title: 'Chaque appel manqué en plein soin reçoit un SMS en 12 s',
            toolBadge: 'Répondeur SMS IA',
            beforeText:
              'Impossible de décrocher les mains dans le shampoing ou la coloration : la cliente appelle le salon suivant sur Google Maps.',
            afterText:
              'Komero envoie un SMS immédiat en 12 s avec votre lien de prise de rendez-vous ou recueille la demande par écrit. Vous confirmez entre deux clientes.',
            resultTag: 'Zéro rendez-vous perdu pendant vos prestations',
          },
          {
            timeBadge: 'Mardi 13h30 · Désistement',
            title: 'Remplissez vos créneaux creux en 20 minutes par SMS Flash',
            toolBadge: 'Campagnes Promo Flash SMS',
            beforeText:
              'Un désistement de dernière minute laisse 2 heures vides dans votre agenda et plombe la rentabilité de la journée.',
            afterText:
              'Un SMS ciblé conforme STOP part à votre fichier clientes fidèles : « 1 créneau libéré aujourd’hui à 15h30 ». Le fauteuil se remplit en quelques minutes.',
            resultTag: 'Agenda complet même après un désistement imprévu',
          },
          {
            timeBadge: '15 s après le brushing',
            title: 'Photo avant/après publiée sur Instagram, Facebook & Google',
            toolBadge: 'Réseaux Sociaux Express',
            beforeText:
              'Vos plus belles coupes dorment dans la galerie photo de votre téléphone par manque de temps pour rédiger des posts le soir.',
            afterText:
              'Prenez la photo au salon : Komero rédige la légende, ajoute les hashtags de votre ville suisse et publie en 15 s sur vos 3 canaux.',
            resultTag: 'Vitrine active sur Instagram, Google Maps & ChatGPT',
          },
        ],
        faqs: [
          {
            id: 'salon-faq-1',
            question: 'Komero fonctionne-t-il avec mon outil de réservation en ligne actuel ?',
            answer:
              'Oui. Vous indiquez simplement le lien de votre agenda en ligne (Salonkee, Treatwell, Planity ou votre site) dans Komero : il est inséré automatiquement dans vos SMS sur appel manqué et vos campagnes créneaux creux.',
          },
          {
            id: 'salon-faq-2',
            question: 'Comment obtenir plus d’avis Google 5★ de mes clientes satisfaites ?',
            answer:
              'Le Starter Pack Contacts & Avis Google offert inclut votre chevalet QR code à poser à la caisse ou au miroir. Vos clientes scannent en 15 secondes, rejoignent votre fichier SMS (nLPD) et déposent un avis Google qui fait remonter votre salon dans le Top 3 local.',
          },
          {
            id: 'salon-faq-3',
            question: 'Combien coûte Komero pour un salon indépendant en Suisse ?',
            answer:
              'Deux formules transparentes sans engagement avec 7 jours d’essai gratuit : Essentiel à 19,90 CHF/mois (Fiche Google, Avis IA, Réseaux Sociaux Express & Starter Pack) ou Premium à 49,90 CHF/mois (avec SMS appels manqués 12 s, SMS Flash créneaux creux et Veille locale).',
          },
        ],
      },

      '/metiers/restaurant-cafe': {
        path: '/metiers/restaurant-cafe',
        icon: 'restaurant',
        name: 'Restaurant & Café',
        shortSubtitle: 'Plat du jour 11h15, réservations SMS & Top 3 Google Maps',
        badge: 'Restaurant & Café · Suisse',
        h1: 'Publiez votre plat du jour à 11h15 et ne ratez plus une table pendant le coup de feu.',
        subtitle:
          'En cuisine ou en salle, Komero diffuse la photo du plat du jour en 15 s, rattrape par SMS en 12 s les appels de réservation manqués et répond à 100 % de vos avis Google pour dominer Google Maps & ChatGPT.',
        heroHighlights: [
          'Plat du jour publié en 15 s à 11h15',
          'Réservations manquées rattrapées en 12 s',
          'Top 3 Google Maps & ChatGPT local',
        ],
        trustLine:
          '19,90 ou 49,90 CHF/mois · 7 jours d’essai gratuit · Conforme nLPD & RGPD · PC & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/restaurant',
          shopName: 'Bistrot du Marché · 1004 Lausanne',
          shopMeta: '4,8★ Google Maps · 312 avis · Top 3 NPA 1004',
          kpiA: 'Post plat du jour : 15 s',
          kpiB: 'Tables rattrapées : 100 %',
          actions: [
            {
              id: 'daily-dish',
              tabLabel: 'Plat du jour (11h15)',
              channelTag: 'IG + FB + Google Posts',
              customerName: 'Cuisine du jour',
              timestamp: '11h15 · Avant le service',
              incomingLabel: 'Photo prise au passe-plat sur mobile',
              incomingText:
                'Filets de perche du lac meunière, pommes allumettes & salade fraîche · 26 CHF',
              aiDraftLabel: 'Post local prêt en 15 secondes',
              aiDraftText:
                'Au menu ce midi au Bistrot du Marché 🍽️ Filets de perche du lac façon meunière, tout juste préparés en cuisine (26 CHF). Terrasse ouverte dès 11h45 ! #LausanneFood #PlatDuJour #BistrotSuisse',
              metaNote: 'Publication simultanée Instagram, Facebook & Fiche Google Maps',
              ctaIdle: 'Publier le plat du jour',
              ctaDone: 'Plat du jour publié (IG, FB & Google)',
              doneSubtext: 'Visible par les travailleurs et habitants du quartier avant midi',
            },
            {
              id: 'review-reply',
              tabLabel: 'Avis Google 5★ (1 clic)',
              channelTag: 'Avis Google IA · SEO local',
              customerName: 'Camille R.',
              timestamp: 'Il y a 18 min · Google Maps',
              incomingLabel: 'Nouvel avis client 5★ reçu',
              incomingText:
                '« Accueil adorable en terrasse, filets de perche excellents et service rapide pour la pause de midi ! »',
              aiDraftLabel: 'Réponse IA personnalisée (mots-clés locaux)',
              aiDraftText:
                'Un grand merci Camille pour votre visite au Bistrot du Marché à Lausanne ! Toute l’équipe est ravie que nos filets de perche et notre terrasse vous aient plu. Au plaisir de vous revoir très vite.',
              metaNote: 'Anonymisé nLPD · Booste Google Maps & recommandations ChatGPT',
              ctaIdle: 'Publier la réponse en 1 clic',
              ctaDone: 'Réponse publiée sur Google',
              doneSubtext: 'Taux de réponse 100 % · Signal fort pour Google Maps',
            },
          ],
        },
        moments: [
          {
            timeBadge: '11h15 · Mise en place',
            title: 'Photo du plat du jour publiée en 15 s avant le déjeuner',
            toolBadge: 'Réseaux Sociaux Express',
            beforeText:
              'L’ardoise est prête à 11h15, mais personne n’a le temps d’écrire un post Instagram, Facebook et Google avant l’arrivée des premiers clients.',
            afterText:
              'Un cliché au téléphone suffit : Komero rédige la légende gourmande avec les hashtags de votre quartier et publie partout en 15 secondes.',
            resultTag: 'Les actifs du NPA choisissent votre table dès 11h30',
          },
          {
            timeBadge: '12h30 · Coup de feu',
            title: 'Réservations manquées en plein service rattrapées par SMS',
            toolBadge: 'Répondeur SMS IA',
            beforeText:
              'En plein service du midi, les appels pour réserver le soir sonnent dans le vide : des tables de 4 à 6 couverts filent ailleurs.',
            afterText:
              'Un SMS part automatiquement en 12 s avec votre lien de réservation ou une confirmation directe par SMS. Vous validez entre deux tables.',
            resultTag: 'Plus aucune table perdue pendant le service',
          },
          {
            timeBadge: '15h00 · Fin de service (2 min)',
            title: 'Réponses aux avis Google en 1 clic pour dominer Google Maps & ChatGPT',
            toolBadge: 'Avis Google IA & Fiche Google',
            beforeText:
              'Les avis s’accumulent sans réponse et un avis mitigé passe inaperçu pendant plusieurs jours, freinant votre classement local.',
            afterText:
              'Alerte SMS immédiate sur avis critique et réponses naturelles en 1 clic enrichies des mots-clés de votre cuisine et de votre ville.',
            resultTag: 'Top 3 Google Maps & recommandé par les recherches IA',
          },
        ],
        faqs: [
          {
            id: 'resto-faq-1',
            question: 'En quoi Komero aide-t-il mon restaurant à ressortir sur Google Maps et ChatGPT ?',
            answer:
              'Google Maps et les moteurs IA comme ChatGPT privilégient les établissements avec des avis récents auxquels le gérant répond, des horaires fiables et des photos fraîches. Komero automatise ces 3 signaux en 2 minutes par jour.',
          },
          {
            id: 'resto-faq-2',
            question: 'Puis-je utiliser mon lien TheFork, Local.ch ou mon propre formulaire dans le SMS appel manqué ?',
            answer:
              'Oui, vous personnalisez librement le SMS envoyé en 12 secondes lors d’un appel manqué : lien de réservation en ligne ou invitation à indiquer le nombre de couverts et l’heure directement par SMS.',
          },
          {
            id: 'resto-faq-3',
            question: 'Le chevalet QR code au comptoir fonctionne-t-il aussi sur les tables ou avec l’addition ?',
            answer:
              'Absolument. Le Starter Pack Contacts & Avis Google offert se pose au comptoir, près du terminal de paiement ou sur les tables pour récolter des avis Google 5★ et bâtir un fichier SMS fidèle (nLPD) pour annoncer vos soirées spéciales.',
          },
        ],
      },

      '/metiers/caviste-epicerie-fine': {
        path: '/metiers/caviste-epicerie-fine',
        icon: 'wine',
        name: 'Caviste & Épicerie Fine',
        shortSubtitle: 'Photos d’arrivages 15 s, QR avis 5★ & soirées dégustation SMS',
        badge: 'Caviste & Épicerie Fine · Suisse',
        h1: 'Partagez chaque arrivage en 15 s et remplissez vos dégustations par SMS.',
        subtitle:
          'Mettez en valeur vos crus suisses, fromages affinés et produits du terroir sur Instagram, Facebook et Google Maps, bâtissez votre fichier VIP au comptoir (nLPD) et invitez vos habitués en 1 clic.',
        heroHighlights: [
          'Photo d’arrivage publiée en 15 s',
          'Collecte contacts & avis 5★ au comptoir (nLPD)',
          'Invitations dégustation envoyées par SMS',
        ],
        trustLine:
          '19,90 ou 49,90 CHF/mois · 7 jours d’essai gratuit · Conforme nLPD & RGPD · PC & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/caviste',
          shopName: 'Cave & Épicerie du Vignoble · 1800 Vevey',
          shopMeta: '4,9★ Google Maps · 162 clients VIP SMS · NPA 1800',
          kpiA: 'Post arrivage : 15 s',
          kpiB: 'Dégustation : Complet',
          actions: [
            {
              id: 'tasting-sms',
              tabLabel: 'Invitation dégustation SMS',
              channelTag: 'Promo Flash SMS · 140/150 car.',
              customerName: 'Lukas M. + 161 VIP',
              timestamp: 'Jeudi 16h00 · Fichier comptoir',
              incomingLabel: 'Événement boutique à remplir',
              incomingText:
                'Dégustation Chasselas de Lavaux & fromages d’alpage vendredi 17h30–20h00 (18 places).',
              aiDraftLabel: 'SMS VIP prêt à envoyer (STOP inclus)',
              aiDraftText:
                'Cave du Vignoble (Vevey): Vendredi 17h30, dégustation Chasselas de Lavaux & fromages d’alpage offerte aux fidèles. Répondez OUI ! STOP 36180',
              metaNote: '142 / 150 car. · Opt-in comptoir nLPD · 95 % d’ouverture',
              ctaIdle: 'Inviter mes 162 clients VIP',
              ctaDone: '162 invitations SMS envoyées',
              doneSubtext: '18 places confirmées en 25 min · Panier moyen boosté',
            },
            {
              id: 'arrival-post',
              tabLabel: 'Arrivage terroir (15 s)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Elena V. (avis 5★ récent)',
              timestamp: '10h15 · Déballage caisses',
              incomingLabel: 'Photo de bouteille & étal prise au comptoir',
              incomingText:
                'Nouveau millésime Pinot Noir du Valais & truffes fraîches en boutique cette semaine.',
              aiDraftLabel: 'Légende + hashtags locaux rédigés par l’IA',
              aiDraftText:
                'Nouvel arrivage en cave à Vevey ✨ Le nouveau millésime de Pinot Noir du Valais vient d’arriver en boutique, parfait pour vos tablées du week-end. Conseils accords sur place ! #CavisteVevey #VinsSuisses #EpicerieFine',
              metaNote: 'Publié sur Instagram, Facebook & Google Business en 1 clic',
              ctaIdle: 'Publier l’arrivage en 1 clic',
              ctaDone: 'Arrivage publié sur 3 canaux',
              doneSubtext: 'Fiche Google & réseaux animés sans quitter la boutique',
            },
          ],
        },
        moments: [
          {
            timeBadge: '10h15 · Nouvel arrivage',
            title: 'Photo d’arrivage publiée en 15 s sur vos réseaux & Google',
            toolBadge: 'Réseaux Sociaux Express',
            beforeText:
              'De superbes cuvées et produits fins arrivent chaque semaine, mais seuls les passants devant la vitrine le savent.',
            afterText:
              'Photographiez la bouteille ou l’étal : Komero rédige un texte soigné avec les accords et publie sur Instagram, Facebook et Google Maps en 15 s.',
            resultTag: 'Vos nouveautés créent du passage dès le jour même',
          },
          {
            timeBadge: 'Passage en caisse · 15 s',
            title: 'Collecte de contacts & avis 5★ au comptoir via QR code (nLPD)',
            toolBadge: 'Starter Pack offert',
            beforeText:
              'Vos clients repartent ravis de vos conseils, mais vous n’avez ni leur avis Google ni un moyen simple de les prévenir des arrivages.',
            afterText:
              'Grâce au chevalet QR code Starter Pack Contacts & Avis Google au comptoir, vous récoltez des avis 5★ et un fichier client SMS 100 % conforme nLPD.',
            resultTag: 'Fichier clients propriétaire & note Google exemplaire',
          },
          {
            timeBadge: 'Jeudi 16h · Soirée dégustation',
            title: 'Remplissez vos dégustations et ventes privées en 1 SMS',
            toolBadge: 'Campagnes Promo Flash SMS',
            beforeText:
              'Les newsletters finissent dans les spams et vos dégustations du vendredi manquent parfois de participants.',
            afterText:
              'Un SMS court et élégant part à vos clients fidèles du quartier : taux de lecture de 95 % en 3 minutes et réponses immédiates.',
            resultTag: 'Dégustations complètes & clients fidélisés toute l’année',
          },
        ],
        faqs: [
          {
            id: 'wine-faq-1',
            question: 'Le ton des textes IA convient-il à une cave ou une épicerie fine haut de gamme ?',
            answer:
              'Oui. Lors de la mise en route (en 10 minutes), Komero calibre le ton exact de votre maison (chaleureux, terroir, gastronomique ou sobre) pour vos posts d’arrivages, vos réponses aux avis Google et vos invitations SMS.',
          },
          {
            id: 'wine-faq-2',
            question: 'Mon fichier clients SMS m’appartient-il intégralement en conformité avec la nLPD ?',
            answer:
              'Oui à 100 %. Chaque contact est collecté avec consentement explicite au comptoir (nLPD / revDSG & RGPD), hébergé en Europe, jamais partagé avec des tiers et exportable à tout moment.',
          },
          {
            id: 'wine-faq-3',
            question: 'Que se passe-t-il si un client appelle pendant que je conseille en boutique ?',
            answer:
              'Avec la formule Premium (49,90 CHF/mois), Komero envoie un SMS automatique en 12 secondes pour indiquer que vous êtes en conseil client et lui permettre de demander la disponibilité d’un vin ou d’un panier garni.',
          },
        ],
      },

      '/metiers/boutique-independante': {
        path: '/metiers/boutique-independante',
        icon: 'retail',
        name: 'Boutique Indépendante',
        shortSubtitle: 'Nouveautés multi-canaux, horaires 1 clic & relance fidèles SMS',
        badge: 'Boutique Indépendante · Suisse',
        h1: 'Faites entrer les habitants de votre quartier en boutique en 2 minutes par jour.',
        subtitle:
          'Mode, déco, fleuriste, librairie ou concept store : Komero diffuse vos nouveautés sur Instagram, Facebook & Google, tient vos horaires exceptionnels à jour en 1 clic et relance vos clients fidèles par SMS.',
        heroHighlights: [
          'Nouveautés publiées sur IG, FB & Google',
          'Horaires exceptionnels & fériés à jour en 1 clic',
          'Relance clients fidèles par SMS (STOP & nLPD)',
        ],
        trustLine:
          '19,90 ou 49,90 CHF/mois · 7 jours d’essai gratuit · Conforme nLPD & RGPD · PC & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/boutique',
          shopName: 'Boutique L’Atelier · 2000 Neuchâtel',
          shopMeta: '4,9★ Google Maps · Fiche 96 % · 195 fidèles SMS',
          kpiA: 'IG + FB + Google : 15 s',
          kpiB: 'Horaires Maps : À jour',
          actions: [
            {
              id: 'new-collection',
              tabLabel: 'Nouveauté vitrine (15 s)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Nouvelle vitrine',
              timestamp: '09h30 · Ouverture boutique',
              incomingLabel: 'Photo prise devant votre étalage',
              incomingText:
                'Nouvelle sélection céramique artisanale & bouquets de saison fraîchement arrivés.',
              aiDraftLabel: 'Post multi-canaux généré par Komero',
              aiDraftText:
                'Nouveauté en boutique cette semaine ! Venez découvrir notre sélection fraîchement arrivée en magasin à Neuchâtel. ✨ #CommerceLocal #Artisanat #BoutiqueDeQuartier',
              metaNote: 'Synchronisé sur Instagram, Facebook et votre Fiche Google Maps',
              ctaIdle: 'Publier sur IG, FB & Google',
              ctaDone: 'Nouveauté publiée sur 3 canaux',
              doneSubtext: 'Vitrine digitale active · Trafic local Google Maps boosté',
            },
            {
              id: 'vip-relaunch',
              tabLabel: 'Relance fidèles SMS',
              channelTag: 'Promo Flash SMS · 136/150 car.',
              customerName: 'Camille R. + 194 fidèles',
              timestamp: 'Mercredi 11h00 · Avant-première',
              incomingLabel: 'Annonce vente privée / journée calme',
              incomingText:
                'Inviter vos clientes fidèles du quartier à découvrir la nouvelle collection avec -15 %.',
              aiDraftLabel: 'SMS fidélité prêt (STOP inclus)',
              aiDraftText:
                'Boutique L’Atelier (2000): Nouvelle collection arrivée ! -15% réservés à nos fidèles jusqu’à samedi sur présentation de ce SMS. STOP 36180',
              metaNote: '138 / 150 car. · Fichier comptoir nLPD · Sans commission',
              ctaIdle: 'Envoyer à mes 195 fidèles',
              ctaDone: 'SMS envoyé à 195 clients fidèles',
              doneSubtext: 'Visites en magasin générées dès l’après-midi',
            },
          ],
        },
        moments: [
          {
            timeBadge: '09h30 · Nouvelle vitrine',
            title: 'Mise en avant des nouveautés sur Instagram, Facebook & Google',
            toolBadge: 'Réseaux Sociaux Express',
            beforeText:
              'Vous recevez de superbes pièces chaque semaine mais manquez d’heures le soir pour animer régulièrement vos réseaux et votre fiche Google.',
            afterText:
              'Une photo prise au comptoir suffit : Komero écrit une légende engageante avec hashtags locaux et publie sur les 3 plateformes en 15 s.',
            resultTag: 'Votre boutique reste présente dans l’esprit du quartier',
          },
          {
            timeBadge: '1 clic · Fériés & soldes',
            title: 'Horaires exceptionnels et fiche Google toujours à jour',
            toolBadge: 'Gestion Fiche Google',
            beforeText:
              'Ouverture spéciale avant Noël, pont férié cantonal ou fermeture inventaire : un mauvais horaire sur Google fait perdre des visites.',
            afterText:
              'Vous mettez à jour vos horaires exceptionnels et votre description IA (750 car.) en 1 clic depuis Komero, synchronisés aussitôt sur Google Maps.',
            resultTag: 'Zéro client devant porte close · SEO local renforcé',
          },
          {
            timeBadge: 'Jour calme · 1 clic',
            title: 'Relance de vos clients fidèles par SMS conforme nLPD',
            toolBadge: 'Starter Pack & SMS Flash',
            beforeText:
              'Face aux géants en ligne, il est difficile de faire revenir vos acheteurs d’un jour sans budget publicitaire lourd.',
            afterText:
              'Le Starter Pack Contacts & Avis Google remplit votre fichier au comptoir et vous permet d’envoyer une offre privée lue à 95 % en 3 minutes.',
            resultTag: 'Clients fidélisés & chiffre d’affaires boosté les jours calmes',
          },
        ],
        faqs: [
          {
            id: 'retail-faq-1',
            question: 'Quels types de boutiques indépendantes utilisent Komero en Suisse ?',
            answer:
              'Fleuristes, boutiques de prêt-à-porter, décoration, librairies, opticiens, bijouteries, concept stores et artisans créateurs : tout commerce de proximité qui veut remonter sur Google Maps et fidéliser sa clientèle locale.',
          },
          {
            id: 'retail-faq-2',
            question: 'Faut-il des compétences en marketing ou un ordinateur spécial ?',
            answer:
              'Non. Komero s’installe en 10 minutes et fonctionne directement sur votre navigateur PC au comptoir ainsi que sur votre smartphone (PWA iOS/Android). Tout se valide en 1 clic en 2 minutes par jour.',
          },
          {
            id: 'retail-faq-3',
            question: 'Puis-je commencer par Essentiel à 19,90 CHF/mois puis passer à Premium ?',
            answer:
              'Oui, sans engagement. Vous profitez de 7 jours d’essai gratuit sur la formule choisie (Essentiel 19,90 CHF/mois ou Premium 49,90 CHF/mois) et pouvez changer ou résilier en 1 clic à tout moment.',
          },
        ],
      },
    },
  },

  de: {
    ui: {
      radarCta: 'Kostenlosen Quartier-Radar anfordern',
      startCta: 'Jetzt starten (7 Tage gratis)',
      previewBadge: 'Vorschau',
      momentsKicker: '3 Schlüsselmomente im Alltag · Vorher / Nachher in 2 Min./Tag',
      momentsHeading: 'Was sich in Ihrem Geschäft ab der ersten Woche konkret verändert',
      momentsSubtitle:
        'Entwickelt für unabhängige Geschäfte und Handwerker in der Schweiz: ohne Fachjargon, direkt am PC an der Theke oder am Handy (PWA).',
      beforeLabel: 'Ohne Komero',
      afterLabel: 'Mit Komero (2 Min./Tag)',
      offerKicker: 'Gratis Starter Pack Kontakte & Google-Bewertungen · Quartier-Radar inklusive',
      offerTitle: 'Basis 19,90 CHF/Monat oder Premium 49,90 CHF/Monat — 7 Tage gratis',
      offerBody:
        'Testen Sie 7 Tage lang unverbindlich (0 CHF Belastung), ohne Vertragsbindung und konform mit dem Schweizer revDSG und der DSGVO.',
      offerEssentielLine:
        'Basis (19,90 CHF / Monat): Pflege Google-Unternehmensprofil & Feiertage, Google-Bewertungen KI, Social Media Express & gratis Starter Pack Kontakte & Google-Bewertungen.',
      offerPremiumLine:
        'Premium (49,90 CHF / Monat): alles aus Basis + automatische SMS bei verpasstem Anruf in 12 Sek., SMS-Flash-Aktionen (inkl. STOP) & lokale Marktbeobachtung.',
      offerRadarNote:
        'Möchten Sie zuerst sehen, wo Ihr Geschäft in Ihrer PLZ gegenüber der Nachbarschaft steht? Fordern Sie Ihren kostenlosen Quartier-Radar an.',
      offerFoot: 'Ohne Vertragsbindung · Mit 1 Klick kündbar · Hosting Europa · revDSG- & DSGVO-konform',
      faqKicker: 'Häufige Branchenfragen',
      faqHeading: 'Klare Antworten vor Ihrem Start in der Schweiz',
      otherIndustriesKicker: 'Weitere Branchen in der Schweiz',
      otherIndustriesHeading: 'Komero passt sich jedem Quartiergeschäft an',
      discoverLabel: 'Branchenseite ansehen',
    },
    items: {
      '/metiers/boulangerie-patisserie': {
        path: '/metiers/boulangerie-patisserie',
        icon: 'bakery',
        name: 'Bäckerei & Konditorei',
        shortSubtitle: 'Mittagsandrang, Restbestände per SMS & Feiertage',
        badge: 'Bäckerei & Konditorei · Schweiz',
        h1: 'Sichern Sie jede Bestellung im Mittagsandrang und verkaufen Sie Abend-Restbestände mit 1 Klick.',
        subtitle:
          'Während Sie an der Theke bedienen, beantwortet Komero verpasste Anrufe innert 12 Sek. per SMS, verkauft Ihre Abend-Überraschungstüten per SMS-Flash und bringt Ihre Bäckerei in die Top 3 auf Google Maps & ChatGPT Ihrer PLZ.',
        heroHighlights: [
          'Auto-SMS in 12 Sek. im Mittagsandrang',
          'Restbestände am Abend per SMS-Flash verkaufen',
          'Gratis Starter Pack Kontakte & Google-Bewertungen',
        ],
        trustLine:
          '19,90 oder 49,90 CHF/Monat · 7 Tage gratis testen · revDSG- & DSGVO-konform · PC & Handy PWA',
        mockup: {
          browserUrl: 'app.komero.ch/baeckerei',
          shopName: 'Bäckerei Sonnenschein · 8008 Zürich',
          shopMeta: '4,9★ Google Maps · Top 3 PLZ 8008 · 184 SMS-Stammkunden',
          kpiA: 'Anruf-SMS: 12 Sek.',
          kpiB: 'Abend-Säckli: 100 % weg',
          actions: [
            {
              id: 'missed-call',
              tabLabel: 'Verpasster Anruf (12:15)',
              channelTag: 'SMS-Antwort · 12 Sek.',
              customerName: 'Lukas M.',
              timestamp: '12:15 · Mittagsandrang',
              incomingLabel: 'Verpasster Anruf + Kundenantwort',
              incomingText:
                '«Grüezi, haben Sie noch einen Butterzopf und 2 Himbeertörtli für 17:30 Uhr zum Zurücklegen?»',
              aiDraftLabel: 'SMS-Antwort bereit (1 Klick)',
              aiDraftText:
                'Grüezi Lukas, danke für Ihren Anruf! Ihr Butterzopf und 2 Himbeertörtli liegen bis 18:30 Uhr an der Theke bereit. Bis später — Bäckerei Sonnenschein.',
              metaNote: 'Automatische Begrüssungs-SMS in 12 Sek. · revDSG-konform',
              ctaIdle: 'Bestätigung per SMS senden',
              ctaDone: 'SMS an Lukas M. gesendet',
              doneSubtext: 'Bestellung gesichert ohne die Kasse zu verlassen',
            },
            {
              id: 'flash-sms',
              tabLabel: 'Restbestände SMS (17:30)',
              channelTag: 'SMS-Flash · 138/150 Zeichen',
              customerName: 'Camille R. + 183 Kunden',
              timestamp: '17:30 · Feierabend',
              incomingLabel: 'Tagesziel vor Ladenschluss',
              incomingText:
                '8 Anti-Foodwaste-Säckli mit Sauerteigbrot & Gebäck vor 19:00 Uhr im Quartier verkaufen.',
              aiDraftLabel: 'SMS-Flash-Kampagne bereit (inkl. STOP)',
              aiDraftText:
                'Bäckerei Sonnenschein (8008): 8 frische Abend-Säckli für 12 CHF ab 17:45! Mit JA antworten zum Reservieren. STOP an 36180',
              metaNote: '125 / 150 Zeichen · STOP-Vermerk inklusive · 95 % in 3 Min. gelesen',
              ctaIdle: 'SMS-Flash starten (184 Kontakte)',
              ctaDone: 'SMS-Flash an 184 Kunden gesendet',
              doneSubtext: 'Alle 8 Säckli innert 14 Min. reserviert · 0 % Kommission',
            },
          ],
        },
        moments: [
          {
            timeBadge: '12:15 · Mittagsandrang',
            title: 'Verpasste Anrufe an der Theke in 12 Sekunden per SMS auffangen',
            toolBadge: 'KI-SMS-Assistent',
            beforeText:
              'Schlange bis zur Tür: Das Telefon klingelt ins Leere und Torten- oder Zopfbestellungen landen bei der Konkurrenz.',
            afterText:
              'Innert 12 Sek. geht eine freundliche SMS mit Öffnungszeiten und Bestellmöglichkeit raus. Sie bestätigen mit 1 Klick, sobald Ruhe einkehrt.',
            resultTag: '100 % der Anrufe gerettet ohne Stress im Verkauf',
          },
          {
            timeBadge: '17:30 · Abend-Restbestände',
            title: 'Restbestände per SMS-Flash verkaufen (max. 150 Zeichen + STOP)',
            toolBadge: 'SMS-Flash-Aktionen',
            beforeText:
              'Spezialbrote und Patisserie bleiben am Abend liegen oder müssen mit hohen App-Provisionen abgegeben werden.',
            afterText:
              'Ein kurzer, revDSG-konformer SMS-Flash an Ihre eigene Theken-Kundenliste genügt: Ihre Quartier-Stammkunden holen alles direkt ab.',
            resultTag: '0 % Provision · 95 % Leserate in unter 3 Minuten',
          },
          {
            timeBadge: 'Vor Feiertagen · 2 Min.',
            title: 'Schweizer Feiertage & Google-Bewertungen immer aktuell',
            toolBadge: 'Google-Profil & KI-Bewertungen',
            beforeText:
              'An Auffahrt, Pfingsten oder am 1. August zeigt Google falsche Zeiten und 5★-Bewertungen bleiben unbeantwortet.',
            afterText:
              'Sonderöffnungszeiten mit 1 Klick auf Google Maps synchronisiert und lokale KI-Antworten für die Top 3 auf Google & ChatGPT.',
            resultTag: 'Starkes Google-Maps-Signal · 4,8★-Schnitt geschützt',
          },
        ],
        faqs: [
          {
            id: 'bakery-faq-1',
            question: 'Wie baue ich meine SMS-Kundenliste auf, ohne die Schlange an der Theke aufzuhalten?',
            answer:
              'Das Starter Pack Kontakte & Google-Bewertungen ist bei jedem Abo gratis dabei (Basis 19,90 CHF/Mt. oder Premium 49,90 CHF/Mt.). Kunden scannen den QR-Aufsteller an der Theke in 15 Sekunden, tragen sich revDSG-konform ein und werden direkt zu einer Google-Bewertung geführt.',
          },
          {
            id: 'bakery-faq-2',
            question: 'Sind SMS-Flash-Aktionen für Abend-Restbestände in der Schweiz (revDSG) zulässig?',
            answer:
              'Ja. Jede SMS bleibt unter 150 Zeichen, enthält automatisch den STOP-Abmeldehinweis und geht ausschliesslich an Stammkunden mit dokumentiertem Opt-in. Alle Daten werden in Europa gehostet.',
          },
          {
            id: 'bakery-faq-3',
            question: 'Kann ich kantonale Feiertage und Betriebsferien direkt am Handy anpassen?',
            answer:
              'Ja, bereits ab dem Basis-Paket für 19,90 CHF/Monat: Aktualisieren Sie 1. August, Auffahrt, Pfingstmontag oder Ferien mit 1 Klick — ganz ohne komplizierte Google-Menüs.',
          },
        ],
      },

      '/metiers/salon-coiffure-beaute': {
        path: '/metiers/salon-coiffure-beaute',
        icon: 'salon',
        name: 'Coiffeur & Kosmetikstudio',
        shortSubtitle: 'Anrufe am Waschbecken, Lücken per SMS & Vorher/Nachher',
        badge: 'Coiffeur & Kosmetikstudio · Schweiz',
        h1: 'Verlieren Sie keinen Termin mehr am Waschbecken und füllen Sie freie Zeitfenster per SMS.',
        subtitle:
          'Hände in der Farbe oder Behandlung? Komero fängt verpasste Anrufe in 12 Sek. per SMS auf, füllt kurzfristige Terminlücken mit 1 Klick und postet Ihre Vorher/Nachher-Fotos in 15 Sek. auf Instagram, Facebook & Google.',
        heroHighlights: [
          'Auto-SMS in 12 Sek. während der Behandlung',
          'Freie Zeitfenster per SMS-Flash füllen',
          'Vorher/Nachher in 15 Sek. auf IG, FB & Google',
        ],
        trustLine:
          '19,90 oder 49,90 CHF/Monat · 7 Tage gratis testen · revDSG- & DSGVO-konform · PC & Handy PWA',
        mockup: {
          browserUrl: 'app.komero.ch/coiffeur',
          shopName: 'Coiffeur Atelier Seefeld · 8008 Zürich',
          shopMeta: '4,9★ Google Maps · Top 3 PLZ 8008 · 215 SMS-Kundinnen',
          kpiA: 'Anruf-SMS: 12 Sek.',
          kpiB: 'Lücke gefüllt: 18 Min.',
          actions: [
            {
              id: 'shampoo-call',
              tabLabel: 'Anruf beim Waschen',
              channelTag: 'SMS-Antwort · 12 Sek.',
              customerName: 'Elena V.',
              timestamp: '10:40 · Am Waschbecken',
              incomingLabel: 'Verpasster Anruf + Antwort erhalten',
              incomingText:
                '«Hoi! Haben Sie am Freitagmorgen noch einen Termin für Balayage & Schneiden frei?»',
              aiDraftLabel: 'SMS-Antwort bereit (1 Klick)',
              aiDraftText:
                'Grüezi Elena, ich war gerade am Waschbecken! Freitag um 09:30 Uhr ist noch frei für Balayage & Schneiden. Soll ich den Termin fix eintragen? — Atelier Seefeld',
              metaNote: 'Inkl. Buchungslink oder direkter SMS-Bestätigung · revDSG',
              ctaIdle: 'Termin per SMS bestätigen',
              ctaDone: 'SMS an Elena V. gesendet',
              doneSubtext: 'Balayage-Termin gesichert · 185 CHF Umsatz gerettet',
            },
            {
              id: 'before-after',
              tabLabel: 'Vorher/Nachher (15 Sek.)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Camille R. (Foto-OK)',
              timestamp: '14:20 · Nach dem Styling',
              incomingLabel: 'Handyfoto direkt im Salon aufgenommen',
              incomingText:
                'Natürliches Balayage & weiches Styling · PLZ 8008 Zürich Seefeld',
              aiDraftLabel: 'KI-Text & lokale Hashtags in 15 Sek.',
              aiDraftText:
                'Natürlicher Glanz aus unserem Salon im Seefeld ✨ Individuelles Balayage mit viel Liebe zum Detail in Zürich (8008). Lust auf frisches Licht im Haar? #CoiffeurZürich #BalayageSchweiz #Seefeld',
              metaNote: 'Gleichzeitig auf Instagram, Facebook & Google-Profil publiziert',
              ctaIdle: 'Auf IG, FB & Google posten',
              ctaDone: 'Auf allen 3 Kanälen publiziert',
              doneSubtext: 'Stärkere Sichtbarkeit auf Google Maps & Instagram',
            },
          ],
        },
        moments: [
          {
            timeBadge: '10:40 · Am Waschbecken',
            title: 'Jeder verpasste Anruf erhält innert 12 Sekunden eine SMS',
            toolBadge: 'KI-SMS-Assistent',
            beforeText:
              'Mit Farbe an den Händen können Sie nicht abnehmen — die Neukundin ruft direkt den nächsten Coiffeur auf Google Maps an.',
            afterText:
              'Komero sendet nach 12 Sek. eine freundliche SMS mit Ihrem Buchungslink oder nimmt den Terminwunsch schriftlich entgegen.',
            resultTag: 'Keine verlorenen Termine mehr während der Bedienung',
          },
          {
            timeBadge: 'Dienstag 13:30 · Absage',
            title: 'Freie Zeitfenster in 20 Minuten per SMS-Flash füllen',
            toolBadge: 'SMS-Flash-Aktionen',
            beforeText:
              'Eine kurzfristige Absage reisst eine 2-Stunden-Lücke in den Kalender und kostet wertvollen Tagesumsatz.',
            afterText:
              'Eine gezielte SMS (inkl. STOP) an Ihre Stammkundinnen meldet den freien Platz um 15:30 Uhr — der Stuhl ist innert Minuten wieder besetzt.',
            resultTag: 'Voller Terminkalender trotz spontaner Absagen',
          },
          {
            timeBadge: '15 Sek. nach dem Styling',
            title: 'Vorher/Nachher-Foto in 15 Sek. auf Instagram, Facebook & Google',
            toolBadge: 'Social Media Express',
            beforeText:
              'Ihre schönsten Looks bleiben auf dem Handy liegen, weil abends nach Feierabend die Energie zum Posten fehlt.',
            afterText:
              'Foto machen: Komero schreibt die passende Bildunterschrift mit Quartier-Hashtags und postet gleichzeitig auf allen 3 Kanälen.',
            resultTag: 'Aktives Schaufenster auf Instagram, Google Maps & ChatGPT',
          },
        ],
        faqs: [
          {
            id: 'salon-faq-1',
            question: 'Funktioniert Komero mit meinem bestehenden Buchungssystem (z. B. Salonkee oder Treatwell)?',
            answer:
              'Ja. Sie hinterlegen einfach Ihren persönlichen Buchungslink in Komero: Er wird automatisch in jeder Auto-SMS bei verpasstem Anruf und in Ihren SMS-Flash-Aktionen eingebunden.',
          },
          {
            id: 'salon-faq-2',
            question: 'Wie gewinne ich mehr 5★-Google-Bewertungen von zufriedenen Kundinnen?',
            answer:
              'Mit dem kostenlosen Starter Pack Kontakte & Google-Bewertungen stellen Sie den QR-Code an der Kasse auf. Kundinnen scannen in 15 Sekunden, melden sich revDSG-konform für Ihre SMS-Liste an und hinterlassen eine Google-Bewertung.',
          },
          {
            id: 'salon-faq-3',
            question: 'Was kostet Komero für einen Schweizer Coiffeur oder ein Kosmetikstudio?',
            answer:
              'Zwei transparente Pakete ohne Vertragsbindung mit 7 Tagen Gratis-Test: Basis für 19,90 CHF/Monat (Google-Profil, KI-Bewertungen, Social Media & Starter Pack) oder Premium für 49,90 CHF/Monat (inkl. 12-Sek.-SMS, SMS-Flash & Marktbeobachtung).',
          },
        ],
      },

      '/metiers/restaurant-cafe': {
        path: '/metiers/restaurant-cafe',
        icon: 'restaurant',
        name: 'Restaurant & Café',
        shortSubtitle: 'Tagesmenü 11:15, Reservierungen per SMS & Top 3 Maps',
        badge: 'Restaurant & Café · Schweiz',
        h1: 'Posten Sie Ihr Tagesmenü um 11:15 Uhr und verpassen Sie keinen Tisch mehr im Mittagsservice.',
        subtitle:
          'In der Küche oder im Service: Komero veröffentlicht das Tagesmenü in 15 Sek., fängt verpasste Tischreservierungen in 12 Sek. per SMS auf und beantwortet Google-Bewertungen mit 1 Klick für die Top 3 auf Google Maps & ChatGPT.',
        heroHighlights: [
          'Tagesmenü-Foto in 15 Sek. um 11:15 Uhr',
          'Verpasste Reservierungen in 12 Sek. per SMS',
          'Top 3 auf Google Maps & ChatGPT lokal',
        ],
        trustLine:
          '19,90 oder 49,90 CHF/Monat · 7 Tage gratis testen · revDSG- & DSGVO-konform · PC & Handy PWA',
        mockup: {
          browserUrl: 'app.komero.ch/restaurant',
          shopName: 'Bistro am Marktplatz · 4001 Basel',
          shopMeta: '4,8★ Google Maps · 312 Bewertungen · Top 3 PLZ 4001',
          kpiA: 'Menü-Post: 15 Sek.',
          kpiB: 'Tische gerettet: 100 %',
          actions: [
            {
              id: 'daily-dish',
              tabLabel: 'Tagesmenü (11:15)',
              channelTag: 'IG + FB + Google Posts',
              customerName: 'Küchen-Team',
              timestamp: '11:15 · Vor dem Service',
              incomingLabel: 'Foto direkt am Pass aufgenommen',
              incomingText:
                'Eglifilets knusprig gebraten mit Tartarsauce, Salzkartoffeln & Tagessalat · 26 CHF',
              aiDraftLabel: 'Lokaler Post in 15 Sekunden bereit',
              aiDraftText:
                'Heute Mittag im Bistro am Marktplatz 🍽️ Frische Eglifilets mit hausgemachter Tartarsauce und Tagessalat (26 CHF). Terrasse ab 11:45 Uhr offen! #BaselFood #Tagesmenü #QuartierBistro',
              metaNote: 'Gleichzeitig auf Instagram, Facebook & Google Maps veröffentlicht',
              ctaIdle: 'Tagesmenü jetzt posten',
              ctaDone: 'Tagesmenü auf IG, FB & Google live',
              doneSubtext: 'Sichtbar für Büros und Gäste im Quartier vor 12:00 Uhr',
            },
            {
              id: 'review-reply',
              tabLabel: 'Google-Bewertung (1 Klick)',
              channelTag: 'Google-Bewertungen KI',
              customerName: 'Camille R.',
              timestamp: 'Vor 18 Min. · Google Maps',
              incomingLabel: 'Neue 5★-Bewertung eingetroffen',
              incomingText:
                '«Herzlicher Service auf der Terrasse, hervorragende Eglifilets und perfekt für eine schnelle Mittagspause!»',
              aiDraftLabel: 'Personalisierte KI-Antwort (lokale Keywords)',
              aiDraftText:
                'Herzlichen Dank, Camille, für Ihren Besuch im Bistro am Marktplatz in Basel! Es freut unser ganzes Team, dass Ihnen die Eglifilets und unsere Terrasse gefallen haben. Bis ganz bald!',
              metaNote: 'revDSG-anonymisiert · Stärkt Google Maps & ChatGPT-Empfehlungen',
              ctaIdle: 'Antwort mit 1 Klick veröffentlichen',
              ctaDone: 'Antwort auf Google live',
              doneSubtext: '100 % Antwortrate · Top-Signal für lokale Suchanfragen',
            },
          ],
        },
        moments: [
          {
            timeBadge: '11:15 · Mise en place',
            title: 'Tagesmenü-Foto in 15 Sekunden vor dem Mittag publizieren',
            toolBadge: 'Social Media Express',
            beforeText:
              'Das Tagesmenü steht um 11:15 Uhr, aber niemand hat Zeit, vor den ersten Gästen einen ansprechenden Post zu schreiben.',
            afterText:
              'Ein schnelles Handyfoto genügt: Komero schreibt den Text mit lokalen Quartier-Hashtags und postet in 15 Sek. auf Instagram, Facebook & Google.',
            resultTag: 'Gäste aus der PLZ entscheiden sich schon um 11:30 für Sie',
          },
          {
            timeBadge: '12:30 · Stosszeit',
            title: 'Verpasste Reservierungen im Service innert 12 Sek. per SMS retten',
            toolBadge: 'KI-SMS-Assistent',
            beforeText:
              'Während des Mittagsservice klingelt das Telefon für Abendreservationen ins Leere — Gruppen buchen einfach anderswo.',
            afterText:
              'Eine herzliche SMS geht in 12 Sek. mit Ihrem Reservationslink raus oder sammelt Personenzahl & Uhrzeit direkt per SMS.',
            resultTag: 'Kein verlorener Tisch mehr während des Service',
          },
          {
            timeBadge: '15:00 · Nach dem Service (2 Min.)',
            title: 'Google-Bewertungen mit 1 Klick beantworten für Top 3 Google & ChatGPT',
            toolBadge: 'KI-Bewertungen & Google-Profil',
            beforeText:
              'Bewertungen bleiben wochenlang unbeantwortet und kritisches Feedback fällt erst zu spät auf.',
            afterText:
              'Sofortiger SMS-Alarm bei kritischen Bewertungen und 1-Klick-Antworten mit den Schlüsselwörtern Ihrer Küche und Ihrer Stadt.',
            resultTag: 'Top 3 auf Google Maps & sichtbar in KI-Empfehlungen',
          },
        ],
        faqs: [
          {
            id: 'resto-faq-1',
            question: 'Wie hilft Komero meinem Restaurant auf Google Maps und bei ChatGPT weiter oben zu erscheinen?',
            answer:
              'Google Maps und KI-Assistenten wie ChatGPT bevorzugen Restaurants mit aktuellen, beantworteten Bewertungen, korrekten Feiertagszeiten und regelmässigen Fotos. Komero pflegt alle drei Signale in 2 Minuten pro Tag.',
          },
          {
            id: 'resto-faq-2',
            question: 'Kann ich meinen TheFork-, Local.ch- oder Website-Link in der Auto-SMS verwenden?',
            answer:
              'Ja. Sie hinterlegen Ihren bevorzugten Reservationslink oder lassen Gäste Personenzahl und Wunschzeit direkt per SMS zurückschreiben.',
          },
          {
            id: 'resto-faq-3',
            question: 'Eignet sich der QR-Aufsteller aus dem Starter Pack auch für Tische oder die Rechnung?',
            answer:
              'Perfekt. Das gratis Starter Pack Kontakte & Google-Bewertungen funktioniert an der Kasse, am Tresen oder direkt beim Bezahlen für neue 5★-Bewertungen und Ihre eigene SMS-Gästeliste (revDSG).',
          },
        ],
      },

      '/metiers/caviste-epicerie-fine': {
        path: '/metiers/caviste-epicerie-fine',
        icon: 'wine',
        name: 'Weinhandlung & Feinkost',
        shortSubtitle: 'Neuheiten-Fotos 15 Sek., QR 5★ & Degustations-SMS',
        badge: 'Weinhandlung & Feinkost · Schweiz',
        h1: 'Präsentieren Sie jede Wein-Neuheit in 15 Sek. und füllen Sie Ihre Degustationen per SMS.',
        subtitle:
          'Zeigen Sie neue Jahrgänge, Alpkäse und Spezialitäten sofort auf Instagram, Facebook & Google Maps, sammeln Sie VIP-Kontakte und 5★-Bewertungen an der Theke (revDSG) und laden Sie Stammkunden mit 1 Klick ein.',
        heroHighlights: [
          'Neuheiten-Foto in 15 Sek. publiziert',
          'Kontakte & 5★-Bewertungen per QR (revDSG)',
          'Degustations-Einladungen per SMS-Flash',
        ],
        trustLine:
          '19,90 oder 49,90 CHF/Monat · 7 Tage gratis testen · revDSG- & DSGVO-konform · PC & Handy PWA',
        mockup: {
          browserUrl: 'app.komero.ch/weinhandlung',
          shopName: 'Wein & Feinkost Rebberg · 3011 Bern',
          shopMeta: '4,9★ Google Maps · 162 VIP-SMS-Kontakte · PLZ 3011',
          kpiA: 'Neuheiten-Post: 15 Sek.',
          kpiB: 'Degustation: Ausgebucht',
          actions: [
            {
              id: 'tasting-sms',
              tabLabel: 'Degustation per SMS',
              channelTag: 'SMS-Flash · 139/150 Zeichen',
              customerName: 'Lukas M. + 161 VIPs',
              timestamp: 'Donnerstag 16:00 · Kundenliste',
              incomingLabel: 'Laden-Event füllen',
              incomingText:
                'Degustation Walliser Pinot Noir & gereifter Alpkäse am Freitag 17:30–20:00 (18 Plätze).',
              aiDraftLabel: 'VIP-SMS bereit (inkl. STOP)',
              aiDraftText:
                'Wein & Feinkost Rebberg (3011): Fr 17:30 gratis Degustation Walliser Pinot Noir & Alpkäse für Stammkunden! Mit JA reservieren. STOP 36180',
              metaNote: '140 / 150 Zeichen · revDSG Opt-in · 95 % in 3 Min. gelesen',
              ctaIdle: '162 VIP-Kunden einladen',
              ctaDone: '162 SMS-Einladungen gesendet',
              doneSubtext: 'Alle 18 Plätze in 25 Min. vergeben · Höherer Warenkorb',
            },
            {
              id: 'arrival-post',
              tabLabel: 'Neuer Jahrgang (15 Sek.)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Elena V. (5★-Bewertung)',
              timestamp: '10:15 · Wareneingang',
              incomingLabel: 'Foto der Flasche an der Theke',
              incomingText:
                'Frisch eingetroffen: Walliser Petite Arvine & handwerkliche Trüffel-Spezialitäten.',
              aiDraftLabel: 'KI-Text & lokale Hashtags bereit',
              aiDraftText:
                'Frisch im Keller in Bern eingetroffen ✨ Der neue Jahrgang Petite Arvine aus dem Wallis wartet auf Ihre Wochenend-Tafel. Persönliche Beratung direkt im Laden! #WeinhandlungBern #SchweizerWein #Feinkost',
              metaNote: 'Mit 1 Klick auf Instagram, Facebook & Google-Profil veröffentlicht',
              ctaIdle: 'Neuheit mit 1 Klick posten',
              ctaDone: 'Auf allen 3 Kanälen live',
              doneSubtext: 'Google-Profil & Social Media aktuell ohne Mehraufwand',
            },
          ],
        },
        moments: [
          {
            timeBadge: '10:15 · Wareneingang',
            title: 'Foto neuer Weine & Delikatessen in 15 Sek. veröffentlichen',
            toolBadge: 'Social Media Express',
            beforeText:
              'Jede Woche treffen besondere Tropfen und Spezialitäten ein, doch nur zufällige Laufkundschaft erfährt davon.',
            afterText:
              'Flasche oder Theke fotografieren: Komero schreibt Genusstipps mit lokalen Hashtags und postet in 15 Sek. auf Instagram, Facebook & Google.',
            resultTag: 'Neuheiten sorgen noch am selben Tag für Ladenbesuche',
          },
          {
            timeBadge: 'An der Kasse · 15 Sek.',
            title: 'Kontakte & 5★-Bewertungen per QR-Code sammeln (revDSG)',
            toolBadge: 'Gratis Starter Pack',
            beforeText:
              'Kunden gehen begeistert nach Ihrer Beratung, hinterlassen aber selten eine Google-Bewertung oder Kontaktdaten.',
            afterText:
              'Mit dem QR-Aufsteller aus dem Starter Pack Kontakte & Google-Bewertungen sammeln Sie 5★-Bewertungen und Ihre revDSG-konforme VIP-SMS-Liste.',
            resultTag: 'Eigene Stammkunden-Datenbank & Top-Bewertung',
          },
          {
            timeBadge: 'Donnerstag 16:00 · Event',
            title: 'Degustationen & Spezialverkäufe mit 1 SMS füllen',
            toolBadge: 'SMS-Flash-Aktionen',
            beforeText:
              'E-Mail-Newsletter gehen im Postfach unter und Degustationen bleiben unter ihren Möglichkeiten.',
            afterText:
              'Eine kurze, stilvolle SMS erreicht Ihre Stammkunden innert 3 Minuten zu 95 % — Rückmeldungen kommen sofort.',
            resultTag: 'Ausgebuchte Degustationen & treue Stammkundschaft',
          },
        ],
        faqs: [
          {
            id: 'wine-faq-1',
            question: 'Passt der Schreibstil der KI zu einer gehobenen Weinhandlung oder Feinkost-Boutique?',
            answer:
              'Ja. Bei der 10-minütigen Einrichtung legen Sie den genauen Ton Ihres Hauses fest (fachkundig, genussvoll, persönlich oder schlicht) — für Posts, Bewertungsantworten und VIP-SMS.',
          },
          {
            id: 'wine-faq-2',
            question: 'Gehört meine SMS-Kundenliste vollständig mir und entspricht sie dem revDSG?',
            answer:
              'Zu 100 %. Jeder Kontakt wird mit klarem Einverständnis an der Theke erfasst (Schweizer revDSG & DSGVO), in Europa gespeichert, nie weitergegeben und bleibt jederzeit exportierbar.',
          },
          {
            id: 'wine-faq-3',
            question: 'Was passiert bei Anrufen während einer intensiven Kundenberatung?',
            answer:
              'Im Premium-Paket (49,90 CHF/Monat) sendet Komero nach 12 Sekunden automatisch eine höfliche SMS, damit Kunden ihren Weinwunsch oder Geschenkkorb direkt schriftlich anfragen können.',
          },
        ],
      },

      '/metiers/boutique-independante': {
        path: '/metiers/boutique-independante',
        icon: 'retail',
        name: 'Einzelhandel & Boutique',
        shortSubtitle: 'Neuheiten überall live, 1-Klick-Zeiten & Stammkunden-SMS',
        badge: 'Einzelhandel & Boutique · Schweiz',
        h1: 'Holen Sie die Nachbarschaft in 2 Minuten pro Tag direkt in Ihre Boutique.',
        subtitle:
          'Mode, Blumen, Einrichtung, Buchhandlung oder Concept Store: Komero teilt Ihre Neuheiten auf Instagram, Facebook & Google, hält Sonderöffnungszeiten mit 1 Klick aktuell und aktiviert Stammkunden per SMS.',
        heroHighlights: [
          'Neuheiten gleichzeitig auf IG, FB & Google',
          'Sonderöffnungszeiten & Feiertage mit 1 Klick',
          'Stammkunden-SMS (STOP & revDSG-konform)',
        ],
        trustLine:
          '19,90 oder 49,90 CHF/Monat · 7 Tage gratis testen · revDSG- & DSGVO-konform · PC & Handy PWA',
        mockup: {
          browserUrl: 'app.komero.ch/boutique',
          shopName: 'Boutique Werkstatthaus · 6003 Luzern',
          shopMeta: '4,9★ Google Maps · Profil 96 % · 195 SMS-Stammkunden',
          kpiA: 'IG + FB + Google: 15 Sek.',
          kpiB: 'Maps-Zeiten: Aktuell',
          actions: [
            {
              id: 'new-collection',
              tabLabel: 'Schaufenster-Neuheit (15 Sek.)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Neues Sortiment',
              timestamp: '09:30 · Ladenöffnung',
              incomingLabel: 'Foto direkt im Geschäft gemacht',
              incomingText:
                'Frisch eingetroffene handgemachte Keramik & saisonale Geschenkideen.',
              aiDraftLabel: 'Multi-Kanal-Post von Komero bereit',
              aiDraftText:
                'Neu diese Woche in unserer Boutique in Luzern! Entdecken Sie unsere frisch eingetroffene Auswahl direkt im Laden. ✨ #LokalEinkaufen #Handwerk #QuartierBoutique',
              metaNote: 'Synchronisiert auf Instagram, Facebook & Google-Unternehmensprofil',
              ctaIdle: 'Auf IG, FB & Google posten',
              ctaDone: 'Neuheit auf 3 Kanälen live',
              doneSubtext: 'Digitales Schaufenster aktiv · Mehr Google-Maps-Besuche',
            },
            {
              id: 'vip-relaunch',
              tabLabel: 'Stammkunden-SMS',
              channelTag: 'SMS-Flash · 134/150 Zeichen',
              customerName: 'Camille R. + 194 Kunden',
              timestamp: 'Mittwoch 11:00 · Vorverkauf',
              incomingLabel: 'Ruhigen Nachmittag beleben',
              incomingText:
                'Stammkunden im Quartier exklusiv zur neuen Kollektion mit -15 % einladen.',
              aiDraftLabel: 'Stammkunden-SMS bereit (inkl. STOP)',
              aiDraftText:
                'Boutique Werkstatthaus (6003): Neue Kollektion ist da! -15% exklusiv für Stammkunden bis Samstag gegen Vorzeigen dieser SMS. STOP 36180',
              metaNote: '136 / 150 Zeichen · Eigene revDSG-Kundenliste · 0 % Provision',
              ctaIdle: 'An 195 Stammkunden senden',
              ctaDone: 'SMS an 195 Stammkunden gesendet',
              doneSubtext: 'Sofortige Ladenbesuche bereits am Nachmittag',
            },
          ],
        },
        moments: [
          {
            timeBadge: '09:30 · Neues Schaufenster',
            title: 'Neuheiten sofort auf Instagram, Facebook & Google zeigen',
            toolBadge: 'Social Media Express',
            beforeText:
              'Wunderschöne neue Stücke treffen ein, aber abends fehlt die Zeit, regelmässig auf allen Kanälen zu posten.',
            afterText:
              'Ein Foto im Laden genügt: Komero schreibt den Text mit Quartier-Hashtags und postet in 15 Sek. auf Instagram, Facebook & Google Maps.',
            resultTag: 'Ihr Geschäft bleibt in der ganzen PLZ präsent',
          },
          {
            timeBadge: '1 Klick · Feiertage & Verkauf',
            title: 'Sonderöffnungszeiten & Google-Profil mit 1 Klick pflegen',
            toolBadge: 'Google-Profil verwalten',
            beforeText:
              'Sonntagsverkauf, kantonaler Feiertag oder Inventur: falsche Google-Zeiten sorgen für enttäuschte Kunden vor verschlossener Tür.',
            afterText:
              'Sonderöffnungszeiten und Ihre KI-optimierte Beschreibung (750 Zeichen) werden mit 1 Klick auf Google Maps aktualisiert.',
            resultTag: 'Keine verschlossenen Türen · Besseres lokales Ranking',
          },
          {
            timeBadge: 'Ruhiger Tag · 1 Klick',
            title: 'Stammkunden gezielt per revDSG-konformer SMS zurückholen',
            toolBadge: 'Starter Pack & SMS-Flash',
            beforeText:
              'Gegen Online-Riesen ist es schwer, Einmalkäufer ohne teure Online-Werbung wieder ins Geschäft zu bringen.',
            afterText:
              'Das Starter Pack Kontakte & Google-Bewertungen füllt Ihre Kundenliste an der Kasse — Ihre SMS-Einladung wird innert 3 Min. zu 95 % gelesen.',
            resultTag: 'Mehr Stammkunden & Umsatz an ruhigen Werktagen',
          },
        ],
        faqs: [
          {
            id: 'retail-faq-1',
            question: 'Für welche unabhängigen Läden in der Schweiz ist Komero geeignet?',
            answer:
              'Blumenläden, Modeboutiquen, Wohn- & Dekogeschäfte, Buchhandlungen, Optiker, Schmuckateliers und Concept Stores — kurz: für jedes unabhängige Geschäft, das lokal auf Google Maps wachsen will.',
          },
          {
            id: 'retail-faq-2',
            question: 'Brauche ich Marketing-Kenntnisse oder spezielle Hardware?',
            answer:
              'Nein. Komero ist in 10 Minuten einsatzbereit und läuft im Browser am Kassen-PC sowie als App (PWA) auf iOS & Android. Alle Aktionen bestätigen Sie mit 1 Klick in 2 Minuten täglich.',
          },
          {
            id: 'retail-faq-3',
            question: 'Kann ich mit Basis (19,90 CHF/Monat) starten und später auf Premium wechseln?',
            answer:
              'Ja, jederzeit und ohne Vertragsbindung. Sie starten mit 7 Tagen Gratis-Test (Basis 19,90 CHF/Mt. oder Premium 49,90 CHF/Mt.) und wechseln oder kündigen mit 1 Klick.',
          },
        ],
      },
    },
  },

  en: {
    ui: {
      radarCta: 'Get my free Neighborhood Radar',
      startCta: 'Start now (7 days free)',
      previewBadge: 'Interface preview',
      momentsKicker: '3 daily shop moments · Before / After in 2 min/day',
      momentsHeading: 'What concretely changes in your shop from week one',
      momentsSubtitle:
        'Built for independent merchants and artisans in Switzerland: zero technical jargon, controlled from your counter PC or mobile (PWA).',
      beforeLabel: 'Before Komero',
      afterLabel: 'With Komero (2 min/day)',
      offerKicker: 'Free Contacts & Google Reviews Starter Pack · Neighborhood Radar included',
      offerTitle: 'Essential 19.90 CHF/month or Premium 49.90 CHF/month — 7 days free',
      offerBody:
        'Try Komero free for 7 days (0 CHF charged), with zero commitment and full compliance with the Swiss FADP and European GDPR.',
      offerEssentielLine:
        'Essential (19.90 CHF / month): Google Business Profile & Swiss holidays, AI Google Reviews, Express Social Media & free Contacts & Google Reviews Starter Pack.',
      offerPremiumLine:
        'Premium (49.90 CHF / month): everything in Essential + 12-second missed-call SMS, Flash SMS campaigns (STOP included) & Local Market Watch.',
      offerRadarNote:
        'Want to see how your shop ranks against nearby competitors in your Swiss postal code first? Request your free Neighborhood Radar.',
      offerFoot: 'No commitment · 1-click cancel · Hosted in Europe · Swiss FADP & GDPR compliant',
      faqKicker: 'Industry FAQ',
      faqHeading: 'Straight answers before getting started in Switzerland',
      otherIndustriesKicker: 'Other local industries in Switzerland',
      otherIndustriesHeading: 'Komero adapts to every neighborhood shop',
      discoverLabel: 'View industry page',
    },
    items: {
      '/metiers/boulangerie-patisserie': {
        path: '/metiers/boulangerie-patisserie',
        icon: 'bakery',
        name: 'Bakery & Pastry Shop',
        shortSubtitle: 'Lunch rush SMS, unsold evening bags & Swiss holidays',
        badge: 'Bakery & Pastry Shop · Switzerland',
        h1: 'Save every lunch-rush order in 12 seconds and clear evening unsold bakes in 1 click.',
        subtitle:
          'While you serve the counter queue, Komero auto-texts missed callers in 12 s, sells evening surprise bags via Flash SMS, and lifts your bakery into the Google Maps & ChatGPT Top 3 for your postal code.',
        heroHighlights: [
          '12-second missed-call SMS during peak rush',
          'Unsold evening bags cleared via Flash SMS',
          'Free Contacts & Google Reviews Starter Pack',
        ],
        trustLine:
          '19.90 or 49.90 CHF/month · 7-day free trial · Swiss FADP & GDPR compliant · Desktop & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/bakery',
          shopName: 'Boulangerie du Lac · 1003 Lausanne',
          shopMeta: '4.9★ Google Maps · Top 3 ZIP 1003 · 184 SMS regulars',
          kpiA: 'Missed-call SMS: 12 s',
          kpiB: 'Evening bags: 100% sold',
          actions: [
            {
              id: 'missed-call',
              tabLabel: 'Missed call (12:15)',
              channelTag: 'Auto SMS · 12 s',
              customerName: 'Lukas M.',
              timestamp: '12:15 · Lunch rush',
              incomingLabel: 'Missed call + customer text reply',
              incomingText:
                '“Hi! Do you still have a butter braided loaf and 2 raspberry tarts to hold until 5:30 PM?”',
              aiDraftLabel: '1-click SMS reply ready',
              aiDraftText:
                'Hi Lukas, thanks for calling! Your butter loaf and 2 raspberry tarts are reserved at the counter until 6:30 PM. See you soon — Boulangerie du Lac.',
              metaNote: 'Welcome SMS sent automatically in 12 s · Swiss FADP compliant',
              ctaIdle: 'Send SMS confirmation',
              ctaDone: 'Confirmation sent to Lukas M.',
              doneSubtext: 'Order saved without leaving the counter',
            },
            {
              id: 'flash-sms',
              tabLabel: 'Unsold bags SMS (17:30)',
              channelTag: 'Flash SMS · 136/150 chars',
              customerName: 'Camille R. + 183 regulars',
              timestamp: '17:30 · End of day',
              incomingLabel: 'Evening zero-waste goal',
              incomingText:
                '8 fresh sourdough & pastry surprise bags to clear before 7:00 PM closing.',
              aiDraftLabel: 'Flash SMS campaign ready (STOP included)',
              aiDraftText:
                'Boulangerie du Lac (1003): 8 fresh evening surprise bags for 12 CHF from 5:45 PM! Reply YES to reserve yours. STOP to 36180',
              metaNote: '125 / 150 chars · STOP opt-out included · 95% read in 3 min',
              ctaIdle: 'Send Flash SMS (184 contacts)',
              ctaDone: 'Flash SMS sent to 184 regulars',
              doneSubtext: 'All 8 bags reserved in 14 min · 0% third-party commission',
            },
          ],
        },
        moments: [
          {
            timeBadge: '12:15 · Lunch rush',
            title: 'Missed counter calls caught in 12 seconds by SMS',
            toolBadge: 'AI SMS Auto-Reply',
            beforeText:
              'Queue out the door: the phone rings unanswered and custom cake or bread orders go to the bakery down the street.',
            afterText:
              'A warm SMS goes out in 12 s with your hours and lets customers text their order. You confirm in 1 click once the queue clears.',
            resultTag: '100% of missed calls recovered without pausing service',
          },
          {
            timeBadge: '17:30 · Evening unsold bakes',
            title: 'Clear end-of-day bags via Flash SMS (max 150 chars + STOP)',
            toolBadge: '1-Click Flash SMS',
            beforeText:
              'Specialty loaves and pastries sit unsold at closing time or lose heavy margins to third-party discount apps.',
            afterText:
              'Send a crisp, STOP-compliant SMS to your own countertop customer list: local regulars walk right in to pick up every bag.',
            resultTag: '0% app commission · 95% read rate under 3 minutes',
          },
          {
            timeBadge: 'Before Swiss holidays · 2 min',
            title: 'Swiss holiday hours & Google reviews always spotless',
            toolBadge: 'Google Profile & AI Reviews',
            beforeText:
              'On Ascension, Whit Monday, or August 1, Google shows wrong hours and 5★ reviews pile up with no replies.',
            afterText:
              'Special hours sync to Google Maps in 1 click while AI-crafted local replies lift your shop into the Google & ChatGPT Top 3.',
            resultTag: 'Strong Google Maps ranking · 4.8★ rating protected',
          },
        ],
        faqs: [
          {
            id: 'bakery-faq-1',
            question: 'How do I build an SMS customer list without slowing down the checkout line?',
            answer:
              'The free Contacts & Google Reviews Starter Pack is included in both Essential (19.90 CHF/mo) and Premium (49.90 CHF/mo). Customers scan the countertop QR stand in 15 seconds, opt in under Swiss FADP, and are guided straight to leave a 5★ Google review.',
          },
          {
            id: 'bakery-faq-2',
            question: 'Are Flash SMS alerts for unsold bags compliant with Swiss FADP & STOP rules?',
            answer:
              'Yes. Every campaign stays under 150 characters, automatically appends the STOP opt-out line, and only reaches customers who explicitly opted in at your counter. All data is hosted in Europe.',
          },
          {
            id: 'bakery-faq-3',
            question: 'Can I update cantonal public holiday hours right from my phone?',
            answer:
              'Yes, starting from the Essential plan at 19.90 CHF/month: toggle August 1, Ascension, Whit Monday, or annual vacation hours in 1 click without touching complex Google dashboards.',
          },
        ],
      },

      '/metiers/salon-coiffure-beaute': {
        path: '/metiers/salon-coiffure-beaute',
        icon: 'salon',
        name: 'Hair & Beauty Salon',
        shortSubtitle: 'Shampoo-chair SMS, quiet slots filled & 15 s before/after',
        badge: 'Hair & Beauty Salon · Switzerland',
        h1: 'Never miss a booking at the shampoo bowl and fill last-minute gaps by SMS.',
        subtitle:
          'Hands busy with color or a treatment? Komero texts missed callers in 12 s, fills empty slots in 1 click via Flash SMS, and posts your before/after photos to Instagram, Facebook & Google in 15 seconds.',
        heroHighlights: [
          '12-second missed-call SMS during treatments',
          'Empty calendar gaps filled via Flash SMS',
          'Before/after posted in 15 s on IG, FB & Google',
        ],
        trustLine:
          '19.90 or 49.90 CHF/month · 7-day free trial · Swiss FADP & GDPR compliant · Desktop & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/salon',
          shopName: 'Atelier Lumière Salon · 1205 Geneva',
          shopMeta: '4.9★ Google Maps · Top 3 ZIP 1205 · 215 SMS clients',
          kpiA: 'Missed-call SMS: 12 s',
          kpiB: 'Gap filled: 18 min',
          actions: [
            {
              id: 'shampoo-call',
              tabLabel: 'Call during treatment',
              channelTag: 'Auto SMS · 12 s',
              customerName: 'Elena V.',
              timestamp: '10:40 · At the shampoo bowl',
              incomingLabel: 'Missed call + client reply',
              incomingText:
                '“Hi! Do you have any opening Friday morning for a balayage and haircut?”',
              aiDraftLabel: '1-click SMS reply ready',
              aiDraftText:
                'Hi Elena, I was with a client! I have Friday at 09:30 available for your balayage & cut. Would you like me to lock in that slot? — Atelier Lumière',
              metaNote: 'Includes your booking link or direct SMS confirmation · Swiss FADP',
              ctaIdle: 'Confirm slot via SMS',
              ctaDone: 'SMS sent to Elena V.',
              doneSubtext: 'Balayage appointment booked · 165 CHF revenue saved',
            },
            {
              id: 'before-after',
              tabLabel: 'Before/After post (15 s)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Camille R. (photo consent)',
              timestamp: '14:20 · After blowout',
              incomingLabel: 'Phone snapshot taken in-salon',
              incomingText:
                'Natural sun-kissed balayage & soft waves · ZIP 1205 Geneva',
              aiDraftLabel: 'AI caption & local hashtags in 15 s',
              aiDraftText:
                'Natural shine fresh out of the chair this week ✨ Custom balayage crafted with care in Geneva (1205). Ready for a seasonal refresh? #GenevaHairSalon #BalayageSwitzerland #LocalSalon',
              metaNote: 'Published simultaneously to Instagram, Facebook & Google Profile',
              ctaIdle: 'Publish to IG, FB & Google',
              ctaDone: 'Published to all 3 channels',
              doneSubtext: 'Fresh proof boosting Google Maps & Instagram discovery',
            },
          ],
        },
        moments: [
          {
            timeBadge: '10:40 · Hands busy',
            title: 'Every missed call during a treatment gets an SMS in 12 s',
            toolBadge: 'AI SMS Auto-Reply',
            beforeText:
              'You cannot answer with dye or shampoo on your hands, so prospective clients immediately call the next salon on Google Maps.',
            afterText:
              'Komero sends a warm SMS in 12 s with your online booking link or lets them text their preferred time. You confirm between appointments.',
            resultTag: 'Zero lost appointments during treatments',
          },
          {
            timeBadge: 'Tuesday 13:30 · Cancellation',
            title: 'Fill quiet hours or cancellations in 20 minutes by Flash SMS',
            toolBadge: '1-Click Flash SMS',
            beforeText:
              'A last-minute cancellation leaves a 2-hour empty hole in your day and hurts daily salon revenue.',
            afterText:
              'One STOP-compliant SMS to your regular clients announces the newly opened 3:30 PM chair — filled in minutes.',
            resultTag: 'Full chair schedule even after sudden cancellations',
          },
          {
            timeBadge: '15 s after styling',
            title: 'Before/after photos live on Instagram, Facebook & Google',
            toolBadge: 'Express Social Media',
            beforeText:
              'Your best hair and beauty transformations stay buried in your camera roll because you are too tired to post at night.',
            afterText:
              'Snap the photo in-salon: Komero writes the caption, adds neighborhood hashtags, and publishes to all 3 channels in 15 seconds.',
            resultTag: 'Active showcase on Instagram, Google Maps & ChatGPT',
          },
        ],
        faqs: [
          {
            id: 'salon-faq-1',
            question: 'Does Komero work alongside my existing online booking tool?',
            answer:
              'Yes. Simply paste your Salonkee, Treatwell, Planity, or website booking link into Komero and it is automatically included in missed-call SMS replies and gap-filling Flash SMS offers.',
          },
          {
            id: 'salon-faq-2',
            question: 'How do I get more 5★ Google reviews from happy salon clients?',
            answer:
              'The free Contacts & Google Reviews Starter Pack places a neat QR stand at your mirror or desk. Clients scan in 15 seconds, join your Swiss FADP-compliant SMS list, and leave a 5★ Google review.',
          },
          {
            id: 'salon-faq-3',
            question: 'How much does Komero cost for an independent Swiss salon?',
            answer:
              'Two transparent plans with no commitment and a 7-day free trial: Essential at 19.90 CHF/month (Google Profile, AI Reviews, Express Social & Starter Pack) or Premium at 49.90 CHF/month (adds 12 s missed-call SMS, Flash SMS & Local Market Watch).',
          },
        ],
      },

      '/metiers/restaurant-cafe': {
        path: '/metiers/restaurant-cafe',
        icon: 'restaurant',
        name: 'Restaurant & Café',
        shortSubtitle: '11:15 daily special, missed booking SMS & Top 3 Maps',
        badge: 'Restaurant & Café · Switzerland',
        h1: 'Publish your daily special at 11:15 AM and never miss a table during lunch rush.',
        subtitle:
          'In the kitchen or on the floor, Komero posts your daily dish in 15 s, catches missed reservation calls by SMS in 12 s, and replies to 100% of Google reviews in 1 click to dominate Google Maps & ChatGPT.',
        heroHighlights: [
          'Daily special posted in 15 s at 11:15 AM',
          'Missed bookings caught in 12 s by SMS',
          'Top 3 on Google Maps & ChatGPT locally',
        ],
        trustLine:
          '19.90 or 49.90 CHF/month · 7-day free trial · Swiss FADP & GDPR compliant · Desktop & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/restaurant',
          shopName: 'Bistrot du Marché · 1004 Lausanne',
          shopMeta: '4.8★ Google Maps · 312 reviews · Top 3 ZIP 1004',
          kpiA: 'Daily dish post: 15 s',
          kpiB: 'Tables saved: 100%',
          actions: [
            {
              id: 'daily-dish',
              tabLabel: 'Daily special (11:15)',
              channelTag: 'IG + FB + Google Posts',
              customerName: 'Kitchen team',
              timestamp: '11:15 · Pre-service',
              incomingLabel: 'Photo snapped at the kitchen pass',
              incomingText:
                'Pan-seared Lake Geneva perch fillets, crispy fries & market salad · 26 CHF',
              aiDraftLabel: 'Local post ready in 15 seconds',
              aiDraftText:
                'Today’s lunch special at Bistrot du Marché 🍽️ Fresh Lake Geneva perch fillets, made to order (26 CHF). Sunny terrace open from 11:45 AM! #LausanneFood #DailySpecial #SwissBistro',
              metaNote: 'Simultaneous publishing to Instagram, Facebook & Google Maps',
              ctaIdle: 'Publish daily special',
              ctaDone: 'Daily special live (IG, FB & Google)',
              doneSubtext: 'Seen by nearby offices and locals before noon',
            },
            {
              id: 'review-reply',
              tabLabel: 'Google review (1 click)',
              channelTag: 'AI Google Reviews · Local SEO',
              customerName: 'Camille R.',
              timestamp: '18 min ago · Google Maps',
              incomingLabel: 'New 5★ diner review received',
              incomingText:
                '“Lovely terrace welcome, delicious perch fillets, and fast service for a weekday lunch break!”',
              aiDraftLabel: 'Personalized AI reply (local keywords)',
              aiDraftText:
                'Thank you so much Camille for dining at Bistrot du Marché in Lausanne! Our team is thrilled you enjoyed the lake perch fillets and our terrace. We look forward to welcoming you back soon.',
              metaNote: 'FADP anonymized · Strengthens Google Maps & ChatGPT visibility',
              ctaIdle: 'Publish reply in 1 click',
              ctaDone: 'Reply published on Google',
              doneSubtext: '100% response rate · Strong Google Maps ranking signal',
            },
          ],
        },
        moments: [
          {
            timeBadge: '11:15 · Pre-service',
            title: 'Daily special photo published in 15 s before lunch',
            toolBadge: 'Express Social Media',
            beforeText:
              'The chalkboard is ready at 11:15 AM, yet nobody has time to write Instagram, Facebook, and Google updates before doors open.',
            afterText:
              'One quick phone photo does it all: Komero writes an appetizing caption with local hashtags and publishes everywhere in 15 seconds.',
            resultTag: 'Nearby office workers pick your tables by 11:30 AM',
          },
          {
            timeBadge: '12:30 · Peak service',
            title: 'Missed reservation calls caught in 12 seconds by SMS',
            toolBadge: 'AI SMS Auto-Reply',
            beforeText:
              'During lunch rush, evening table inquiries ring out unanswered and parties of 4–6 book elsewhere.',
            afterText:
              'An automatic SMS goes out in 12 s with your booking link or lets guests text party size and time directly.',
            resultTag: 'Zero missed tables during busy service hours',
          },
          {
            timeBadge: '15:00 · Post-service (2 min)',
            title: '1-click Google review replies to dominate Google Maps & ChatGPT',
            toolBadge: 'AI Reviews & Google Profile',
            beforeText:
              'Reviews sit unanswered for weeks and an occasional 3★ comment slips by unnoticed, holding back local search rankings.',
            afterText:
              'Instant SMS alert on critical reviews plus 1-click replies enriched with your cuisine and city keywords.',
            resultTag: 'Top 3 Google Maps & recommended in AI local search',
          },
        ],
        faqs: [
          {
            id: 'resto-faq-1',
            question: 'How does Komero help my restaurant rank higher on Google Maps and ChatGPT?',
            answer:
              'Google Maps and AI engines like ChatGPT favor venues with fresh reviews that receive timely owner replies, accurate holiday hours, and recent photos. Komero maintains all three signals in 2 minutes a day.',
          },
          {
            id: 'resto-faq-2',
            question: 'Can I include my TheFork, Local.ch, or website booking link in the missed-call SMS?',
            answer:
              'Yes. Customize your 12-second missed-call SMS with your exact reservation URL or invite guests to reply with party size and preferred time directly by text.',
          },
          {
            id: 'resto-faq-3',
            question: 'Does the free Starter Pack QR stand work at the register or with the bill?',
            answer:
              'Yes. Place the Contacts & Google Reviews Starter Pack QR stand at the counter or hand it with the bill to grow 5★ Google reviews and build an FADP-compliant SMS list for special menus.',
          },
        ],
      },

      '/metiers/caviste-epicerie-fine': {
        path: '/metiers/caviste-epicerie-fine',
        icon: 'wine',
        name: 'Wine Shop & Delicatessen',
        shortSubtitle: '15 s new-arrival posts, QR 5★ reviews & tasting SMS',
        badge: 'Wine Shop & Delicatessen · Switzerland',
        h1: 'Showcase every new arrival in 15 s and fill your tastings with 1 SMS.',
        subtitle:
          'Highlight Swiss vintages, alpine cheeses, and gourmet arrivals across Instagram, Facebook & Google Maps, collect VIP contacts and 5★ reviews at the counter (FADP), and invite regulars in 1 click.',
        heroHighlights: [
          'New-arrival photo published in 15 s',
          'Countertop QR contacts & 5★ reviews (FADP)',
          'Tasting invitations sent via Flash SMS',
        ],
        trustLine:
          '19.90 or 49.90 CHF/month · 7-day free trial · Swiss FADP & GDPR compliant · Desktop & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/wineshop',
          shopName: 'Cave & Épicerie du Vignoble · 1800 Vevey',
          shopMeta: '4.9★ Google Maps · 162 VIP SMS regulars · ZIP 1800',
          kpiA: 'Arrival post: 15 s',
          kpiB: 'Tasting: Fully booked',
          actions: [
            {
              id: 'tasting-sms',
              tabLabel: 'Tasting SMS invite',
              channelTag: 'Flash SMS · 139/150 chars',
              customerName: 'Lukas M. + 161 VIPs',
              timestamp: 'Thursday 16:00 · Counter list',
              incomingLabel: 'In-shop tasting to fill',
              incomingText:
                'Lavaux Chasselas & alpine cheese tasting this Friday 5:30–8:00 PM (18 spots).',
              aiDraftLabel: 'VIP SMS invite ready (STOP included)',
              aiDraftText:
                'Cave du Vignoble (1800): Friday 5:30 PM complimentary Lavaux Chasselas & alpine cheese tasting for regulars! Reply YES to join. STOP 36180',
              metaNote: '139 / 150 chars · Countertop FADP opt-in · 95% open rate',
              ctaIdle: 'Invite my 162 VIP regulars',
              ctaDone: '162 SMS invites delivered',
              doneSubtext: 'All 18 tasting spots booked in 25 min · Higher basket size',
            },
            {
              id: 'arrival-post',
              tabLabel: 'New vintage post (15 s)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'Elena V. (recent 5★ review)',
              timestamp: '10:15 · Unpacking cases',
              incomingLabel: 'Bottle & counter photo taken on mobile',
              incomingText:
                'Fresh arrival: Valais Pinot Noir new vintage & seasonal truffle delicacies.',
              aiDraftLabel: 'AI caption & local hashtags ready',
              aiDraftText:
                'Just arrived in the cellar in Vevey ✨ Our new Valais Pinot Noir vintage is now on the shelves — ideal for weekend dinners. Stop by for pairing advice! #VeveyWineShop #SwissWines #FineFoods',
              metaNote: 'Published to Instagram, Facebook & Google Profile in 1 click',
              ctaIdle: 'Publish arrival in 1 click',
              ctaDone: 'Arrival live on all 3 channels',
              doneSubtext: 'Google Maps & social feeds fresh without leaving the counter',
            },
          ],
        },
        moments: [
          {
            timeBadge: '10:15 · New arrival',
            title: 'New-arrival photo live in 15 s on social & Google Maps',
            toolBadge: 'Express Social Media',
            beforeText:
              'Remarkable bottles and gourmet foods arrive every week, yet only passers-by glancing in the window know about them.',
            afterText:
              'Snap the bottle or counter display: Komero crafts pairing notes with local hashtags and publishes to Instagram, Facebook, and Google in 15 s.',
            resultTag: 'Fresh arrivals bring curious locals in the very same day',
          },
          {
            timeBadge: 'At checkout · 15 s',
            title: 'Countertop QR contacts & 5★ reviews (Swiss FADP)',
            toolBadge: 'Free Starter Pack',
            beforeText:
              'Shoppers leave delighted by your wine advice, yet rarely post a Google review or leave a way to reach them.',
            afterText:
              'With the free Contacts & Google Reviews Starter Pack QR stand, you grow 5★ reviews and an FADP-compliant VIP SMS list effortlessly.',
            resultTag: 'Owned VIP customer list & standout Google rating',
          },
          {
            timeBadge: 'Thursday 16:00 · Tasting night',
            title: 'Fill tastings and private sales with 1 SMS',
            toolBadge: '1-Click Flash SMS',
            beforeText:
              'Email newsletters get buried in promotions tabs and Friday evening tastings risk empty glasses.',
            afterText:
              'A crisp, tasteful SMS reaches your neighborhood regulars with a 95% read rate in 3 minutes and instant RSVPs.',
            resultTag: 'Sold-out tastings & loyal repeat visits all year',
          },
        ],
        faqs: [
          {
            id: 'wine-faq-1',
            question: 'Does the AI writing style suit a curated wine shop or gourmet delicatessen?',
            answer:
              'Yes. During your 10-minute setup, Komero adapts to your exact tone of voice (warm, artisanal, refined, or concise) across arrival posts, Google review replies, and tasting invites.',
          },
          {
            id: 'wine-faq-2',
            question: 'Do I fully own my SMS customer list under the Swiss FADP?',
            answer:
              '100% yes. Every contact opts in explicitly at your counter (Swiss FADP & GDPR), is hosted securely in Europe, is never shared, and can be exported anytime.',
          },
          {
            id: 'wine-faq-3',
            question: 'What happens if a customer calls while I am advising someone in-store?',
            answer:
              'On the Premium plan (49.90 CHF/month), Komero sends an automatic SMS in 12 seconds letting the caller know you are assisting a shopper and inviting them to text their bottle or gift-hamper request.',
          },
        ],
      },

      '/metiers/boutique-independante': {
        path: '/metiers/boutique-independante',
        icon: 'retail',
        name: 'Independent Retail Shop',
        shortSubtitle: 'New arrivals everywhere, 1-click hours & VIP SMS',
        badge: 'Independent Retail Shop · Switzerland',
        h1: 'Bring neighborhood shoppers through your door in 2 minutes a day.',
        subtitle:
          'Fashion, florist, home decor, bookstore, or concept store: Komero showcases new arrivals on Instagram, Facebook & Google, keeps special hours live in 1 click, and re-engages regulars by SMS.',
        heroHighlights: [
          'New arrivals posted to IG, FB & Google',
          'Special & holiday hours updated in 1 click',
          'Loyal shopper SMS follow-up (STOP & FADP)',
        ],
        trustLine:
          '19.90 or 49.90 CHF/month · 7-day free trial · Swiss FADP & GDPR compliant · Desktop & Mobile PWA',
        mockup: {
          browserUrl: 'app.komero.ch/boutique',
          shopName: 'Boutique L’Atelier · 2000 Neuchâtel',
          shopMeta: '4.9★ Google Maps · 96% profile · 195 SMS regulars',
          kpiA: 'IG + FB + Google: 15 s',
          kpiB: 'Maps hours: Up to date',
          actions: [
            {
              id: 'new-collection',
              tabLabel: 'Window arrival (15 s)',
              channelTag: 'IG + FB + Google Maps',
              customerName: 'New collection',
              timestamp: '09:30 · Shop opening',
              incomingLabel: 'Photo snapped at your display table',
              incomingText:
                'Freshly arrived handcrafted ceramics and seasonal local gift pieces.',
              aiDraftLabel: 'Multi-channel post generated by Komero',
              aiDraftText:
                'New in store this week! Come explore our freshly arrived selection right in our neighborhood shop in Neuchâtel. ✨ #ShopLocal #Craftsmanship #NeighborhoodBoutique',
              metaNote: 'Synced across Instagram, Facebook & your Google Business Profile',
              ctaIdle: 'Publish to IG, FB & Google',
              ctaDone: 'New arrival live on 3 channels',
              doneSubtext: 'Digital storefront active · Local Google Maps traffic lifted',
            },
            {
              id: 'vip-relaunch',
              tabLabel: 'Regulars SMS offer',
              channelTag: 'Flash SMS · 135/150 chars',
              customerName: 'Camille R. + 194 regulars',
              timestamp: 'Wednesday 11:00 · VIP preview',
              incomingLabel: 'Boost a quiet afternoon',
              incomingText:
                'Invite loyal local shoppers to preview the new collection with 15% off.',
              aiDraftLabel: 'Loyalty SMS ready (STOP included)',
              aiDraftText:
                'Boutique L’Atelier (2000): New collection just landed! Enjoy 15% off for regulars until Saturday when showing this SMS. STOP 36180',
              metaNote: '132 / 150 chars · Countertop FADP list · Zero ad spend',
              ctaIdle: 'Send to my 195 regulars',
              ctaDone: 'SMS sent to 195 regular shoppers',
              doneSubtext: 'In-store visits arriving that very afternoon',
            },
          ],
        },
        moments: [
          {
            timeBadge: '09:30 · Fresh display',
            title: 'Highlight new arrivals on Instagram, Facebook & Google',
            toolBadge: 'Express Social Media',
            beforeText:
              'Great new pieces land in store every week, yet you never have spare evening hours to post consistently everywhere.',
            afterText:
              'One quick photo at the counter is enough: Komero writes an engaging caption with local hashtags and publishes to all 3 channels in 15 s.',
            resultTag: 'Your shop stays top-of-mind across your postal code',
          },
          {
            timeBadge: '1 click · Holidays & sales',
            title: 'Special hours & Google Business Profile updated in 1 click',
            toolBadge: 'Google Profile Management',
            beforeText:
              'Holiday openings, cantonal public holidays, or stocktake closures: outdated Google hours turn away motivated shoppers.',
            afterText:
              'Update special hours and your AI-tuned 750-char description in 1 click inside Komero — synced straight to Google Maps.',
            resultTag: 'Zero locked-door frustration · Stronger local SEO',
          },
          {
            timeBadge: 'Quiet weekday · 1 click',
            title: 'Bring loyal shoppers back by FADP-compliant SMS',
            toolBadge: 'Starter Pack & Flash SMS',
            beforeText:
              'Competing with online giants makes it hard to turn one-time visitors into repeat regulars without costly ads.',
            afterText:
              'The free Contacts & Google Reviews Starter Pack builds your list at checkout so a 1-click private SMS reaches 95% of regulars in 3 minutes.',
            resultTag: 'Higher repeat visits & stronger revenue on slow days',
          },
        ],
        faqs: [
          {
            id: 'retail-faq-1',
            question: 'Which independent retail shops use Komero in Switzerland?',
            answer:
              'Florists, clothing boutiques, home decor stores, bookshops, opticians, jewelers, concept stores, and craft studios — any local shop looking to climb Google Maps and build loyal repeat foot traffic.',
          },
          {
            id: 'retail-faq-2',
            question: 'Do I need marketing expertise or special store equipment?',
            answer:
              'Not at all. Komero sets up in 10 minutes and works in any desktop browser at your counter as well as on your smartphone (iOS/Android PWA). Every action is validated in 1 click in 2 minutes a day.',
          },
          {
            id: 'retail-faq-3',
            question: 'Can I start on Essential (19.90 CHF/month) and upgrade to Premium anytime?',
            answer:
              'Yes, with zero commitment. Start with a 7-day free trial on Essential (19.90 CHF/month) or Premium (49.90 CHF/month) and switch plans or cancel in 1 click whenever you like.',
          },
        ],
      },
    },
  },
};

export function getIndustryList(lang: Language): IndustryPageCopy[] {
  const bundle = INDUSTRY_TRANSLATIONS[lang];
  return INDUSTRY_ROUTE_PATHS.map((path) => bundle.items[path]);
}

export function getIndustryCopy(path: IndustryRoutePath, lang: Language): IndustryPageCopy {
  return INDUSTRY_TRANSLATIONS[lang].items[path];
}

export function getIndustryFaq(path: IndustryRoutePath, lang: Language): FaqEntry[] {
  return [...INDUSTRY_TRANSLATIONS[lang].items[path].faqs];
}

export function isIndustryRoutePath(path: string): path is IndustryRoutePath {
  return (INDUSTRY_ROUTE_PATHS as readonly string[]).includes(path);
}
