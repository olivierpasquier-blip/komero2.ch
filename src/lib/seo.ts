import {
  HTML_LANG_BY_LANGUAGE,
  SITE_CONFIG,
  type Language,
} from '../config/siteConfig';

export type IndustryRoutePath =
  | '/metiers/boulangerie-patisserie'
  | '/metiers/salon-coiffure-beaute'
  | '/metiers/restaurant-cafe'
  | '/metiers/caviste-epicerie-fine'
  | '/metiers/boutique-independante';

export type RoutePath =
  | '/'
  | '/gestion-fiche-google'
  | '/avis-google-ia'
  | '/reseaux-sociaux'
  | '/repondeur-sms'
  | '/campagnes-sms-flash'
  | '/veille-concurrence'
  | '/roue-de-la-chance'
  | IndustryRoutePath
  | '/tarifs'
  | '/contact'
  | '/informations-legales'
  | '/mentions-legales'
  | '/cgv'
  | '/confidentialite';

export type FeatureRoutePath =
  | '/avis-google-ia'
  | '/reseaux-sociaux'
  | '/repondeur-sms'
  | '/campagnes-sms-flash'
  | '/veille-concurrence';

export type FeatureOverviewPath = FeatureRoutePath | '/gestion-fiche-google';

export interface PageSeoMeta {
  path: RoutePath;
  title: string;
  description: string;
  ogImage: string;
  breadcrumbLabel: string;
  keywords: string[];
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const SITE_ORIGIN = SITE_CONFIG.siteUrl;
export const CONTACT_PHONE_DISPLAY = SITE_CONFIG.contactPhoneDisplay;
export const CONTACT_PHONE_E164 = SITE_CONFIG.contactPhoneE164;
export const CONTACT_EMAIL = SITE_CONFIG.contactEmail;

export const LEGAL_ENTITY = {
  brandName: SITE_CONFIG.brandName,
  legalStatus: SITE_CONFIG.legalEntityName,
  director: SITE_CONFIG.legalDirector,
  siretMention: SITE_CONFIG.legalSiret,
  address: SITE_CONFIG.legalAddress,
  city: SITE_CONFIG.legalCity,
  postalCode: SITE_CONFIG.legalPostalCode,
  jurisdiction: SITE_CONFIG.legalJurisdiction,
  contactEmail: SITE_CONFIG.contactEmail,
  phoneDisplay: SITE_CONFIG.contactPhoneDisplay,
  phoneE164: SITE_CONFIG.contactPhoneE164,
  host: SITE_CONFIG.legalHost,
  vatMention: SITE_CONFIG.vatMention,
} as const;

const OG_IMAGE = '/assets/komero-og-1200x630.png';

export const PAGE_SEO_BY_LANG: Record<Language, Record<RoutePath, PageSeoMeta>> = {
  fr: {
    '/': {
      path: '/',
      title: 'Komero Suisse — Assistant IA clé en main pour commerçants',
      description:
        'Vos avis Google, réseaux sociaux et appels manqués gérés en 2 min/jour avec votre validation. Assistant IA clé en main en Suisse. 7 jours gratuits.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Accueil',
      keywords: ['assistant IA commerçant Suisse', 'avis Google', 'visibilité locale'],
    },
    '/gestion-fiche-google': {
      path: '/gestion-fiche-google',
      title: 'Gestion Fiche Google Business & Horaires IA | Komero',
      description:
        'Synchronisez horaires exceptionnels, jours fériés suisses, description optimisée IA et actualités sur Google Maps en 1 clic avec Komero.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Gestion Fiche Google',
      keywords: ['gestion fiche Google Suisse', 'Google Business Profile', 'horaires jours fériés'],
    },
    '/avis-google-ia': {
      path: '/avis-google-ia',
      title: 'Avis Google IA & Google Maps Suisse | Komero',
      description:
        'Répondez en 1 clic à vos avis Google conforme nLPD & RGPD, recevez des alertes SMS et grimpez dans le Top 3 Google Maps de votre quartier.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Avis Google IA',
      keywords: ['avis Google IA', 'Google Maps Suisse', 'nLPD'],
    },
    '/reseaux-sociaux': {
      path: '/reseaux-sociaux',
      title: 'Réseaux Sociaux Instagram & Facebook Suisse | Komero',
      description:
        'Prenez une photo en boutique sur mobile : Komero rédige légende et hashtags locaux en 15 secondes et publie sur Instagram et Facebook.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Réseaux Sociaux Express',
      keywords: ['posts Instagram commerçant', 'Facebook boutique Suisse'],
    },
    '/repondeur-sms': {
      path: '/repondeur-sms',
      title: 'Appels Manqués & Répondeur SMS IA Suisse | Komero',
      description:
        'Un appel manqué en plein rush ? Komero envoie aussitôt un SMS chaleureux en 12 s et prépare vos réponses par SMS sur PC et mobile.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Appels Manqués & Répondeur SMS',
      keywords: ['répondeur SMS appel manqué', 'numéro pro commerce Suisse'],
    },
    '/campagnes-sms-flash': {
      path: '/campagnes-sms-flash',
      title: 'Campagnes SMS Commerçants & Promo Flash | Komero',
      description:
        'Exploitez votre fichier client SMS constitué au comptoir : écoulez vos invendus ou remplissez un jour calme en 1 clic (STOP inclus, nLPD).',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Promos par SMS en 1 clic',
      keywords: ['campagne SMS commerçant Suisse', 'fidélisation SMS'],
    },
    '/veille-concurrence': {
      path: '/veille-concurrence',
      title: 'Veille Concurrence & Tendances Locales IA | Komero',
      description:
        'Analysez les commerces de votre quartier en Suisse, anticipez les tendances saisonnières et recevez chaque semaine des idées de posts.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Veille Concurrence & Tendances',
      keywords: ['veille concurrence locale', 'tendances quartier Suisse'],
    },
    '/roue-de-la-chance': {
      path: '/roue-de-la-chance',
      title: 'Starter Pack Contacts & Avis Express QR Code | Komero',
      description:
        'Récoltez davantage d’avis Google 5★ et enregistrez vos contacts clients volontaires au comptoir avec le Starter Pack QR code conforme nLPD.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Starter Pack Contacts & Avis Express',
      keywords: ['chevalet QR code comptoir', 'avis Google 5 étoiles Suisse'],
    },
    '/metiers/boulangerie-patisserie': {
      path: '/metiers/boulangerie-patisserie',
      title: 'Assistant IA Boulangerie & Pâtisserie Suisse | Komero',
      description:
        'Rattrapez vos appels au rush en 12 s, vendez vos invendus par SMS Flash (STOP) et grimpez Top 3 Google Maps en Suisse. 7 jours gratuits dès 19,90 CHF.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Boulangerie & Pâtisserie',
      keywords: ['boulangerie Suisse SMS', 'pâtisserie avis Google', 'invendus SMS Flash'],
    },
    '/metiers/salon-coiffure-beaute': {
      path: '/metiers/salon-coiffure-beaute',
      title: 'Assistant IA Coiffure & Beauté en Suisse | Komero',
      description:
        'SMS automatique sur appel manqué en 12 s, créneaux creux remplis par SMS Flash et photos avant/après sur IG, FB & Google. 7 jours gratuits en CHF.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Salon de Coiffure & Beauté',
      keywords: ['salon coiffure Suisse SMS', 'créneaux creux coiffure', 'Google Maps beauté'],
    },
    '/metiers/restaurant-cafe': {
      path: '/metiers/restaurant-cafe',
      title: 'Assistant IA Restaurant & Café en Suisse | Komero',
      description:
        'Publiez votre plat du jour à 11h15 en 15 s, rattrapez les réservations par SMS et dominez Google Maps & ChatGPT. 7 jours gratuits dès 19,90 CHF.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Restaurant & Café',
      keywords: ['restaurant Suisse Google Maps', 'plat du jour Instagram', 'réservation SMS'],
    },
    '/metiers/caviste-epicerie-fine': {
      path: '/metiers/caviste-epicerie-fine',
      title: 'Assistant IA Caviste & Épicerie Fine Suisse | Komero',
      description:
        'Publiez vos arrivages en 15 s, récoltez contacts & avis 5★ au comptoir (nLPD) et remplissez vos dégustations par SMS. 7 jours gratuits en Suisse.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Caviste & Épicerie Fine',
      keywords: ['caviste Suisse SMS', 'épicerie fine avis Google', 'dégustation SMS'],
    },
    '/metiers/boutique-independante': {
      path: '/metiers/boutique-independante',
      title: 'Assistant IA Boutique Indépendante Suisse | Komero',
      description:
        'Diffusez vos nouveautés sur Instagram, Facebook & Google, ajustez vos horaires en 1 clic et relancez vos fidèles par SMS. Dès 19,90 CHF/mois.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Boutique Indépendante',
      keywords: ['boutique indépendante Suisse', 'commerce quartier Google Maps', 'fidélisation SMS'],
    },
    '/tarifs': {
      path: '/tarifs',
      title: 'Tarifs Komero Suisse en CHF (7 jours gratuits)',
      description:
        'Comparez Komero Essentiel (19,90 CHF/mois) et Premium (49,90 CHF/mois) sans engagement : 7 jours gratuits et Starter Pack Contacts inclus.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Tarifs en CHF',
      keywords: ['tarif Komero CHF', 'abonnement commerçant Suisse'],
    },
    '/contact': {
      path: '/contact',
      title: 'Contact Komero Suisse & Radar Quartier Gratuit',
      description:
        'Recevez votre Radar Quartier gratuit ou réservez une démo de 5 min en visio partout en Suisse via info@komero.ch ou au +33 7 68 49 66 26.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Contact & Radar Quartier',
      keywords: ['démo Komero Suisse', 'info@komero.ch'],
    },
    '/informations-legales': {
      path: '/informations-legales',
      title: 'Informations légales, CGV CHF & nLPD | Komero Suisse',
      description:
        'Consultez les mentions légales, les CGV B2B en CHF et la politique de confidentialité conforme nLPD (Suisse) et RGPD de www.komero.ch.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Informations légales',
      keywords: ['informations légales komero.ch', 'nLPD', 'CGV CHF'],
    },
    '/mentions-legales': {
      path: '/mentions-legales',
      title: 'Mentions légales — Komero Suisse (komero.ch)',
      description:
        'Mentions légales du site www.komero.ch édité par Olivier PASQUIER — Komero et hébergé chez OVH SAS : éditeur, contact et propriété.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Mentions légales',
      keywords: ['mentions légales komero.ch', 'OVH'],
    },
    '/cgv': {
      path: '/cgv',
      title: 'Conditions Générales de Vente B2B CHF | Komero',
      description:
        'CGV B2B en 8 articles des abonnements Komero Suisse en CHF (19,90 et 49,90 CHF), 7 jours gratuits, paiement Stripe et résiliation 1 clic.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Conditions Générales de Vente (CGV)',
      keywords: ['CGV Komero CHF', 'sans engagement'],
    },
    '/confidentialite': {
      path: '/confidentialite',
      title: 'Politique de confidentialité nLPD & RGPD | Komero',
      description:
        'Politique de confidentialité conforme nLPD (Suisse) et RGPD de www.komero.ch : données collectées, conservation, sous-traitants et droits.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Politique de confidentialité',
      keywords: ['confidentialité nLPD Suisse', 'RGPD komero.ch'],
    },
  },

  de: {
    '/': {
      path: '/',
      title: 'Komero Schweiz — Schlüsselfertiger KI-Assistent für Läden',
      description:
        'Google-Bewertungen, Social Media & verpasste Anrufe in 2 Min./Tag mit Ihrer Freigabe. Der einfache KI-Assistent für Geschäfte in der Schweiz.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Startseite',
      keywords: ['KI Assistent Geschäft Schweiz', 'Google Bewertungen'],
    },
    '/gestion-fiche-google': {
      path: '/gestion-fiche-google',
      title: 'Google-Unternehmensprofil & Feiertage KI | Komero CH',
      description:
        'Aktualisieren Sie Sonderöffnungszeiten, Schweizer Feiertage, KI-Beschreibung und Neuigkeiten auf Google Maps mit 1 Klick über Komero.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Google-Profil verwalten',
      keywords: ['Google Unternehmensprofil Schweiz', 'Sonderöffnungszeiten', 'Google Maps'],
    },
    '/avis-google-ia': {
      path: '/avis-google-ia',
      title: 'Google-Bewertungen KI & Google Maps Schweiz | Komero',
      description:
        'Beantworten Sie Google-Bewertungen mit 1 Klick (revDSG & DSGVO), erhalten Sie SMS-Alarme und klettern Sie in die Top 3 auf Google Maps.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Google-Bewertungen KI',
      keywords: ['Google Bewertungen KI', 'Google Maps Schweiz'],
    },
    '/reseaux-sociaux': {
      path: '/reseaux-sociaux',
      title: 'Social Media Express für Läden (CH) | Komero',
      description:
        'Foto im Geschäft machen: Komero schreibt Text und lokale Hashtags in 15 Sekunden und veröffentlicht direkt auf Instagram und Facebook.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Social Media Express',
      keywords: ['Instagram Laden Schweiz', 'Facebook Gewerbe'],
    },
    '/repondeur-sms': {
      path: '/repondeur-sms',
      title: 'Verpasste Anrufe & SMS-Antwort KI | Komero Schweiz',
      description:
        'Anruf im Kundenandrang verpasst? Komero sendet innert 12 Sek. eine freundliche SMS und bereitet Ihre Antworten auf PC und Handy vor.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Verpasste Anrufe & SMS',
      keywords: ['verpasster Anruf SMS', 'Geschäftsnummer Schweiz'],
    },
    '/campagnes-sms-flash': {
      path: '/campagnes-sms-flash',
      title: 'SMS-Flash-Aktionen für Geschäfte (CH) | Komero',
      description:
        'Nutzen Sie Ihre SMS-Kundenliste von der Theke: Füllen Sie ruhige Zeiten oder verkaufen Sie Restbestände mit 1 Klick (STOP & revDSG).',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'SMS-Flash-Aktionen',
      keywords: ['SMS Marketing Geschäft Schweiz', 'Stammkunden SMS'],
    },
    '/veille-concurrence': {
      path: '/veille-concurrence',
      title: 'Lokale Marktbeobachtung & Quartier-Trends | Komero',
      description:
        'Beobachten Sie Geschäfte in Ihrem Quartier, erkennen Sie saisonale Trends in der Schweiz und erhalten Sie jede Woche fertige Post-Ideen.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Marktbeobachtung im Quartier',
      keywords: ['Marktbeobachtung Quartier', 'Trends Schweiz'],
    },
    '/roue-de-la-chance': {
      path: '/roue-de-la-chance',
      title: 'Starter Pack Kontakte & Express-Bewertungen | Komero',
      description:
        'Sammeln Sie mehr 5★-Google-Bewertungen und freiwillige Kundenkontakte an der Theke mit dem revDSG-konformen QR-Code-Aufsteller von Komero.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Starter Pack Kontakte & Express-Bewertungen',
      keywords: ['QR Code Aufsteller Theke', 'Google Bewertungen sammeln'],
    },
    '/metiers/boulangerie-patisserie': {
      path: '/metiers/boulangerie-patisserie',
      title: 'KI-Assistent Bäckerei & Konditorei Schweiz | Komero',
      description:
        'Verpasste Anrufe in 12 Sek. per SMS retten, Abend-Restbestände per SMS-Flash verkaufen & Top 3 auf Google Maps in der Schweiz. 7 Tage gratis testen.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Bäckerei & Konditorei',
      keywords: ['Bäckerei Schweiz SMS', 'Konditorei Google Bewertungen', 'SMS-Flash'],
    },
    '/metiers/salon-coiffure-beaute': {
      path: '/metiers/salon-coiffure-beaute',
      title: 'KI-Assistent Coiffeur & Kosmetik Schweiz | Komero',
      description:
        'Auto-SMS am Waschbecken in 12 Sek., Terminlücken per SMS-Flash füllen & Vorher/Nachher in 15 Sek. auf IG, FB & Google. 7 Tage gratis ab 19,90 CHF.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Coiffeur & Kosmetikstudio',
      keywords: ['Coiffeur Schweiz SMS', 'Kosmetikstudio Google Maps', 'Terminlücken füllen'],
    },
    '/metiers/restaurant-cafe': {
      path: '/metiers/restaurant-cafe',
      title: 'KI-Assistent Restaurant & Café Schweiz | Komero',
      description:
        'Tagesmenü um 11:15 in 15 Sek. posten, verpasste Tischreservationen per SMS retten & Top 3 Google Maps & ChatGPT. 7 Tage gratis ab 19,90 CHF/Monat.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Restaurant & Café',
      keywords: ['Restaurant Schweiz Google Maps', 'Tagesmenü Instagram', 'Tischreservation SMS'],
    },
    '/metiers/caviste-epicerie-fine': {
      path: '/metiers/caviste-epicerie-fine',
      title: 'KI-Assistent Weinhandlung & Feinkost CH | Komero',
      description:
        'Wein-Neuheiten in 15 Sek. posten, Kontakte & 5★-Bewertungen per QR (revDSG) sammeln & Degustationen per SMS füllen. 7 Tage gratis in der Schweiz.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Weinhandlung & Feinkost',
      keywords: ['Weinhandlung Schweiz SMS', 'Feinkost Google Bewertungen', 'Degustation SMS'],
    },
    '/metiers/boutique-independante': {
      path: '/metiers/boutique-independante',
      title: 'KI-Assistent Einzelhandel & Boutique CH | Komero',
      description:
        'Neuheiten auf Instagram, Facebook & Google zeigen, Sonderöffnungszeiten mit 1 Klick pflegen & Stammkunden per SMS erreichen. Ab 19,90 CHF/Monat.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Einzelhandel & Boutique',
      keywords: ['Einzelhandel Schweiz Google Maps', 'Boutique Stammkunden SMS', 'revDSG'],
    },
    '/tarifs': {
      path: '/tarifs',
      title: 'Preise Komero Schweiz in CHF (7 Tage gratis)',
      description:
        'Vergleichen Sie Basis (19,90 CHF/Mt.) und Premium (49,90 CHF/Mt.) ohne Vertragsbindung: 7 Tage gratis testen und Starter Pack inklusive.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Preise in CHF',
      keywords: ['Komero Preise CHF', 'Abo Geschäft Schweiz'],
    },
    '/contact': {
      path: '/contact',
      title: 'Kontakt Komero Schweiz & gratis Quartier-Radar',
      description:
        'Erhalten Sie Ihren kostenlosen Quartier-Radar oder eine 5-Min.-Video-Demo in der ganzen Schweiz über info@komero.ch oder +33 7 68 49 66 26.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Kontakt & Quartier-Radar',
      keywords: ['Komero Demo Schweiz', 'info@komero.ch'],
    },
    '/informations-legales': {
      path: '/informations-legales',
      title: 'Rechtliches, AGB CHF & revDSG | Komero Schweiz',
      description:
        'Impressum, B2B-AGB in CHF und Datenschutzerklärung gemäss Schweizer revDSG und europäischer DSGVO für www.komero.ch.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Rechtliches',
      keywords: ['Impressum komero.ch', 'revDSG', 'AGB CHF'],
    },
    '/mentions-legales': {
      path: '/mentions-legales',
      title: 'Impressum — Komero Schweiz (komero.ch)',
      description:
        'Impressum der Website www.komero.ch betrieben von Olivier PASQUIER — Komero und gehostet bei OVH SAS: Betreiber, Kontakt und Urheberrecht.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Impressum',
      keywords: ['Impressum komero.ch', 'OVH'],
    },
    '/cgv': {
      path: '/cgv',
      title: 'AGB B2B in CHF (ohne Vertragsbindung) | Komero',
      description:
        'Allgemeine Geschäftsbedingungen in 8 Artikeln für Komero-Abos in CHF (19,90 & 49,90 CHF), 7 Tage gratis, Stripe und 1-Klick-Kündigung.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'AGB (CHF)',
      keywords: ['AGB Komero CHF', 'ohne Vertragsbindung'],
    },
    '/confidentialite': {
      path: '/confidentialite',
      title: 'Datenschutzerklärung revDSG & DSGVO | Komero',
      description:
        'Datenschutzerklärung gemäss Schweizer revDSG und DSGVO für www.komero.ch: Datenbearbeitung, Aufbewahrung, Partner und Ihre Rechte.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Datenschutz',
      keywords: ['Datenschutz revDSG Schweiz', 'DSGVO komero.ch'],
    },
  },

  en: {
    '/': {
      path: '/',
      title: 'Komero Switzerland — Turnkey AI Assistant for Local Shops',
      description:
        'Your Google reviews, social media, and missed calls managed in 2 min/day with your approval. Simple turnkey AI assistant in Switzerland. 7 days free.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Home',
      keywords: ['AI assistant local shop Switzerland', 'Google reviews'],
    },
    '/gestion-fiche-google': {
      path: '/gestion-fiche-google',
      title: 'Google Business Profile & Holiday Hours AI | Komero',
      description:
        'Keep Swiss public holiday hours, AI-optimized business descriptions, and local shop updates live on Google Maps in 1 click with Komero.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Google Profile Management',
      keywords: ['Google Business Profile Switzerland', 'holiday hours Google Maps', 'local SEO'],
    },
    '/avis-google-ia': {
      path: '/avis-google-ia',
      title: 'AI Google Reviews & Google Maps (CH) | Komero',
      description:
        'Reply to Google reviews in 1 click (Swiss FADP & GDPR compliant), get instant SMS alerts, and rank in your neighborhood Google Maps Top 3.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'AI Google Reviews',
      keywords: ['AI Google reviews', 'Google Maps Switzerland'],
    },
    '/reseaux-sociaux': {
      path: '/reseaux-sociaux',
      title: 'Express Social Media for Local Shops (CH) | Komero',
      description:
        'Snap a photo in your shop: Komero writes your caption and local hashtags in 15 seconds and publishes directly to Instagram and Facebook.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Express Social Media',
      keywords: ['Instagram local shop Switzerland', 'Facebook shop posts'],
    },
    '/repondeur-sms': {
      path: '/repondeur-sms',
      title: 'Missed Calls & AI SMS Auto-Reply (CH) | Komero',
      description:
        'Missed a call during peak hours? Komero sends a warm welcome SMS in 12 seconds and prepares instant replies on desktop and mobile.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Missed Calls & SMS Reply',
      keywords: ['missed call SMS reply', 'business number Switzerland'],
    },
    '/campagnes-sms-flash': {
      path: '/campagnes-sms-flash',
      title: 'Flash SMS Campaigns for Local Shops (CH) | Komero',
      description:
        'Turn your countertop SMS list into immediate visits: clear unsold stock or fill quiet days in 1 click (STOP opt-out & Swiss FADP compliant).',
      ogImage: OG_IMAGE,
      breadcrumbLabel: '1-Click Flash SMS Offers',
      keywords: ['Flash SMS local shop Switzerland', 'SMS loyalty'],
    },
    '/veille-concurrence': {
      path: '/veille-concurrence',
      title: 'Local Market Watch & Neighborhood Trends | Komero',
      description:
        'Track nearby shops in Switzerland, spot seasonal neighborhood trends early, and receive ready-to-publish post ideas every single week.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Local Market Watch',
      keywords: ['local market watch Switzerland', 'neighborhood trends'],
    },
    '/roue-de-la-chance': {
      path: '/roue-de-la-chance',
      title: 'Contacts & Express Reviews QR Starter Pack | Komero',
      description:
        'Collect more 5★ Google reviews and voluntary customer SMS contacts at your counter with the Swiss FADP-compliant Komero QR stand.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Contacts & Express Reviews Starter Pack',
      keywords: ['countertop QR stand', 'collect Google reviews'],
    },
    '/metiers/boulangerie-patisserie': {
      path: '/metiers/boulangerie-patisserie',
      title: 'AI Assistant for Swiss Bakeries & Pastries | Komero',
      description:
        'Auto-text missed lunch-rush callers in 12 s, sell unsold evening bags via Flash SMS (STOP), and rank Top 3 on Google Maps in Switzerland. 7 days free.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Bakery & Pastry Shop',
      keywords: ['bakery Switzerland SMS', 'pastry Google reviews', 'Flash SMS'],
    },
    '/metiers/salon-coiffure-beaute': {
      path: '/metiers/salon-coiffure-beaute',
      title: 'AI Assistant for Swiss Hair & Beauty Salons | Komero',
      description:
        'Catch missed calls during treatments in 12 s by SMS, fill empty slots fast, and post before/after photos in 15 s on IG, FB & Google. 7 days free.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Hair & Beauty Salon',
      keywords: ['hair salon Switzerland SMS', 'beauty salon Google Maps', 'fill empty slots'],
    },
    '/metiers/restaurant-cafe': {
      path: '/metiers/restaurant-cafe',
      title: 'AI Assistant for Restaurants & Cafés (CH) | Komero',
      description:
        'Post your daily special at 11:15 in 15 s, save missed bookings via SMS, and rank Top 3 on Google Maps & ChatGPT in Switzerland. From 19.90 CHF/mo.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Restaurant & Café',
      keywords: ['restaurant Switzerland Google Maps', 'daily special Instagram', 'booking SMS'],
    },
    '/metiers/caviste-epicerie-fine': {
      path: '/metiers/caviste-epicerie-fine',
      title: 'AI Assistant for Wine Shops & Delis (CH) | Komero',
      description:
        'Share new arrivals in 15 s, collect 5★ Google reviews & FADP contacts via countertop QR, and fill tastings by SMS. 7-day free trial in CHF.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Wine Shop & Delicatessen',
      keywords: ['wine shop Switzerland SMS', 'delicatessen Google reviews', 'tasting SMS'],
    },
    '/metiers/boutique-independante': {
      path: '/metiers/boutique-independante',
      title: 'AI Assistant for Independent Retail Shops | Komero',
      description:
        'Showcase new arrivals on Instagram, Facebook & Google, update holiday hours in 1 click, and bring regulars back by SMS. From 19.90 CHF/month.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Independent Retail Shop',
      keywords: ['independent retail Switzerland', 'local boutique Google Maps', 'FADP SMS'],
    },
    '/tarifs': {
      path: '/tarifs',
      title: 'Komero Switzerland Pricing in CHF (7 Days Free)',
      description:
        'Compare Essential (19.90 CHF/mo) and Premium (49.90 CHF/mo) with no commitment: 7-day free trial and Contacts Starter Pack included.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'CHF Pricing',
      keywords: ['Komero CHF pricing', 'no commitment Switzerland'],
    },
    '/contact': {
      path: '/contact',
      title: 'Contact Komero Switzerland & Free Neighborhood Radar',
      description:
        'Request your free Neighborhood Radar or a 5-minute video demo anywhere in Switzerland via info@komero.ch or +33 7 68 49 66 26.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Contact & Neighborhood Radar',
      keywords: ['Komero demo Switzerland', 'info@komero.ch'],
    },
    '/informations-legales': {
      path: '/informations-legales',
      title: 'Legal Info, CHF Terms & FADP Privacy | Komero CH',
      description:
        'Read the legal notice, B2B Terms of Sale in CHF, and Swiss FADP & GDPR Privacy Policy for www.komero.ch.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Legal information',
      keywords: ['legal notice komero.ch', 'Swiss FADP', 'CHF terms'],
    },
    '/mentions-legales': {
      path: '/mentions-legales',
      title: 'Legal Notice — Komero Switzerland (komero.ch)',
      description:
        'Legal notice for www.komero.ch published by Olivier PASQUIER — Komero and hosted by OVH SAS: publisher, contact, and intellectual property.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Legal Notice',
      keywords: ['legal notice komero.ch', 'OVH'],
    },
    '/cgv': {
      path: '/cgv',
      title: 'B2B Terms of Sale in CHF | Komero Switzerland',
      description:
        '8-article B2B Terms of Sale for Komero Switzerland CHF subscriptions (19.90 & 49.90 CHF), 7-day free trial, Stripe, and 1-click cancellation.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Terms of Sale (B2B)',
      keywords: ['Komero CHF terms', 'no commitment'],
    },
    '/confidentialite': {
      path: '/confidentialite',
      title: 'Privacy Policy (Swiss FADP & GDPR) | Komero CH',
      description:
        'Swiss FADP and GDPR Privacy Policy for www.komero.ch: data collected, retention periods, processors, and your privacy rights.',
      ogImage: OG_IMAGE,
      breadcrumbLabel: 'Privacy Policy',
      keywords: ['Swiss FADP privacy', 'GDPR komero.ch'],
    },
  },
};

export const PAGE_SEO: Record<RoutePath, PageSeoMeta> = PAGE_SEO_BY_LANG.fr;

export function getPageSeo(path: RoutePath, lang: Language = 'fr'): PageSeoMeta {
  return PAGE_SEO_BY_LANG[lang][path];
}

export function normalizeRoutePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/repondeur-sms-whatsapp' || cleaned === '/assistant-whatsapp-appel-manque') {
    return '/repondeur-sms';
  }
  if (cleaned === '/roue-de-la-fortune' || cleaned === '/roue-chance') {
    return '/roue-de-la-chance';
  }
  if (cleaned === '/commander' || cleaned === '/offres') {
    return '/tarifs';
  }
  if (cleaned in PAGE_SEO) {
    return cleaned as RoutePath;
  }
  return '/';
}

