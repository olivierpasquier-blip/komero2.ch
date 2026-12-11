import { SITE_CONFIG, type Language } from '../config/siteConfig';
import type { FaqEntry, FeatureOverviewPath, RoutePath } from '../lib/seo';

export const ASSETS = {
  logoHeader: '/assets/komero-logo-header.png',
  logoFooterDark: '/assets/komero-logo-footer-dark.png',
  logoIcon: '/assets/komero-icon.png',
  ogCard: '/assets/komero-og-1200x630.png',
  roueChance: '/assets/komero-roue-de-la-chance.webp',
  bakeryCounter: '/assets/komero-boulangerie-avis-google.webp',
  merchantBoutique: '/assets/komero-commercant-boutique-reseaux.webp',
  localMarketStreet: '/assets/komero-quartier-veille-locale.webp',
  hairSalon: '/assets/komero-salon-coiffure-repondeur-sms.webp',
  wineShop: '/assets/komero-caviste-promo-flash-sms.webp',
  pressingCounter: '/assets/komero-pressing-comptoir-roue-qr.webp',
  artisanCounter: '/assets/komero-artisan-veille-locale.webp',
  socialWine: '/assets/komero-reseaux-sociaux-vin-caviste.webp',
} as const;

export const REASSURANCE_ITEMS = [
  'Sans engagement',
  'PC & Mobile inclus',
  'Starter Pack Contacts offert',
  'Conforme nLPD & RGPD',
] as const;

export interface StarterPackStep {
  step: string;
  title: string;
  description: string;
}

const STARTER_PACK_STEPS_BY_LANG: Record<Language, StarterPackStep[]> = {
  fr: [
    {
      step: '1',
      title: 'Votre client scanne le chevalet QR au comptoir',
      description:
        'Un simple scan au passage en caisse, sans aucune application à télécharger, pour accéder directement à votre page dédiée.',
    },
    {
      step: '2',
      title: 'Il publie son avis Google 5★ en quelques secondes',
      description:
        'L’accès direct à votre fiche Google encourage vos clients à partager leur retour sur le moment et renforce votre visibilité locale.',
    },
    {
      step: '3',
      title: 'Il enregistre son contact volontairement (conforme nLPD)',
      description:
        'Avec son consentement explicite (nLPD & RGPD, mention STOP), il rejoint votre fichier client pour recevoir vos offres SMS ciblées.',
    },
  ],
  de: [
    {
      step: '1',
      title: 'Ihr Kunde scannt den QR-Aufsteller an der Theke',
      description:
        'Ein kurzer Scan an der Kasse – ganz ohne App-Download – führt direkt auf Ihre persönliche Shop-Seite.',
    },
    {
      step: '2',
      title: 'Er hinterlässt innert Sekunden eine 5★-Google-Bewertung',
      description:
        'Der direkte Weg zu Ihrem Google-Profil motiviert Kunden sofort zu einer Bewertung und stärkt Ihre lokale Sichtbarkeit.',
    },
    {
      step: '3',
      title: 'Freiwillige Kontakt-Eintragung (revDSG-konform)',
      description:
        'Mit klarer Einwilligung (revDSG & DSGVO, STOP-Abmeldung) wächst Ihre Stammkundenliste für gezielte Flash-SMS.',
    },
  ],
  en: [
    {
      step: '1',
      title: 'Your customer scans the countertop QR stand',
      description:
        'One quick scan at checkout—no app download needed—opens your shop’s dedicated page in seconds.',
    },
    {
      step: '2',
      title: 'They leave a 5★ Google review right on the spot',
      description:
        'Direct access to your Google listing makes it effortless for customers to share feedback and lift your local visibility.',
    },
    {
      step: '3',
      title: 'Voluntary customer contact opt-in (FADP compliant)',
      description:
        'With explicit consent (Swiss FADP & GDPR, STOP opt-out included), regulars join your SMS list for targeted local offers.',
    },
  ],
};

export function getStarterPackSteps(lang: Language = 'fr'): StarterPackStep[] {
  return STARTER_PACK_STEPS_BY_LANG[lang];
}

export const STARTER_PACK_WHEEL_STEPS = STARTER_PACK_STEPS_BY_LANG.fr;

export interface FeatureOverviewItem {
  number: string;
  tierId: 'essentiel' | 'premium';
  tierLabel: string;
  path: FeatureOverviewPath;
  shortTitle: string;
  title: string;
  subtitle: string;
  hook: string;
  description: string;
  proofLabel: string;
  image: string;
  imageAlt: string;
}

