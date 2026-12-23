import type { Language } from '../config/siteConfig';
import type { FeatureRoutePath } from '../lib/seo';
import {
 INDUSTRY_TRANSLATIONS,
 type IndustryTranslationsBundle,
} from './industryTranslations';

export interface FeaturePageCopy {
 moduleNumber: string;
 tierLabel: string;
 tierNote: string;
 headline: string;
 subtitle: string;
 problemTitle: string;
 problemPoints: string[];
 solutionTitle: string;
 solutionPoints: string[];
 fieldKicker: string;
 fieldTitle: string;
 fieldText: string;
 fieldBullets: string[];
 fieldImageAlt: string;
 editorialKicker: string;
 editorialTitle: string;
 editorialCards: Array<{ title: string; body: string }>;
}

export interface SiteTranslations {
 nav: {
 logoAria: string;
 mainNavAria: string;
 home: string;
 features: string;
 featuresDropdownAria: string;
 industries: string;
 industriesDropdownAria: string;
 bonusTitle: string;
 bonusSubtitle: string;
 pricing: string;
 contact: string;
 demoLink: string;
 primaryCta: string;
 openMenu: string;
 closeMenu: string;
 mobileMenuAria: string;
 mobileFeaturesHeading: string;
 mobileIndustriesHeading: string;
 mobileBonusLink: string;
 mobileLanguageLabel: string;
 breadcrumbAria: string;
 breadcrumbHome: string;
 tierEssentiel: string;
 tierPremium: string;
 };
 footer: {
 headline: string;
 baseline: string;
 locationLine: string;
 privacyBadge: string;
 featuresHeading: string;
 industriesHeading: string;
 navigationHeading: string;
 legalHeading: string;
 luckyWheelLink: string;
 mentionsLink: string;
 cgvLink: string;
 cgvShort: string;
 privacyLink: string;
 privacyShort: string;
 manageSubscription: string;
 manageNoticePrefix: string;
 copyrightSuffix: string;
 };
 home: {
 heroBadge: string;
 h1: string;
 baseline: string;
 heroHighlights: readonly [string, string, string];
 primaryCta: string;
 secondaryCta: string;
 trialCta: string;
 heroTrialLink: string;
 heroOfferLine: string;
 heroFounderLine: string;
 radarFormCallbackNote: string;
 sectorsLine: string;
 reassuranceAria: string;
 reassuranceItems: readonly string[];
 leversKicker: string;
 leversH2: string;
 leversSubtitle: string;
 leversPricingLink: string;
 leversDiscoverPrefix: string;
 levers: readonly {
 id: string;
 number: string;
 icon: 'reviews' | 'gbp' | 'social' | 'missedCalls' | 'smsFlash' | 'marketWatch';
 tierId: 'essentiel' | 'premium';
 tierLabel: string;
 title: string;
 description: string;
 proof: string;
 path:
 | '/gestion-fiche-google'
 | '/avis-google-ia'
 | '/reseaux-sociaux'
 | '/repondeur-sms'
 | '/repondeur-sms-whatsapp'
 | '/campagnes-sms-flash'
 | '/veille-concurrence';
 }[];
 starterBadge: string;
 starterTitle: string;
 starterSubtitle: string;
 starterBanner: string;
 starterLinkWheel: string;
 starterLinkPricing: string;
 starterVisualAria: string;
 starterVisualScan: string;
 starterVisualGift: string;
 starterVisualWheelTitle: string;
 starterVisualWheelSub: string;
 starterVisualGoogleSub: string;
 starterVisualCaption: string;
 fieldCasesKicker: string;
 fieldCasesH2: string;
 fieldCasesSubtitle: string;
 fieldCasesBadge: string;
 fieldCases: readonly {
 id: string;
 business: string;
 city: string;
 quote: string;
 routine: string;
 resultTag: string;
 }[];
 readyPrompt: string;
 readyTrialCta: string;
 readyDemoCta: string;
 featuresKicker: string;
 featuresH2: string;
 featuresPricingLink: string;
 featureCardTierPrefix: string;
 featureCardDiscoverPrefix: string;
 bottomAria: string;
 bottomKicker: string;
 bottomH2: string;
 buyTagline: string;
 buyTitle: string;
 buyBody: string;
 buyCta: string;
 demoTagline: string;
 demoTitle: string;
 demoBody: string;
 demoCta: string;
 };
 featureTemplate: {
 modulePrefix: string;
 formulaPrefix: string;
 beforeAfterAria: string;
 problemKicker: string;
 solutionKicker: string;
 complementaryAria: string;
 complementaryKicker: string;
 complementaryH2: string;
 comparePlansLink: string;
 moduleLabel: string;
 discoverPrefix: string;
 wheelBonusBadge: string;
 wheelBonusTitle: string;
 wheelBonusDesc: string;
 wheelBonusCta: string;
 finalCtaKicker: string;
 finalCtaH2: string;
 finalCtaBody: string;
 finalCtaPricing: string;
 finalCtaDemo: string;
 };
 featurePages: Record<Exclude<FeatureRoutePath, '/repondeur-sms-whatsapp'>, FeaturePageCopy>;
 socialSteps: Array<{ step: string; title: string; body: string }>;
 socialCalendarKicker: string;
 socialCalendarH2: string;
 socialCalendarBody: string;
 luckyWheel: {
 kicker: string;
 h1: string;
 subtitle: string;
 primaryCta: string;
 secondaryCta: string;
 imageAlt: string;
 howKicker: string;
 howH2: string;
 howBody: string;
 smsBanner: string;
 benefits: Array<{ title: string; body: string }>;
 complementaryAria: string;
 complementaryKicker: string;
 complementaryH2: string;
 complementaryCards: Array<{
 meta: string;
 title: string;
 body: string;
 cta: string;
 to: FeatureRoutePath;
 }>;
 finalKicker: string;
 finalH2: string;
 finalBody: string;
 finalPricingCta: string;
 finalDemoCta: string;
 };
 pricing: {
 kicker: string;
 h1: string;
 subtitle: string;
 launchBanner: string;
 cgvPrefix: string;
 cgvLinkText: string;
 cgvSuffix: string;
 cgvWarning: string;
 cgvAccepted: string;
 trialBadge: string;
 trialCardCta: string;
 trialCardNote: string;
 directCheckoutTitle: string;
 directCheckoutSubtitle: string;
 stripeRedirectNote: string;
 stripeLockedNote: string;
 reassuranceStripe: string;
 vatNote: string;
 comparisonKicker: string;
 comparisonH2: string;
 comparisonFeatureCol: string;
 comparisonEssentielCol: string;
 comparisonPremiumCol: string;
 comparisonIncluded: string;
 comparisonNotIncluded: string;
 faqKicker: string;
 faqH2: string;
 helpTitle: string;
 helpBody: string;
 helpCta: string;
 };
 contact: {
 kicker: string;
 h1: string;
 subtitle: string;
 directHeading: string;
 phoneLabel: string;
 emailLabel: string;
 locationText: string;
 hoursText: string;
 fieldImageAlt: string;
 fieldCaption: string;
 formTitle: string;
 formSubtitle: string;
 successMessage: string;
 fallbackTitle: string;
 fallbackBody: string;
 fallbackEmailBtn: string;
 fallbackCallBtn: string;
 fallbackRetryBtn: string;
 labels: {
 commerce: string;
 commercePlaceholder: string;
 metier: string;
 metierPlaceholder: string;
 postal: string;
 postalPlaceholder: string;
 nom: string;
 nomPlaceholder: string;
 tel: string;
 telPlaceholder: string;
 email: string;
 emailPlaceholder: string;
 sujet: string;
 message: string;
 messagePlaceholder: string;
 };
 step1Badge: string;
 step2Badge: string;
 step2ToggleExpand: string;
 step2ToggleCollapse: string;
 step2Title: string;
 step2Subtitle: string;
 step2SubmitIdle: string;
 step2SubmitLoading: string;
 step2SavedMessage: string;
 step2SkipBtn: string;
 step1DoneTitle: string;
 step1DoneBody: string;
 newRequestBtn: string;
 consentPrefix: string;
 consentPrivacyLink: string;
 consentSuffix: string;
 submitIdle: string;
 submitLoading: string;
 bottomReassurance: string;
 };
 paymentModal: {
 closeAria: string;
 kicker: string;
 title: string;
 introPrefix: string;
 introBonus: string;
 introAnd: string;
 introTrial: string;
 introSuffix: string;
 bullet1Strong: string;
 bullet1Text: string;
 bullet2Strong: string;
 bullet2Text: string;
 bullet3Strong: string;
 bullet3Text: string;
 continueBtn: string;
 };
 legalUi: {
 tabsAria: string;
 printBtn: string;
 lastUpdated: string;
 publisherLabel: string;
 portalBtnPrefix: string;
 portalExternalLabel: string;
 contactLink: string;
 pricingLink: string;
 tabs: {
 mentions: string;
 cgv: string;
 privacy: string;
 };
 headers: {
 mentions: { kicker: string; title: string; subtitlePrefix: string };
 cgv: { kicker: string; title: string; subtitle: string };
 privacy: { kicker: string; title: string; subtitlePrefix: string };
 };
 };
 deviceFrames: {
 pcLabel: string;
 pcCaptionTag: string;
 };
 googleProfile: {
 badge: string;
 h1: string;
 subtitle: string;
 primaryCta: string;
 secondaryCta: string;
 trustLine: string;
 heroCard: {
 browserUrl: string;
 previewLabel: string;
 shopName: string;
 shopSub: string;
 scoreLabel: string;
 scoreSub: string;
 hoursHeading: string;
 holiday1Label: string;
 holiday1Open: string;
 holiday1Closed: string;
 holiday2Label: string;
 holiday2Closed: string;
 descLabel: string;
 descChars: string;
 descSample: string;
 syncBtn: string;
 syncedBtn: string;
 mapsBadge: string;
 };
 pillarsKicker: string;
 pillarsH2: string;
 pillars: readonly {
 badge: string;
 title: string;
 body: string;
 }[];
 whyKicker: string;
 whyTitle: string;
 whyBody: string;
 whyBullets: readonly string[];
 offerKicker: string;
 offerTitle: string;
 offerBody: string;
 offerEssentielLine: string;
 offerPremiumLine: string;
 offerFoot: string;
 };
 industries: IndustryTranslationsBundle;
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
 fr: {
 nav: {
 logoAria: 'Komero Suisse — Retour à l’accueil',
 mainNavAria: 'Navigation principale',
 home: 'Accueil',
 features: 'Fonctionnalités',
 featuresDropdownAria: 'Les 6 fonctionnalités Komero et le Starter Pack offert',
 industries: 'Votre métier',
 industriesDropdownAria: 'Les 5 pages métiers Komero Suisse',
 bonusTitle: 'Offert : Starter Pack Contacts & Avis Express',
 bonusSubtitle: 'QR code à imprimer et à poser au comptoir & fichier client volontaire inclus',
 pricing: 'Tarifs',
 contact: 'Contact',
 demoLink: 'Démo 5 min',
 primaryCta: 'Mon bilan gratuit',
 openMenu: 'Ouvrir le menu',
 closeMenu: 'Fermer le menu',
 mobileMenuAria: 'Menu mobile',
 mobileFeaturesHeading: 'Les 6 fonctionnalités & bonus',
 mobileIndustriesHeading: 'Votre métier en Suisse',
 mobileBonusLink: 'Offert : Starter Pack Contacts & Avis Express',
 mobileLanguageLabel: 'Langue du site',
 breadcrumbAria: "Fil d'Ariane",
 breadcrumbHome: 'Accueil',
 tierEssentiel: 'Essentiel',
 tierPremium: 'Premium',
 },
 footer: {
 headline: 'Plus visible dans votre quartier. Plus de clients en boutique.',
 baseline:
 'L’assistant IA qui gère vos avis Google, anime vos réseaux sociaux et fait revenir vos clients en 2 minutes par jour.',
 locationLine: 'Au service des commerçants et artisans indépendants en Suisse (romande & alémanique)',
 privacyBadge: 'Conforme nLPD (Suisse) & RGPD · Anonymisation active',
 featuresHeading: 'Fonctionnalités',
 industriesHeading: 'Votre métier',
 navigationHeading: 'Navigation',
 legalHeading: 'Informations légales',
 luckyWheelLink: 'Starter Pack Contacts & Avis Express',
 mentionsLink: 'Mentions légales',
 cgvLink: 'Conditions Générales de Vente (CGV)',
 cgvShort: 'CGV',
 privacyLink: 'Politique de confidentialité (nLPD & RGPD)',
 privacyShort: 'Confidentialité',
 manageSubscription: 'Gérer ou résilier mon abonnement',
 manageNoticePrefix: 'Abonnement sans engagement résiliable simplement via votre portail client ou par email à',
 copyrightSuffix: 'Tous droits réservés.',
 },
 home: {
 heroBadge: "✨ L'assistant IA clé en main des commerces de proximité",
 h1: 'Avis Google, posts, appels manqués : Komero s’en charge pendant que vous servez vos clients.',
 baseline:
 'Il prépare vos réponses aux avis et vos publications Instagram et Facebook. Vous validez sur votre téléphone, entre deux clients. À partir de 24 CHF par mois, sans engagement.',
 heroHighlights: ['30 jours offerts (sans carte)', 'Arrêt automatique', 'Conforme nLPD & RGPD'],
 primaryCta: 'Recevoir mon bilan Google gratuit',
 secondaryCta: 'Recevoir mon bilan Google gratuit',
 trialCta: 'Essayer 30 jours gratuitement',
 heroTrialLink: 'ou essayer 30 jours gratuitement',
 heroOfferLine:
 "SMS d'appel manqué inclus dans Premium, 59 CHF/mois, sans engagement.",
 heroFounderLine: 'Pensé pour le comptoir, pas pour le bureau. Vous validez entre deux clients.',
 radarFormCallbackNote:
 'Olivier vous rappelle pour vous présenter le résultat en 5 minutes. Gratuit et sans engagement.',
 sectorsLine:
 'Boulangers · Coiffeurs · Restaurateurs · Cavistes · Boutiques · Artisans de quartier en Suisse',
 reassuranceAria: 'Engagements Komero Suisse',
 reassuranceItems: [
 '30 jours offerts aux 5 premiers commerces suisses',
 'Sans carte bancaire · Arrêt automatique',
 '24 ou 59 CHF/mois ensuite, sans engagement',
 'Conforme nLPD & RGPD',
 ],
 leversKicker: '6 leviers IA · Google Maps, ChatGPT & fidélisation',
 leversH2: 'Tout ce que Komero gère pour votre boutique en 2 minutes par jour',
 leversSubtitle:
 'Chaque action renforce votre fiche Google Maps, développe votre visibilité locale et fait revenir vos clients du quartier — sans jargon technique.',
 leversPricingLink: 'Comparer les formules en CHF',
 leversDiscoverPrefix: 'Découvrir',
 levers: [
 {
 id: 'reviews',
 number: '01',
 icon: 'reviews',
 tierId: 'essentiel',
 tierLabel: 'Essentiel · 24 CHF',
 title: 'Réponses aux Avis Google',
 description:
 'Réponses personnalisées préparées automatiquement pour chaque avis (positif ou négatif), à valider simplement pour rassurer vos clients et renforcer votre visibilité locale.',
 proof: 'Visibilité locale & note Google préservée',
 path: '/avis-google-ia',
 },
 {
 id: 'gbp',
 number: '02',
 icon: 'gbp',
 tierId: 'essentiel',
 tierLabel: 'Essentiel · 24 CHF',
 title: 'Gestion de votre Fiche Google',
 description:
 'Horaires exceptionnels, jours fériés, description optimisée et actus mis à jour simplement pour garder une vitrine impeccable.',
 proof: 'Signal fort pour l’algorithme Google Maps',
 path: '/gestion-fiche-google',
 },
 {
 id: 'missed-calls',
 number: '03',
 icon: 'missedCalls',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'Rattrapage d’appels manqués',
 description:
 'Mains occupées en boutique ou au salon ? Un SMS automatique part avec le texte de votre choix dès qu’un appel est manqué pour garder le lien avec vos clients.',
 proof: 'SMS envoyé automatiquement',
 path: '/repondeur-sms-whatsapp',
 },
 {
 id: 'social',
 number: '04',
 icon: 'social',
 tierId: 'essentiel',
 tierLabel: 'Essentiel · 24 CHF',
 title: 'Réseaux Sociaux Express',
 description:
 'Prenez une photo en boutique : Komero rédige le texte et les hashtags locaux et publie sur Instagram et Facebook.',
 proof: 'Du cliché au post prêt en 15 secondes',
 path: '/reseaux-sociaux',
 },
 {
 id: 'sms-flash',
 number: '05',
 icon: 'smsFlash',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'Campagnes Promo Flash SMS',
 description:
 'Écoulez vos invendus ou remplissez un créneau calme grâce à des SMS ciblés envoyés rapidement à vos clients.',
 proof: 'SMS direct · Mention STOP incluse',
 path: '/campagnes-sms-flash',
 },
 {
 id: 'market-watch',
 number: '06',
 icon: 'marketWatch',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'Visibilité IA & Bilan mensuel',
 description:
 'Suivez votre visibilité locale sur Google et les moteurs IA, et recevez chaque 1er du mois votre Bilan mensuel clair et structuré.',
 proof: 'Visibilité locale & Bilan mensuel',
 path: '/veille-concurrence',
 },
 ],
 starterBadge: 'Offert à votre inscription',
 starterTitle: 'Starter Pack Contacts & Avis Express',
 starterSubtitle:
 'Un QR code à imprimer et à poser au comptoir pour inviter tous vos clients à laisser un avis Google, et leur proposer à part une inscription SMS facultative (conforme nLPD / revDSG / FADP).',
 starterBanner:
 'Inclus gratuitement dans Essentiel (24 CHF/mois) et Premium (59 CHF/mois) • 30 jours offerts sans carte bancaire',
 starterLinkWheel: 'Découvrir le Starter Pack Contacts & Avis Express',
 starterLinkPricing: 'Voir les formules en CHF',
 starterVisualAria:
 'QR code Komero à imprimer et à poser au comptoir à côté d’un smartphone affichant une invitation d’avis Google pour tous vos clients et une inscription SMS facultative séparée conforme nLPD',
 starterVisualScan: 'Scannez au comptoir',
 starterVisualGift: 'Avis Google & SMS optionnel',
 starterVisualWheelTitle: 'Avis Express & Fidélité',
 starterVisualWheelSub: 'En 15 secondes sans app',
 starterVisualGoogleSub: 'Avis Google ouvert à tous · SMS à part',
 starterVisualCaption: 'QR code à imprimer et à poser au comptoir dès le 1er jour',
 fieldCasesKicker: 'Situations en boutique · Suisse',
 fieldCasesH2: 'Une solution clé en main pensée pour les commerçants de proximité',
 fieldCasesSubtitle:
 'Trois situations concrètes du quotidien en boutique, prises en charge dès votre inscription en Suisse.',
 fieldCasesBadge: 'Situation en boutique',
 fieldCases: [
 {
 id: 'bakery-ge',
 business: 'Boulangerie',
 city: '',
 quote:
 'Le téléphone sonne en plein rush : votre client reçoit aussitôt un SMS.',
 routine: 'Répondeur SMS automatique avec le texte de votre choix',
 resultTag: 'SMS d’accueil envoyé automatiquement',
 },
 {
 id: 'hair-ls',
 business: 'Salon de coiffure',
 city: '',
 quote:
 'Un créneau se libère : vous prévenez vos clientes inscrites par SMS.',
 routine: 'Campagne Promo Flash SMS sur votre fichier client volontaire',
 resultTag: 'SMS préparé avec mention STOP incluse',
 },
 {
 id: 'wine-zh',
 business: 'Caviste',
 city: '',
 quote:
 'Un nouvel arrivage : une photo suffit pour préparer votre post.',
 routine: 'Post Express pour Instagram, Facebook et votre fiche Google',
 resultTag: 'Texte et hashtags locaux prêts à valider',
 },
 ],
 readyPrompt:
 'Prêt à lancer Komero dans votre boutique ? Solution clé en main disponible immédiatement, sans engagement.',
 readyTrialCta: 'Essayer 30 jours gratuitement',
 readyDemoCta: 'Démo de 5 min',
 featuresKicker: 'Les 6 leviers Komero · PC & Mobile PWA',
 featuresH2: '6 outils IA pour attirer, répondre et fidéliser dans votre quartier',
 featuresPricingLink: 'Voir les tarifs en CHF',
 featureCardTierPrefix: 'Formule',
 featureCardDiscoverPrefix: 'Découvrir',
 bottomAria: 'Passer à l’action',
 bottomKicker: 'Offre de lancement Suisse · 30 jours offerts',
 bottomH2: 'Essayez Komero 30 jours gratuitement ou voyez votre position face à vos voisins',
 buyTagline: '30 jours offerts aux 5 premiers commerces suisses · Sans carte bancaire · Arrêt automatique',
 buyTitle: 'Profiter des 30 jours offerts sans carte bancaire',
 buyBody:
 'Offre de lancement en Suisse : 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours. Ensuite, choisissez Essentiel (24 CHF/mois) ou Premium (59 CHF/mois) sans engagement, avec mise en route en 10 minutes.',
 buyCta: 'Essayer 30 jours gratuitement',
 demoTagline: 'Diagnostic gratuit Google · Réalisé par L’équipe Komero',
 demoTitle: 'Voir votre position face à vos voisins (Radar Quartier)',
 demoBody:
 'L’équipe Komero compare votre note Google, votre nombre d’avis et l’état de votre fiche face aux commerces voisins du même type, puis vous présente le résultat en 5 minutes sans engagement.',
 demoCta: 'Voir ma position face à mes voisins',
 },
 featureTemplate: {
 modulePrefix: 'Fonction',
 formulaPrefix: 'Formule',
 beforeAfterAria: 'Avant et avec Komero',
 problemKicker: 'Le constat en boutique',
 solutionKicker: 'La solution Komero',
 complementaryAria: 'Fonctionnalités complémentaires Komero',
 complementaryKicker: 'Maillage des outils Komero · PC & Mobile',
 complementaryH2: 'Poursuivez la découverte des fonctionnalités complémentaires',
 comparePlansLink: 'Comparer les formules en CHF',
 moduleLabel: 'Module',
 discoverPrefix: 'Découvrir',
 wheelBonusBadge: 'Inclus gratuitement',
 wheelBonusTitle: 'Starter Pack Contacts & Avis Express',
 wheelBonusDesc:
 'QR code à imprimer et à poser au comptoir pour inviter tous vos clients à laisser un avis Google et leur proposer séparément une inscription SMS facultative.',
 wheelBonusCta: 'Découvrir le Starter Pack Contacts & Avis Express',
 finalCtaKicker: 'Offre de lancement : 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire',
 finalCtaH2: 'Prêt à activer cette fonctionnalité dans votre boutique ?',
 finalCtaBody:
 '30 jours offerts sans carte bancaire, arrêt automatique à la fin des 30 jours, mise en route en 10 minutes — ou demandez une démo rapide sur votre commerce.',
 finalCtaPricing: 'Essayer 30 jours gratuitement',
 finalCtaDemo: 'Demander une démo',
 },
 featurePages: {
 '/avis-google-ia': {
 moduleNumber: '01',
 tierLabel: 'Essentiel',
 tierNote: 'Visibilité locale & synergie Starter Pack QR Code',
 headline: 'Répondez à vos avis Google en plusieurs langues, avec un suivi de votre visibilité locale',
 subtitle:
 'Répondez à tous vos avis Google simplement sur PC ou mobile avec anonymisation nLPD & RGPD, mots-clés locaux et gestion apaisée des avis négatifs.',
 problemTitle: 'Pourquoi des avis sans réponse vous coûtent des clients',
 problemPoints: [
 'Manque de temps le soir pour répondre à chaque avis reçu sur Google.',
 'Un seul avis négatif mal géré ou sans réponse fait hésiter les nouveaux passants.',
 'Sans avis récents ni mots-clés métier + ville, vos concurrents passent devant vous sur Google Maps.',
 ],
 solutionTitle: 'Ce que Komero prépare pour votre réputation locale',
 solutionPoints: [
 'Réponses personnalisées simplement reprenant le prénom, le produit cité et la note du client.',
 'Collecte d’avis et alertes d’avis négatifs envoyées par SMS pour réagir vite et rassurer vos visiteurs.',
 'Mots-clés locaux intégrés naturellement + synergie avec le Starter Pack Contacts & Avis Google offert.',
 ],
 fieldKicker: 'Validation humaine · Alertes par SMS · Conforme nLPD & RGPD',
 fieldTitle: 'Invitez simplement tous vos clients au comptoir à partager leur avis',
 fieldText:
 'Après leur passage en boutique, beaucoup de clients oublient simplement de laisser un avis une fois rentrés chez eux. Grâce au QR code à imprimer et à poser au comptoir et aux réponses enrichies en mots-clés locaux, votre fiche Google reste active et soignée en Suisse.',
 fieldBullets: [
 'Optimisé pour les recherches « métier + ville / quartier »',
 'Starter Pack Contacts & Avis Google offert dès l’inscription',
 'Alerte immédiate par SMS en cas d’avis inférieur à 4 étoiles',
 'validation humaine obligatoire avant publication sur Google',
 ],
 fieldImageAlt:
 'Artisan boulanger présentant la fiche Google Maps de sa boutique sur smartphone à une cliente souriante',
 editorialKicker: 'Référencement local Google Business Profile',
 editorialTitle: 'Comment vos réponses aux avis Google font remonter votre fiche sur Maps',
 editorialCards: [
 {
 title: 'Régularité appréciée par l’algorithme local',
 body: 'Google valorise les fiches vivantes qui récoltent des avis récents et y répondent rapidement. En répondant chaque semaine en quelques secondes, vous montrez aux internautes et à Google Maps que votre commerce est actif et attentif.',
 },
 {
 title: 'Mots-clés métier et quartier sans sur-optimisation',
 body: 'Chaque brouillon proposé par Komero cite naturellement votre spécialité (boulangerie artisanale, salon de coiffure, cave à vin, restaurant de quartier) et votre commune afin de renforcer votre présence sur les recherches locales.',
 },
 {
 title: 'Gestion calme et constructive des avis mitigés',
 body: 'En cas de commentaire critique, Komero vous alerte immédiatement par SMS et prépare une réponse courtoise, factuelle et rassurante qui démontre votre sérieux auprès des futurs clients.',
 },
 ],
 },
 '/reseaux-sociaux': {
 moduleNumber: '02',
 tierLabel: 'Essentiel',
 tierNote: 'Instagram & Facebook en 15 secondes',
 headline: 'Réseaux sociaux en Suisse romande : d’une photo au post prêt en 15 secondes',
 subtitle:
 'Prenez une photo en boutique sur votre smartphone : Komero rédige une légende accrocheuse avec hashtags locaux et publie simultanément sur Instagram et Facebook.',
 problemTitle: 'Pourquoi vos pages Instagram et Facebook restent en pause',
 problemPoints: [
 'Difficile de trouver l’inspiration et les bons mots entre deux clients au comptoir.',
 'Perte de temps à recopier chaque publication séparément sur Instagram puis sur Facebook.',
 'Les temps forts saisonniers (Fête des Mères, rentrée, fêtes de fin d’année) arrivent trop vite sans préparation.',
 ],
 solutionTitle: 'Ce que Komero prépare dès que vous prenez une photo',
 solutionPoints: [
 'Photo prise en boutique sur mobile → légende gourmande ou chaleureuse + hashtags locaux en 15 secondes.',
 'Publication simultanée simplement sur Instagram et Facebook, ou programmation sur votre calendrier PC.',
 '30 posts prêts par mois et rappels automatiques des fêtes commerçantes de votre région.',
 ],
 fieldKicker: '',
 fieldTitle: '',
 fieldText: '',
 fieldBullets: [],
 fieldImageAlt: '',
 editorialKicker: 'Animation locale Instagram & Facebook',
 editorialTitle:
 'Des publications pensées pour faire entrer les habitants du quartier en boutique',
 editorialCards: [
 {
 title: 'Votre vrai ton de commerçant préservé',
 body: 'Pas de texte impersonnel ni de phrases artificielles : Komero retient votre style (chaleureux, gourmand, expert ou convivial) et adapte chaque légende à vos produits du jour et à votre clientèle locale.',
 },
 {
 title: 'Constance hebdomadaire sans agence',
 body: 'Publier deux à trois fois par semaine suffit à rester visible dans le fil de vos abonnés locaux. Depuis votre téléphone entre deux clients ou depuis votre PC le lundi matin, vous planifiez votre semaine en quelques minutes.',
 },
 {
 title: 'Visibilité locale ciblée sur votre commune',
 body: 'Chaque post associe des hashtags géolocalisés pertinents (ville, quartier, savoir-faire artisanal) afin que vos photos touchent des voisins susceptibles de passer en magasin dès aujourd’hui.',
 },
 ],
 },
 '/repondeur-sms': {
 moduleNumber: '03',
 tierLabel: 'Premium',
 tierNote: 'Votre numéro & SMS automatique sur appel manqué',
 headline: 'Un appel manqué en plein rush ? Komero répond par SMS sur les numéros suisses',
 subtitle:
 'Dès qu’un appel est manqué pendant le coup de feu en boutique, Komero envoie automatiquement un SMS d’accueil avec le texte que vous avez choisi et prépare vos réponses aux questions fréquentes.',
 problemTitle: 'Ce qui se passe quand le téléphone sonne en plein rush',
 problemPoints: [
 'Impossible de décrocher avec un client devant vous, au bac à shampoing ou au fournil.',
 'Un client qui tombe sur une messagerie vocale raccroche et appelle le commerce voisin.',
 'Les questions répétitives (horaires, stocks, réservations) s’accumulent en fin de journée.',
 ],
 solutionTitle: 'Comment Komero garde le lien par SMS après un appel manqué',
 solutionPoints: [
 'Envoi automatique d’un SMS d’accueil avec le texte de votre choix dès qu’un appel est manqué.',
 'Boîte de réception SMS IA centralisée préparant vos réponses sur vos horaires, stocks et créneaux.',
 'Vous validez chaque réponse suivante sur PC ou mobile entre deux clients.',
 ],
 fieldKicker: 'Votre numéro · Boîte de réception SMS PC & Mobile',
 fieldTitle: 'Un accueil irréprochable par SMS, même pendant le coup de feu',
 fieldText:
 'Gardez votre attention sur vos clients en boutique pendant que Komero envoie automatiquement votre SMS d’accueil à ceux qui appellent et recueille leur demande (réservation, disponibilité, horaire).',
 fieldBullets: [
 'Envoi automatique du SMS d’accueil avec le texte de votre choix dès qu’un appel reste sans réponse',
 'Boîte de réception SMS IA centralisée sur PC et mobile',
 'Réponses suggérées selon vos horaires, stocks et modalités',
 'Toutes les demandes SMS regroupées dans votre boîte de réception',
 ],
 fieldImageAlt:
 'Coiffeur indépendant vérifiant sur smartphone les SMS et réservations clients récupérés après un appel manqué',
 editorialKicker: 'Récupération d’appels manqués par SMS',
 editorialTitle:
 'Pourquoi un SMS envoyé automatiquement évite de perdre un client au profit du voisin',
 editorialCards: [
 {
 title: 'Réaction immédiate au moment où le client cherche',
 body: 'Un habitant qui appelle pour réserver une table, prendre rendez-vous chez le coiffeur ou vérifier un stock laisse rarement un message vocal. Le SMS instantané maintient le lien pendant qu’il a encore son téléphone en main.',
 },
 {
 title: 'Un canal universel lisible sur tous les téléphones',
 body: 'Contrairement aux messageries tierces qui nécessitent un compte, le SMS fonctionne chez 100 % de vos clients de quartier, quel que soit leur âge ou leur modèle de téléphone.',
 },
 {
 title: 'Zéro interruption pendant vos prestations en boutique',
 body: 'Vous restez concentré sur le client présent face à vous. Dès que vous avez trente secondes de calme, votre boîte SMS centralisée sur mobile et PC affiche les demandes triées avec des réponses déjà prêtes.',
 },
 ],
 },
 '/campagnes-sms-flash': {
 moduleNumber: '04',
 tierLabel: 'Premium',
 tierNote: '145 caractères max + mention STOP incluse',
 headline: 'Campagnes Promo Flash SMS en Suisse : remplissez vos créneaux creux en conformité nLPD',
 subtitle:
 'Exploitez votre fichier client SMS constitué au comptoir grâce au Starter Pack Contacts & Avis Google offert : un SMS court avec mention STOP déclenche du passage immédiat en boutique.',
 problemTitle: 'Pourquoi les heures creuses et invendus pèsent sur votre marge',
 problemPoints: [
 'Des invendus en fin d’après-midi ou un mardi calme qui restent sans visiteurs.',
 'Un e-mail promotionnel est lu trop tard ou finit noyé dans les courriers indésirables.',
 'Pas de fichier client mobile exploitable et conforme nLPD pour prévenir vos habitués rapidement.',
 ],
 solutionTitle: 'Un bouton Promo Flash SMS relié à votre fichier client',
 solutionPoints: [
 'Fichier client SMS alimenté automatiquement au comptoir grâce au Starter Pack offert.',
 'Rédaction IA simplement calibrée à 145 caractères maximum avec nom d’enseigne et mention STOP.',
 'SMS direct et lu rapidement pour faire venir vos habitués en boutique.',
 ],
 fieldKicker: '145 caractères calibrés · Fichier client constitué au comptoir',
 fieldTitle: 'Simple pour vous, respectueux pour vos clients',
 fieldText:
 'Saisissez votre offre sur PC ou mobile : Komero la reformule sous 145 caractères avec la mention STOP réglementaire et respecte automatiquement les plages horaires autorisées.',
 fieldBullets: [
 'Envoi ciblé simplement à vos clients fidèles consentants',
 'Respect automatique des horaires d’envoi et de la nLPD (Suisse)',
 'Gestion automatique des désinscriptions STOP',
 ],
 fieldImageAlt:
 'Caviste indépendant montrant une offre SMS flash sur smartphone à un client fidèle devant son comptoir',
 editorialKicker: 'Fidélisation SMS commerçants & artisans',
 editorialTitle:
 'Trois moments clés où une campagne SMS flash génère du chiffre d’affaires immédiat',
 editorialCards: [
 {
 title: 'Fin de journée anti-gaspillage et invendus',
 body: 'Un panier gourmand chez le boulanger, un lot de fleurs fraîches ou des plats du jour à écouler avant 19h : un SMS envoyé à 16h30 fait revenir les habitués du quartier en quelques minutes.',
 },
 {
 title: 'Relance des créneaux calmes en semaine',
 body: 'Un mardi après-midi pluvieux ou deux rendez-vous annulés au salon : proposez une attention privilégiée à vos clients fidèles enregistrés au comptoir pour lisser votre fréquentation.',
 },
 {
 title: 'Ventes privées et arrivages saisonniers',
 body: 'Prévenez vos meilleurs clients avant tout le monde lors d’un arrivage de nouvelles cuvées, d’une nouvelle collection ou de l’ouverture des pré-commandes pour les fêtes.',
 },
 ],
 },
 '/veille-concurrence': {
 moduleNumber: '05',
 tierLabel: 'Premium',
 tierNote: 'Analyse hebdomadaire du quartier & idées prêtes',
 headline: 'Veille locale et bilan mensuel en CHF : gardez un temps d’avance sur votre quartier en Suisse',
 subtitle:
 'Chaque semaine, Komero analyse les commerces de votre zone, repère les tendances saisonnières locales et vous livre des idées de posts prêtes à tourner.',
 problemTitle: 'Pourquoi il est difficile de suivre son marché local seul',
 problemPoints: [
 'Pas le temps d’observer les offres, avis et publications des commerces voisins.',
 'Syndrome de la page blanche au moment de décider quoi mettre en avant cette semaine.',
 'Opportunités locales ou saisonnières manquées faute d’anticipation.',
 ],
 solutionTitle: 'Votre synthèse hebdomadaire du quartier en 60 secondes',
 solutionPoints: [
 'Analyse automatique des commerces de votre quartier et de leur rythme local.',
 'Détection des tendances saisonnières et recherches locales dans votre commune.',
 'Idées concrètes de publications et d’offres prêtes à lancer simplement sur Instagram, Facebook ou SMS.',
 ],
 fieldKicker: 'Connecté à vos 4 autres modules Komero',
 fieldTitle: 'Ne vous demandez plus jamais quoi publier cette semaine',
 fieldText:
 'Un seul coup d’œil le lundi matin sur votre tableau de bord PC ou votre mobile suffit : vous savez quel produit mettre en avant et quel créneau privilégier.',
 fieldBullets: [
 'Synthèse hebdomadaire lisible en 60 secondes, sans jargon',
 'Envoi direct de l’idée de post vers Instagram & Facebook simplement',
 'Adapté à votre adresse exacte, votre métier et la saison en cours',
 ],
 fieldImageAlt:
 'Rue commerçante animée illustrant l’analyse du marché local et des tendances de quartier Komero',
 editorialKicker: 'Radar concurrentiel et tendances locales',
 editorialTitle: 'Ce que votre synthèse locale passe au crible chaque lundi matin',
 editorialCards: [
 {
 title: 'Évolution des notes et volumes d’avis voisins',
 body: 'Suivez en un coup d’œil comment évolue votre position face aux commerces similaires autour de votre adresse, afin d’ajuster votre rythme de collecte d’avis Google au bon moment.',
 },
 {
 title: 'Sujets porteurs et événements de votre commune',
 body: 'Marchés locaux, ponts, météo, fêtes régionales ou recherches saisonnières en hausse : Komero repère les thèmes qui intéressent les habitants près de chez vous.',
 },
 {
 title: 'Passage immédiat de l’idée à la publication',
 body: 'Chaque recommandation hebdomadaire inclut une proposition prête à être transformée en post Instagram, en publication Facebook ou en offre SMS flash sans repartir de zéro.',
 },
 ],
 },
 },
 socialSteps: [
 {
 step: '01. Prenez la photo',
 title: 'Votre vitrine, un plat ou une nouveauté',
 body: 'Prenez une photo naturelle au comptoir, au fournil ou au salon. Aucun montage compliqué nécessaire.',
 },
 {
 step: '02. Texte + hashtags locaux',
 title: 'Rédigé à votre ton en 15 secondes',
 body: 'Komero reconnaît votre produit, rédige l’accroche et ajoute les hashtags de votre ville pour toucher les habitants du quartier.',
 },
 {
 step: '03. Publication simultanée',
 title: 'Instagram & Facebook simplement',
 body: 'Validez immédiatement ou programmez à la meilleure heure pour garder vos réseaux actifs toute la semaine.',
 },
 ],
 socialCalendarKicker: 'Ne ratez aucun temps fort',
 socialCalendarH2: 'Le calendrier automatique des fêtes commerçantes',
 socialCalendarBody:
 'Komero vous rappelle chaque date clé à l’avance et prépare vos publications pour déclencher les pré-commandes en boutique.',
 luckyWheel: {
 kicker: 'Inclus gratuitement à l’inscription · Formules Essentiel et Premium',
 h1: 'Starter Pack Contacts & Avis Express : recueillez vos avis Google et constituez votre fichier client volontaire',
 subtitle:
 'Imprimez et posez votre QR code au comptoir : tous vos clients peuvent scanner en 15 secondes sans application pour laisser un avis Google, et s’inscrire séparément et de façon facultative à vos SMS (conforme nLPD / revDSG / FADP).',
 primaryCta: 'Essayer 30 jours gratuitement',
 secondaryCta: 'Demander une démo de 5 min',
 imageAlt:
 'QR code Komero à imprimer et à poser au comptoir et smartphone affichant l’invitation d’avis Google pour tous les clients et l’inscription SMS facultative séparée conforme nLPD',
 howKicker: 'Comment fonctionne votre Starter Pack Contacts & Avis Express',
 howH2: 'Un QR code au comptoir qui fait grandir votre réputation toute l’année',
 howBody:
 'Dès votre inscription, nous préparons votre QR code à imprimer et à poser au comptoir aux couleurs de votre enseigne pour inviter tous vos clients à laisser un avis Google, avec une inscription SMS facultative et indépendante du dépôt d’un avis.',
 smsBanner:
 'Invitation d’avis Google ouverte à tous les clients et inscription SMS facultative séparée, 100 % conformes nLPD (Suisse) & RGPD.',
 benefits: [
 {
 title: 'Des avis Google réguliers',
 body: 'Tous vos clients sont invités au bon moment — au comptoir — à partager librement leur avis Google, ce qui maintient votre fiche active dans votre quartier.',
 },
 {
 title: 'Fichier client SMS volontaire et séparé',
 body: 'Dans une étape distincte et facultative, sans lien avec le dépôt d’un avis, chaque client qui le souhaite s’inscrit volontairement pour recevoir vos offres SMS Flash.',
 },
 {
 title: 'Offert & conforme nLPD / RGPD',
 body: 'Inclus gratuitement dans les formules Essentiel et Premium, avec consentement explicite, mention STOP et données qui vous appartiennent à 100 %.',
 },
 ],
 complementaryAria: 'Outils complémentaires reliés au Starter Pack Contacts & Avis Express',
 complementaryKicker: 'Synergie complète avec votre assistant Komero',
 complementaryH2: 'Exploitez aussitôt vos nouveaux avis et contacts clients',
 complementaryCards: [
 {
 meta: 'Module 01 · Formule Essentiel',
 title: 'Réponses aux Avis Google',
 body: 'Répondez simplement aux nouveaux avis Google recueillis grâce à votre QR code à imprimer et à poser au comptoir pour renforcer votre visibilité locale.',
 cta: 'Découvrir Réponses aux Avis Google',
 to: '/avis-google-ia',
 },
 {
 meta: 'Module 05 · Formule Premium',
 title: 'Campagnes Promo Flash SMS',
 body: 'Relancez par SMS les clients volontaires enregistrés au comptoir pour remplir un jour calme ou écouler vos invendus.',
 cta: 'Découvrir Campagnes Promo Flash SMS',
 to: '/campagnes-sms-flash',
 },
 {
 meta: 'Module 04 · Formule Essentiel',
 title: 'Réseaux Sociaux Express',
 body: 'Partagez en 15 secondes vos nouveautés en vitrine sur Instagram et Facebook depuis votre smartphone.',
 cta: 'Découvrir Réseaux Sociaux Express',
 to: '/reseaux-sociaux',
 },
 ],
 finalKicker: 'Starter Pack Contacts & Avis Express offert · 30 jours offerts sans carte bancaire',
 finalH2: 'Activez votre Starter Pack au comptoir sous 24h',
 finalBody:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours, ou demandez une démo de 5 minutes.',
 finalPricingCta: 'Essayer 30 jours gratuitement',
 finalDemoCta: 'Demander une démo',
 },
 pricing: {
 kicker: 'Tarifs Suisse en CHF · Paiement sécurisé Stripe',
 h1: 'Des tarifs simples en CHF, transparents et sans engagement',
 subtitle:
 'Réponses aux Avis Google dès 24 CHF/mois, ou visibilité locale complète et rattrapage d’appels manqués en Premium. Starter Pack Contacts & Avis Express offert dans les deux formules.',
 launchBanner:
 'Offre de lancement : 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours.',
 cgvPrefix: 'J’accepte les ',
 cgvLinkText: 'CGV',
 cgvSuffix: ' pour souscrire directement à la formule mensuelle choisie.',
 cgvWarning: 'Cochez la case ci-dessus pour accéder au paiement sécurisé.',
 cgvAccepted: 'CGV acceptées : vous pouvez accéder au paiement sécurisé.',
 trialBadge: '30 jours offerts',
 trialCardCta: 'Essayer 30 jours gratuitement',
 trialCardNote: 'Sans carte bancaire · Arrêt automatique au bout de 30 jours',
 directCheckoutTitle: 'Déjà décidé ? Souscrire directement',
 directCheckoutSubtitle:
 'Démarrez votre abonnement mensuel en CHF avec 14 jours d’essai gratuit. Carte bancaire demandée, premier prélèvement à la fin des 14 jours, sauf résiliation avant. Cochez les CGV ci-dessous :',
 stripeRedirectNote: 'Redirection sécurisée vers Stripe en CHF (nouvel onglet)',
 stripeLockedNote: 'Cochez la case ci-dessus pour accéder au paiement sécurisé',
 reassuranceStripe:
 'Offre de lancement : 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours • Ensuite sans engagement en CHF via Stripe.',
 vatNote: 'Tarifs affichés en francs suisses (CHF) · Sans engagement · Résiliation libre.',
 comparisonKicker: 'Comparatif détaillé',
 comparisonH2: 'Essentiel vs Premium : comparez chaque outil inclus',
 comparisonFeatureCol: 'Fonctionnalité incluse',
 comparisonEssentielCol: 'Essentiel · 24 CHF',
 comparisonPremiumCol: 'Premium · 59 CHF',
 comparisonIncluded: 'Inclus',
 comparisonNotIncluded: 'Non inclus',
 faqKicker: 'Questions fréquentes',
 faqH2: '30 jours offerts, mise en route, tarifs en CHF et sécurité',
 helpTitle: 'Vous hésitez entre les deux formules ?',
 helpBody:
 'Échangez 5 minutes avec L’équipe Komero pour choisir l’offre adaptée à votre commerce en Suisse.',
 helpCta: 'Demander un conseil',
 },
 contact: {
 kicker: 'Échange humain · Réponse sous 24h · Sans engagement',
 h1: 'Une question ? Envie d’une démo de 5 minutes ?',
 subtitle:
 'Nous prenons 5 minutes pour regarder votre fiche Google et votre visibilité locale, sans jargon technique et sans engagement.',
 directHeading: 'Contact direct Suisse',
 phoneLabel: 'Appel ou SMS direct',
 emailLabel: 'Email',
 locationText:
 'Démonstration en visio partout en Suisse (Genève, Lausanne, Fribourg, Neuchâtel, Zürich, Bâle…) et sur place en Suisse romande.',
 hoursText: 'Créneaux calés sur vos heures creuses, du lundi au samedi.',
 fieldImageAlt:
 'Accompagnement personnalisé Komero au comptoir d’un commerce de proximité en Suisse',
 fieldCaption: 'Diagnostic gratuit de votre visibilité locale préparé avant notre appel.',
 formTitle: 'Demandez votre démo de 5 min (3 champs suffisent)',
 formSubtitle:
 'Laissez vos 3 coordonnées essentielles en 15 secondes — Olivier vous rappelle sur vos heures creuses.',
 successMessage:
 'Parfait ! Votre demande de rappel est enregistrée, nous vous contactons sous 24h.',
 fallbackTitle:
 'Connexion temporairement interrompue — votre demande a été sauvegardée localement.',
 fallbackBody:
 'Transmettez-la directement simplement par email pré-rempli ou appelez-nous immédiatement :',
 fallbackEmailBtn: 'Envoyer par email',
 fallbackCallBtn: 'Appeler le',
 fallbackRetryBtn: 'Réessayer',
 labels: {
 commerce: 'Nom de votre commerce / enseigne',
 commercePlaceholder: 'Ex. Boulangerie du Lac',
 metier: 'Secteur d’activité (optionnel)',
 metierPlaceholder: 'Sélectionnez votre secteur',
 postal: 'NPA ou Ville',
 postalPlaceholder: 'Ex. 1204 Genève ou 1003 Lausanne',
 nom: 'Prénom & Nom (optionnel)',
 nomPlaceholder: 'Ex. Marc Rochat',
 tel: 'Téléphone portable',
 telPlaceholder: 'Ex. +41 79 123 45 67',
 email: 'Email professionnel (optionnel)',
 emailPlaceholder: 'Ex. contact@moncommerce.ch',
 sujet: 'Besoin prioritaire (optionnel)',
 message: 'Créneau préféré ou lien fiche Google (optionnel)',
 messagePlaceholder:
 'Ex. Disponible entre 14h30 et 16h30, ou lien vers votre fiche Google.',
 },
 step1Badge: 'Étape 1 / 2 · Rappel express (15 sec)',
 step2Badge: 'Étape 2 / 2 · Détails optionnels',
 step2ToggleExpand: 'Préciser mon secteur, email ou besoin (optionnel)',
 step2ToggleCollapse: 'Masquer les détails optionnels',
 step2Title: 'Un dernier détail pour préparer votre diagnostic gratuit ? (optionnel)',
 step2Subtitle:
 'Votre rappel est déjà confirmé. Ajoutez si vous le souhaitez votre secteur, email ou besoin prioritaire pour que votre démo de 5 min soit prête sur mesure.',
 step2SubmitIdle: 'Enregistrer ces précisions',
 step2SubmitLoading: 'Mise à jour...',
 step2SavedMessage:
 'Merci ! Vos précisions ont bien été ajoutées à votre demande de démo.',
 step2SkipBtn: 'C’est bon pour moi, merci',
 step1DoneTitle: 'Demande de rappel enregistrée !',
 step1DoneBody:
 'Olivier vous rappelle très vite sur votre mobile pour votre démo personnalisée de 5 min.',
 newRequestBtn: 'Envoyer une autre demande',
 consentPrefix:
 'J’accepte que Komero utilise ces informations pour me recontacter dans le cadre de ma demande, conformément à la nLPD (Suisse), au RGPD et à la ',
 consentPrivacyLink: 'Politique de confidentialité',
 consentSuffix: '.',
 submitIdle: 'Être rappelé pour ma démo de 5 min',
 submitLoading: 'Envoi en cours...',
 bottomReassurance:
 '100 % gratuit et sans engagement · Conforme nLPD & RGPD · Données jamais revendues',
 },
 paymentModal: {
 closeAria: 'Fermer la fenêtre de confirmation',
 kicker: 'Souscription confirmée · Paiement sécurisé Stripe (CHF)',
 title: 'Bienvenue chez Komero ! Votre espace est activé',
 introPrefix: 'Félicitations ! Votre abonnement Komero, votre',
 introBonus: 'Starter Pack Contacts & Avis Google offert',
 introAnd: ' et vos',
 introTrial: '30 jours offerts sans carte bancaire',
 introSuffix: ' sont activés. Nous vous contactons sous 2h pour finaliser la mise en route en 10 minutes.',
 bullet1Strong: 'Prise de contact sous 2h',
 bullet1Text:
 'Olivier vous appelle pour paramétrer votre espace PC & Mobile en 10 minutes.',
 bullet2Strong: 'Starter Pack Contacts & Avis Google offert',
 bullet2Text:
 'création immédiate de votre QR code à imprimer et à poser au comptoir et de votre fichier client SMS.',
 bullet3Strong: 'Sans engagement, facturation transparente en CHF',
 bullet3Text:
 'Arrêt automatique sur l’offre de lancement 30 jours offerts, et résiliation libre à tout moment sur abonnement.',
 continueBtn: 'Parfait, continuer sur komero.ch',
 },
 legalUi: {
 tabsAria: 'Onglets informations légales',
 printBtn: 'Imprimer / PDF',
 lastUpdated: 'Dernière mise à jour : 2026 · komero.ch',
 publisherLabel: 'Éditeur & Directeur de publication',
 portalBtnPrefix: 'Gérer ou résilier mon abonnement',
 portalExternalLabel: 'Accéder au portail client Stripe (résiliation simple)',
 contactLink: 'Une question ? Contactez Komero →',
 pricingLink: 'Voir les tarifs en CHF →',
 tabs: {
 mentions: 'Mentions légales',
 cgv: 'CGV B2B (CHF)',
 privacy: 'Confidentialité (nLPD & RGPD)',
 },
 headers: {
 mentions: {
 kicker: 'Informations réglementaires · Suisse & Europe',
 title: 'Mentions légales',
 subtitlePrefix: 'Éditeur du site',
 },
 cgv: {
 kicker: 'Conditions professionnelles B2B · Tarifs CHF · 8 articles',
 title: 'Conditions Générales de Vente (CGV)',
 subtitle:
 'Conditions applicables aux abonnements Komero souscrits en CHF par des commerçants, artisans et professionnels en Suisse.',
 },
 privacy: {
 kicker: 'Protection des données · nLPD (Suisse) & RGPD',
 title: 'Politique de confidentialité',
 subtitlePrefix:
 'Transparence sur la collecte, la conservation, les sous-traitants et vos droits selon la nLPD suisse et le RGPD sur',
 },
 },
 },
 deviceFrames: {
 pcLabel: 'PC',
 pcCaptionTag: 'Exemple',
 },
 googleProfile: {
 badge: 'Incluse dès la formule Essentiel (24 CHF / mois) · Suisse',
 h1: 'Votre fiche Google à jour, jours fériés suisses compris',
 subtitle:
 'Synchronisez vos horaires exceptionnels suisses, optimisez votre description locale par l’IA et publiez vos actualités boutique sur Google Maps en 2 minutes par semaine.',
 primaryCta: 'Essayer 30 jours gratuitement',
 secondaryCta: 'Demander une démo de 5 min',
 trustLine:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique · Puis 24 ou 59 CHF/mois',
 heroCard: {
 browserUrl: 'app.komero.ch/fiche-google',
 previewLabel: 'Exemple',
 shopName: 'Boulangerie du Lac · Lausanne',
 shopSub: 'Google Business Profile connecté',
 scoreLabel: 'Score complétude',
 scoreSub: 'Optimisée SEO local',
 hoursHeading: 'Fermetures & horaires exceptionnels',
 holiday1Label: 'Lundi de Pentecôte (Férié)',
 holiday1Open: 'Ouvert · 07:00–13:00',
 holiday1Closed: 'Fermé',
 holiday2Label: '1er Août (Fête nationale)',
 holiday2Closed: 'Fermé · Synchronisé',
 descLabel: 'Description IA locale',
 descChars: '680 / 750 car.',
 descSample:
 'Boulangerie artisanale au cœur de Lausanne : tresse au beurre maison, pains au levain naturel et pâtisseries de saison…',
 syncBtn: 'Publier sur Google Maps',
 syncedBtn: 'Synchronisé sur Google Maps',
 mapsBadge: 'Google Maps à jour',
 },
 pillarsKicker: '3 actions concrètes pour dominer la recherche locale',
 pillarsH2: 'Tout ce que Google Maps attend d’un commerce actif, géré simplement',
 pillars: [
 {
 badge: 'Essentiel · 24 CHF',
 title: 'Horaires réguliers & fermetures exceptionnelles simplement',
 body: 'Jours fériés suisses (Ascension, Pentecôte, 1er Août), congés ou fermetures imprévues : mettez à jour vos horaires simplement pour éviter qu’un client ne trouve porte close.',
 },
 {
 badge: 'Essentiel + Audit Premium',
 title: 'Description & infos clés optimisées par l’IA',
 body: 'Texte calibré jusqu’à 750 caractères avec vos spécialités, votre quartier et votre commune, accompagné d’un score de complétude pour renforcer durablement votre référencement local.',
 },
 {
 badge: 'Synchronisation réseaux',
 title: 'Actualités & photos publiées en même temps que vos réseaux',
 body: 'Partagez une nouveauté, une offre ou une photo de votre boutique sur votre fiche Google en parallèle d’Instagram et Facebook, sans double saisie.',
 },
 ],
 whyKicker: 'Pourquoi votre fiche Google fait la différence en Suisse',
 whyTitle: 'Une fiche complète et vivante attire jusqu’à 2× plus d’appels et d’itinéraires',
 whyBody:
 'Avant de se déplacer chez un commerçant ou un artisan indépendant, 4 clients sur 5 vérifient les horaires, les avis et les photos récentes sur Google Maps. Komero maintient votre fiche irréprochable depuis PC ou mobile.',
 whyBullets: [
 'Interface claire sur PC & Mobile PWA, sans jamais ouvrir les menus complexes de Google',
 'Rappels automatiques avant les jours fériés cantonaux et fédéraux en Suisse',
 'Starter Pack Contacts & Avis Google offert + anonymisation conforme nLPD & RGPD',
 ],
 offerKicker: 'Inclus dès la formule Essentiel · Sans engagement',
 offerTitle: 'Gestion de votre Fiche Google incluse dès 24 CHF / mois',
 offerBody:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours. Conforme à la nLPD suisse et au RGPD.',
 offerEssentielLine:
 'Essentiel (24 CHF / mois) : horaires exceptionnels, jours fériés, description IA 750 car., Avis Google IA, Réseaux Sociaux & Starter Pack offert.',
 offerPremiumLine:
 'Premium (59 CHF / mois) : tout Essentiel + audit de complétude avancé, actualités Google Posts avec vos réseaux, SMS appels manqués, Promos Flash & Veille.',
 offerFoot: 'Résiliable simplement · Conforme nLPD & RGPD',
 },
 industries: INDUSTRY_TRANSLATIONS.fr,
 },

