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
 'Sur ordinateur et sur téléphone',
 'QR code à poser au comptoir, offert',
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
 title: 'Tous vos clients peuvent scanner le QR code posé au comptoir',
 description:
 'Un simple scan au passage en caisse, sans aucune application à télécharger, pour accéder directement à votre page dédiée.',
 },
 {
 step: '2',
 title: 'Ils laissent librement leur avis Google en quelques secondes',
 description:
 'L’accès direct à votre fiche Google permet à tous vos clients de partager librement leur avis sur le moment et de garder votre fiche vivante.',
 },
 {
 step: '3',
 title: 'Inscription SMS facultative et séparée (conforme nLPD)',
 description:
 'Dans une étape à part et sans lien avec le dépôt d’un avis, les clients volontaires peuvent s’inscrire (accord explicite nLPD & RGPD, mention STOP) pour recevoir vos offres SMS.',
 },
 ],
 de: [
 {
 step: '1',
 title: 'Alle Ihre Kunden können den QR-Code an der Theke scannen',
 description:
 'Ein kurzer Scan an der Kasse – ganz ohne App-Download – führt direkt auf Ihre persönliche Shop-Seite.',
 },
 {
 step: '2',
 title: 'Sie hinterlassen frei ihre Google-Bewertung innert Sekunden',
 description:
 'Der direkte Weg zu Ihrem Google-Profil ermöglicht es allen Kunden, frei ihre Bewertung abzugeben und Ihr Profil aktuell zu halten.',
 },
 {
 step: '3',
 title: 'Separate, freiwillige SMS-Anmeldung (revDSG-konform)',
 description:
 'In einem eigenen, optionalen Schritt ohne Zusammenhang mit einer Bewertung können sich interessierte Kunden (revDSG & DSGVO, STOP-Abmeldung) für Ihre SMS-Angebote eintragen.',
 },
 ],
 en: [
 {
 step: '1',
 title: 'All your customers can scan the QR code on your counter',
 description:
 'One quick scan at checkout—no app download needed—opens your shop’s dedicated page in seconds.',
 },
 {
 step: '2',
 title: 'They freely leave their Google review on the spot',
 description:
 'Direct access to your Google listing lets all your customers share honest feedback right away and keep your profile active.',
 },
 {
 step: '3',
 title: 'Separate, optional SMS signup (FADP compliant)',
 description:
 'As a separate, optional step with no link to leaving a review, regulars can voluntarily opt in (Swiss FADP & GDPR, STOP included) to receive your SMS offers.',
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
 subtitle: 'Visibilité locale & réponses rapides',
 hook: 'Répondez à tous vos avis Google simplement et suivez votre visibilité locale.',
 description:
 'Réponses personnalisées simplement (prénom, produit cité, note), alertes par SMS et collecte facilitée grâce à votre QR code de comptoir.',
 proofLabel: 'Validation avant publication',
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
 subtitle: 'Horaires, jours fériés & description IA simplement',
 hook: 'Gardez votre fiche Google Business toujours à jour sans vous perdre dans les réglages Google.',
 description:
 'Horaires réguliers et fermetures exceptionnelles simplement, description optimisée par l’IA jusqu’à 750 caractères et actualités synchronisées sur Google Maps.',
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
 shortTitle: 'Posts Instagram et Facebook',
 title: 'Posts Instagram et Facebook',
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
 subtitle: 'Votre numéro & SMS automatique sur appel manqué',
 hook: 'Un appel manqué au comptoir ? Votre client reçoit aussitôt un SMS avec votre texte.',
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
 shortTitle: 'Offres par SMS',
 title: 'Offres par SMS',
 subtitle: 'Remplissez vos créneaux calmes par SMS',
 hook: 'Écoulez vos invendus ou remplissez un jour calme en envoyant une promo à vos clients fidèles.',
 description:
 'Rédaction IA prête à valider avec mention STOP réglementaire auprès de votre fichier client SMS constitué au comptoir.',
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
 shortTitle: 'Veille du quartier et bilan mensuel',
 title: 'Veille du quartier et bilan mensuel',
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
 subtitle: 'Lokale Sichtbarkeit & schnelle Antworten',
 hook: 'Beantworten Sie alle Google-Bewertungen direkt und verfolgen Sie Ihre lokale Sichtbarkeit.',
 description:
 'Persönliche schnelle Antworten, sofortige SMS-Warnungen und einfache Sammlung dank Ihrem Theken-QR-Code.',
 proofLabel: 'Persönliche Freigabe',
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
 subtitle: 'Sonderzeiten, Feiertage & KI-Beschreibung direkt',
 hook: 'Halten Sie Ihr Google-Unternehmensprofil direkt aktuell – ganz ohne komplizierte Einstellungen.',
 description:
 'Reguläre Öffnungszeiten & Feiertage direkt, KI-optimierte Beschreibung bis 750 Zeichen und aktuelle Beiträge auf Google Maps.',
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
 shortTitle: 'Instagram- und Facebook-Beiträge',
 title: 'Instagram- und Facebook-Beiträge',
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
 subtitle: 'Ihre Nummer & automatische SMS',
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
 shortTitle: 'SMS-Angebote',
 title: 'SMS-Angebote',
 subtitle: 'Ruhige Tage gezielt per SMS beleben',
 hook: 'Bieten Sie Restbestände an oder beleben Sie ruhige Tage per SMS an Ihre Stammkunden.',
 description:
 'KI-Text direkt inklusive STOP-Hinweis für Ihre an der Theke gesammelte SMS-Kundenliste.',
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
 shortTitle: 'Quartier-Ideen und Monatsbericht',
 title: 'Quartier-Ideen und Monatsbericht',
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
 subtitle: 'Local visibility & fast replies',
 hook: 'Reply to every Google review effortlessly and monitor your local visibility.',
 description:
 'Personalized fast replies, instant SMS alerts, and effortless review collection with your counter QR code.',
 proofLabel: 'human approval',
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
 subtitle: 'Special hours, holidays & AI description effortlessly',
 hook: 'Keep your Google Business Profile up to date effortlessly without getting lost in Google settings.',
 description:
 'Regular hours & holiday closures effortlessly, AI-optimized description up to 750 characters, and news synced directly to Google Maps.',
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
 shortTitle: 'Instagram and Facebook posts',
 title: 'Instagram and Facebook posts',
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
 subtitle: 'Your number & automatic SMS reply',
 hook: 'Missed a call at the counter? Your caller gets an SMS with your text automatically.',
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
 shortTitle: 'SMS offers',
 title: 'SMS offers',
 subtitle: 'Fill quiet hours via direct SMS',
 hook: 'Clear unsold fresh stock or fill a quiet afternoon by texting your loyal regulars.',
 description:
 'Ready-to-send AI copy with STOP opt-out across the SMS customer list built at your counter.',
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
 shortTitle: 'Neighborhood ideas and monthly report',
 title: 'Neighborhood ideas and monthly report',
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
 dailyPriceNote?: string;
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
 label: 'Instagram- und Facebook-Beiträge (30 Instagram- & Facebook-Posts/Monat)',
 path: '/reseaux-sociaux',
 essentiel: true,
 premium: true,
 },
 {
 id: 'review-posts',
 label: 'Ihre 5-Sterne-Bewertungen werden zu Beiträgen für Instagram, Facebook & Google (Freigabe vor Veröffentlichung)',
 path: '/avis-google-ia',
 essentiel: true,
 premium: true,
 },
 {
 id: 'starter-pack',
 label: 'QR-Code für die Theke, gratis (Google-Bewertungen und freiwillige SMS-Anmeldung)',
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
 label: 'SMS-Angebote (150 SMS/Monat inklusive, standardmässig gedeckelt, STOP)',
 path: '/campagnes-sms-flash',
 essentiel: false,
 premium: '150 SMS / Mt.',
 },
 {
 id: 'market-watch',
 label: 'Quartier-Ideen und Monatsbericht (lokale Sichtbarkeit + Quartier-Beobachtung)',
 path: '/veille-concurrence',
 essentiel: false,
 premium: true,
 },
 {
 id: 'monthly-report',
 label: 'Monatlicher Aktivitätsbericht in CHF (am 1. jedes Monats)',
 essentiel: false,
 premium: true,
 },
 {
 id: 'pwa',
 label: 'Zugang auf Computer und Smartphone · revDSG- & DSGVO-konform',
 essentiel: true,
 premium: true,
 },
 ];
 }

 if (lang === 'en') {
 return [
 {
 id: 'reviews',
 label: 'Google Review Replies (up to 100/month, human approval, FADP/GDPR anonymization)',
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
 label: 'Instagram and Facebook posts (30 Instagram & Facebook posts/month)',
 path: '/reseaux-sociaux',
 essentiel: true,
 premium: true,
 },
 {
 id: 'review-posts',
 label: 'Your 5-star Google reviews turned into Instagram, Facebook & Google posts (approval before publishing)',
 path: '/avis-google-ia',
 essentiel: true,
 premium: true,
 },
 {
 id: 'starter-pack',
 label: 'Free counter QR code (Google reviews and optional SMS signup)',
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
 label: 'SMS offers (150 SMS/month included, capped by default, STOP)',
 path: '/campagnes-sms-flash',
 essentiel: false,
 premium: '150 SMS / mo',
 },
 {
 id: 'market-watch',
 label: 'Neighborhood ideas and monthly report (local visibility + Neighborhood Watch)',
 path: '/veille-concurrence',
 essentiel: false,
 premium: true,
 },
 {
 id: 'monthly-report',
 label: 'Monthly activity report in CHF sent on the 1st of every month',
 essentiel: false,
 premium: true,
 },
 {
 id: 'pwa',
 label: 'Access on computer and phone · Swiss FADP & GDPR compliant',
 essentiel: true,
 premium: true,
 },
 ];
 }

 return [
 {
 id: 'reviews',
 label: 'Réponses aux Avis Google (jusqu’à 100/mois, validation avant publication, anonymisation nLPD/RGPD)',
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
 label: 'Posts Instagram et Facebook (30 posts/mois Instagram & Facebook)',
 path: '/reseaux-sociaux',
 essentiel: true,
 premium: true,
 },
 {
 id: 'review-posts',
 label: 'Vos avis 5 étoiles transformés en posts Instagram, Facebook & Google (validation avant publication)',
 path: '/avis-google-ia',
 essentiel: true,
 premium: true,
 },
 {
 id: 'starter-pack',
 label: 'QR code à poser au comptoir, offert (avis Google et inscription SMS facultative)',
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
 label: 'Offres par SMS (150 SMS/mois inclus plafonnés par défaut, mention STOP)',
 path: '/campagnes-sms-flash',
 essentiel: false,
 premium: '150 SMS / mois',
 },
 {
 id: 'market-watch',
 label: 'Veille du quartier et bilan mensuel (visibilité locale + veille quartier)',
 path: '/veille-concurrence',
 essentiel: false,
 premium: true,
 },
 {
 id: 'monthly-report',
 label: 'Bilan d’activité mensuel en CHF envoyé chaque 1er du mois',
 essentiel: false,
 premium: true,
 },
 {
 id: 'pwa',
 label: 'Accès sur ordinateur et sur téléphone · Conforme nLPD (Suisse) & RGPD',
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
 objective: 'Sichtbar sein und auf Ihre Bewertungen antworten',
 price: '24 CHF',
 period: '/ Monat',
 dailyPriceNote: '0,80 CHF pro Tag',
 popular: false,
 badgeLabel: '',
 bonusTitle: 'QR-Code für die Theke, gratis',
 bonusDetail:
 'Ein QR-Code zum Ausdrucken und Aufstellen an der Theke, um Google-Bewertungen zu sammeln und — wenn Ihre Kunden es wünschen — ihre Anmeldung für Ihre SMS.',
 ctaLabel: 'Abonnement Basis wählen (24 CHF/Mt.)',
 stripeUrl: SITE_CONFIG.stripeLinkEssentiel,
 features: [
 'Antworten auf Google-Bewertungen (bis 100/Monat, 1-Klick-Freigabe, revDSG/DSGVO-Anonymisierung)',
 'Pflege Ihres Google-Unternehmensprofils (Sonderöffnungszeiten, Feiertage, KI-Beschreibung)',
 'Instagram- und Facebook-Beiträge (30 Posts/Monat auf Instagram & Facebook)',
 '5-Sterne-Bewertungen automatisch als Beitrag vorbereitet (zählen zu den 30 Beiträgen, Freigabe vor Veröffentlichung)',
 'QR-Code für die Theke, gratis',
 ],
 featureLinks: {
 0: '/avis-google-ia',
 1: '/gestion-fiche-google',
 2: '/reseaux-sociaux',
 3: '/avis-google-ia',
 },
 },
 {
 id: 'premium',
 name: 'Paket Premium',
 objective: 'Alles aus Basis, plus automatische SMS bei jedem verpassten Anruf',
 price: '59 CHF',
 period: '/ Monat',
 popular: true,
 badgeLabel: 'Das umfassendste',
 bonusTitle: 'Komplettes Basis-Paket + QR-Code für die Theke, gratis',
 bonusDetail:
 'Ihr Theken-QR-Code inklusive + verpasste Anrufe per SMS, 150 SMS/Monat und KI-Sichtbarkeit.',
 ctaLabel: 'Abonnement Premium wählen (59 CHF/Mt.)',
 stripeUrl: SITE_CONFIG.stripeLinkPremium,
 features: [
 'Komplettes Basis-Paket inklusive (Antworten auf Google-Bewertungen, Google-Profil, Instagram- und Facebook-Beiträge und Ihr Theken-QR-Code)',
 'Verpasste Anrufe auffangen (automatische Begrüssungs-SMS)',
 'SMS-Angebote (150 SMS/Monat inklusive, standardmässig gedeckelt, keine Überraschungskosten, STOP)',
 'Quartier-Ideen und Monatsbericht (lokale Sichtbarkeit + Quartier-Beobachtung)',
 'Monatlicher Aktivitätsbericht in CHF, jeden 1. des Monats zugestellt',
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
 objective: 'Be visible and reply to your reviews',
 price: '24 CHF',
 period: '/ month',
 dailyPriceNote: '0.80 CHF per day',
 popular: false,
 badgeLabel: '',
 bonusTitle: 'Free counter QR code',
 bonusDetail:
 'A printable QR code to place on your counter, to collect Google reviews and, if your customers wish, their signup to your SMS list.',
 ctaLabel: 'Choose Essential (24 CHF/mo)',
 stripeUrl: SITE_CONFIG.stripeLinkEssentiel,
 features: [
 'Google Review Replies (up to 100/month, human approval, FADP/GDPR anonymization)',
 'Google Business Profile management (special hours, public holidays, AI description)',
 'Instagram and Facebook posts (30 Instagram & Facebook posts/month)',
 '5-star reviews automatically turned into posts (counted in the 30 posts, approval before publishing)',
 'Free counter QR code included',
 ],
 featureLinks: {
 0: '/avis-google-ia',
 1: '/gestion-fiche-google',
 2: '/reseaux-sociaux',
 3: '/avis-google-ia',
 },
 },
 {
 id: 'premium',
 name: 'Premium Plan',
 objective: 'Everything in Essential, plus an SMS for every missed call',
 price: '59 CHF',
 period: '/ month',
 popular: true,
 badgeLabel: 'Most complete',
 bonusTitle: 'Full Essential Plan + free counter QR code',
 bonusDetail:
 'Your counter QR code included + Missed-Call Recovery SMS, 150 SMS/month, and AI Visibility.',
 ctaLabel: 'Choose Premium (59 CHF/mo)',
 stripeUrl: SITE_CONFIG.stripeLinkPremium,
 features: [
 'Full Essential plan included (Google Review Replies, Google Business Profile, Instagram and Facebook posts, and your counter QR code)',
 'Missed-Call Recovery (automatic welcome SMS)',
 'SMS offers (150 SMS/month included, capped by default, zero surprise overages, STOP)',
 'Neighborhood ideas and monthly report (local visibility + Neighborhood Watch)',
 'Monthly activity report in CHF sent on the 1st of every month',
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
 objective: 'Être visible et répondre à vos avis',
 price: '24 CHF',
 period: '/ mois',
 dailyPriceNote: '0,80 CHF par jour',
 popular: false,
 badgeLabel: '',
 bonusTitle: 'QR code à poser au comptoir, offert',
 bonusDetail:
 'Un QR code à imprimer et à poser au comptoir, pour récolter des avis Google et, si vos clients le souhaitent, leur inscription à vos SMS.',
 ctaLabel: 'Souscrire Essentiel (24 CHF/mois)',
 stripeUrl: SITE_CONFIG.stripeLinkEssentiel,
 features: [
 'Réponses aux Avis Google (jusqu’à 100/mois, validation avant publication, anonymisation nLPD/RGPD)',
 'Gestion de votre Fiche Google (horaires exceptionnels, jours fériés, description IA)',
 'Posts Instagram et Facebook (30 posts/mois Instagram & Facebook)',
 'Vos avis 5 étoiles transformés en posts (dans les 30 publications, validation avant publication)',
 'QR code à poser au comptoir, offert',
 ],
 featureLinks: {
 0: '/avis-google-ia',
 1: '/gestion-fiche-google',
 2: '/reseaux-sociaux',
 3: '/avis-google-ia',
 },
 },
 {
 id: 'premium',
 name: 'Formule Premium',
 objective: 'Tout Essentiel, et chaque appel manqué reçoit un SMS',
 price: '59 CHF',
 period: '/ mois',
 popular: true,
 badgeLabel: 'La plus complète',
 bonusTitle: 'Tout Essentiel inclus + QR code à poser au comptoir, offert',
 bonusDetail:
 'Votre QR code de comptoir offert + Rattrapage d’appels manqués par SMS, 150 SMS/mois et Visibilité IA inclus.',
 ctaLabel: 'Souscrire Premium (59 CHF/mois)',
 stripeUrl: SITE_CONFIG.stripeLinkPremium,
 features: [
 'Tout le pack Essentiel inclus (Réponses aux Avis Google, Gestion de votre Fiche Google, Posts Instagram et Facebook et votre QR code de comptoir)',
 'Rattrapage d’appels manqués (SMS d’accueil automatique)',
 'Offres par SMS (150 SMS/mois inclus plafonnés par défaut, sans dépassement facturé, mention STOP)',
 'Veille du quartier et bilan mensuel (suivi visibilité locale + veille quartier)',
 'Bilan d’activité mensuel en CHF envoyé chaque 1er du mois',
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
 id: 'publie-a-ma-place',
 question: 'Un message peut-il partir sans mon accord ?',
 answer:
 'Vos réponses aux avis, vos posts et vos campagnes SMS, jamais : vous validez avant publication ou envoi. Seul le SMS d’appel manqué part automatiquement (formule Premium), avec le texte que vous avez choisi.',
 },
 {
 id: 'carte-bancaire',
 question: 'Faut-il une carte bancaire pour tester ?',
 answer: 'Non. Vous testez 30 jours sans carte bancaire, et l’essai s’arrête tout seul.',
 },
 {
 id: 'temps-demarrer',
 question: 'Combien de temps ça me prend ?',
 answer: 'Environ 10 minutes pour connecter vos comptes. Ensuite, comptez 30 secondes par texte à valider.',
 },
 {
 id: 'arreter',
 question: 'Puis-je arrêter quand je veux ?',
 answer: 'Oui. L’abonnement est mensuel et sans engagement : vous arrêtez quand vous voulez.',
 },
 {
 id: 'combien-coute',
 question: 'Combien coûte Komero ?',
 answer:
 'L’offre de lancement donne 30 jours gratuits aux 5 premiers commerces suisses, sans carte bancaire. Ensuite, les tarifs affichés sur la page Tarifs s’appliquent.',
 },
 {
 id: 'fin-essai',
 question: 'Que se passe-t-il à la fin de l’essai ?',
 answer:
 'L’essai s’arrête automatiquement : aucun prélèvement, aucune carte demandée. Vous choisissez ensuite si vous continuez.',
 },
 {
 id: 'sms-appel-manque',
 question: 'Que fait le SMS en cas d’appel manqué ?',
 answer:
 'Quand vous ne décrochez pas, un SMS part automatiquement à la personne qui a appelé, avec le texte que vous avez choisi, y compris sur les numéros suisses. Le nombre de SMS inclus dépend de la formule.',
 },
 {
 id: 'changer-numero',
 question: 'Dois-je changer de numéro ?',
 answer:
 "Non, vous gardez le vôtre. Quand vous ne décrochez pas, votre ligne renvoie l'appel vers Komero et un SMS part avec votre texte. Nous activons ce renvoi d'appel avec vous à la mise en route, et vous pouvez le couper quand vous voulez.",
 },
 {
 id: 'hebergement-donnees',
 question: 'Où sont hébergées mes données ?',
 answer:
 'Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. Vos données sont traitées conformément à la Loi fédérale suisse sur la protection des données (nLPD) et au RGPD, avec anonymisation active avant traitement par l’IA, et ne sont jamais revendues à des tiers.',
 },
 {
 id: 'aise-informatique',
 question: 'Dois-je être à l’aise avec l’informatique ?',
 answer:
 'Non. Vous connectez Google une fois, puis vous validez les propositions en quelques clics.',
 },
 ],
 de: [
 {
 id: 'publie-a-ma-place',
 question: 'Kann eine Nachricht ohne mein Einverständnis rausgehen?',
 answer:
 'Antworten auf Bewertungen, Beiträge und SMS-Aktionen nie: Sie geben alles vor Veröffentlichung oder Versand frei. Nur die SMS bei verpasstem Anruf geht automatisch raus (Paket Premium), mit dem von Ihnen gewählten Text.',
 },
 {
 id: 'carte-bancaire',
 question: 'Brauche ich zum Testen eine Kreditkarte?',
 answer: 'Nein. Sie testen 30 Tage ohne Kreditkarte, und der Test endet von selbst.',
 },
 {
 id: 'temps-demarrer',
 question: 'Wie viel Zeit kostet mich das?',
 answer: 'Etwa 10 Minuten, um Ihre Konten zu verbinden. Danach rund 30 Sekunden pro Text, den Sie freigeben.',
 },
 {
 id: 'arreter',
 question: 'Kann ich jederzeit aufhören?',
 answer: 'Ja. Das Abo läuft monatlich und ohne Vertragsbindung: Sie hören auf, wann Sie möchten.',
 },
 {
 id: 'combien-coute',
 question: 'Was kostet Komero?',
 answer:
 'Das Startangebot gewährt den ersten 5 Schweizer Geschäften 30 Tage gratis ohne Kreditkarte. Danach gelten die auf der Preisseite angezeigten Tarife in CHF.',
 },
 {
 id: 'fin-essai',
 question: 'Was passiert am Ende der Testphase?',
 answer:
 'Der Test endet automatisch: keine Abbuchung, keine Kreditkarte verlangt. Sie entscheiden danach frei, ob Sie weitermachen möchten.',
 },
 {
 id: 'sms-appel-manque',
 question: 'Was macht die SMS bei einem verpassten Anruf?',
 answer:
 'Wenn Sie nicht abnehmen können, geht automatisch eine SMS mit dem von Ihnen gewählten Text an die anrufende Person raus — auch an Schweizer Nummern. Die enthaltene SMS-Anzahl hängt vom gewählten Paket ab.',
 },
 {
 id: 'changer-numero',
 question: 'Muss ich meine Nummer wechseln?',
 answer:
 'Nein, Sie behalten Ihre eigene Nummer. Wenn Sie nicht abnehmen, leitet Ihr Anschluss den Anruf an Komero weiter und eine SMS geht mit Ihrem Text raus. Wir richten diese Rufumleitung bei der Einrichtung gemeinsam mit Ihnen ein, und Sie können sie jederzeit wieder abschalten.',
 },
 {
 id: 'hebergement-donnees',
 question: 'Wo werden meine Daten gehostet?',
 answer:
 'Die Website wird gehostet von Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Ihre Daten werden gemäss Schweizer revDSG und DSGVO mit aktiver Anonymisierung vor der KI-Verarbeitung behandelt und niemals an Dritte verkauft.',
 },
 {
 id: 'aise-informatique',
 question: 'Muss ich mich gut mit Technik auskennen?',
 answer:
 'Nein. Sie verbinden Google einmalig und bestätigen danach die Vorschläge mit wenigen Klicks.',
 },
 ],
 en: [
 {
 id: 'publie-a-ma-place',
 question: 'Can a message go out without my approval?',
 answer:
 'Review replies, posts and SMS campaigns, never: you approve them before they are published or sent. Only the missed-call SMS goes out automatically (Premium plan), with the text you chose.',
 },
 {
 id: 'carte-bancaire',
 question: 'Do I need a credit card to try it?',
 answer: 'No. You try it for 30 days without a credit card, and the trial stops by itself.',
 },
 {
 id: 'temps-demarrer',
 question: 'How much of my time does it take?',
 answer: 'About 10 minutes to connect your accounts. After that, count 30 seconds for each text to approve.',
 },
 {
 id: 'arreter',
 question: 'Can I stop whenever I like?',
 answer: 'Yes. The subscription is monthly with no commitment: you stop whenever you like.',
 },
 {
 id: 'combien-coute',
 question: 'How much does Komero cost?',
 answer:
 'The launch offer gives 30 days free to the first 5 Swiss shops with no credit card required. Afterwards, the CHF prices displayed on the Pricing page apply.',
 },
 {
 id: 'fin-essai',
 question: 'What happens at the end of the trial?',
 answer:
 'The trial stops automatically: no charge, no credit card requested. You then choose freely whether to continue.',
 },
 {
 id: 'sms-appel-manque',
 question: 'What does the missed-call SMS do?',
 answer:
 'When you cannot answer the phone, an SMS is sent automatically to the caller using the text you chose, including Swiss phone numbers. The number of included SMS depends on your plan.',
 },
 {
 id: 'changer-numero',
 question: 'Do I need to change my phone number?',
 answer:
 'No, you keep your own number. When you do not answer, your line forwards the call to Komero and an SMS goes out with your text. We set up this call forwarding with you during onboarding, and you can turn it off whenever you like.',
 },
 {
 id: 'hebergement-donnees',
 question: 'Where is my data hosted?',
 answer:
 'The website is hosted by Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA. Your data is processed in compliance with the Swiss FADP and GDPR, with active anonymization before AI processing, and is never sold to third parties.',
 },
 {
 id: 'aise-informatique',
 question: 'Do I need to be tech-savvy?',
 answer:
 'No. You connect Google once, then approve the suggested replies and posts in a few clicks.',
 },
 ],
};

export function getPricingFaq(lang: Language = 'fr'): FaqEntry[] {
 return PRICING_FAQ_BY_LANG[lang];
}

export function getSmsResponderFaq(lang: Language = 'fr'): FaqEntry[] {
 const byId = new Map(PRICING_FAQ_BY_LANG[lang].map((item) => [item.id, item]));
 return (['changer-numero', 'sms-appel-manque'] as const)
  .map((id) => byId.get(id))
  .filter((item): item is FaqEntry => Boolean(item));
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
 alt: 'Équipe de pressing au comptoir accueillant les clients avec le QR code Komero posé au comptoir',
 label: 'Pressing & Services',
 },
] as const;