const FEATURES_OVERVIEW_BY_LANG: Record<Language, FeatureOverviewItem[]> = {
  fr: [
    {
      number: '01',
      tierId: 'essentiel',
      tierLabel: 'Essentiel',
      path: '/avis-google-ia',
      shortTitle: 'Réponses aux Avis Google',
      title: 'Réponses aux Avis Google',
      subtitle: 'Visibilité locale & réponses en 1 clic',
      hook: 'Répondez à tous vos avis Google en 1 clic et suivez votre visibilité locale.',
      description:
        'Réponses personnalisées en 1 clic (prénom, produit cité, note), alertes par SMS et collecte facilitée grâce au Starter Pack Contacts & Avis Google offert.',
      proofLabel: 'Validation en 1 clic',
      image: ASSETS.bakeryCounter,
      imageAlt:
        'Boulanger indépendant consultant ses avis Google Maps sur smartphone au comptoir de sa boulangerie avec Komero',
    },
    {
      number: '02',
      tierId: 'essentiel',
      tierLabel: 'Essentiel',
      path: '/gestion-fiche-google',
      shortTitle: 'Gestion de votre Fiche Google',
      title: 'Gestion de votre Fiche Google',
      subtitle: 'Horaires, jours fériés & description IA en 1 clic',
      hook: 'Gardez votre fiche Google Business toujours à jour sans vous perdre dans les réglages Google.',
      description:
        'Horaires réguliers et fermetures exceptionnelles en 1 clic, description optimisée par l’IA jusqu’à 750 caractères et actualités synchronisées sur Google Maps.',
      proofLabel: 'Fiche complète & à jour',
      image: ASSETS.bakeryCounter,
      imageAlt:
        'Commerçant suisse mettant à jour les horaires et la description de sa fiche Google Business avec Komero',
    },
    {
      number: '03',
      tierId: 'essentiel',
      tierLabel: 'Essentiel',
      path: '/reseaux-sociaux',
      shortTitle: 'Réseaux Sociaux Express',
      title: 'Réseaux Sociaux Express',
      subtitle: 'Photo mobile → post Instagram & Facebook',
      hook: 'Prenez une photo en boutique : Komero rédige la légende et publie sur Instagram & Facebook.',
      description:
        'Photo prise sur votre mobile → légende accrocheuse + hashtags de votre quartier → publication simultanée Instagram & Facebook.',
      proofLabel: '30 posts prêts / mois',
      image: ASSETS.merchantBoutique,
      imageAlt:
        'Commerçante de proximité souriante accueillant une cliente au comptoir de sa boutique artisanale pour illustrer les publications locales Komero',
    },
    {
      number: '04',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/repondeur-sms-whatsapp',
      shortTitle: 'Rattrapage d’appels manqués',
      title: 'Rattrapage d’appels manqués',
      subtitle: 'Numéro pro & SMS automatique immédiat',
      hook: 'Un appel manqué en plein rush ? Le client reçoit aussitôt un SMS chaleureux.',
      description:
        'Dès qu’un appel est manqué en boutique, Komero envoie automatiquement un SMS d’accueil et prépare vos réponses par SMS aux questions fréquentes.',
      proofLabel: 'SMS automatique sur appel manqué',
      image: ASSETS.hairSalon,
      imageAlt:
        'Coiffeur indépendant en salon vérifiant sur smartphone les SMS clients récupérés après un appel manqué via Komero',
    },
    {
      number: '05',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/campagnes-sms-flash',
      shortTitle: 'Campagnes Promo Flash SMS',
      title: 'Campagnes Promo Flash SMS',
      subtitle: 'Remplissez vos créneaux calmes par SMS',
      hook: 'Écoulez vos invendus ou remplissez un jour calme en envoyant une promo à vos clients fidèles.',
      description:
        'Rédaction IA prête en 1 clic avec mention STOP réglementaire auprès de votre fichier client SMS constitué au comptoir.',
      proofLabel: '150 SMS/mois inclus · STOP',
      image: ASSETS.wineShop,
      imageAlt:
        'Caviste indépendant préparant une offre par SMS sur smartphone avec un client fidèle en boutique',
    },
    {
      number: '06',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/veille-concurrence',
      shortTitle: 'Visibilité IA & Bilan mensuel',
      title: 'Visibilité IA & Bilan mensuel',
      subtitle: 'Visibilité locale & bilan mensuel en CHF',
      hook: 'Suivez votre visibilité locale et recevez chaque mois votre bilan en CHF et vos idées de posts.',
      description:
        'Suivi régulier de votre visibilité locale, veille de votre quartier et bilan mensuel envoyé chaque 1er du mois.',
      proofLabel: 'Visibilité locale & Bilan CHF',
      image: ASSETS.localMarketStreet,
      imageAlt:
        'Rue commerçante animée illustrant la veille locale et les tendances de quartier analysées par Komero',
    },
  ],
  de: [
    {
      number: '01',
      tierId: 'essentiel',
      tierLabel: 'Basis',
      path: '/avis-google-ia',
      shortTitle: 'Antworten auf Google-Bewertungen',
      title: 'Antworten auf Google-Bewertungen',
      subtitle: 'Lokale Sichtbarkeit & Antworten mit 1 Klick',
      hook: 'Beantworten Sie alle Google-Bewertungen mit 1 Klick und verfolgen Sie Ihre lokale Sichtbarkeit.',
      description:
        'Persönliche Antworten mit 1 Klick, sofortige SMS-Warnungen und einfache Sammlung dank dem gratis Starter Pack Kontakte & Google-Bewertungen.',
      proofLabel: 'Freigabe mit 1 Klick',
      image: ASSETS.bakeryCounter,
      imageAlt:
        'Bäcker prüft an der Theke auf dem Smartphone seine Google-Maps-Bewertungen mit Komero',
    },
    {
      number: '02',
      tierId: 'essentiel',
      tierLabel: 'Basis',
      path: '/gestion-fiche-google',
      shortTitle: 'Pflege Ihres Google-Profils',
      title: 'Pflege Ihres Google-Unternehmensprofils',
      subtitle: 'Sonderzeiten, Feiertage & KI-Beschreibung mit 1 Klick',
      hook: 'Halten Sie Ihr Google-Unternehmensprofil mit 1 Klick aktuell – ganz ohne komplizierte Einstellungen.',
      description:
        'Reguläre Öffnungszeiten & Feiertage mit 1 Klick, KI-optimierte Beschreibung bis 750 Zeichen und aktuelle Beiträge auf Google Maps.',
      proofLabel: 'Profil stets aktuell',
      image: ASSETS.bakeryCounter,
      imageAlt:
        'Schweizer Ladeninhaber aktualisiert Öffnungszeiten und Beschreibung seines Google-Profils mit Komero',
    },
    {
      number: '03',
      tierId: 'essentiel',
      tierLabel: 'Basis',
      path: '/reseaux-sociaux',
      shortTitle: 'Social Media Express',
      title: 'Social Media Express',
      subtitle: 'Handyfoto → Instagram- & Facebook-Post',
      hook: 'Machen Sie ein Foto im Laden: Komero schreibt den Text und postet auf Instagram & Facebook.',
      description:
        'Foto auf dem Smartphone → ansprechender Text + lokale Hashtags → direkter Versand an Instagram & Facebook.',
      proofLabel: '30 fertige Posts / Monat',
      image: ASSETS.merchantBoutique,
      imageAlt:
        'Lächelnde Ladeninhaberin begrüsst eine Kundin an der Theke für lokale Social-Media-Beiträge mit Komero',
    },
    {
      number: '04',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/repondeur-sms-whatsapp',
      shortTitle: 'Verpasste Anrufe per SMS',
      title: 'Verpasste Anrufe auffangen',
      subtitle: 'Geschäftsnummer & automatische SMS',
      hook: 'Anruf im Stress verpasst? Ihr Kunde erhält sofort eine herzliche Begrüssungs-SMS.',
      description:
        'Bei jedem verpassten Anruf schickt Komero automatisch eine freundliche SMS und bereitet passende Antworten auf häufige Fragen vor.',
      proofLabel: 'Auto-SMS bei verpasstem Anruf',
      image: ASSETS.hairSalon,
      imageAlt:
        'Coiffeur prüft im Salon auf dem Smartphone gerettete SMS-Anfragen nach einem verpassten Anruf',
    },
    {
      number: '05',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/campagnes-sms-flash',
      shortTitle: 'Flash-SMS-Aktionen',
      title: 'Flash-SMS-Aktionen',
      subtitle: 'Ruhige Tage gezielt per SMS beleben',
      hook: 'Bieten Sie Restbestände an oder beleben Sie ruhige Tage per SMS an Ihre Stammkunden.',
      description:
        'KI-Text mit 1 Klick inklusive STOP-Hinweis für Ihre an der Theke gesammelte SMS-Kundenliste.',
      proofLabel: '150 SMS/Mt. inklusive · STOP',
      image: ASSETS.wineShop,
      imageAlt:
        'Weinhändler zeigt einem Stammkunden im Geschäft eine SMS-Flash-Aktion auf dem Smartphone',
    },
    {
      number: '06',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/veille-concurrence',
      shortTitle: 'KI-Sichtbarkeit & Monatsbericht',
      title: 'KI-Sichtbarkeit & Monatsbericht',
      subtitle: 'Lokale Sichtbarkeit & Monatsbericht in CHF',
      hook: 'Behalten Sie Ihre lokale Sichtbarkeit im Blick und erhalten Sie jeden Monat Ihren Bericht in CHF.',
      description:
        'Regelmässige Auswertung Ihrer lokalen Sichtbarkeit, Quartier-Beobachtung und Monatsbericht am 1. jedes Monats.',
      proofLabel: 'Lokale Sichtbarkeit & CHF-Bericht',
      image: ASSETS.localMarketStreet,
      imageAlt:
        'Belebte Einkaufsstrasse als Beispiel für die wöchentliche Quartier-Analyse von Komero',
    },
  ],
  en: [
    {
      number: '01',
      tierId: 'essentiel',
      tierLabel: 'Essential',
      path: '/avis-google-ia',
      shortTitle: 'Google Review Replies',
      title: 'Google Review Replies',
      subtitle: 'Local visibility & 1-click replies',
      hook: 'Reply to every Google review in 1 click and monitor your local visibility.',
      description:
        'Personalized 1-click replies, instant SMS alerts, and effortless review collection with the free Contacts & Google Reviews Starter Pack.',
      proofLabel: '1-click approval',
      image: ASSETS.bakeryCounter,
      imageAlt:
        'Independent baker checking Google Maps reviews on a smartphone at the shop counter with Komero',
    },
    {
      number: '02',
      tierId: 'essentiel',
      tierLabel: 'Essential',
      path: '/gestion-fiche-google',
      shortTitle: 'Google Business Profile',
      title: 'Google Business Profile Management',
      subtitle: 'Special hours, holidays & AI description in 1 click',
      hook: 'Keep your Google Business Profile up to date in 1 click without getting lost in Google settings.',
      description:
        'Regular hours & holiday closures in 1 click, AI-optimized description up to 750 characters, and news synced directly to Google Maps.',
      proofLabel: 'Always-accurate profile',
      image: ASSETS.bakeryCounter,
      imageAlt:
        'Swiss shopkeeper updating opening hours and Google Business Profile description with Komero',
    },
    {
      number: '03',
      tierId: 'essentiel',
      tierLabel: 'Essential',
      path: '/reseaux-sociaux',
      shortTitle: 'Express Social Media',
      title: 'Express Social Media',
      subtitle: 'Phone photo → Instagram & Facebook post',
      hook: 'Take a photo in your shop: Komero writes the caption and publishes to Instagram & Facebook.',
      description:
        'Photo on your phone → engaging caption + neighborhood hashtags → publish simultaneously to Instagram & Facebook.',
      proofLabel: '30 ready posts / month',
      image: ASSETS.merchantBoutique,
      imageAlt:
        'Smiling local shop owner handing a bag to a customer at the counter illustrating Komero social posts',
    },
    {
      number: '04',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/repondeur-sms-whatsapp',
      shortTitle: 'Missed-Call Recovery',
      title: 'Missed-Call Recovery',
      subtitle: 'Shop number & automatic SMS reply',
      hook: 'Missed a call during the rush? Your caller gets a warm SMS automatically.',
      description:
        'Whenever a call goes unanswered, Komero sends a friendly welcome SMS and drafts smart answers to common customer questions.',
      proofLabel: 'Automatic missed-call SMS',
      image: ASSETS.hairSalon,
      imageAlt:
        'Independent hairdresser checking recovered customer SMS messages on a smartphone after a missed call',
    },
    {
      number: '05',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/campagnes-sms-flash',
      shortTitle: 'Flash SMS Promo Campaigns',
      title: 'Flash SMS Promo Campaigns',
      subtitle: 'Fill quiet hours via direct SMS',
      hook: 'Clear unsold fresh stock or fill a quiet afternoon by texting your loyal regulars.',
      description:
        '1-click AI copy with STOP opt-out across the SMS customer list built at your counter.',
      proofLabel: '150 SMS/mo included · STOP',
      image: ASSETS.wineShop,
      imageAlt:
        'Independent wine shop owner sharing a Flash SMS offer on a smartphone with a regular customer',
    },
    {
      number: '06',
      tierId: 'premium',
      tierLabel: 'Premium',
      path: '/veille-concurrence',
      shortTitle: 'AI Visibility & Monthly Report',
      title: 'AI Visibility & Monthly Report',
      subtitle: 'Local visibility & monthly CHF report',
      hook: 'Track your local visibility and receive your monthly CHF report and post ideas.',
      description:
        'Regular local visibility tracking, neighborhood watch, and monthly summary sent on the 1st of every month.',
      proofLabel: 'Local visibility & CHF report',
      image: ASSETS.localMarketStreet,
      imageAlt:
        'Neighborhood shopping street illustrating Komero weekly local competitor and trend watch',
    },
  ],
};