 de: {
 nav: {
 logoAria: 'Komero Schweiz — Zur Startseite',
 mainNavAria: 'Hauptnavigation',
 home: 'Startseite',
 features: 'Funktionen',
 featuresDropdownAria: 'Die 6 Komero-Funktionen und das gratis Starter Pack',
 industries: 'Ihre Branche',
 industriesDropdownAria: 'Die 5 Branchenseiten von Komero Schweiz',
 bonusTitle: 'Gratis: Starter Pack Kontakte & Express-Bewertungen',
 bonusSubtitle: 'QR-Code zum Ausdrucken und Aufstellen an der Theke & freiwillige Kundenliste inklusive',
 pricing: 'Preise',
 contact: 'Kontakt',
 demoLink: '5-Min.-Demo',
 primaryCta: 'Mein Gratis-Check',
 openMenu: 'Menü öffnen',
 closeMenu: 'Menü schliessen',
 mobileMenuAria: 'Mobiles Menü',
 mobileFeaturesHeading: 'Die 6 Funktionen & Bonus',
 mobileIndustriesHeading: 'Ihre Branche in der Schweiz',
 mobileBonusLink: 'Gratis: Starter Pack Kontakte & Express-Bewertungen',
 mobileLanguageLabel: 'Sprache wählen',
 breadcrumbAria: 'Navigationspfad',
 breadcrumbHome: 'Startseite',
 tierEssentiel: 'Basis',
 tierPremium: 'Premium',
 },
 footer: {
 headline: 'Sichtbarer in Ihrem Quartier. Mehr Kunden im Geschäft.',
 baseline:
 'Der KI-Assistent, der Ihre Google-Bewertungen beantwortet, Social Media belebt und Kunden in 2 Minuten pro Tag zurückholt.',
 locationLine: 'Für unabhängige Läden, Gastronomie & Gewerbe in der ganzen Schweiz',
 privacyBadge: 'revDSG- (Schweiz) & DSGVO-konform · Anonymisierung aktiv',
 featuresHeading: 'Funktionen',
 industriesHeading: 'Ihre Branche',
 navigationHeading: 'Navigation',
 legalHeading: 'Rechtliches',
 luckyWheelLink: 'Starter Pack Kontakte & Express-Bewertungen',
 mentionsLink: 'Impressum',
 cgvLink: 'Allgemeine Geschäftsbedingungen (AGB)',
 cgvShort: 'AGB',
 privacyLink: 'Datenschutzerklärung (revDSG & DSGVO)',
 privacyShort: 'Datenschutz',
 manageSubscription: 'Abo verwalten oder kündigen',
 manageNoticePrefix:
 'Ohne Vertragsbindung jederzeit einfach kündbar über das Kundenportal oder per E-Mail an',
 copyrightSuffix: 'Alle Rechte vorbehalten.',
 },
 home: {
 heroBadge: '✨ Der schlüsselfertige KI-Assistent für lokale Geschäfte',
 h1: 'Google-Bewertungen, Beiträge, verpasste Anrufe: Komero kümmert sich darum, während Sie Ihre Kundschaft bedienen.',
 baseline:
 'Er bereitet Ihre Antworten auf Bewertungen und Ihre Beiträge für Instagram und Facebook vor. Sie geben sie zwischen zwei Kunden am Handy frei. Ab 24 CHF pro Monat, ohne Vertragsbindung.',
 heroHighlights: ['30 Tage gratis (ohne Karte)', 'Automatischer Stopp', 'revDSG- & DSGVO-konform'],
 primaryCta: 'Kostenlosen Google-Check erhalten',
 secondaryCta: 'Kostenlosen Google-Check erhalten',
 trialCta: '30 Tage kostenlos testen',
 heroTrialLink: 'oder 30 Tage kostenlos testen',
 heroOfferLine:
 'SMS bei verpasstem Anruf in Premium enthalten, 59 CHF/Monat, ohne Vertragsbindung.',
 heroFounderLine: 'Für die Ladentheke gemacht, nicht fürs Büro. Sie geben zwischen zwei Kunden frei.',
 radarFormCallbackNote:
 'Olivier ruft Sie zurück, um Ihnen das Ergebnis in 5 Minuten vorzustellen. Kostenlos und unverbindlich.',
 sectorsLine:
 'Bäckereien · Coiffeursalons · Restaurants · Weinhandlungen · Boutiquen · Quartierläden in der Schweiz',
 reassuranceAria: 'Komero Schweiz Versprechen',
 reassuranceItems: [
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte',
 'Ohne Kreditkarte · Automatischer Stopp',
 'Danach 24 oder 59 CHF/Mt., ohne Vertragsbindung',
 'revDSG- & DSGVO-konform',
 ],
 leversKicker: '6 KI-Hebel · Google Maps, ChatGPT & Stammkunden',
 leversH2: 'Alles, was Komero für Ihr Geschäft in 2 Minuten pro Tag erledigt',
 leversSubtitle:
 'Jeder Baustein stärkt Ihr Google-Profil, fördert Empfehlungen auf ChatGPT und holt Nachbarn aus Ihrem Quartier zurück — ganz ohne Fachjargon.',
 leversPricingLink: 'Pakete in CHF vergleichen',
 leversDiscoverPrefix: 'Entdecken:',
 levers: [
 {
 id: 'reviews',
 number: '01',
 icon: 'reviews',
 tierId: 'essentiel',
 tierLabel: 'Basis · 24 CHF',
 title: 'Antworten auf Google-Bewertungen',
 description:
 'Personalisierte Antworten für jede Bewertung (positiv oder kritisch), per 1-Klick freigegeben, um Kunden zu überzeugen und Ihre lokale Sichtbarkeit zu stärken.',
 proof: 'Lokale Sichtbarkeit & Google-Note schützen',
 path: '/avis-google-ia',
 },
 {
 id: 'gbp',
 number: '02',
 icon: 'gbp',
 tierId: 'essentiel',
 tierLabel: 'Basis · 24 CHF',
 title: 'Pflege Ihres Google-Unternehmensprofils',
 description:
 'Sonderöffnungszeiten, Feiertage, optimierte Beschreibung und Neuigkeiten direkt aktualisiert.',
 proof: 'Starkes Signal für Google Maps',
 path: '/gestion-fiche-google',
 },
 {
 id: 'missed-calls',
 number: '03',
 icon: 'missedCalls',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'Verpasste Anrufe auffangen',
 description:
 'Hände voll im Geschäft oder Salon? Bei verpassten Anrufen geht automatisch eine SMS mit Ihrem gewählten Text raus, um mit Ihren Kunden in Kontakt zu bleiben.',
 proof: 'Automatische SMS bei verpasstem Anruf',
 path: '/repondeur-sms-whatsapp',
 },
 {
 id: 'social',
 number: '04',
 icon: 'social',
 tierId: 'essentiel',
 tierLabel: 'Basis · 24 CHF',
 title: 'Social Media Express',
 description:
 'Foto im Geschäft aufnehmen: Komero schreibt Text und lokale Hashtags und veröffentlicht auf Instagram & Facebook.',
 proof: 'Vom Foto zum Post in 15 Sekunden',
 path: '/reseaux-sociaux',
 },
 {
 id: 'sms-flash',
 number: '05',
 icon: 'smsFlash',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'Flash-SMS-Aktionen',
 description:
 'Unverkaufte Ware abbauen oder ruhige Zeiten rasch füllen mit gezielten Flash-SMS an Ihre Stammkunden.',
 proof: 'Direkte SMS · STOP-Hinweis inklusive',
 path: '/campagnes-sms-flash',
 },
 {
 id: 'market-watch',
 number: '06',
 icon: 'marketWatch',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'KI-Sichtbarkeit & Monats-Report',
 description:
 'Verfolgen Sie Ihre lokale Sichtbarkeit auf Google und KI-Diensten und erhalten Sie am 1. jedes Monats Ihren übersichtlichen Monats-Report.',
 proof: 'Lokale Sichtbarkeit & Monats-Report',
 path: '/veille-concurrence',
 },
 ],
 starterBadge: 'Gratis bei Ihrer Anmeldung',
 starterTitle: 'Starter Pack Kontakte & Express-Bewertungen',
 starterSubtitle:
 'Ein QR-Code zum Ausdrucken und Aufstellen an der Theke, um alle Ihre Kunden zu einer Google-Bewertung einzuladen, plus eine separate, freiwillige SMS-Anmeldung (revDSG / nLPD / FADP-konform).',
 starterBanner:
 'Gratis enthalten in Basis (24 CHF/Monat) & Premium (59 CHF/Monat) • 30 Tage gratis ohne Kreditkarte',
 starterLinkWheel: 'Starter Pack Kontakte & Express-Bewertungen entdecken',
 starterLinkPricing: 'Preise in CHF ansehen',
 starterVisualAria:
 'Komero QR-Code zum Ausdrucken und Aufstellen an der Theke neben einem Smartphone mit der Einladung zur Google-Bewertung für alle Kunden und einer separaten, freiwilligen revDSG-konformen SMS-Anmeldung',
 starterVisualScan: 'An der Kasse scannen',
 starterVisualGift: 'Google-Bewertung & SMS optional',
 starterVisualWheelTitle: 'Express-Bewertung & Kontakt',
 starterVisualWheelSub: 'In 15 Sekunden ohne App',
 starterVisualGoogleSub: 'Google-Bewertung für alle · SMS separat',
 starterVisualCaption: 'QR-Code zum Ausdrucken und Aufstellen an der Theke ab dem 1. Tag',
 fieldCasesKicker: 'Alltagssituationen · Schweiz',
 fieldCasesH2: 'Eine schlüsselfertige Lösung für lokale Geschäfte',
 fieldCasesSubtitle:
 'Drei konkrete Alltagssituationen im Geschäft, ab Ihrer Anmeldung in der Schweiz direkt nutzbar.',
 fieldCasesBadge: 'Alltagssituation',
 fieldCases: [
 {
 id: 'bakery-ge',
 business: 'Bäckerei',
 city: '',
 quote:
 'Das Telefon klingelt in der Stosszeit: Ihr Kunde erhält sofort eine SMS.',
 routine: 'Automatische SMS bei verpasstem Anruf mit Ihrem gewählten Text',
 resultTag: 'Begrüssungs-SMS automatisch gesendet',
 },
 {
 id: 'hair-ls',
 business: 'Coiffeursalon',
 city: '',
 quote:
 'Ein Termin wird frei: Sie informieren Ihre angemeldeten Kundinnen per SMS.',
 routine: 'Flash-SMS-Aktion an Ihre freiwillige Kundenliste',
 resultTag: 'SMS mit STOP-Hinweis vorbereitet',
 },
 {
 id: 'wine-zh',
 business: 'Weinhandlung',
 city: '',
 quote:
 'Eine neue Lieferung trifft ein: Ein Foto genügt, um Ihren Beitrag vorzubereiten.',
 routine: 'Social Media Express für Instagram, Facebook und Ihr Google-Profil',
 resultTag: 'Text und lokale Hashtags bereit zur Freigabe',
 },
 ],
 readyPrompt:
 'Bereit, Komero in Ihrem Geschäft einzusetzen? Sofort einsatzbereit, ohne Vertragsbindung.',
 readyTrialCta: '30 Tage kostenlos testen',
 readyDemoCta: '5-Min.-Demo buchen',
 featuresKicker: 'Die 6 Komero-Hebel · PC & Smartphone PWA',
 featuresH2: '6 KI-Tools für mehr Sichtbarkeit, Antworten und Stammkunden im Quartier',
 featuresPricingLink: 'Alle Preise in CHF ansehen',
 featureCardTierPrefix: 'Paket',
 featureCardDiscoverPrefix: 'Entdecken:',
 bottomAria: 'Nächster Schritt',
 bottomKicker: 'Startangebot Schweiz · 30 Tage gratis',
 bottomH2: 'Testen Sie Komero 30 Tage kostenlos oder sehen Sie Ihre Position gegenüber Nachbarn',
 buyTagline: '30 Tage gratis für die ersten 5 Schweizer Geschäfte · Ohne Kreditkarte · Automatischer Stopp',
 buyTitle: '30 Tage gratis ohne Kreditkarte testen',
 buyBody:
 'Startangebot für die ersten 5 Schweizer Geschäfte: 30 Tage gratis, ohne Kreditkarte, automatischer Stopp nach 30 Tagen. Danach Basis (24 CHF/Monat) oder Premium (59 CHF/Monat) ohne Vertragsbindung — eingerichtet in 10 Minuten.',
 buyCta: '30 Tage kostenlos testen',
 demoTagline: 'Kostenlose Google-Analyse · Durch Das Komero-Team',
 demoTitle: 'Ihre Position gegenüber Nachbarn sehen (Quartier-Radar)',
 demoBody:
 'Das Komero-Team vergleicht Ihre Google-Bewertung, die Anzahl Ihrer Rezensionen und den Zustand Ihres Google-Profils mit benachbarten Geschäften derselben Branche und zeigt Ihnen das Ergebnis in 5 Minuten — unverbindlich.',
 demoCta: 'Meine Position gegenüber Nachbarn sehen',
 },
 featureTemplate: {
 modulePrefix: 'Funktion',
 formulaPrefix: 'Paket',
 beforeAfterAria: 'Vorher und mit Komero',
 problemKicker: 'Die Realität im Ladenalltag',
 solutionKicker: 'Die Komero-Lösung',
 complementaryAria: 'Weitere Komero-Funktionen',
 complementaryKicker: 'Alle Komero-Werkzeuge · PC & Smartphone',
 complementaryH2: 'Entdecken Sie die ergänzenden Funktionen für Ihr Geschäft',
 comparePlansLink: 'Pakete in CHF vergleichen',
 moduleLabel: 'Modul',
 discoverPrefix: 'Entdecken:',
 wheelBonusBadge: 'Gratis inklusive',
 wheelBonusTitle: 'Starter Pack Kontakte & Express-Bewertungen',
 wheelBonusDesc:
 'QR-Code zum Ausdrucken und Aufstellen an der Theke, um alle Ihre Kunden zu einer Google-Bewertung einzuladen und separat eine freiwillige SMS-Anmeldung anzubieten.',
 wheelBonusCta: 'Starter Pack Kontakte & Express-Bewertungen entdecken',
 finalCtaKicker: 'Startangebot: 30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte',
 finalCtaH2: 'Möchten Sie diese Funktion in Ihrem Geschäft aktivieren?',
 finalCtaBody:
 '30 Tage gratis ohne Kreditkarte, automatischer Stopp nach 30 Tagen, Einrichtung in 10 Minuten — oder fragen Sie eine kurze Demo an.',
 finalCtaPricing: '30 Tage kostenlos testen',
 finalCtaDemo: 'Demo anfragen',
 },
 featurePages: {
 '/avis-google-ia': {
 moduleNumber: '01',
 tierLabel: 'Basis',
 tierNote: 'Lokale Sichtbarkeit & QR-Starter-Pack',
 headline: 'Beantworten Sie Google-Bewertungen mehrsprachig und verfolgen Sie Ihre lokale Sichtbarkeit in der Schweiz',
 subtitle:
 'Beantworten Sie alle Ihre Google-Bewertungen direkt auf PC oder Smartphone — revDSG- & DSGVO-konform, mit lokalen Stichwörtern und ruhigem Ton bei Kritik.',
 problemTitle: 'Warum unbeantwortete Bewertungen Kundschaft kosten',
 problemPoints: [
 'Am Abend fehlt die Zeit, auf jede einzelne Google-Bewertung persönlich zu antworten.',
 'Schon eine einzige kritische Bewertung ohne Antwort verunsichert neue Laufkundschaft.',
 'Ohne regelmässige Bewertungen und lokale Stichwörter landen Mitbewerber auf Google Maps vor Ihnen.',
 ],
 solutionTitle: 'Was Komero für Ihren guten Ruf im Quartier vorbereitet',
 solutionPoints: [
 'Persönliche Antwortvorschläge direkt — abgestimmt auf Namen, Produkt und Sternebewertung.',
 'Sofortige SMS-Warnung bei Bewertungen unter 4 Sternen, damit Sie rasch und professionell reagieren.',
 'Natürliche lokale Suchbegriffe + perfekte Ergänzung zum gratis Starter Pack Kontakte & Google-Bewertungen.',
 ],
 fieldKicker: 'Persönliche Freigabe · SMS-Benachrichtigung · revDSG- & DSGVO-konform',
 fieldTitle: 'Laden Sie alle Ihre Kunden an der Theke einfach zu einer Bewertung ein',
 fieldText:
 'Nach dem Besuch vergessen viele Kunden zu Hause schlicht, eine Bewertung abzugeben. Mit dem gratis QR-Code zum Ausdrucken und Aufstellen an der Theke und gepflegten Antworten bleibt Ihr Google-Profil in der Schweiz aktiv.',
 fieldBullets: [
 'Optimiert für lokale Suchen wie «Branche + Ort / Quartier»',
 'Starter Pack Kontakte & Google-Bewertungen ab dem 1. Tag gratis dabei',
 'Sofort-SMS bei kritischen Bewertungen unter 4 Sternen',
 'Sie prüfen und veröffentlichen jede Antwort direkt',
 ],
 fieldImageAlt:
 'Bäcker zeigt einer lächelnden Kundin an der Theke das Google-Maps-Profil seines Geschäfts auf dem Smartphone',
 editorialKicker: 'Lokale Sichtbarkeit auf Google Maps',
 editorialTitle: 'So bringen regelmässige Antworten Ihr Geschäft auf Google Maps nach vorne',
 editorialCards: [
 {
 title: 'Aktivität, die Google Maps belohnt',
 body: 'Google bevorzugt gepflegte Einträge, die laufend neue Bewertungen erhalten und rasch antworten. Wer jede Woche mit einem Klick antwortet, signalisiert Kundschaft und Suchmaschine höchste Zuverlässigkeit.',
 },
 {
 title: 'Natürliche Orts- und Branchenbegriffe',
 body: 'Jeder Antwortvorschlag nennt ganz natürlich Ihr Handwerk (Bäckerei, Coiffeur, Weinhandlung, Quartierrestaurant) und Ihre Gemeinde, damit Sie bei lokalen Suchen gezielt gefunden werden.',
 },
 {
 title: 'Souveräner Umgang mit kritischem Feedback',
 body: 'Bei einer kritischen Rückmeldung benachrichtigt Sie Komero sofort per SMS und formuliert eine ruhige, lösungsorientierte Antwort, die bei künftigen Besuchern Vertrauen schafft.',
 },
 ],
 },
 '/reseaux-sociaux': {
 moduleNumber: '02',
 tierLabel: 'Basis',
 tierNote: 'Instagram & Facebook in 15 Sekunden',
 headline: 'Social Media für Schweizer Geschäfte: vom Handyfoto zum fertigen Beitrag in 15 Sekunden',
 subtitle:
 'Machen Sie im Laden ein Foto mit dem Smartphone: Komero schreibt den passenden Text mit lokalen Hashtags und veröffentlicht gleichzeitig auf Instagram und Facebook.',
 problemTitle: 'Warum Instagram und Facebook im Ladenalltag oft liegen bleiben',
 problemPoints: [
 'Zwischen zwei Kunden an der Theke fehlen Zeit und Ideen für gute Texte.',
 'Beiträge doppelt auf Instagram und Facebook hochzuladen kostet unnötig Nerven.',
 'Wichtige Verkaufstage (Muttertag, Herbststart, Weihnachten) stehen plötzlich vor der Tür.',
 ],
 solutionTitle: 'Was Komero sofort nach Ihrem Foto vorbereitet',
 solutionPoints: [
 'Foto mit dem Smartphone → stimmiger Text und lokale Hashtags für Ihr Quartier in 15 Sekunden.',
 'Gleichzeitige Veröffentlichung direkt auf Instagram & Facebook oder Planung im PC-Kalender.',
 '30 fertige Beiträge pro Monat und automatische Erinnerungen an regionale Verkaufshöhepunkte.',
 ],
 fieldKicker: '',
 fieldTitle: '',
 fieldText: '',
 fieldBullets: [],
 fieldImageAlt: '',
 editorialKicker: 'Lokale Präsenz auf Instagram & Facebook',
 editorialTitle: 'Beiträge, die Nachbarn aus dem Quartier direkt in Ihr Geschäft holen',
 editorialCards: [
 {
 title: 'Ihr persönlicher Stil bleibt erhalten',
 body: 'Kein künstlicher Werbejargon: Komero übernimmt Ihren natürlichen Ton (herzlich, genussvoll, fachkundig) und passt jeden Beitrag an Ihre Tagesprodukte und Ihre Kundschaft an.',
 },
 {
 title: 'Regelmässig sichtbar ohne Agentur',
 body: 'Zwei bis drei Beiträge pro Woche reichen, um im Quartier präsent zu bleiben. Am Montagmorgen am PC oder kurz zwischendurch am Handy planen Sie Ihre ganze Woche in wenigen Minuten.',
 },
 {
 title: 'Gezielte Reichweite in Ihrer Gemeinde',
 body: 'Jeder Beitrag kombiniert passende regionale Hashtags (Ort, Quartier, Handwerk), damit Ihre Fotos genau jene Menschen erreichen, die noch heute bei Ihnen vorbeischauen können.',
 },
 ],
 },
 '/repondeur-sms': {
 moduleNumber: '03',
 tierLabel: 'Premium',
 tierNote: 'Ihre Nummer & automatische SMS bei verpasstem Anruf',
 headline: 'Anruf im Stress verpasst? Komero antwortet sofort per SMS an Schweizer Nummern',
 subtitle:
 'Wenn das Telefon während der Stosszeit klingelt, sendet Komero automatisch eine Begrüssungs-SMS mit Ihrem gewählten Text und bereitet Antworten auf häufige Fragen vor.',
 problemTitle: 'Was passiert, wenn das Telefon im Kundenandrang klingelt',
 problemPoints: [
 'Mit Kundschaft an der Kasse, im Coiffeurstuhl oder in der Küche können Sie nicht abnehmen.',
 'Wer auf der Combox landet, legt auf und ruft stattdessen das Geschäft nebenan an.',
 'Immer gleiche Fragen zu Öffnungszeiten, Vorrat oder Terminen stapeln sich bis am Abend.',
 ],
 solutionTitle: 'Wie Komero bei verpassten Anrufen per SMS den Kontakt hält',
 solutionPoints: [
 'Automatische Begrüssungs-SMS mit Ihrem gewählten Text sofort nach jedem verpassten Anruf.',
 'Zentraler KI-SMS-Posteingang mit fertigen Antwortvorschlägen zu Zeiten, Terminen und Produkten.',
 'Sie prüfen und versenden jede weitere Antwort am PC oder Smartphone zwischen zwei Kunden.',
 ],
 fieldKicker: 'Ihre Nummer · SMS-Posteingang auf PC & Smartphone',
 fieldTitle: 'Erstklassiger Empfang per SMS — auch während der Stosszeit',
 fieldText:
 'Widmen Sie sich voll Ihren Gästen im Laden, während Komero Anrufer automatisch mit Ihrem gewählten SMS-Text begrüsst und deren Anliegen (Reservation, Verfügbarkeit, Öffnungszeiten) sauber sammelt.',
 fieldBullets: [
 'Automatische Begrüssungs-SMS mit Ihrem gewählten Text bei jedem nicht angenommenen Anruf',
 'Zentraler KI-SMS-Posteingang auf Computer und Smartphone',
 'Antwortvorschläge passend zu Ihren Öffnungszeiten und Angeboten',
 'Alle SMS-Anfragen übersichtlich an einem Ort gesammelt',
 ],
 fieldImageAlt:
 'Selbstständiger Coiffeur prüft auf dem Smartphone per SMS gerettete Terminanfragen nach einem verpassten Anruf',
 editorialKicker: 'Verpasste Anrufe per SMS auffangen',
 editorialTitle:
 'Warum eine automatische SMS verhindert, dass Kunden zur Konkurrenz wechseln',
 editorialCards: [
 {
 title: 'Sofortige Reaktion im entscheidenden Moment',
 body: 'Wer anruft, um einen Tisch zu reservieren, einen Coiffeurtermin zu buchen oder ein Produkt zurückzulegen, spricht selten auf die Combox. Die sofortige SMS hält den Kontakt aktiv.',
 },
 {
 title: 'Funktioniert auf jedem Handy ohne App',
 body: 'Im Gegensatz zu Messenger-Diensten mit Kontopflicht erreicht eine SMS 100 % Ihrer Quartierkundschaft — unabhängig von Alter oder Smartphone-Modell.',
 },
 {
 title: 'Keine Unterbrechung bei der Kundenberatung',
 body: 'Sie bleiben entspannt bei der Kundschaft im Geschäft. Sobald Sie dreissig Sekunden Luft haben, bestätigen Sie die vorbereiteten SMS-Antworten mit einem Klick.',
 },
 ],
 },
 '/campagnes-sms-flash': {
 moduleNumber: '04',
 tierLabel: 'Premium',
 tierNote: 'Max. 145 Zeichen + STOP inklusive',
 headline: 'Flash-SMS-Aktionen in der Schweiz: füllen Sie ruhige Stunden revDSG-konform',
 subtitle:
 'Nutzen Sie Ihre an der Theke aufgebaute SMS-Kundenliste aus dem gratis Starter Pack: Eine kurze SMS mit STOP-Hinweis bringt sofort Kundschaft ins Geschäft.',
 problemTitle: 'Warum ruhige Nachmittage und Restbestände Ihre Marge drücken',
 problemPoints: [
 'Frische Ware am späten Nachmittag oder ein ruhiger Dienstag ohne Laufkundschaft.',
 'Werbe-E-Mails werden viel zu spät gelesen oder landen im Spam-Ordner.',
 'Keine sauber gepflegte, revDSG-konforme Kundenliste für schnelle Angebote.',
 ],
 solutionTitle: 'Ihr SMS-Aktionsknopf direkt verbunden mit Ihrer Kundenliste',
 solutionPoints: [
 'Automatisch wachsende Kundenliste dank dem gratis Starter Pack an der Kasse.',
 'KI-Text direkt auf maximal 145 Zeichen getrimmt — inklusive Geschäftsname und STOP.',
 'Direkte, rasch gelesene SMS, um Stammkunden kurzfristig ins Geschäft einzuladen.',
 ],
 fieldKicker: '145 Zeichen optimiert · Eigene Kundenliste an der Theke',
 fieldTitle: 'Einfach für Sie, respektvoll für Ihre Stammkunden',
 fieldText:
 'Geben Sie Ihre Aktion am PC oder Handy ein: Komero formuliert eine knackige SMS unter 145 Zeichen mit gesetzlichem STOP-Hinweis und beachtet automatisch die zulässigen Versandzeiten.',
 fieldBullets: [
 'Gezielter Versand direkt an interessierte Stammkunden',
 'Automatische Einhaltung der Schweizer Versandzeiten und des revDSG',
 'Automatische STOP-Abmeldung inklusive',
 ],
 fieldImageAlt:
 'Weinhändler zeigt einem Stammkunden im Geschäft eine SMS-Flash-Aktion auf dem Smartphone',
 editorialKicker: 'SMS-Kundenbindung für Schweizer Geschäfte',
 editorialTitle:
 'Drei Situationen, in denen eine SMS-Aktion sofort spürbaren Umsatz bringt',
 editorialCards: [
 {
 title: 'Feierabend-Aktion gegen Food Waste',
 body: 'Überraschungssäckli in der Bäckerei, frische Blumensträusse oder Tagesgerichte vor Ladenschluss: Eine SMS um 16:30 Uhr holt Stammkunden aus dem Quartier innert Minuten ab.',
 },
 {
 title: 'Ruhige Zeiten unter der Woche beleben',
 body: 'Ein verregneter Dienstagnachmittag oder zwei abgesagte Termine im Salon: Laden Sie Ihre Stammkundschaft mit einem kleinen Vorteil spontan ins Geschäft ein.',
 },
 {
 title: 'Neuheiten und Vorbestellungen ankündigen',
 body: 'Informieren Sie Ihre treuesten Kunden zuerst über neue Jahrgänge, eine frische Kollektion oder den Start der Vorbestellungen für die Festtage.',
 },
 ],
 },
 '/veille-concurrence': {
 moduleNumber: '05',
 tierLabel: 'Premium',
 tierNote: 'Wöchentliche Quartier-Analyse & fertige Post-Ideen',
 headline: 'Quartier-Beobachtung & Monatsbericht in CHF: immer einen Schritt voraus in der Schweiz',
 subtitle:
 'Jede Woche analysiert Komero die Geschäfte in Ihrer Umgebung, erkennt saisonale Trends vor Ort und liefert fertige Ideen für Ihre nächsten Beiträge.',
 problemTitle: 'Warum es allein kaum möglich ist, den lokalen Markt im Blick zu behalten',
 problemPoints: [
 'Keine Zeit, Bewertungen, Angebote und Beiträge benachbarter Geschäfte zu verfolgen.',
 'Ratlosigkeit vor dem leeren Bildschirm, was diese Woche beworben werden soll.',
 'Regionale Anlässe und saisonale Chancen werden mangels Vorbereitung verpasst.',
 ],
 solutionTitle: 'Ihr wöchentlicher Quartier-Überblick in 60 Sekunden',
 solutionPoints: [
 'Automatischer Blick auf die Aktivitäten und Bewertungen der Geschäfte in Ihrer Nähe.',
 'Erkennung lokaler Suchtrends und saisonaler Themen in Ihrer Gemeinde.',
 'Konkrete Ideen für Instagram, Facebook oder SMS, die Sie direkt übernehmen.',
 ],
 fieldKicker: 'Direkt verbunden mit Ihren 4 weiteren Komero-Modulen',
 fieldTitle: 'Nie wieder überlegen, was Sie diese Woche posten sollen',
 fieldText:
 'Ein kurzer Blick am Montagmorgen am PC oder Smartphone genügt: Sie sehen sofort, welches Produkt jetzt gefragt ist und welcher Zeitpunkt am besten passt.',
 fieldBullets: [
 'Wöchentliche Kurzübersicht in 60 Sekunden lesbar, ohne Fachchinesisch',
 'Beitragsidee direkt direkt in Instagram & Facebook übernehmen',
 'Abgestimmt auf Ihre genaue Adresse, Branche und Jahreszeit',
 ],
 fieldImageAlt:
 'Lebhafte Einkaufsstrasse im Quartier als Beispiel für die lokale Markt- und Trendanalyse von Komero',
 editorialKicker: 'Lokales Radar für Ihr Einzugsgebiet',
 editorialTitle: 'Was Ihre Wochenübersicht jeden Montagmorgen für Sie prüft',
 editorialCards: [
 {
 title: 'Entwicklung von Bewertungen in der Nachbarschaft',
 body: 'Sehen Sie auf einen Blick, wie sich Ihre Position im Vergleich zu ähnlichen Geschäften im Umkreis entwickelt, um Ihre Google-Bewertungen gezielt auszubauen.',
 },
 {
 title: 'Aktuelle Themen und Anlässe in Ihrer Gemeinde',
 body: 'Quartiermärkte, Feiertage, Wetterumschwung oder saisonale Suchanfragen: Komero erkennt frühzeitig, wonach die Menschen in Ihrer Nähe suchen.',
 },
 {
 title: 'Direkt von der Idee zum fertigen Beitrag',
 body: 'Jede wöchentliche Empfehlung enthält einen konkreten Vorschlag, den Sie mit einem Klick in einen Instagram-Post, Facebook-Beitrag oder eine SMS-Aktion verwandeln.',
 },
 ],
 },
 },
 socialSteps: [
 {
 step: '01. Foto machen',
 title: 'Ihr Schaufenster, ein Gericht oder eine Neuheit',
 body: 'Knipsen Sie ein natürliches Foto an der Theke, in der Backstube oder im Salon — ganz ohne Bildbearbeitung.',
 },
 {
 step: '02. Text + lokale Hashtags',
 title: 'In 15 Sekunden in Ihrem Stil geschrieben',
 body: 'Komero erkennt Ihr Produkt, schreibt den passenden Text und ergänzt die Hashtags Ihrer Gemeinde für maximale Sichtbarkeit im Quartier.',
 },
 {
 step: '03. Gleichzeitig posten',
 title: 'Instagram & Facebook direkt',
 body: 'Sofort veröffentlichen oder für die beste Uhrzeit einplanen, damit Ihre Kanäle die ganze Woche lebendig bleiben.',
 },
 ],
 socialCalendarKicker: 'Keinen Verkaufshöhepunkt mehr verpassen',
 socialCalendarH2: 'Der automatische Kalender für regionale Verkaufstage',
 socialCalendarBody:
 'Komero erinnert Sie rechtzeitig an jedes wichtige Datum und bereitet passende Beiträge für Vorbestellungen im Geschäft vor.',
 luckyWheel: {
 kicker: 'Gratis bei Ihrer Anmeldung · In Basis und Premium enthalten',
 h1: 'Starter Pack Kontakte & Express-Bewertungen: Google-Bewertungen sammeln und freiwillige Kontakte aufbauen',
 subtitle:
 'Drucken Sie Ihren QR-Code aus und stellen Sie ihn an die Theke: Alle Ihre Kunden können in 15 Sekunden ohne App eine Google-Bewertung abgeben und sich in einem separaten, freiwilligen Schritt für Ihre SMS anmelden (revDSG / nLPD / FADP-konform).',
 primaryCta: '30 Tage kostenlos testen',
 secondaryCta: '5-Min.-Demo anfragen',
 imageAlt:
 'Komero QR-Code zum Ausdrucken und Aufstellen an der Theke mit Smartphone-Ansicht für die Einladung zur Google-Bewertung für alle Kunden und eine separate, freiwillige revDSG-konforme SMS-Anmeldung',
 howKicker: 'So funktioniert Ihr Starter Pack Kontakte & Express-Bewertungen',
 howH2: 'Ein QR-Code an der Kasse für dauerhaft mehr Bewertungen',
 howBody:
 'Direkt nach Ihrer Anmeldung gestalten wir Ihren QR-Code zum Ausdrucken und Aufstellen an der Theke in den Farben Ihres Geschäfts, um alle Kunden zu einer Google-Bewertung einzuladen — mit einer separaten, freiwilligen SMS-Anmeldung unabhängig von einer Bewertung.',
 smsBanner:
 'Google-Bewertungseinladung für alle Kunden und separate, freiwillige SMS-Anmeldung zu 100 % revDSG- (Schweiz) & DSGVO-konform.',
 benefits: [
 {
 title: 'Regelmässige Google-Bewertungen',
 body: 'Alle Ihre Kunden werden im passenden Moment — direkt an der Theke — eingeladen, frei ihre Google-Bewertung abzugeben und Ihr Profil lebendig zu halten.',
 },
 {
 title: 'Freiwillige SMS-Kundenliste (separater Schritt)',
 body: 'In einem separaten, freiwilligen Schritt ohne Zusammenhang mit einer Bewertung tragen sich interessierte Kunden für künftige SMS-Flash-Aktionen ein.',
 },
 {
 title: 'Gratis & revDSG- / DSGVO-konform',
 body: 'In den Paketen Basis und Premium kostenlos enthalten — mit klarer Einwilligung, STOP-Abmeldung und 100 % Dateneigentum bei Ihrem Geschäft.',
 },
 ],
 complementaryAria: 'Ergänzende Werkzeuge zum Starter Pack Kontakte & Express-Bewertungen',
 complementaryKicker: 'Perfektes Zusammenspiel mit Ihrem Komero-Assistenten',
 complementaryH2: 'Nutzen Sie Ihre neuen Bewertungen und Kontakte sofort weiter',
 complementaryCards: [
 {
 meta: 'Modul 01 · Paket Basis',
 title: 'Antworten auf Google-Bewertungen',
 body: 'Beantworten Sie direkt die neuen Google-Bewertungen über Ihren QR-Code zum Ausdrucken und Aufstellen an der Theke und stärken Sie Ihre lokale Sichtbarkeit.',
 cta: 'Entdecken: Antworten auf Google-Bewertungen',
 to: '/avis-google-ia',
 },
 {
 meta: 'Modul 05 · Paket Premium',
 title: 'Flash-SMS-Aktionen',
 body: 'Holen Sie freiwillig registrierte Kunden per SMS-Aktion an ruhigen Tagen oder bei Restbeständen sofort ins Geschäft zurück.',
 cta: 'Entdecken: Flash-SMS-Aktionen',
 to: '/campagnes-sms-flash',
 },
 {
 meta: 'Modul 04 · Paket Basis',
 title: 'Social Media Express',
 body: 'Teilen Sie Neuheiten im Schaufenster innert 15 Sekunden auf Instagram und Facebook.',
 cta: 'Entdecken: Social Media Express',
 to: '/reseaux-sociaux',
 },
 ],
 finalKicker: 'Starter Pack Kontakte & Express-Bewertungen gratis · 30 Tage gratis ohne Kreditkarte',
 finalH2: 'Starten Sie Ihr Starter Pack an der Theke innert 24 Stunden',
 finalBody:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen, oder buchen Sie eine 5-Min.-Demo.',
 finalPricingCta: '30 Tage kostenlos testen',
 finalDemoCta: 'Demo anfragen',
 },
 pricing: {
 kicker: 'Preise Schweiz in CHF · Sichere Zahlung via Stripe',
 h1: 'Klare Preise in CHF — transparent und ohne Vertragsbindung',
 subtitle:
 'Antworten auf Google-Bewertungen ab 24 CHF/Monat oder volle lokale Sichtbarkeit & verpasste Anrufe per SMS in Premium. Starter Pack Kontakte & Express-Bewertungen in beiden Paketen gratis enthalten.',
 launchBanner:
 'Startangebot: 30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen.',
 cgvPrefix: 'Ich akzeptiere die',
 cgvLinkText: 'AGB',
 cgvSuffix: ' für den direkten Abschluss des gewählten Monatspakets.',
 cgvWarning: 'Bitte setzen Sie oben das Häkchen, um zur sicheren Zahlung fortzufahren.',
 cgvAccepted: 'AGB akzeptiert: Sie können jetzt zur sicheren Zahlung fortfahren.',
 trialBadge: '30 Tage gratis',
 trialCardCta: '30 Tage kostenlos testen',
 trialCardNote: 'Ohne Kreditkarte · Automatischer Stopp nach 30 Tagen',
 directCheckoutTitle: 'Bereits entschieden? Direkt abonnieren',
 directCheckoutSubtitle:
 'Starten Sie Ihr Monatsabo in CHF mit 14 Tagen gratis Testphase. Kreditkarte erforderlich, erste Abbuchung nach Ablauf der 14 Tage, sofern Sie nicht vorher kündigen. Bitte bestätigen Sie zuerst die AGB:',
 stripeRedirectNote: 'Sichere Weiterleitung zu Stripe in CHF (neuer Tab)',
 stripeLockedNote: 'Haken Sie das Feld oben an, um fortzufahren',
 reassuranceStripe:
 'Startangebot: 30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen • Danach ohne Vertragsbindung in CHF via Stripe.',
 vatNote: 'Alle Preise in Schweizer Franken (CHF) · Ohne Vertragsbindung · Jederzeit kündbar.',
 comparisonKicker: 'Detailvergleich',
 comparisonH2: 'Basis vs. Premium: alle enthaltenen Tools im Überblick',
 comparisonFeatureCol: 'Enthaltene Funktion',
 comparisonEssentielCol: 'Basis · 24 CHF',
 comparisonPremiumCol: 'Premium · 59 CHF',
 comparisonIncluded: 'Enthalten',
 comparisonNotIncluded: 'Nicht enthalten',
 faqKicker: 'Häufige Fragen',
 faqH2: '30 Tage gratis, Einrichtung, Preise in CHF & Sicherheit',
 helpTitle: 'Unsicher, welches Paket am besten passt?',
 helpBody:
 'Sprechen Sie 5 Minuten mit Das Komero-Team, um die ideale Lösung für Ihr Geschäft in der Schweiz zu wählen.',
 helpCta: 'Beratung anfragen',
 },
 contact: {
 kicker: 'Persönlicher Kontakt · Antwort innert 24 Std. · Unverbindlich',
 h1: 'Eine Frage? Lust auf eine 5-Minuten-Demo?',
 subtitle:
 'Wir schauen uns gemeinsam 5 Minuten lang Ihren Google-Eintrag und Ihre lokale Sichtbarkeit an — ohne Fachjargon und unverbindlich.',
 directHeading: 'Direktkontakt Schweiz',
 phoneLabel: 'Anruf oder direkte SMS',
 emailLabel: 'E-Mail',
 locationText:
 'Video-Demo in der ganzen Schweiz (Zürich, Basel, Bern, Genf, Lausanne, Luzern…) sowie vor Ort in der Westschweiz.',
 hoursText: 'Termine flexibel zu Ihren ruhigen Zeiten, Montag bis Samstag.',
 fieldImageAlt: 'Persönliche Komero-Beratung direkt an der Theke eines Schweizer Fachgeschäfts',
 fieldCaption: 'Kostenlose Auswertung Ihrer lokalen Sichtbarkeit vor unserem Gespräch.',
 formTitle: '5-Min.-Demo anfragen (3 Angaben genügen)',
 formSubtitle:
 'In 15 Sekunden ausgefüllt — Olivier ruft Sie zu Ihren ruhigen Zeiten zurück.',
 successMessage:
 'Perfekt! Ihr Rückrufwunsch ist gespeichert, wir melden uns innert 24 Stunden bei Ihnen.',
 fallbackTitle:
 'Verbindung kurz unterbrochen — Ihre Anfrage wurde lokal zwischengespeichert.',
 fallbackBody:
 'Senden Sie sie direkt per vorausgefüllter E-Mail ab oder rufen Sie uns direkt an:',
 fallbackEmailBtn: 'Per E-Mail senden',
 fallbackCallBtn: 'Anrufen:',
 fallbackRetryBtn: 'Erneut versuchen',
 labels: {
 commerce: 'Name Ihres Geschäfts',
 commercePlaceholder: 'Z. B. Bäckerei Sonnenschein',
 metier: 'Branche (optional)',
 metierPlaceholder: 'Branche auswählen',
 postal: 'PLZ oder Ort',
 postalPlaceholder: 'Z. B. 8001 Zürich oder 4051 Basel',
 nom: 'Vor- & Nachname (optional)',
 nomPlaceholder: 'Z. B. Lukas Meier',
 tel: 'Mobiltelefon',
 telPlaceholder: 'Z. B. +41 79 123 45 67',
 email: 'Geschäftliche E-Mail (optional)',
 emailPlaceholder: 'Z. B. kontakt@meingeschaeft.ch',
 sujet: 'Wichtigstes Ziel (optional)',
 message: 'Wunschzeit oder Link zum Google-Profil (optional)',
 messagePlaceholder:
 'Z. B. Gut erreichbar zwischen 14:30 und 16:30 Uhr, oder Link zu Ihrem Google-Profil.',
 },
 step1Badge: 'Schritt 1 / 2 · Express-Rückruf (15 Sek.)',
 step2Badge: 'Schritt 2 / 2 · Optionale Angaben',
 step2ToggleExpand: 'Branche, E-Mail oder Ziel ergänzen (optional)',
 step2ToggleCollapse: 'Optionale Angaben ausblenden',
 step2Title: 'Noch ein kurzes Detail für Ihre kostenlose Analyse? (optional)',
 step2Subtitle:
 'Ihr Rückruf ist bereits bestätigt. Ergänzen Sie bei Bedarf Branche, E-Mail oder Ihr Hauptziel, damit wir Ihre 5-Min.-Demo gezielt vorbereiten.',
 step2SubmitIdle: 'Angaben ergänzen',
 step2SubmitLoading: 'Wird gespeichert...',
 step2SavedMessage:
 'Herzlichen Dank! Ihre Zusatzangaben wurden Ihrer Demo-Anfrage hinzugefügt.',
 step2SkipBtn: 'Fertig, danke',
 step1DoneTitle: 'Rückruf-Anfrage bestätigt!',
 step1DoneBody:
 'Olivier meldet sich innert 24 Stunden telefonisch für Ihre persönliche 5-Min.-Demo.',
 newRequestBtn: 'Weitere Anfrage senden',
 consentPrefix:
 'Ich bin einverstanden, dass Komero diese Angaben zur Bearbeitung meiner Anfrage gemäss revDSG (Schweiz), DSGVO und der ',
 consentPrivacyLink: 'Datenschutzerklärung',
 consentSuffix: ' verwendet.',
 submitIdle: 'Rückruf für 5-Min.-Demo anfordern',
 submitLoading: 'Wird gesendet...',
 bottomReassurance:
 '100 % kostenlos & unverbindlich · revDSG- & DSGVO-konform · Keine Weitergabe an Dritte',
 },
 paymentModal: {
 closeAria: 'Bestätigungsfenster schliessen',
 kicker: 'Anmeldung bestätigt · Sichere Zahlung via Stripe (CHF)',
 title: 'Willkommen bei Komero! Ihr Zugang ist aktiv',
 introPrefix: 'Herzliche Gratulation! Ihr Komero-Abo, Ihr',
 introBonus: 'gratis Starter Pack Kontakte & Google-Bewertungen',
 introAnd: ' und Ihre',
 introTrial: '30 Tage gratis ohne Kreditkarte',
 introSuffix: ' sind aktiviert. Wir melden uns innert 2 Stunden zur kurzen Einrichtung in 10 Minuten.',
 bullet1Strong: 'Kontaktaufnahme innert 2 Stunden',
 bullet1Text:
 'Olivier ruft Sie an, um Ihren Zugang auf PC & Smartphone in 10 Minuten startklar zu machen.',
 bullet2Strong: 'Gratis Starter Pack Kontakte & Google-Bewertungen',
 bullet2Text:
 'sofortige Erstellung Ihres QR-Codes zum Ausdrucken und Aufstellen an der Theke und Ihrer SMS-Kundenliste.',
 bullet3Strong: 'Ohne Vertragsbindung, transparente Abrechnung in CHF',
 bullet3Text:
 'Automatischer Stopp beim Startangebot (30 Tage gratis), danach jederzeit kündbar.',
 continueBtn: 'Perfekt, weiter auf komero.ch',
 },
 legalUi: {
 tabsAria: 'Rechtliche Informationen',
 printBtn: 'Drucken / PDF',
 lastUpdated: 'Letzte Aktualisierung: 2026 · komero.ch',
 publisherLabel: 'Herausgeber & Verantwortlicher',
 portalBtnPrefix: 'Abo verwalten oder kündigen',
 portalExternalLabel: 'Zum Stripe-Kundenportal (einfache Kündigung)',
 contactLink: 'Eine Frage? Komero kontaktieren →',
 pricingLink: 'Preise in CHF ansehen →',
 tabs: {
 mentions: 'Impressum',
 cgv: 'AGB B2B (CHF)',
 privacy: 'Datenschutz (revDSG & DSGVO)',
 },
 headers: {
 mentions: {
 kicker: 'Gesetzliche Angaben · Schweiz & Europa',
 title: 'Impressum',
 subtitlePrefix: 'Betreiber der Website',
 },
 cgv: {
 kicker: 'Geschäftsbedingungen B2B · Preise in CHF · 8 Artikel',
 title: 'Allgemeine Geschäftsbedingungen (AGB)',
 subtitle:
 'Bedingungen für Komero-Abonnements in CHF für unabhängige Geschäfte, Handwerksbetriebe und Unternehmen in der Schweiz.',
 },
 privacy: {
 kicker: 'Datenschutz · revDSG (Schweiz) & DSGVO',
 title: 'Datenschutzerklärung',
 subtitlePrefix:
 'Transparenz zu Erhebung, Speicherung, Auftragsverarbeitern und Ihren Rechten nach Schweizer revDSG und DSGVO auf',
 },
 },
 },
 deviceFrames: {
 pcLabel: 'PC',
 pcCaptionTag: 'Beispiel',
 },
 googleProfile: {
 badge: 'Bereits im Paket Basis (24 CHF / Monat) enthalten · Schweiz',
 h1: 'Ihr Google-Profil stets aktuell, Schweizer Feiertage inklusive',
 subtitle:
 'Pflegen Sie Schweizer Feiertage und Sonderöffnungszeiten, optimieren Sie Ihre lokale Beschreibung mit KI und veröffentlichen Sie Laden-Neuigkeiten in 2 Minuten pro Woche auf Google Maps.',
 primaryCta: '30 Tage kostenlos testen',
 secondaryCta: '5-Min.-Demo anfragen',
 trustLine:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp · Danach 24 oder 59 CHF/Monat',
 heroCard: {
 browserUrl: 'app.komero.ch/google-profil',
 previewLabel: 'Beispiel',
 shopName: 'Bäckerei Sonnenschein · Zürich',
 shopSub: 'Google-Unternehmensprofil verbunden',
 scoreLabel: 'Vollständigkeit',
 scoreSub: 'Lokal SEO-optimiert',
 hoursHeading: 'Feiertage & Sonderöffnungszeiten',
 holiday1Label: 'Pfingstmontag (Feiertag)',
 holiday1Open: 'Geöffnet · 07:00–13:00',
 holiday1Closed: 'Geschlossen',
 holiday2Label: '1. August (Bundesfeier)',
 holiday2Closed: 'Geschlossen · Synchronisiert',
 descLabel: 'Lokale KI-Beschreibung',
 descChars: '680 / 750 Zeichen',
 descSample:
 'Handwerksbäckerei im Herzen von Zürich: hausgemachter Butterzopf, frisches Sauerteigbrot und saisonale Patisserie…',
 syncBtn: 'Auf Google Maps veröffentlichen',
 syncedBtn: 'Auf Google Maps synchronisiert',
 mapsBadge: 'Google Maps aktuell',
 },
 pillarsKicker: '3 konkrete Hebel für maximale lokale Sichtbarkeit',
 pillarsH2: 'Alles, was Google Maps von einem aktiven Geschäft erwartet – direkt',
 pillars: [
 {
 badge: 'Basis · 24 CHF',
 title: 'Reguläre Öffnungszeiten & Sonderzeiten direkt',
 body: 'Schweizer Feiertage (Auffahrt, Pfingsten, 1. August), Betriebsferien oder kurzfristige Schliessungen: Direkt aktuell, damit kein Kunde vor verschlossener Tür steht.',
 },
 {
 badge: 'Basis + Premium-Audit',
 title: 'Beschreibung & Kerninfos von der KI optimiert',
 body: 'Massgeschneiderter Text bis 750 Zeichen mit Ihren Spezialitäten, Ihrem Quartier und Ihrer Stadt – plus Vollständigkeits-Score für besseres lokales Google-Ranking.',
 },
 {
 badge: 'Social-Media-Sync',
 title: 'Neuigkeiten & Fotos gleichzeitig mit Social Media teilen',
 body: 'Veröffentlichen Sie Angebote, Neuheiten oder Ladenfotos parallel auf Instagram, Facebook und Ihrem Google-Profil – ganz ohne doppelte Arbeit.',
 },
 ],
 whyKicker: 'Warum Ihr Google-Profil in der Schweiz den Unterschied macht',
 whyTitle: 'Ein aktuelles Profil bringt bis zu 2× mehr Anrufe und Routen-Klicks',
 whyBody:
 'Vor dem Besuch eines lokalen Geschäfts prüfen 4 von 5 Kunden zuerst Öffnungszeiten, Bewertungen und aktuelle Fotos auf Google Maps. Komero hält Ihr Profil am PC oder Handy stets aktuell.',
 whyBullets: [
 'Übersichtliche Bedienung auf PC & Mobile PWA ohne verschachtelte Google-Menüs',
 'Rechtzeitige Hinweise vor kantonalen und eidgenössischen Feiertagen in der Schweiz',
 'Gratis Starter Pack Kontakte & Google-Bewertungen + revDSG- & DSGVO-konform',
 ],
 offerKicker: 'Ab Paket Basis inklusive · Ohne Vertragsbindung',
 offerTitle: 'Google-Profilpflege bereits ab 24 CHF / Monat enthalten',
 offerBody:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen — revDSG- & DSGVO-konform.',
 offerEssentielLine:
 'Basis (24 CHF / Monat): Sonderöffnungszeiten, Feiertage, KI-Beschreibung (750 Zeichen), Google-Bewertungen KI, Social Media & gratis Starter Pack.',
 offerPremiumLine:
 'Premium (59 CHF / Monat): alles aus Basis + Vollständigkeits-Audit, Google-Beiträge parallel zu Social Media, Auto-SMS, SMS-Flash & Marktbeobachtung.',
 offerFoot: 'Jederzeit einfach kündbar · revDSG- & DSGVO-konform',
 },
 industries: INDUSTRY_TRANSLATIONS.de,
 },