const NOINDEX_ROUTES = new Set<RoutePath>(['/mentions-legales', '/cgv', '/confidentialite']);

export function getRobotsDirective(path: RoutePath): 'noindex, follow' | 'index, follow' {
  return NOINDEX_ROUTES.has(path) ? 'noindex, follow' : 'index, follow';
}

export function buildCanonicalUrl(path: RoutePath, origin: string = SITE_ORIGIN): string {
  const base = origin.replace(/\/+$/, '');
  return path === '/' ? `${base}/` : `${base}${path}`;
}

export function buildHreflangAlternates(
  path: RoutePath,
  origin: string = SITE_ORIGIN
): Array<{ hreflang: 'fr-CH' | 'de-CH' | 'en-CH' | 'x-default'; href: string }> {
  const canonical = buildCanonicalUrl(path, origin);
  return [
    { hreflang: 'fr-CH', href: canonical },
    { hreflang: 'de-CH', href: `${canonical}?lang=de` },
    { hreflang: 'en-CH', href: `${canonical}?lang=en` },
    { hreflang: 'x-default', href: canonical },
  ];
}

export function buildOrganizationJsonLd(lang: Language = 'fr') {
  const description = PAGE_SEO_BY_LANG[lang]['/'].description;
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.brandName,
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/assets/komero-icon.png`,
    image: `${SITE_ORIGIN}/assets/komero-og-1200x630.png`,
    email: SITE_CONFIG.contactEmail,
    telephone: SITE_CONFIG.contactPhoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.legalAddress,
      postalCode: SITE_CONFIG.legalPostalCode,
      addressLocality: SITE_CONFIG.legalCity,
      addressCountry: 'FR',
    },
    areaServed: [
      { '@type': 'Country', name: 'Suisse' },
      { '@type': 'City', name: 'Genève' },
      { '@type': 'City', name: 'Lausanne' },
      { '@type': 'City', name: 'Zürich' },
      { '@type': 'City', name: 'Basel' },
    ],
    description,
    inLanguage: ['fr-CH', 'de-CH', 'en-CH'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.contactPhoneE164,
      email: SITE_CONFIG.contactEmail,
      contactType: 'sales',
      areaServed: ['CH', 'FR'],
      availableLanguage: ['French', 'German', 'English'],
    },
  };
}

export function buildSoftwareApplicationJsonLd(lang: Language = 'fr') {
  const copy = {
    fr: {
      ess: 'Formule Essentiel',
      prem: 'Formule Premium',
      essDesc:
        'Réponses IA aux Avis Google (jusqu’à 100/mois, validation 1 clic, nLPD/RGPD) + Gestion de votre Fiche Google + Réseaux Sociaux Express (30 posts/mois) + Starter Pack Contacts & Avis Express offert, 7 jours gratuits, sans engagement.',
      premDesc:
        'Tout le pack Essentiel + Répondeur SMS automatique sur appel manqué en 12 s + Campagnes Promo Flash SMS (150 SMS/mois inclus, STOP) + Suivi de recommandation ChatGPT & Gemini + Bilan de caisse mensuel en CHF (49,90 CHF/mois ou 39,90 CHF/mois en annuel avec 2 mois offerts + Kit Plaque NFC & Chevalet QR offert).',
    },
    de: {
      ess: 'Paket Basis',
      prem: 'Paket Premium',
      essDesc:
        'KI-Antworten auf Google-Bewertungen (bis 100/Mt., 1-Klick-Freigabe, revDSG/DSGVO) + Pflege Ihres Google-Unternehmensprofils + Social Media Express (30 Posts/Mt.) + Gratis Starter Pack Kontakte & Express-Bewertungen, 7 Tage gratis, ohne Vertragsbindung.',
      premDesc:
        'Komplettes Basis-Paket + automatische SMS bei verpasstem Anruf in 12 Sek. + Flash-SMS-Aktionen (150 SMS/Mt. inklusive, STOP) + Empfehlungs-Tracking auf ChatGPT & Gemini + monatlicher Kassen-Report in CHF (49,90 CHF/Mt. oder 39,90 CHF/Mt. jährlich inkl. 2 Gratis-Monate & NFC-Schild + QR-Aufsteller).',
    },
    en: {
      ess: 'Essential Plan',
      prem: 'Premium Plan',
      essDesc:
        'AI Google Review Replies (up to 100/mo, 1-click approval, FADP/GDPR) + Google Business Profile management + Express Social Media (30 posts/mo) + Free Contacts & Express Reviews Starter Pack, 7 days free, no commitment.',
      premDesc:
        'Full Essential Plan + automatic missed-call SMS in 12 seconds + Flash SMS Campaigns (150 SMS/mo included, STOP) + ChatGPT & Gemini recommendation tracking + monthly CHF revenue report (49.90 CHF/mo or 39.90 CHF/mo annually with 2 months free + physical NFC plaque & QR stand included).',
    },
  }[lang];

  const activeHtmlLang = HTML_LANG_BY_LANGUAGE[lang];
  const allSwissLanguages = [
    activeHtmlLang,
    ...(['fr-CH', 'de-CH', 'en-CH'] as const).filter((code) => code !== activeHtmlLang),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_CONFIG.brandName,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Mobile (iOS, Android), Windows, macOS',
    url: `${SITE_ORIGIN}/`,
    inLanguage: allSwissLanguages,
    description: PAGE_SEO_BY_LANG[lang]['/'].description,
    offers: [
      {
        '@type': 'Offer',
        name: copy.ess,
        price: SITE_CONFIG.priceEssentielValue,
        priceCurrency: 'CHF',
        url: `${SITE_ORIGIN}/tarifs`,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: SITE_CONFIG.priceEssentielValue,
          priceCurrency: 'CHF',
          unitText: 'MONTH',
          valueAddedTaxIncluded: false,
        },
        description: copy.essDesc,
      },
      {
        '@type': 'Offer',
        name: copy.prem,
        price: SITE_CONFIG.pricePremiumValue,
        priceCurrency: 'CHF',
        url: `${SITE_ORIGIN}/tarifs`,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: SITE_CONFIG.pricePremiumValue,
          priceCurrency: 'CHF',
          unitText: 'MONTH',
          valueAddedTaxIncluded: false,
        },
        description: copy.premDesc,
      },
    ],
  };
}

export function buildFaqJsonLd(items: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  path: RoutePath,
  origin: string = SITE_ORIGIN,
  lang: Language = 'fr'
) {
  const seoMap = PAGE_SEO_BY_LANG[lang];
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: seoMap['/'].breadcrumbLabel,
      item: buildCanonicalUrl('/', origin),
    },
  ];

  if (path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: seoMap[path].breadcrumbLabel,
      item: buildCanonicalUrl(path, origin),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}