export function getFeaturesOverview(lang: Language = 'fr'): FeatureOverviewItem[] {
  return FEATURES_OVERVIEW_BY_LANG[lang];
}

export const FEATURES_OVERVIEW: FeatureOverviewItem[] = FEATURES_OVERVIEW_BY_LANG.fr;

export function getAdjacentFeatures(
  currentPath: FeatureOverviewPath | '/repondeur-sms',
  lang: Language = 'fr'
): {
  previous: FeatureOverviewItem;
  next: FeatureOverviewItem;
} {
  const normalizedTarget =
    currentPath === '/repondeur-sms' ? '/repondeur-sms-whatsapp' : currentPath;
  const list = FEATURES_OVERVIEW_BY_LANG[lang];
  const index = list.findIndex((item) => item.path === normalizedTarget);
  const safeIndex = index === -1 ? 0 : index;
  const previous = list[(safeIndex - 1 + list.length) % list.length];
  const next = list[(safeIndex + 1) % list.length];
  return { previous, next };
}

export const STRIPE_LINKS = {
  essentiel: SITE_CONFIG.stripeLinkEssentiel,
  premium: SITE_CONFIG.stripeLinkPremium,
} as const;

export interface PricingPlan {
  id: 'essentiel' | 'premium';
  name: string;
  objective: string;
  price: string;
  period: string;
  annualNote?: string;
  popular: boolean;
  badgeLabel: string;
  bonusTitle: string;
  bonusDetail: string;
  ctaLabel: string;
  stripeUrl: string;
  features: string[];
  featureLinks?: Partial<Record<number, RoutePath>>;
}