 en: {
 nav: {
 logoAria: 'Komero Switzerland — Back to home',
 mainNavAria: 'Main navigation',
 home: 'Home',
 features: 'Features',
 featuresDropdownAria: 'The 6 Komero features and free Starter Pack',
 industries: 'Your Industry',
 industriesDropdownAria: 'The 5 Komero Switzerland industry pages',
 bonusTitle: 'Free bonus: Contacts & Express Reviews Starter Pack',
 bonusSubtitle: 'Printable QR code to place on your counter & voluntary SMS contact list included',
 pricing: 'Pricing',
 contact: 'Contact',
 demoLink: '5-min demo',
 primaryCta: 'My free report',
 openMenu: 'Open menu',
 closeMenu: 'Close menu',
 mobileMenuAria: 'Mobile menu',
 mobileFeaturesHeading: 'The 6 features & free bonus',
 mobileIndustriesHeading: 'Your industry in Switzerland',
 mobileBonusLink: 'Free bonus: Contacts & Express Reviews Starter Pack',
 mobileLanguageLabel: 'Website language',
 breadcrumbAria: 'Breadcrumb',
 breadcrumbHome: 'Home',
 tierEssentiel: 'Essential',
 tierPremium: 'Premium',
 },
 footer: {
 headline: 'More visible in your neighborhood. More customers in your shop.',
 baseline:
 'The AI assistant that replies to your Google reviews, runs your social media, and brings customers back in 2 minutes a day.',
 locationLine: 'Built for independent local shops, cafés & artisans across Switzerland',
 privacyBadge: 'Swiss FADP & GDPR compliant · Active anonymization',
 featuresHeading: 'Features',
 industriesHeading: 'Your Industry',
 navigationHeading: 'Navigation',
 legalHeading: 'Legal information',
 luckyWheelLink: 'Contacts & Express Reviews Starter Pack',
 mentionsLink: 'Legal notice',
 cgvLink: 'Terms of Sale (B2B)',
 cgvShort: 'Terms',
 privacyLink: 'Privacy policy (FADP & GDPR)',
 privacyShort: 'Privacy',
 manageSubscription: 'Manage or cancel subscription',
 manageNoticePrefix:
 'Cancel anytime through your customer portal or by emailing',
 copyrightSuffix: 'All rights reserved.',
 },
 home: {
 heroBadge: '✨ The turnkey AI assistant for local independent shops',
 h1: 'Google reviews, posts, missed calls: Komero handles them while you serve your customers.',
 baseline:
 'It prepares your review replies and your Instagram and Facebook posts. You approve them on your phone, between two customers. From 24 CHF per month, no commitment.',
 heroHighlights: ['30 days free (no card)', 'Automatic stop', 'FADP & GDPR compliant'],
 primaryCta: 'Get my free Google report',
 secondaryCta: 'Get my free Google report',
 trialCta: 'Try 30 days free',
 heroTrialLink: 'or try 30 days free',
 heroOfferLine:
 'Missed-call SMS included in Premium, 59 CHF/month, no commitment.',
 heroFounderLine: 'Built for the shop counter, not the office. You approve between two customers.',
 radarFormCallbackNote:
 'Olivier calls you back to walk you through the result in 5 minutes. Free and with no obligation.',
 sectorsLine:
 'Bakeries · Hair Salons · Restaurants · Wine Shops · Boutiques · Local Artisans in Switzerland',
 reassuranceAria: 'Komero Switzerland commitments',
 reassuranceItems: [
 '30 days free for the first 5 Swiss shops',
 'No credit card · Automatic stop',
 'Then 24 or 59 CHF/mo, no commitment',
 'Swiss FADP & GDPR compliant',
 ],
 leversKicker: '6 AI levers · Google Maps, ChatGPT & customer retention',
 leversH2: 'Everything Komero manages for your shop in 2 minutes a day',
 leversSubtitle:
 'Every tool boosts your Google Maps profile, improves your recommendations on ChatGPT, and drives repeat neighborhood visits — zero technical jargon.',
 leversPricingLink: 'Compare CHF plans',
 leversDiscoverPrefix: 'Explore',
 levers: [
 {
 id: 'reviews',
 number: '01',
 icon: 'reviews',
 tierId: 'essentiel',
 tierLabel: 'Essential · 24 CHF',
 title: 'AI Google Review Replies',
 description:
 'Personalized replies prepared automatically for every review (positive or negative), approved effortlessly to build trust and strengthen local visibility.',
 proof: 'Local visibility & Google rating protected',
 path: '/avis-google-ia',
 },
 {
 id: 'gbp',
 number: '02',
 icon: 'gbp',
 tierId: 'essentiel',
 tierLabel: 'Essential · 24 CHF',
 title: 'Google Business Profile Management',
 description:
 'Special hours, public holidays, optimized description, and updates published effortlessly.',
 proof: 'Strong freshness signal for Google Maps',
 path: '/gestion-fiche-google',
 },
 {
 id: 'missed-calls',
 number: '03',
 icon: 'missedCalls',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'Missed-Call Recovery',
 description:
 'Hands busy in the shop or salon? An automatic SMS goes out with the message you choose when a call is missed so you stay connected with your customers.',
 proof: 'Automatic SMS on missed calls',
 path: '/repondeur-sms-whatsapp',
 },
 {
 id: 'social',
 number: '04',
 icon: 'social',
 tierId: 'essentiel',
 tierLabel: 'Essential · 24 CHF',
 title: 'Express Social Media',
 description:
 'Snap a photo in your shop: Komero writes the caption and local hashtags and posts to Instagram and Facebook.',
 proof: 'From photo to live post in 15 seconds',
 path: '/reseaux-sociaux',
 },
 {
 id: 'sms-flash',
 number: '05',
 icon: 'smsFlash',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'Flash SMS Promo Campaigns',
 description:
 'Clear daily surplus or fill a quiet slot quickly with targeted Flash SMS sent to your regulars.',
 proof: 'Direct SMS · STOP opt-out included',
 path: '/campagnes-sms-flash',
 },
 {
 id: 'market-watch',
 number: '06',
 icon: 'marketWatch',
 tierId: 'premium',
 tierLabel: 'Premium · 59 CHF',
 title: 'AI Visibility & Monthly Report',
 description:
 'Track your local visibility on Google and AI services, and receive a clear monthly summary on the 1st of every month.',
 proof: 'Local visibility & monthly report',
 path: '/veille-concurrence',
 },
 ],
 starterBadge: 'Free when you sign up',
 starterTitle: 'Contacts & Express Reviews Starter Pack',
 starterSubtitle:
 'A printable QR code to place on your counter to invite all your customers to leave a Google review, plus a separate, optional SMS signup (Swiss FADP / nLPD / revDSG compliant).',
 starterBanner:
 'Included free in Essential (24 CHF/mo) and Premium (59 CHF/mo) • 30 days free, no credit card',
 starterLinkWheel: 'Discover the Contacts & Express Reviews Starter Pack',
 starterLinkPricing: 'View CHF plans',
 starterVisualAria:
 'Komero printable QR code to place on your counter next to a smartphone displaying a Google review invitation for all customers and a separate optional FADP-compliant SMS signup',
 starterVisualScan: 'Scan at checkout',
 starterVisualGift: 'Google Review & Optional SMS',
 starterVisualWheelTitle: 'Express Review & Loyalty',
 starterVisualWheelSub: '15 seconds, no app needed',
 starterVisualGoogleSub: 'Google review for all · Separate SMS',
 starterVisualCaption: 'Printable QR code to place on your counter from day one',
 fieldCasesKicker: 'Everyday shop situations · Switzerland',
 fieldCasesH2: 'A turnkey solution built for local shopkeepers',
 fieldCasesSubtitle:
 'Three concrete everyday shop situations, ready to use as soon as you sign up in Switzerland.',
 fieldCasesBadge: 'Shop situation',
 fieldCases: [
 {
 id: 'bakery-ge',
 business: 'Bakery',
 city: '',
 quote:
 'The phone rings during the rush: your customer immediately receives an SMS.',
 routine: 'Automatic missed-call SMS with the message you choose',
 resultTag: 'Welcome SMS sent automatically',
 },
 {
 id: 'hair-ls',
 business: 'Hair salon',
 city: '',
 quote:
 'A slot opens up: you notify your opted-in clients by SMS.',
 routine: 'Flash SMS campaign to your voluntary customer list',
 resultTag: 'SMS prepared with STOP opt-out included',
 },
 {
 id: 'wine-zh',
 business: 'Wine shop',
 city: '',
 quote:
 'A new arrival comes in: one photo is all it takes to prepare your post.',
 routine: 'Express Post for Instagram, Facebook, and your Google profile',
 resultTag: 'Caption and local hashtags ready to approve',
 },
 ],
 readyPrompt:
 'Ready to launch Komero in your shop? Available immediately, with no commitment.',
 readyTrialCta: 'Try 30 days free',
 readyDemoCta: 'Book a 5-min demo',
 featuresKicker: 'The 6 Komero levers · Desktop & Mobile PWA',
 featuresH2: '6 AI tools to attract, reply, and retain customers in your neighborhood',
 featuresPricingLink: 'View CHF pricing',
 featureCardTierPrefix: 'Plan',
 featureCardDiscoverPrefix: 'Explore',
 bottomAria: 'Take action',
 bottomKicker: 'Switzerland launch offer · 30 days free',
 bottomH2: 'Try Komero 30 days free or see your position vs. neighbors',
 buyTagline: '30 days free for the first 5 Swiss shops · No credit card · Automatic stop',
 buyTitle: 'Enjoy 30 days free with no credit card',
 buyBody:
 'Launch offer for the first 5 Swiss shops: 30 days free, no credit card, automatic stop after 30 days. Afterwards, choose Essential (24 CHF/month) or Premium (59 CHF/month) with no commitment — live in 10 minutes.',
 buyCta: 'Try 30 days free',
 demoTagline: 'Free Google check · Prepared by The Komero team',
 demoTitle: 'See your position vs. neighbors (Neighborhood Radar)',
 demoBody:
 'The Komero team compares your Google rating, review count, and Google profile status against nearby shops of the same type, then walks you through it in 5 minutes with no obligation.',
 demoCta: 'See my position vs. neighbors',
 },
 featureTemplate: {
 modulePrefix: 'Feature',
 formulaPrefix: 'Plan',
 beforeAfterAria: 'Before and with Komero',
 problemKicker: 'Daily reality in your shop',
 solutionKicker: 'How Komero solves it',
 complementaryAria: 'Complementary Komero features',
 complementaryKicker: 'Komero toolkit · Desktop & Mobile',
 complementaryH2: 'Explore complementary tools for your local shop',
 comparePlansLink: 'Compare CHF plans',
 moduleLabel: 'Module',
 discoverPrefix: 'Explore',
 wheelBonusBadge: 'Included free',
 wheelBonusTitle: 'Contacts & Express Reviews Starter Pack',
 wheelBonusDesc:
 'Printable QR code to place on your counter to invite all your customers to leave a Google review and separately offer an optional SMS signup.',
 wheelBonusCta: 'Discover the Contacts & Express Reviews Starter Pack',
 finalCtaKicker: 'Launch offer: 30 days free for the first 5 Swiss shops, no credit card',
 finalCtaH2: 'Ready to turn on this feature in your shop?',
 finalCtaBody:
 '30 days free with no credit card, automatic stop after 30 days, set up in 10 minutes — or ask for a quick live demo for your shop.',
 finalCtaPricing: 'Try 30 days free',
 finalCtaDemo: 'Request a demo',
 },
 featurePages: {
 '/avis-google-ia': {
 moduleNumber: '01',
 tierLabel: 'Essential',
 tierNote: 'Local visibility & QR Starter Pack synergy',
 headline: 'Reply to Google reviews in multiple languages and track your local visibility in Switzerland',
 subtitle:
 'Reply to all your Google reviews effortlessly on desktop or mobile with FADP & GDPR anonymization, local keywords, and calm negative-review handling.',
 problemTitle: 'Why unanswered Google reviews cost you walk-in customers',
 problemPoints: [
 'No time at the end of a long day to write thoughtful replies to every review.',
 'A single unanswered critical review makes new local shoppers hesitate.',
 'Without fresh reviews and local keywords, nearby competitors rank ahead of you on Google Maps.',
 ],
 solutionTitle: 'What Komero prepares for your local reputation',
 solutionPoints: [
 'Personalized replies referencing the customer name, product mentioned, and rating.',
 'Instant SMS alerts for reviews under 4 stars so you can respond fast and calmly.',
 'Natural local search terms built in + direct synergy with the free Contacts & Google Reviews Starter Pack.',
 ],
 fieldKicker: 'Human approval · Instant SMS alerts · FADP & GDPR compliant',
 fieldTitle: 'Invite all your customers at the counter to share their feedback',
 fieldText:
 'Once they get home, many customers simply forget to leave a review. With your free printable QR code to place on your counter and locally tailored replies, your Google profile stays active and welcoming.',
 fieldBullets: [
 'Optimized for local "trade + city / neighborhood" searches',
 'Free Contacts & Google Reviews Starter Pack included from day one',
 'Immediate SMS alert whenever a review is below 4 stars',
 'Mandatory human approval before anything is published on Google',
 ],
 fieldImageAlt:
 'Independent baker showing his Google Maps listing on a smartphone to a smiling customer at the counter',
 editorialKicker: 'Google Business Profile local visibility',
 editorialTitle: 'How consistent review replies boost your Google Maps ranking',
 editorialCards: [
 {
 title: 'Fresh activity rewarded by Google Maps',
 body: 'Google favors active shops that earn steady reviews and reply promptly. Replying every week in one click proves to both shoppers and Google Maps that your business is attentive and trustworthy.',
 },
 {
 title: 'Natural trade & neighborhood keywords',
 body: 'Each Komero draft naturally weaves in your craft (artisan bakery, hair salon, wine shop, neighborhood café) and city so you show up more often when locals search nearby.',
 },
 {
 title: 'Calm, reassuring replies to tough feedback',
 body: 'Whenever a critical review arrives, Komero notifies you right away by SMS and prepares a polite, solution-oriented reply that builds confidence with future visitors.',
 },
 ],
 },
 '/reseaux-sociaux': {
 moduleNumber: '02',
 tierLabel: 'Essential',
 tierNote: 'Instagram & Facebook ready in 15 seconds',
 headline: 'Social media for Swiss shops: from a store photo to a ready post in 15 seconds',
 subtitle:
 'Snap a photo in your shop on your phone: Komero writes an engaging caption with local hashtags and publishes to both Instagram and Facebook.',
 problemTitle: 'Why your Instagram and Facebook pages stay quiet',
 problemPoints: [
 'Hard to find inspiration and the right words between customers at the counter.',
 'Wasting time rewriting and uploading every post twice for Instagram and Facebook.',
 'Key seasonal moments (Mother’s Day, back-to-school, holidays) arrive before you can prepare.',
 ],
 solutionTitle: 'What Komero builds the moment you take a photo',
 solutionPoints: [
 'Photo taken in-shop on mobile → warm, authentic caption + local hashtags in 15 seconds.',
 'Simultaneous direct publishing to Instagram & Facebook, or scheduling on your desktop calendar.',
 '30 ready posts per month plus automatic reminders for key local retail dates.',
 ],
 fieldKicker: '',
 fieldTitle: '',
 fieldText: '',
 fieldBullets: [],
 fieldImageAlt: '',
 editorialKicker: 'Local Instagram & Facebook presence',
 editorialTitle: 'Posts built to bring nearby neighbors straight into your shop',
 editorialCards: [
 {
 title: 'Your authentic shopkeeper voice preserved',
 body: 'No robotic marketing speak: Komero learns your tone (warm, gourmet, expert, or friendly) and adapts every caption to your daily products and local regulars.',
 },
 {
 title: 'Weekly consistency without an agency',
 body: 'Posting two or three times a week keeps your shop top-of-mind in your neighborhood. Plan your entire week in minutes from your desktop or in seconds from your phone.',
 },
 {
 title: 'Targeted visibility in your exact town',
 body: 'Every post includes relevant local hashtags (city, district, craft) so your photos reach real neighbors who can walk through your door today.',
 },
 ],
 },
 '/repondeur-sms': {
 moduleNumber: '03',
 tierLabel: 'Premium',
 tierNote: 'Your number & automatic missed-call SMS',
 headline: 'Missed a call during peak hours? Komero replies instantly by SMS to Swiss numbers',
 subtitle:
 'Whenever a call goes unanswered while you serve customers, Komero automatically sends a welcome SMS with the message you chose and prepares smart replies to common questions.',
 problemTitle: 'What happens when the phone rings during peak hours',
 problemPoints: [
 'You cannot pick up while serving a customer at the counter, chair, or kitchen.',
 'Callers who hit voicemail rarely leave a message—they call the shop next door.',
 'Repetitive questions (hours, stock, bookings) pile up until closing time.',
 ],
 solutionTitle: 'How Komero keeps the conversation going by SMS',
 solutionPoints: [
 'Automatic friendly SMS with the text you choose right after every missed call.',
 'Centralized AI SMS inbox drafting instant answers for hours, availability, and bookings.',
 'Review and send follow-up replies on desktop or mobile between customers.',
 ],
 fieldKicker: 'Your number · Desktop & Mobile SMS inbox',
 fieldTitle: 'A warm SMS welcome, even in the middle of a rush',
 fieldText:
 'Stay focused on the customer standing in front of you while Komero automatically sends your chosen welcome SMS to callers and captures their request (booking, item availability, opening hours).',
 fieldBullets: [
 'Automatic welcome SMS with the message you choose whenever a call goes unanswered',
 'Centralized AI SMS inbox on desktop and mobile',
 'Suggested replies based on your hours, stock, and booking rules',
 'All SMS inquiries organized in one inbox',
 ],
 fieldImageAlt:
 'Independent hairdresser checking recovered SMS booking inquiries on a smartphone after a missed call',
 editorialKicker: 'Missed-call SMS recovery',
 editorialTitle: 'Why an automatic SMS keeps callers from going next door',
 editorialCards: [
 {
 title: 'Instant response at the exact moment they need you',
 body: 'A neighbor calling to reserve a table, book a haircut, or check stock rarely leaves a voicemail. An instant SMS keeps the conversation alive while their phone is still in hand.',
 },
 {
 title: 'Universal channel that works on every phone',
 body: 'Unlike chat apps requiring an account, SMS reaches 100% of your neighborhood customers regardless of age or phone model, with zero app downloads.',
 },
 {
 title: 'Zero interruptions while serving in-shop guests',
 body: 'Stay attentive to customers inside your store. Whenever you have thirty quiet seconds, your desktop and mobile inbox shows sorted requests with ready-to-send answers.',
 },
 ],
 },
 '/campagnes-sms-flash': {
 moduleNumber: '04',
 tierLabel: 'Premium',
 tierNote: '145 chars max + STOP included',
 headline: 'Flash SMS campaigns in Switzerland: fill quiet hours with full Swiss FADP compliance',
 subtitle:
 'Use the customer SMS list built automatically at your counter with the free Starter Pack: one short SMS with STOP compliance drives immediate foot traffic.',
 problemTitle: 'Why slow afternoons and end-of-day stock hurt your margin',
 problemPoints: [
 'Unsold fresh items in the late afternoon or a quiet Tuesday with few walk-ins.',
 'Promotional emails are opened too late or buried in spam folders.',
 'No clean, FADP-compliant mobile contact list to alert your regulars quickly.',
 ],
 solutionTitle: 'A direct Flash SMS button connected to your customer list',
 solutionPoints: [
 'Customer SMS list grown automatically at checkout via the free Starter Pack.',
 'Ready-to-send AI copy calibrated to 145 characters max with your shop name and STOP opt-out.',
 'Direct, quickly read SMS to bring regulars back into your shop.',
 ],
 fieldKicker: 'Calibrated 145-char SMS · Built from your countertop list',
 fieldTitle: 'Effortless for you, respectful for your regulars',
 fieldText:
 'Type your offer on desktop or mobile: Komero polishes it under 145 characters with mandatory STOP opt-out and automatically respects legal sending hours.',
 fieldBullets: [
 'Targeted send to your consenting loyal shoppers',
 'Automatic compliance with Swiss FADP and legal sending hours',
 'Automatic STOP opt-out management included',
 ],
 fieldImageAlt:
 'Independent wine merchant showing a flash SMS offer on a smartphone to a regular customer at the counter',
 editorialKicker: 'SMS loyalty for local shops & artisans',
 editorialTitle: 'Three key moments when a Flash SMS generates immediate counter sales',
 editorialCards: [
 {
 title: 'End-of-day anti-waste offers',
 body: 'Surprise bakery bags, fresh bouquets, or daily specials before closing: an SMS sent at 4:30 pm brings nearby regulars back in minutes instead of letting stock go to waste.',
 },
 {
 title: 'Filling slow weekday slots',
 body: 'A rainy Tuesday afternoon or two last-minute salon cancellations: invite your registered regulars with a small perk to smooth out your weekly traffic.',
 },
 {
 title: 'Private previews & seasonal arrivals',
 body: 'Give your best customers first access to new wine vintages, fresh boutique arrivals, or holiday pre-orders before anyone else.',
 },
 ],
 },
 '/veille-concurrence': {
 moduleNumber: '05',
 tierLabel: 'Premium',
 tierNote: 'Weekly neighborhood insights & ready post ideas',
 headline: 'Local market watch & monthly CHF report: stay one step ahead in your Swiss neighborhood',
 subtitle:
 'Every week, Komero reviews nearby shops, spots local seasonal trends, and delivers ready-to-publish post and promo ideas.',
 problemTitle: 'Why tracking your local market alone takes too much time',
 problemPoints: [
 'No time to monitor nearby competitors’ offers, reviews, and social activity.',
 'Blank-page frustration every week when deciding what to highlight.',
 'Local events and seasonal demand spikes missed without early notice.',
 ],
 solutionTitle: 'Your weekly neighborhood briefing in 60 seconds',
 solutionPoints: [
 'Automatic weekly overview of nearby competitors and their local momentum.',
 'Detection of rising seasonal trends and local searches in your city.',
 'Actionable post and offer ideas ready to launch effortlessly on Instagram, Facebook, or SMS.',
 ],
 fieldKicker: 'Connected to your other 4 Komero modules',
 fieldTitle: 'Never wonder what to post this week again',
 fieldText:
 'One quick glance on Monday morning from your desktop or phone tells you which product to spotlight and which time slot works best.',
 fieldBullets: [
 '60-second weekly briefing with zero jargon',
 'Send any post idea straight to Instagram & Facebook effortlessly',
 'Tailored to your exact address, trade, and current season',
 ],
 fieldImageAlt:
 'Bustling neighborhood shopping street illustrating Komero local competitor and trend analysis',
 editorialKicker: 'Neighborhood competitive radar',
 editorialTitle: 'What your weekly briefing checks every Monday morning',
 editorialCards: [
 {
 title: 'Nearby ratings & review momentum',
 body: 'See at a glance how your shop compares with similar businesses around your address so you know when to accelerate your Google review collection.',
 },
 {
 title: 'Local events & seasonal search spikes',
 body: 'Neighborhood markets, public holidays, weather shifts, and rising seasonal queries: Komero highlights what locals near you are looking for right now.',
 },
 {
 title: 'Straight from insight to published post',
 body: 'Every weekly recommendation comes with a ready-made angle you can turn into an Instagram post, Facebook update, or Flash SMS offer in one click.',
 },
 ],
 },
 },
 socialSteps: [
 {
 step: '01. Snap a photo',
 title: 'Your window, a dish, or a new arrival',
 body: 'Take a natural photo at your counter, kitchen, or salon—no design tools or editing needed.',
 },
 {
 step: '02. Caption + local hashtags',
 title: 'Written in your voice in 15 seconds',
 body: 'Komero recognizes your product, writes an appealing caption, and adds your town’s hashtags to reach nearby shoppers.',
 },
 {
 step: '03. Publish everywhere',
 title: 'Instagram & Facebook effortlessly',
 body: 'Publish right away or schedule for peak hours so your channels stay active all week.',
 },
 ],
 socialCalendarKicker: 'Never miss a retail highlight',
 socialCalendarH2: 'Automatic calendar of local retail dates',
 socialCalendarBody:
 'Komero reminds you ahead of every key date and prepares ready posts to drive in-shop pre-orders.',
 luckyWheel: {
 kicker: 'Free when you sign up · Included in Essential & Premium',
 h1: 'Contacts & Express Reviews Starter Pack: collect Google reviews and grow your voluntary customer list',
 subtitle:
 'Print and place your QR code on your counter: all your customers can scan in 15 seconds without an app to leave a Google review, and opt in separately and optionally to your SMS list (Swiss FADP / nLPD / revDSG compliant).',
 primaryCta: 'Try 30 days free',
 secondaryCta: 'Request a 5-min demo',
 imageAlt:
 'Komero printable QR code to place on your counter and smartphone displaying a Google review invitation for all customers and a separate optional FADP-compliant SMS signup',
 howKicker: 'How your Contacts & Express Reviews Starter Pack works',
 howH2: 'A printable QR code on your counter that builds your local reputation all year',
 howBody:
 'As soon as you sign up, we prepare your branded printable QR code to place on your counter to invite all customers to leave a Google review, alongside a separate, optional SMS signup with no link to leaving a review.',
 smsBanner:
 'Google review invitation open to all customers and separate optional SMS signup, 100% Swiss FADP & GDPR compliant.',
 benefits: [
 {
 title: 'Steady Google reviews',
 body: 'All your customers are invited at the right moment—right at the counter—to freely share their Google review and keep your profile active.',
 },
 {
 title: 'Separate, optional SMS customer list',
 body: 'As a separate, optional step with no link to leaving a review, interested regulars can voluntarily join your SMS list for future Flash SMS offers.',
 },
 {
 title: 'Included free & FADP / GDPR compliant',
 body: 'Included free in both Essential and Premium plans, with clear consent, STOP opt-out, and 100% data ownership for your shop.',
 },
 ],
 complementaryAria: 'Complementary tools connected to the Contacts & Express Reviews Starter Pack',
 complementaryKicker: 'Seamless synergy with your Komero assistant',
 complementaryH2: 'Put your new reviews and customer contacts to work right away',
 complementaryCards: [
 {
 meta: 'Module 01 · Essential Plan',
 title: 'AI Google Review Replies',
 body: 'Reply effortlessly to the new Google reviews received via your printable QR code to place on your counter to strengthen your local visibility.',
 cta: 'Explore AI Google Review Replies',
 to: '/avis-google-ia',
 },
 {
 meta: 'Module 05 · Premium Plan',
 title: 'Flash SMS Promo Campaigns',
 body: 'Bring customers who voluntarily joined your list back into your shop on slow days or to clear end-of-day stock.',
 cta: 'Explore Flash SMS Promo Campaigns',
 to: '/campagnes-sms-flash',
 },
 {
 meta: 'Module 04 · Essential Plan',
 title: 'Express Social Media',
 body: 'Share daily shop highlights to Instagram and Facebook in 15 seconds from your phone.',
 cta: 'Explore Express Social Media',
 to: '/reseaux-sociaux',
 },
 ],
 finalKicker: 'Contacts & Express Reviews Starter Pack free · 30 days free, no credit card',
 finalH2: 'Activate your countertop Starter Pack within 24 hours',
 finalBody:
 '30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days, or book a quick 5-minute demo.',
 finalPricingCta: 'Try 30 days free',
 finalDemoCta: 'Request a demo',
 },
 pricing: {
 kicker: 'Switzerland CHF Pricing · Secure Stripe Checkout',
 h1: 'Simple, transparent CHF pricing with no commitment',
 subtitle:
 'AI Google Review Replies from 24 CHF/month, or full local visibility & missed-call SMS in Premium. Contacts & Express Reviews Starter Pack included free in both plans.',
 launchBanner:
 'Launch offer: 30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days.',
 cgvPrefix: 'I accept the ',
 cgvLinkText: 'Terms of Sale',
 cgvSuffix: ' to subscribe directly to the chosen monthly plan.',
 cgvWarning: 'Check the box above to proceed to secure checkout.',
 cgvAccepted: 'Terms accepted: you can now proceed to secure checkout.',
 trialBadge: '30 days free',
 trialCardCta: 'Try 30 days free',
 trialCardNote: 'No credit card · Stops automatically after 30 days',
 directCheckoutTitle: 'Already decided? Subscribe directly',
 directCheckoutSubtitle:
 'Start your monthly CHF subscription with a 14-day free trial. Card required, first payment when the 14 days end unless you cancel before. Check the Terms of Sale below:',
 stripeRedirectNote: 'Secure redirect to Stripe in CHF (new tab)',
 stripeLockedNote: 'Check the box above to continue',
 reassuranceStripe:
 'Launch offer: 30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days • Then no commitment in CHF via Stripe.',
 vatNote: 'All prices in Swiss Francs (CHF) · No commitment · Cancel anytime.',
 comparisonKicker: 'Side-by-side comparison',
 comparisonH2: 'Essential vs. Premium: compare every included tool',
 comparisonFeatureCol: 'Included feature',
 comparisonEssentielCol: 'Essential · 24 CHF',
 comparisonPremiumCol: 'Premium · 59 CHF',
 comparisonIncluded: 'Included',
 comparisonNotIncluded: 'Not included',
 faqKicker: 'Frequently asked questions',
 faqH2: '30 days free, setup, CHF billing & security',
 helpTitle: 'Not sure which plan fits your shop best?',
 helpBody:
 'Chat 5 minutes with The Komero team to pick the right setup for your business in Switzerland.',
 helpCta: 'Ask for advice',
 },
 contact: {
 kicker: 'Human support · Reply within 24h · No obligation',
 h1: 'Have a question? Want a quick 5-minute demo?',
 subtitle:
 'We spend 5 minutes reviewing your Google profile and local visibility—zero jargon and zero obligation.',
 directHeading: 'Direct contact (Switzerland)',
 phoneLabel: 'Direct call or SMS',
 emailLabel: 'Email',
 locationText:
 'Live video demos across all of Switzerland (Geneva, Zurich, Basel, Lausanne, Bern…) and in-person visits in Western Switzerland.',
 hoursText: 'Flexible slots during your quiet hours, Monday to Saturday.',
 fieldImageAlt: 'Personalized Komero onboarding at a local Swiss shop counter',
 fieldCaption: 'Free local visibility check prepared before our call.',
 formTitle: 'Book your 5-min demo (3 fields only)',
 formSubtitle:
 'Takes 15 seconds on mobile—Olivier calls you back during your quiet hours.',
 successMessage:
 'All set! Your callback request is confirmed, we will call you back within 24 hours.',
 fallbackTitle:
 'Connection briefly interrupted — your request was safely saved locally.',
 fallbackBody:
 'Send it effortlessly via pre-filled email or call us right away:',
 fallbackEmailBtn: 'Send by email',
 fallbackCallBtn: 'Call',
 fallbackRetryBtn: 'Try again',
 labels: {
 commerce: 'Shop / Business name',
 commercePlaceholder: 'e.g. Lakeview Bakery',
 metier: 'Business sector (optional)',
 metierPlaceholder: 'Select your sector',
 postal: 'Postal code or City',
 postalPlaceholder: 'e.g. 1204 Geneva or 8001 Zurich',
 nom: 'First & Last Name (optional)',
 nomPlaceholder: 'e.g. Claire Martin',
 tel: 'Mobile phone',
 telPlaceholder: 'e.g. +41 79 123 45 67',
 email: 'Business email (optional)',
 emailPlaceholder: 'e.g. hello@myshop.ch',
 sujet: 'Primary need (optional)',
 message: 'Preferred callback slot or Google profile link (optional)',
 messagePlaceholder:
 'e.g. Best reached between 2:30 pm and 4:30 pm, or link to your Google profile.',
 },
 step1Badge: 'Step 1 / 2 · Express callback (15 sec)',
 step2Badge: 'Step 2 / 2 · Optional details',
 step2ToggleExpand: 'Add sector, business email, or priority need (optional)',
 step2ToggleCollapse: 'Hide optional details',
 step2Title: 'One quick detail to tailor your free local audit? (optional)',
 step2Subtitle:
 'Your callback is already booked. Optionally add your sector, email, or top priority so your 5-min demo is tailored to your shop.',
 step2SubmitIdle: 'Save optional details',
 step2SubmitLoading: 'Saving...',
 step2SavedMessage:
 'Thank you! Your optional details have been added to your demo request.',
 step2SkipBtn: 'All good, thanks',
 step1DoneTitle: 'Callback request confirmed!',
 step1DoneBody:
 'Olivier will call your mobile shortly for your personalized 5-min demo.',
 newRequestBtn: 'Send another request',
 consentPrefix:
 'I agree that Komero may use these details to contact me regarding my request, in accordance with the Swiss FADP, GDPR, and our ',
 consentPrivacyLink: 'Privacy Policy',
 consentSuffix: '.',
 submitIdle: 'Request a 5-min demo callback',
 submitLoading: 'Sending...',
 bottomReassurance:
 '100% free & no obligation · Swiss FADP & GDPR compliant · Never sold to third parties',
 },
 paymentModal: {
 closeAria: 'Close confirmation window',
 kicker: 'Subscription confirmed · Secure Stripe checkout (CHF)',
 title: 'Welcome to Komero! Your workspace is active',
 introPrefix: 'Congratulations! Your Komero subscription, your',
 introBonus: 'free Contacts & Google Reviews Starter Pack',
 introAnd:', and your',
 introTrial: '30 days free with no credit card',
 introSuffix: ' are active. We will contact you within 2 hours to finalize your 10-minute setup.',
 bullet1Strong: 'Onboarding call within 2 hours',
 bullet1Text:
 'Olivier will call to set up your Desktop & Mobile workspace in 10 minutes.',
 bullet2Strong: 'Free Contacts & Google Reviews Starter Pack',
 bullet2Text:
 'immediate setup of your printable QR code to place on your counter and SMS customer list.',
 bullet3Strong: 'No commitment, transparent CHF billing',
 bullet3Text:
 'Automatic stop on the 30-day launch offer, and free to cancel anytime on paid plans.',
 continueBtn: 'Great, continue on komero.ch',
 },
 legalUi: {
 tabsAria: 'Legal information tabs',
 printBtn: 'Print / PDF',
 lastUpdated: 'Last updated: 2026 · komero.ch',
 publisherLabel: 'Publisher & Publication Director',
 portalBtnPrefix: 'Manage or cancel subscription',
 portalExternalLabel: 'Open Stripe Customer Portal (simple cancellation)',
 contactLink: 'Have a question? Contact Komero →',
 pricingLink: 'View CHF pricing →',
 tabs: {
 mentions: 'Legal Notice',
 cgv: 'B2B Terms (CHF)',
 privacy: 'Privacy (FADP & GDPR)',
 },
 headers: {
 mentions: {
 kicker: 'Regulatory information · Switzerland & Europe',
 title: 'Legal Notice',
 subtitlePrefix: 'Website publisher',
 },
 cgv: {
 kicker: 'B2B Terms of Sale · CHF Pricing · 8 Articles',
 title: 'Terms of Sale (B2B)',
 subtitle:
 'Terms applicable to Komero subscriptions in CHF purchased by independent shops, artisans, and professionals in Switzerland.',
 },
 privacy: {
 kicker: 'Data protection · Swiss FADP & GDPR',
 title: 'Privacy Policy',
 subtitlePrefix:
 'Transparency on data collection, retention, processors, and your rights under Swiss FADP and GDPR on',
 },
 },
 },
 deviceFrames: {
 pcLabel: 'PC',
 pcCaptionTag: 'Example',
 },
 googleProfile: {
 badge: 'Included starting with Essential (24 CHF / month) · Switzerland',
 h1: 'Your Google Business Profile up to date, Swiss public holidays included',
 subtitle:
 'Sync Swiss public holidays and special hours, optimize your local description with AI, and publish fresh shop updates to Google Maps in 2 minutes a week.',
 primaryCta: 'Try 30 days free',
 secondaryCta: 'Request a 5-min demo',
 trustLine:
 '30 days free for the first 5 Swiss shops, no credit card, automatic stop · Then 24 or 59 CHF/month',
 heroCard: {
 browserUrl: 'app.komero.ch/google-profile',
 previewLabel: 'Example',
 shopName: 'Lakeview Bakery · Geneva',
 shopSub: 'Google Business Profile connected',
 scoreLabel: 'Completeness',
 scoreSub: 'Local SEO optimized',
 hoursHeading: 'Holiday & special hours',
 holiday1Label: 'Whit Monday (Holiday)',
 holiday1Open: 'Open · 07:00–13:00',
 holiday1Closed: 'Closed',
 holiday2Label: 'August 1 (National Day)',
 holiday2Closed: 'Closed · Synced',
 descLabel: 'Local AI description',
 descChars: '680 / 750 chars',
 descSample:
 'Artisan bakery in the heart of Geneva: homemade butter brioche, natural sourdough loaves, and seasonal pastries…',
 syncBtn: 'Publish to Google Maps',
 syncedBtn: 'Synced to Google Maps',
 mapsBadge: 'Google Maps live',
 },
 pillarsKicker: '3 concrete levers to win local search',
 pillarsH2: 'Everything Google Maps rewards in an active local shop, handled effortlessly',
 pillars: [
 {
 badge: 'Essential · 24 CHF',
 title: 'Regular hours & special closures effortlessly',
 body: 'Swiss public holidays (Ascension, Whit Monday, August 1), vacations, or unexpected closures: update hours effortlessly so no customer ever arrives to a locked door.',
 },
 {
 badge: 'Essential + Premium Audit',
 title: 'AI-optimized description & key profile details',
 body: 'Tailored copy up to 750 characters featuring your specialties, neighborhood, and city, paired with a completeness score to steadily lift local Google rankings.',
 },
 {
 badge: 'Social Sync',
 title: 'Updates & photos published alongside your social media',
 body: 'Share a new arrival, seasonal offer, or shop photo on your Google profile at the same time as Instagram and Facebook, with zero double entry.',
 },
 ],
 whyKicker: 'Why your Google Business Profile wins local customers in Switzerland',
 whyTitle: 'A complete, active profile generates up to 2× more calls and directions',
 whyBody:
 'Before visiting an independent shop or artisan, 4 out of 5 customers check hours, reviews, and fresh photos on Google Maps. Komero keeps your listing spotless from desktop or mobile.',
 whyBullets: [
 'Clean Desktop & Mobile PWA workspace without navigating complex Google menus',
 'Timely alerts ahead of Swiss cantonal and federal public holidays',
 'Free Contacts & Google Reviews Starter Pack + Swiss FADP & GDPR compliance',
 ],
 offerKicker: 'Included from Essential · No commitment',
 offerTitle: 'Google Business Profile management included from 24 CHF / month',
 offerBody:
 '30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days — fully compliant with Swiss FADP & GDPR.',
 offerEssentielLine:
 'Essential (24 CHF / month): special hours, holidays, 750-char AI description, AI Google Reviews, Express Social Media & free Starter Pack.',
 offerPremiumLine:
 'Premium (59 CHF / month): everything in Essential + completeness audit, Google Posts synced with social media, missed-call SMS, Flash SMS & Market Watch.',
 offerFoot: 'Cancel anytime · Swiss FADP & GDPR compliant',
 },
 industries: INDUSTRY_TRANSLATIONS.en,
 },
};