export interface PricingComparisonRow {
  id: string;
  label: string;
  path?: RoutePath;
  essentiel: string | boolean;
  premium: string | boolean;
}

export function getPricingComparisonRows(lang: Language = 'fr'): PricingComparisonRow[] {
  if (lang === 'de') {
    return [
      {
        id: 'reviews',
        label: 'Antworten auf Google-Bewertungen (bis 100/Monat, 1-Klick-Freigabe, revDSG/DSGVO)',
        path: '/avis-google-ia',
        essentiel: true,
        premium: true,
      },
      {
        id: 'gbp-core',
        label: 'Pflege Ihres Google-Unternehmensprofils (Sonderöffnungszeiten, Feiertage & KI-Beschreibung)',
        path: '/gestion-fiche-google',
        essentiel: true,
        premium: true,
      },
      {
        id: 'social',
        label: 'Social Media Express (30 Instagram- & Facebook-Posts/Monat)',
        path: '/reseaux-sociaux',
        essentiel: true,
        premium: true,
      },
      {
        id: 'starter-pack',
        label: 'Starter Pack Kontakte & Express-Bewertungen (QR-Aufsteller für die Theke)',
        essentiel: 'Gratis inklusive',
        premium: 'Gratis inklusive',
      },
      {
        id: 'missed-calls',
        label: 'Verpasste Anrufe auffangen (automatische Begrüssungs-SMS)',
        path: '/repondeur-sms-whatsapp',
        essentiel: false,
        premium: true,
      },
      {
        id: 'sms-flash',
        label: 'Flash-SMS-Aktionen (150 SMS/Monat inklusive, standardmässig gedeckelt, STOP)',
        path: '/campagnes-sms-flash',
        essentiel: false,
        premium: '150 SMS / Mt.',
      },
      {
        id: 'market-watch',
        label: 'KI-Sichtbarkeit & Monatsbericht (lokale Sichtbarkeit + Quartier-Beobachtung)',
        path: '/veille-concurrence',
        essentiel: false,
        premium: true,
      },
      {
        id: 'monthly-report',
        label: 'Monatlicher Kassen-Report in CHF (am 1. jedes Monats)',
        essentiel: false,
        premium: true,
      },
      {
        id: 'nfc-kit',
        label: 'Physisches NFC-Schild & QR-Aufsteller gratis (bei Jahresabo 39,90 CHF/Mt.)',
        essentiel: false,
        premium: 'Bei Jahresabo gratis',
      },
      {
        id: 'pwa',
        label: 'Zugang auf PC & Smartphone (PWA) · revDSG & DSGVO konform',
        essentiel: true,
        premium: true,
      },
    ];
  }

  if (lang === 'en') {
    return [
      {
        id: 'reviews',
        label: 'Google Review Replies (up to 100/month, 1-click approval, FADP/GDPR anonymization)',
        path: '/avis-google-ia',
        essentiel: true,
        premium: true,
      },
      {
        id: 'gbp-core',
        label: 'Google Business Profile management (special hours, public holidays, AI description)',
        path: '/gestion-fiche-google',
        essentiel: true,
        premium: true,
      },
      {
        id: 'social',
        label: 'Express Social Media (30 Instagram & Facebook posts/month)',
        path: '/reseaux-sociaux',
        essentiel: true,
        premium: true,
      },
      {
        id: 'starter-pack',
        label: 'Contacts & Express Reviews Starter Pack (countertop QR stand)',
        essentiel: 'Included free',
        premium: 'Included free',
      },
      {
        id: 'missed-calls',
        label: 'Missed-Call Recovery (automatic welcome SMS)',
        path: '/repondeur-sms-whatsapp',
        essentiel: false,
        premium: true,
      },
      {
        id: 'sms-flash',
        label: 'Flash SMS Promo Campaigns (150 SMS/month included, capped by default, STOP)',
        path: '/campagnes-sms-flash',
        essentiel: false,
        premium: '150 SMS / mo',
      },
      {
        id: 'market-watch',
        label: 'AI Visibility & Monthly Report (local visibility + Neighborhood Watch)',
        path: '/veille-concurrence',
        essentiel: false,
        premium: true,
      },
      {
        id: 'monthly-report',
        label: 'Monthly revenue report in CHF sent on the 1st of every month',
        essentiel: false,
        premium: true,
      },
      {
        id: 'nfc-kit',
        label: 'Physical NFC Plaque & QR Stand included (annual plan at 39.90 CHF/mo)',
        essentiel: false,
        premium: 'Free on annual',
      },
      {
        id: 'pwa',
        label: 'Desktop & Mobile PWA access · Swiss FADP & GDPR compliant',
        essentiel: true,
        premium: true,
      },
    ];
  }

  return [
    {
      id: 'reviews',
      label: 'Réponses aux Avis Google (jusqu’à 100/mois, validation en 1 clic, anonymisation nLPD/RGPD)',
      path: '/avis-google-ia',
      essentiel: true,
      premium: true,
    },
    {
      id: 'gbp-core',
      label: 'Gestion de votre Fiche Google (horaires exceptionnels, jours fériés, description IA)',
      path: '/gestion-fiche-google',
      essentiel: true,
      premium: true,
    },
    {
      id: 'social',
      label: 'Réseaux Sociaux Express (30 posts/mois Instagram & Facebook)',
      path: '/reseaux-sociaux',
      essentiel: true,
      premium: true,
    },
    {
      id: 'starter-pack',
      label: 'Starter Pack Contacts & Avis Express offert (chevalet QR code de comptoir)',
      essentiel: 'Offert',
      premium: 'Offert',
    },
    {
      id: 'missed-calls',
      label: 'Rattrapage d’appels manqués (SMS d’accueil automatique)',
      path: '/repondeur-sms-whatsapp',
      essentiel: false,
      premium: true,
    },
    {
      id: 'sms-flash',
      label: 'Campagnes Promo Flash SMS (150 SMS/mois inclus plafonnés par défaut, mention STOP)',
      path: '/campagnes-sms-flash',
      essentiel: false,
      premium: '150 SMS / mois',
    },
    {
      id: 'market-watch',
      label: 'Visibilité IA & Bilan mensuel (visibilité locale + veille quartier)',
      path: '/veille-concurrence',
      essentiel: false,
      premium: true,
    },
    {
      id: 'monthly-report',
      label: 'Bilan de caisse mensuel en CHF envoyé chaque 1er du mois',
      essentiel: false,
      premium: true,
    },
    {
      id: 'nfc-kit',
      label: 'Kit physique Plaque NFC & Chevalet QR offert (en annuel à 39,90 CHF/mois)',
      essentiel: false,
      premium: 'Offert en annuel',
    },
    {
      id: 'pwa',
      label: 'Accès PC & Mobile (PWA) · Conforme nLPD (Suisse) & RGPD',
      essentiel: true,
      premium: true,
    },
  ];
}

export function getPricingPlans(lang: Language = 'fr'): PricingPlan[] {
  if (lang === 'de') {
    return [
      {
        id: 'essentiel',
        name: 'Paket Basis',
        objective: 'Google-Bewertungen & lokale Sichtbarkeit',
        price: '19,90 CHF',
        period: '/ Monat',
        popular: false,
        badgeLabel: '',
        bonusTitle: 'GRATIS: Starter Pack Kontakte & Express-Bewertungen',
        bonusDetail:
          'QR-Code-Aufsteller für die Theke, um mehr 5★-Google-Bewertungen und freiwillige Kundenkontakte (revDSG-konform) zu sammeln',
        ctaLabel: 'Jetzt starten (14 Tage gratis)',
        stripeUrl: SITE_CONFIG.stripeLinkEssentiel,
        features: [
          'Antworten auf Google-Bewertungen (bis 100/Monat, 1-Klick-Freigabe, revDSG/DSGVO-Anonymisierung)',
          'Pflege Ihres Google-Unternehmensprofils (Sonderöffnungszeiten, Feiertage, KI-Beschreibung)',
          'Social Media Express (30 Posts/Monat auf Instagram & Facebook)',
          'Starter Pack Kontakte & Express-Bewertungen gratis (QR-Code-Aufsteller für die Theke)',
        ],
        featureLinks: {
          0: '/avis-google-ia',
          1: '/gestion-fiche-google',
          2: '/reseaux-sociaux',
        },
      },
      {
        id: 'premium',
        name: 'Paket Premium',
        objective: 'Kundengewinnung, lokale Sichtbarkeit & Stammkunden',
        price: '49,90 CHF',
        period: '/ Monat',
        annualNote:
          'oder 39,90 CHF / Monat bei Jahreszahlung (2 Monate gratis + physisches NFC-Schild & QR-Aufsteller gratis)',
        popular: true,
        badgeLabel: 'Das umfassendste',
        bonusTitle: 'Komplettes Basis-Paket + Starter Pack gratis inklusive',
        bonusDetail:
          'Bei jährlicher Zahlung (39,90 CHF/Mt.): 2 Monate gratis + Ihr physisches Kit mit NFC-Schild & QR-Aufsteller inklusive',
        ctaLabel: 'Jetzt starten (14 Tage gratis)',
        stripeUrl: SITE_CONFIG.stripeLinkPremium,
        features: [
          'Komplettes Basis-Paket inklusive (Antworten auf Google-Bewertungen, Google-Profil, Social Media Express & Starter Pack)',
          'Verpasste Anrufe auffangen (automatische Begrüssungs-SMS)',
          'Flash-SMS-Aktionen (150 SMS/Monat inklusive, standardmässig gedeckelt, keine Überraschungskosten, STOP)',
          'KI-Sichtbarkeit & Monatsbericht (lokale Sichtbarkeit + Quartier-Beobachtung)',
          'Monatlicher Kassen-Report in CHF, jeden 1. des Monats zugestellt',
        ],
        featureLinks: {
          1: '/repondeur-sms-whatsapp',
          2: '/campagnes-sms-flash',
          3: '/veille-concurrence',
        },
      },
    ];
  }

  if (lang === 'en') {
    return [
      {
        id: 'essentiel',
        name: 'Essential Plan',
        objective: 'Google Reviews & Local Visibility',
        price: '19.90 CHF',
        period: '/ month',
        popular: false,
        badgeLabel: '',
        bonusTitle: 'FREE: Contacts & Express Reviews Starter Pack',
        bonusDetail:
          'Countertop QR code stand to collect more 5★ Google reviews and voluntary customer contacts (Swiss FADP compliant)',
        ctaLabel: 'Start now (14 days free)',
        stripeUrl: SITE_CONFIG.stripeLinkEssentiel,
        features: [
          'Google Review Replies (up to 100/month, 1-click approval, FADP/GDPR anonymization)',
          'Google Business Profile management (special hours, public holidays, AI description)',
          'Express Social Media (30 Instagram & Facebook posts/month)',
          'Free Contacts & Express Reviews Starter Pack (countertop QR code stand)',
        ],
        featureLinks: {
          0: '/avis-google-ia',
          1: '/gestion-fiche-google',
          2: '/reseaux-sociaux',
        },
      },
      {
        id: 'premium',
        name: 'Premium Plan',
        objective: 'Acquisition, Local Visibility & Repeat Visits',
        price: '49.90 CHF',
        period: '/ month',
        annualNote:
          'or 39.90 CHF / month billed annually (2 months free + physical NFC plaque & QR stand included)',
        popular: true,
        badgeLabel: 'Most complete',
        bonusTitle: 'Full Essential Plan + Free Starter Pack included',
        bonusDetail:
          'Choose annual billing (39.90 CHF/mo) to get 2 months free plus the physical NFC Plaque & QR Stand kit included',
        ctaLabel: 'Start now (14 days free)',
        stripeUrl: SITE_CONFIG.stripeLinkPremium,
        features: [
          'Full Essential plan included (Google Review Replies, Google Business Profile, Express Social Media & Starter Pack)',
          'Missed-Call Recovery (automatic welcome SMS)',
          'Flash SMS Promo Campaigns (150 SMS/month included, capped by default, zero surprise overages, STOP)',
          'AI Visibility & Monthly Report (local visibility + Neighborhood Watch)',
          'Monthly revenue report in CHF sent on the 1st of every month',
        ],
        featureLinks: {
          1: '/repondeur-sms-whatsapp',
          2: '/campagnes-sms-flash',
          3: '/veille-concurrence',
        },
      },
    ];
  }

  return [
    {
      id: 'essentiel',
      name: 'Formule Essentiel',
      objective: 'Avis Google & Visibilité locale',
      price: '19,90 CHF',
      period: '/ mois',
      popular: false,
      badgeLabel: '',
      bonusTitle: 'OFFERT : Starter Pack Contacts & Avis Express',
      bonusDetail:
        'Chevalet QR code de comptoir pour récolter davantage d’avis Google 5★ et enregistrer vos contacts clients volontaires (conforme nLPD)',
      ctaLabel: 'Démarrer (14 jours gratuits)',
      stripeUrl: SITE_CONFIG.stripeLinkEssentiel,
      features: [
        'Réponses aux Avis Google (jusqu’à 100/mois, validation en 1 clic, anonymisation nLPD/RGPD)',
        'Gestion de votre Fiche Google (horaires exceptionnels, jours fériés, description IA)',
        'Réseaux Sociaux Express (30 posts/mois Instagram & Facebook)',
        'Starter Pack Contacts & Avis Express offert (chevalet QR code de comptoir)',
      ],
      featureLinks: {
        0: '/avis-google-ia',
        1: '/gestion-fiche-google',
        2: '/reseaux-sociaux',
      },
    },
    {
      id: 'premium',
      name: 'Formule Premium',
      objective: 'Acquisition, Visibilité locale & Fidélisation',
      price: '49,90 CHF',
      period: '/ mois',
      annualNote:
        'ou 39,90 CHF / mois en annuel (2 mois offerts + Kit physique Plaque NFC & Chevalet QR offert)',
      popular: true,
      badgeLabel: 'La plus complète',
      bonusTitle: 'Tout le pack Essentiel inclus + Starter Pack offert',
      bonusDetail:
        'En formule annuelle (39,90 CHF/mois) : 2 mois offerts + Kit physique Plaque NFC & Chevalet QR offert',
      ctaLabel: 'Démarrer (14 jours gratuits)',
      stripeUrl: SITE_CONFIG.stripeLinkPremium,
      features: [
        'Tout le pack Essentiel inclus (Réponses aux Avis Google, Gestion de votre Fiche Google, Réseaux Sociaux Express et Starter Pack)',
        'Rattrapage d’appels manqués (SMS d’accueil automatique)',
        'Campagnes Promo Flash SMS (150 SMS/mois inclus plafonnés par défaut, zéro hors-forfait surprise, mention STOP)',
        'Visibilité IA & Bilan mensuel (suivi visibilité locale + veille quartier)',
        'Bilan de caisse mensuel en CHF envoyé chaque 1er du mois',
      ],
      featureLinks: {
        1: '/repondeur-sms-whatsapp',
        2: '/campagnes-sms-flash',
        3: '/veille-concurrence',
      },
    },
  ];
}

export const PRICING_PLANS = getPricingPlans('fr');

const PRICING_FAQ_BY_LANG: Record<Language, FaqEntry[]> = {
  fr: [
    {
      id: 'essai-gratuit',
      question: 'Comment fonctionnent les 14 jours d’essai gratuit ?',
      answer:
        'Vous bénéficiez de 14 jours d’essai gratuit dès votre inscription en ligne. Vous testez Komero en conditions réelles dans votre commerce avec votre Starter Pack Contacts & Avis Express offert : 0 CHF débité pendant 14 jours, et le premier prélèvement (19,90 CHF ou 49,90 CHF/mois, ou 39,90 CHF/mois en annuel) n’intervient automatiquement qu’au 15e jour sauf résiliation en 1 clic avant la fin de l’essai.',
    },
    {
      id: 'empreinte-stripe',
      question: 'Pourquoi une empreinte bancaire Stripe est-elle demandée à l’inscription ?',
      answer:
        'Le règlement en CHF est sécurisé par Stripe. L’empreinte carte vérifie simplement votre compte professionnel et permet d’activer votre espace et votre chevalet QR code sous 24h sans interruption. Aucun montant (0 CHF) n’est débité pendant les 14 premiers jours.',
    },
    {
      id: 'resiliation-1-clic',
      question: 'Comment gérer, modifier ou résilier mon abonnement sans engagement ?',
      answer:
        'Nos formules Essentiel et Premium sont sans engagement en mensuel. Vous pouvez gérer ou résilier en 1 clic depuis votre portail client Stripe ou en écrivant à contact@komero.fr avant l’échéance, sans frais ni pénalité.',
    },
    {
      id: 'gestion-fiche-google',
      question: 'La gestion de ma Fiche Google (horaires, jours fériés, description) est-elle incluse ?',
      answer:
        'Oui. Dès la formule Essentiel (19,90 CHF/mois), vous gérez vos Réponses aux Avis Google et mettez à jour vos horaires exceptionnels, jours fériés suisses et description IA en 1 clic. La formule Premium (49,90 CHF/mois, ou 39,90 CHF/mois en annuel) ajoute le Rattrapage d’appels manqués par SMS, 150 SMS Flash/mois inclus et Visibilité IA & Bilan mensuel en CHF.',
    },
    {
      id: 'facture-chf',
      question: 'Vais-je recevoir une facture professionnelle en CHF pour ma comptabilité ?',
      answer:
        'Oui. Une facture professionnelle détaillée en CHF est envoyée automatiquement par email après chaque échéance, prête pour votre fiduciaire ou votre comptabilité.',
    },
  ],
  de: [
    {
      id: 'essai-gratuit',
      question: 'Wie funktionieren die 14 Tage gratis Testphase?',
      answer:
        'Sie testen Komero ab Ihrer Anmeldung 14 Tage lang kostenlos im echten Ladenalltag — inklusive gratis Starter Pack Kontakte & Express-Bewertungen. Während der 14 Tage werden 0 CHF abgebucht. Erst ab dem 15. Tag erfolgt die Abrechnung (19,90 CHF oder 49,90 CHF/Mt., bzw. 39,90 CHF/Mt. jährlich), sofern Sie nicht vorher mit 1 Klick kündigen.',
    },
    {
      id: 'empreinte-stripe',
      question: 'Warum wird bei der Anmeldung eine Karte über Stripe hinterlegt?',
      answer:
        'Die Abrechnung in CHF läuft sicher über Stripe. Die Kartenhinterlegung bestätigt Ihr Geschäftskonto und ermöglicht die sofortige Freischaltung Ihres Zugangs und QR-Aufstellers innert 24 Stunden. Während der ersten 14 Tage werden 0 CHF belastet.',
    },
    {
      id: 'resiliation-1-clic',
      question: 'Wie kann ich mein Abo ohne Vertragsbindung verwalten oder kündigen?',
      answer:
        'Beide Pakete (Basis und Premium) sind monatlich ohne Vertragsbindung verfügbar. Sie kündigen oder wechseln jederzeit mit 1 Klick über Ihr Stripe-Kundenportal oder per E-Mail an contact@komero.fr — ohne Gebühren oder Kündigungsfrist.',
    },
    {
      id: 'gestion-fiche-google',
      question: 'Ist die Pflege meines Google-Unternehmensprofils (Öffnungszeiten, Feiertage, Beschreibung) enthalten?',
      answer:
        'Ja. Bereits im Paket Basis (19,90 CHF/Monat) nutzen Sie Antworten auf Google-Bewertungen und pflegen Sonderöffnungszeiten, Feiertage und KI-Beschreibung mit 1 Klick. Im Paket Premium (49,90 CHF/Mt. oder 39,90 CHF/Mt. jährlich) kommen automatische SMS bei verpassten Anrufen, 150 Flash-SMS/Mt. sowie KI-Sichtbarkeit & Monatsbericht in CHF dazu.',
    },
    {
      id: 'facture-chf',
      question: 'Erhalte ich eine Geschäftsrechnung in CHF für meine Buchhaltung?',
      answer:
        'Ja. Nach jeder Abrechnung erhalten Sie automatisch eine saubere Rechnung in CHF per E-Mail — direkt bereit für Ihren Treuhänder oder Ihre Buchhaltung.',
    },
  ],
  en: [
    {
      id: 'essai-gratuit',
      question: 'How does the 14-day free trial work?',
      answer:
        'You get 14 free days from the moment you sign up online. Test Komero live in your shop with your free Contacts & Express Reviews Starter Pack: CHF 0 is charged during the first 14 days, and billing (19.90 CHF or 49.90 CHF/mo, or 39.90 CHF/mo annually) only starts on day 15 unless you cancel in 1 click before the trial ends.',
    },
    {
      id: 'empreinte-stripe',
      question: 'Why is a Stripe card verification requested at sign-up?',
      answer:
        'CHF payments are processed securely by Stripe. Card verification confirms your business account so we can activate your workspace and countertop QR stand within 24 hours without interruption. CHF 0 is charged during the first 14 days.',
    },
    {
      id: 'resiliation-1-clic',
      question: 'How do I manage, change, or cancel my no-commitment subscription?',
      answer:
        'Both Essential and Premium monthly plans have zero commitment. Manage or cancel anytime in 1 click via your Stripe Customer Portal or by emailing contact@komero.fr before your renewal date, with no fees or penalties.',
    },
    {
      id: 'gestion-fiche-google',
      question: 'Is Google Business Profile management (hours, holidays, description) included?',
      answer:
        'Yes. Starting with the Essential Plan (19.90 CHF/month), you get Google Review Replies plus 1-click updates for special hours, holidays, and your AI description. The Premium Plan (49.90 CHF/mo, or 39.90 CHF/mo annually) adds Missed-Call Recovery by SMS, 150 Flash SMS/mo included, and AI Visibility & Monthly Report in CHF.',
    },
    {
      id: 'facture-chf',
      question: 'Will I receive a business invoice in CHF for my accounting?',
      answer:
        'Yes. A clear professional invoice in CHF is emailed automatically after each billing cycle, ready for your accountant or bookkeeping.',
    },
  ],
};

export function getPricingFaq(lang: Language = 'fr'): FaqEntry[] {
  return PRICING_FAQ_BY_LANG[lang];
}

export const PRICING_FAQ: FaqEntry[] = PRICING_FAQ_BY_LANG.fr;

export interface SeasonalCalendarItem {
  date: string;
  event: string;
  angle: string;
}

const SEASONAL_CALENDAR_BY_LANG: Record<Language, SeasonalCalendarItem[]> = {
  fr: [
    {
      date: 'Janvier',
      event: 'Épiphanie & Couronnes des Rois',
      angle: 'Mise en avant des fournées du matin et pré-commandes en boutique',
    },
    {
      date: 'Février',
      event: 'Saint-Valentin',
      angle: 'Coffrets duo, créations maison et idées cadeaux dernière minute',
    },
    {
      date: 'Mai / Juin',
      event: 'Fête des Mères & des Pères',
      angle: 'Idées cadeaux locales à retirer en boutique le jour même',
    },
    {
      date: 'Août / Sept.',
      event: '1er Août & Rentrée du quartier',
      angle: 'Spécialités suisses, nouveautés de saison et relance des habitués par SMS',
    },
    {
      date: 'Décembre',
      event: 'Fêtes de fin d’année',
      angle: 'Horaires exceptionnels et commandes de réveillon en magasin',
    },
  ],
  de: [
    {
      date: 'Januar',
      event: 'Dreikönigstag',
      angle: 'Frische Dreikönigskuchen am Morgen und einfache Vorbestellungen im Laden',
    },
    {
      date: 'Februar',
      event: 'Valentinstag',
      angle: 'Geschenkideen für zwei, hausgemachte Spezialitäten und Last-Minute-Tipps',
    },
    {
      date: 'Mai / Juni',
      event: 'Muttertag & Vatertag',
      angle: 'Regionale Geschenke zum direkten Abholen im Quartiergeschäft',
    },
    {
      date: 'August / Sept.',
      event: '1. August & Herbststart',
      angle: 'Schweizer Spezialitäten, Herbstneuheiten und SMS-Einladung an Stammkunden',
    },
    {
      date: 'Dezember',
      event: 'Advent & Weihnachten',
      angle: 'Spezialöffnungszeiten und Festtags-Vorbestellungen direkt an der Theke',
    },
  ],
  en: [
    {
      date: 'January',
      event: 'Three Kings’ Day',
      angle: 'Fresh morning bakes and easy in-shop pre-orders',
    },
    {
      date: 'February',
      event: 'Valentine’s Day',
      angle: 'Gift sets for two, handmade treats, and last-minute neighborhood picks',
    },
    {
      date: 'May / June',
      event: 'Mother’s & Father’s Day',
      angle: 'Local gift ideas ready for same-day pickup in your shop',
    },
    {
      date: 'August / Sept.',
      event: 'Swiss National Day & Back to Work',
      angle: 'Seasonal specialties and Flash SMS reminders to welcome regulars back',
    },
    {
      date: 'December',
      event: 'Holiday Season',
      angle: 'Special holiday hours and festive pre-orders at the counter',
    },
  ],
};

export function getSeasonalCalendar(lang: Language = 'fr'): SeasonalCalendarItem[] {
  return SEASONAL_CALENDAR_BY_LANG[lang];
}

export const SEASONAL_CALENDAR_HIGHLIGHTS = SEASONAL_CALENDAR_BY_LANG.fr;

export const MERCHANTS_GALLERY = [
  {
    image: ASSETS.bakeryCounter,
    alt: 'Boulanger indépendant au comptoir montrant Komero sur mobile à une cliente',
    label: 'Boulangerie & Pâtisserie',
  },
  {
    image: ASSETS.hairSalon,
    alt: 'Coiffeur en salon utilisant le répondeur SMS Komero sur son smartphone',
    label: 'Coiffure & Beauté',
  },
  {
    image: ASSETS.wineShop,
    alt: 'Caviste indépendant partageant une offre Promo Flash SMS avec un client',
    label: 'Caviste & Épicerie fine',
  },
  {
    image: ASSETS.pressingCounter,
    alt: 'Équipe de pressing au comptoir accueillant les clients avec le chevalet QR code Komero',
    label: 'Pressing & Services',
  },
] as const;
