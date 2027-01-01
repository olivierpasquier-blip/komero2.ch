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
 featuresDropdownAria: 'Les 6 fonctionnalités Komero et le QR code à poser au comptoir, offert',
 industries: 'Votre métier',
 industriesDropdownAria: 'Les 5 pages métiers Komero Suisse',
 bonusTitle: 'QR code à poser au comptoir, offert',
 bonusSubtitle: 'Pour récolter des avis Google et, si vos clients le souhaitent, leur inscription à vos SMS',
 pricing: 'Tarifs',
 contact: 'Contact',
 demoLink: 'Démo 15 min',
 primaryCta: 'Mon Radar gratuit',
 openMenu: 'Ouvrir le menu',
 closeMenu: 'Fermer le menu',
 mobileMenuAria: 'Menu mobile',
 mobileFeaturesHeading: 'Les 6 fonctionnalités & bonus',
 mobileIndustriesHeading: 'Votre métier en Suisse',
 mobileBonusLink: 'QR code à poser au comptoir, offert',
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
 luckyWheelLink: 'QR code à poser au comptoir, offert',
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
 h1: 'Avis Google, posts, appels manqués : ne laissez plus vos clients partir en face.',
 baseline: 'On prépare vos réponses aux avis Google, vos posts du quartier et vos SMS d’appels manqués. Vous validez en 30 secondes, vous retournez à vos clients.',
 heroHighlights: ['30 jours offerts (sans carte)', 'Arrêt automatique', 'Conforme nLPD & RGPD'],
 primaryCta: 'Recevoir mon Radar Quartier gratuit',
 secondaryCta: 'Recevoir mon Radar Quartier gratuit',
 trialCta: 'Essayer 30 jours gratuitement',
 heroTrialLink: 'ou essayer 30 jours gratuitement',
 heroOfferLine:
 "SMS d'appel manqué inclus dans Premium, 59 CHF/mois, sans engagement.",
 heroFounderLine: 'Pensé pour le comptoir, pas pour le bureau. Vous validez entre deux clients.',
 radarFormCallbackNote:
 'Votre Radar Quartier arrive par e-mail sous 24 h. Gratuit et sans engagement.',
 sectorsLine:
 'Boulangers · Coiffeurs · Restaurateurs · Cavistes · Boutiques · Artisans de quartier en Suisse',
 reassuranceAria: 'Engagements Komero Suisse',
 reassuranceItems: [
 '30 jours offerts aux 5 premiers commerces suisses',
 'Sans carte bancaire · Arrêt automatique',
 '24 ou 59 CHF/mois ensuite, sans engagement',
 'Conforme nLPD & RGPD',
 ],
 leversKicker: '6 leviers IA · Google Maps & fidélisation',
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
 title: 'Posts Instagram et Facebook',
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
 title: 'Offres par SMS',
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
 title: 'Veille du quartier et bilan mensuel',
 description:
 'Suivez votre visibilité locale sur Google et les moteurs IA, et recevez chaque 1er du mois votre Bilan mensuel clair et structuré.',
 proof: 'Visibilité locale & Bilan mensuel',
 path: '/veille-concurrence',
 },
 ],
 starterBadge: 'Offert à votre inscription',
 starterTitle: 'QR code à poser au comptoir, offert',
 starterSubtitle:
 'Un QR code à imprimer et à poser au comptoir, pour récolter des avis Google et, si vos clients le souhaitent, leur inscription à vos SMS.',
 starterBanner:
 'Inclus gratuitement dans Essentiel (24 CHF/mois) et Premium (59 CHF/mois) • 30 jours offerts sans carte bancaire',
 starterLinkWheel: 'Voir le QR code de comptoir',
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
 readyDemoCta: 'Démo de 15 min',
 featuresKicker: 'Les 6 leviers Komero · Sur ordinateur et sur téléphone',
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
 demoTagline: 'Bilan Google gratuit · Réalisé par L’équipe Komero',
 demoTitle: 'Votre bilan Google gratuit face à vos voisins',
 demoBody:
 'L’équipe Komero compare votre note Google, votre nombre d’avis et l’état de votre fiche face aux commerces voisins du même type, puis vous présente le résultat en 15 minutes sans engagement.',
 demoCta: 'Voir ma position face à mes voisins',
 },
 featureTemplate: {
 modulePrefix: 'Fonction',
 formulaPrefix: 'Formule',
 beforeAfterAria: 'Avant et avec Komero',
 problemKicker: 'En boutique',
 solutionKicker: 'Avec Komero',
 complementaryAria: 'Fonctionnalités complémentaires Komero',
 complementaryKicker: 'Sur votre téléphone et votre ordinateur',
 complementaryH2: 'À voir aussi',
 comparePlansLink: 'Comparer les formules en CHF',
 moduleLabel: 'Outil',
 discoverPrefix: 'Découvrir',
 wheelBonusBadge: 'Inclus gratuitement',
 wheelBonusTitle: 'QR code à poser au comptoir, offert',
 wheelBonusDesc:
 'Un QR code à imprimer et à poser au comptoir, pour récolter des avis Google et, si vos clients le souhaitent, leur inscription à vos SMS.',
 wheelBonusCta: 'Voir le QR code de comptoir',
 finalCtaKicker: 'La première étape',
 finalCtaH2: 'Commencez par voir où en est votre commerce sur Google',
 finalCtaBody: 'Vous recevez sous 24 h votre note, vos avis et votre place face à vos voisins. C’est gratuit, et utile même si vous ne prenez pas Komero.',
 finalCtaPricing: 'Recevoir mon Radar Quartier gratuit',
 finalCtaDemo: 'Demander une démo',
 },
 featurePages: {
 '/avis-google-ia': {
 moduleNumber: '01',
 tierLabel: 'Essentiel',
 tierNote: 'Réponses aux avis Google',
 headline: 'Réponses aux avis Google, en français, en allemand ou en anglais',
 subtitle: 'Avant de pousser votre porte, on lit vos avis, et vos réponses. Komero en prépare une pour chaque avis, dans la langue du client et avec ses mots. Vous relisez, vous validez.',
 problemTitle: 'Un avis sans réponse parle à votre place',
 problemPoints: [
 'Le soir, après la fermeture, répondre aux avis passe toujours après le reste.',
 'Un seul avis mécontent, sans réponse, et le prochain client hésite.',
 'Un touriste écrit en anglais, un client de Berne en allemand : il faut trouver les mots.',
 ],
 solutionTitle: 'Ce que Komero prépare dès qu’un avis arrive',
 solutionPoints: [
 'Une réponse qui reprend ce que le client a vraiment écrit, dans sa langue.',
 'Vous modifiez si vous voulez, puis vous validez. Rien n’est publié sans votre accord.',
 'Un avis 5 étoiles peut devenir un post Instagram et Facebook, si vous le souhaitez.',
 ],
 fieldKicker: 'Au comptoir',
 fieldTitle: 'Ceux qui vous aiment sont vos meilleurs vendeurs',
 fieldText: 'Un habitué qui recommande votre boutique vaut mieux qu’une publicité. Ses mots sont sur Google, et vos réponses montrent comment vous recevez les gens.',
 fieldBullets: [
 'Votre quartier et votre métier, cités naturellement',
 'Un QR code à poser au comptoir, offert',
 'Un SMS vous prévient quand un avis est critique',
 'Rien n’est publié sans votre accord',
 ],
 fieldImageAlt:
 'Artisan boulanger présentant la fiche Google Maps de sa boutique sur smartphone à une cliente souriante',
 editorialKicker: 'Ce que lit le prochain client',
 editorialTitle: 'Trois choses qu’une bonne réponse montre de vous',
 editorialCards: [
 {
 title: 'Vous avez lu',
 body: 'Une réponse qui parle de la tresse au beurre ou de la couleur réussie montre que quelqu’un a pris le temps.',
 },
 {
 title: 'Vous savez reconnaître une erreur',
 body: 'Un client mécontent à qui l’on répond calmement rassure souvent plus qu’une page sans reproche.',
 },
 {
 title: 'Vous êtes là',
 body: 'Des réponses récentes disent que la boutique est vivante, et que l’on y est attendu.',
 },
 ],
 },
 '/reseaux-sociaux': {
 moduleNumber: '02',
 tierLabel: 'Essentiel',
 tierNote: 'Instagram et Facebook',
 headline: 'Instagram et Facebook : d’une photo au comptoir au post prêt à valider',
 subtitle: 'Un arrivage, une fournée, une vitrine refaite : prenez la photo, Komero écrit la légende. Vous relisez, vous publiez, et le quartier sait ce qu’il y a de nouveau chez vous.',
 problemTitle: 'Pourquoi votre page reste en pause',
 problemPoints: [
 'Entre deux clients, la photo est prise, mais les mots ne viennent pas.',
 'Il faut tout recopier, d’abord sur Instagram, puis sur Facebook.',
 'La Fête des Mères ou la rentrée arrive, et rien n’est prêt.',
 ],
 solutionTitle: 'Ce que Komero fait d’une simple photo',
 solutionPoints: [
 'Une légende qui parle de votre produit, pas une phrase passe-partout.',
 'Une seule validation pour Instagram et Facebook.',
 'Jusqu’à 30 posts par mois, et un rappel avant les dates qui comptent.',
 ],
 fieldKicker: '',
 fieldTitle: '',
 fieldText: '',
 fieldBullets: [],
 fieldImageAlt: '',
 editorialKicker: 'Ce qui donne envie de venir',
 editorialTitle: 'Un bon post répond à une question : pourquoi passer aujourd’hui ?',
 editorialCards: [
 {
 title: 'Un produit précis',
 body: '« Douze tasses en grès, pas une de plus » fait venir. « Découvrez nos nouveautés », beaucoup moins.',
 },
 {
 title: 'Votre façon de parler',
 body: 'Gourmande, experte ou amusée : vous gardez votre ton, et vous changez ce que vous voulez avant de publier.',
 },
 {
 title: 'Un rythme tenable',
 body: 'Mieux vaut un post par semaine toute l’année que dix en décembre et plus rien ensuite.',
 },
 ],
 },
 '/repondeur-sms': {
 moduleNumber: '03',
 tierLabel: 'Premium',
 tierNote: 'SMS après un appel manqué',
 headline: 'Appels manqués : gardez la réservation, même les mains prises',
 subtitle: 'Vous servez, le téléphone sonne. Un SMS part aussitôt avec votre texte, et le client vous écrit ce qu’il voulait : un rendez-vous, une table, une commande. Vous lui répondez quand vous êtes libre.',
 problemTitle: 'Le téléphone sonne, vous êtes avec un client',
 problemPoints: [
 'Au bac, au fournil ou en salle, vous ne pouvez pas décrocher.',
 'Un client pressé ne laisse pas toujours de message. Il essaie souvent ailleurs.',
 'Le soir, il reste un numéro inconnu, et vous ne savez pas ce que la personne voulait.',
 ],
 solutionTitle: 'Comment la demande revient vers vous',
 solutionPoints: [
 '1. Un SMS part automatiquement, avec le texte que vous avez choisi. Il ne confirme rien, il invite à écrire.',
 '2. Le client répond : « une coupe jeudi », « une tarte pour huit ».',
 '3. Komero vous propose une réponse. C’est vous qui confirmez, en la validant.',
 ],
 fieldKicker: 'Ce que vous récupérez',
 fieldTitle: 'Une demande claire, au lieu d’un numéro inconnu',
 fieldText: 'Vous savez qui a appelé et pourquoi. Le rendez-vous, la table ou la commande est confirmé seulement quand vous répondez.',
 fieldBullets: [
 'Rendez-vous au salon ou à l’institut',
 'Réservations de table',
 'Commandes de pain, de gâteaux, de bouquets',
 'Questions sur vos horaires ou votre stock',
 ],
 fieldImageAlt:
 'Coiffeur indépendant vérifiant sur smartphone les SMS et réservations clients récupérés après un appel manqué',
 editorialKicker: 'Bon à savoir',
 editorialTitle: 'Ce qui part tout seul, et ce qui attend votre accord',
 editorialCards: [
 {
 title: 'Le premier SMS part seul',
 body: 'C’est le seul message automatique de Komero. Vous en choisissez le texte, et vous pouvez l’arrêter quand vous voulez.',
 },
 {
 title: 'La réponse vous attend',
 body: 'Une table ou une commande n’est jamais confirmée sans vous.',
 },
 {
 title: 'Le budget est connu',
 body: '150 SMS par mois sont inclus dans Premium, sans dépassement facturé.',
 },
 ],
 },
 '/campagnes-sms-flash': {
 moduleNumber: '04',
 tierLabel: 'Premium',
 tierNote: 'SMS à vos clients inscrits',
 headline: 'Un jour calme ? Prévenez vos habitués par SMS',
 subtitle: 'Un arrivage, des paniers du soir, deux rendez-vous annulés : vous dites ce que vous voulez annoncer, Komero écrit le SMS. Vous relisez, vous envoyez à vos clients inscrits.',
 problemTitle: 'Vos habitués viendraient, s’ils savaient',
 problemPoints: [
 'Les paniers du soir restent en rayon, les deux fauteuils du mardi restent vides.',
 'Un e-mail se lit le lendemain, quand il est trop tard.',
 'Appeler les clients un par un prend la matinée.',
 ],
 solutionTitle: 'Un message court, aux bonnes personnes',
 solutionPoints: [
 'Pas encore de liste de clients ? Posez le QR code au comptoir dès le premier jour : ceux qui le souhaitent s’inscrivent eux-mêmes.',
 'Un seul SMS, avec la mention STOP.',
 'Il part uniquement aux clients qui se sont inscrits, au comptoir par exemple.',
 'Vous relisez et vous validez chaque envoi.',
 ],
 fieldKicker: 'Simple à tenir',
 fieldTitle: 'Vous écrivez une ligne, Komero en fait un SMS',
 fieldText: '« Il me reste huit paniers » suffit. Komero met le message en forme, vous choisissez l’heure.',
 fieldBullets: [
 '150 SMS par mois inclus dans Premium, sans dépassement facturé',
 'Inscription volontaire de vos clients, comme le demande la nLPD',
 'Votre fichier de clients reste le vôtre',
 ],
 fieldImageAlt:
 'Caviste indépendant montrant un exemple de SMS sur smartphone devant son comptoir',
 editorialKicker: 'Trois bons moments',
 editorialTitle: 'Quand un SMS aide vraiment',
 editorialCards: [
 {
 title: 'Avant la fermeture',
 body: 'Il reste des viennoiseries, des fleurs fraîches ou des plats du jour : vos habitués passent, et vous jetez moins.',
 },
 {
 title: 'Un créneau se libère',
 body: 'Deux rendez-vous annulés au salon : vos clientes inscrites le savent tout de suite.',
 },
 {
 title: 'Une avant-première',
 body: 'Vos clients fidèles voient la nouvelle collection un jour avant tout le monde.',
 },
 ],
 },
 '/veille-concurrence': {
 moduleNumber: '05',
 tierLabel: 'Premium',
 tierNote: 'Votre quartier et votre mois',
 headline: 'Voyez où vous en êtes face à vos voisins',
 subtitle: 'Commencez par votre Radar Quartier gratuit : votre note, vos avis et votre fiche face à 3 commerces proches. Ensuite, avec Premium : le 1er de chaque mois, un bilan d’une page qui vous situe face à 3 voisins.',
 problemTitle: 'Le nez dans la boutique, on ne voit pas la rue',
 problemPoints: [
 'Vous n’avez pas le temps de regarder ce que font les commerces voisins.',
 'Le marché, le pont ou la fête du village arrive, et vous l’apprenez la veille.',
 'Les tableaux de statistiques ne disent pas quoi faire lundi matin.',
 ],
 solutionTitle: 'Votre place dans le quartier, en une page',
 solutionPoints: [
 'Le 1er du mois, par e-mail : votre note et votre nombre d’avis face à 3 commerces proches, et trois actions pour le mois.',
 'En panne d’inspiration ? Komero vous propose une idée de post selon la saison et votre commerce. Vous relisez, vous validez.',
 'Êtes-vous recommandé quand un client demande une bonne adresse à une IA ? Le bilan pose la question à l’IA de Google.',
 ],
 fieldKicker: 'Le 1er du mois',
 fieldTitle: 'Un bilan qui compte des faits',
 fieldText: 'Pas de courbe à interpréter. Vous voyez ce qui a été fait, et le point à améliorer ensuite.',
 fieldBullets: [
 'Appels manqués suivis par SMS',
 'Avis Google répondus',
 'Posts publiés',
 ],
 fieldImageAlt:
 'Rue commerçante animée illustrant l’analyse du marché local et des tendances de quartier Komero',
 editorialKicker: 'Dans la vraie vie',
 editorialTitle: 'Trois idées qui viennent de la rue',
 editorialCards: [
 {
 title: 'Le marché du samedi',
 body: 'La rue est pleine dès 8 h. Une photo de la vitrine le vendredi soir, et l’on pense à vous en passant.',
 },
 {
 title: 'Le pont de l’Ascension',
 body: 'Vos voisins ferment, vous ouvrez le vendredi. Encore faut-il le dire.',
 },
 {
 title: 'La pluie annoncée mardi',
 body: 'C’est le jour pour proposer les deux créneaux libres à vos habitués.',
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
 h1: 'QR code à poser au comptoir, offert : récoltez des avis Google et vos contacts SMS',
 subtitle:
 'Un QR code à imprimer et à poser au comptoir, pour récolter des avis Google et, si vos clients le souhaitent, leur inscription à vos SMS (conforme nLPD / revDSG / FADP).',
 primaryCta: 'Essayer 30 jours gratuitement',
 secondaryCta: 'Demander une démo de 15 min',
 imageAlt:
 'QR code Komero à imprimer et à poser au comptoir et smartphone affichant l’invitation d’avis Google pour tous les clients et l’inscription SMS facultative séparée conforme nLPD',
 howKicker: 'Comment fonctionne votre QR code de comptoir',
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
 complementaryAria: 'Outils complémentaires reliés à votre QR code de comptoir',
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
 title: 'Offres par SMS',
 body: 'Relancez par SMS les clients volontaires enregistrés au comptoir pour remplir un jour calme ou écouler vos invendus.',
 cta: 'Découvrir Offres par SMS',
 to: '/campagnes-sms-flash',
 },
 {
 meta: 'Module 04 · Formule Essentiel',
 title: 'Posts Instagram et Facebook',
 body: 'Partagez en 15 secondes vos nouveautés en vitrine sur Instagram et Facebook depuis votre smartphone.',
 cta: 'Découvrir Posts Instagram et Facebook',
 to: '/reseaux-sociaux',
 },
 ],
 finalKicker: 'QR code à poser au comptoir, offert · 30 jours offerts sans carte bancaire',
 finalH2: 'Activez votre QR code de comptoir sous 24h',
 finalBody:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours, ou demandez une démo de 15 minutes.',
 finalPricingCta: 'Essayer 30 jours gratuitement',
 finalDemoCta: 'Demander une démo',
 },
 pricing: {
 kicker: 'Tarifs Suisse en CHF · Paiement sécurisé Stripe',
 h1: 'Deux formules, un prix connu d’avance',
 subtitle: 'Essentiel si l’on vous trouve surtout sur Google. Premium si votre téléphone sonne pendant que vous servez. Prix en francs, sans engagement.',
 launchBanner:
 'Offre de lancement : 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours.',
 cgvPrefix: 'J’accepte les ',
 cgvLinkText: 'CGV',
 cgvSuffix: ' pour souscrire directement à la formule mensuelle choisie.',
 cgvWarning: 'Cochez la case ci-dessus pour accéder au paiement sécurisé.',
 cgvAccepted: 'CGV acceptées : vous pouvez accéder au paiement sécurisé.',
 trialBadge: '30 jours offerts',
 trialCardCta: 'Essayer 30 jours gratuitement',
 trialCardNote: 'Sans carte bancaire. Pendant 30 jours, vous testez toutes les fonctions Premium.',
 directCheckoutTitle: 'Déjà décidé ? Souscrire directement',
 directCheckoutSubtitle:
 'Démarrez votre abonnement mensuel en CHF avec 14 jours d’essai gratuit. Carte bancaire demandée, premier prélèvement à la fin des 14 jours, sauf résiliation avant. Cochez les CGV ci-dessous :',
 stripeRedirectNote: 'Redirection sécurisée vers Stripe en CHF (nouvel onglet)',
 stripeLockedNote: 'Cochez la case ci-dessus pour accéder au paiement sécurisé',
 reassuranceStripe: 'Au mois, vous arrêtez quand vous voulez. Paiement en CHF via Stripe.',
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
 'Échangez 15 minutes avec L’équipe Komero pour choisir l’offre adaptée à votre commerce en Suisse.',
 helpCta: 'Demander un conseil',
 },
 contact: {
 kicker: 'Échange humain · Réponse sous 24h · Sans engagement',
 h1: 'Une question ? Envie d’une démo de 15 minutes ?',
 subtitle:
 'Nous prenons 15 minutes pour regarder votre fiche Google et votre visibilité locale, simplement et sans engagement.',
 directHeading: 'Contact direct Suisse',
 phoneLabel: 'Appel ou SMS direct',
 emailLabel: 'Email',
 locationText:
 'Démonstration en visio partout en Suisse (Genève, Lausanne, Fribourg, Neuchâtel, Zürich, Bâle…) et sur place en Suisse romande.',
 hoursText: 'Créneaux calés sur vos heures creuses, du lundi au samedi.',
 fieldImageAlt:
 'Accompagnement personnalisé Komero au comptoir d’un commerce de proximité en Suisse',
 fieldCaption: 'Bilan Google gratuit préparé avant notre appel.',
 formTitle: 'Demandez votre démo de 15 min (3 champs suffisent)',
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
 step2Title: 'Un dernier détail pour préparer votre bilan Google gratuit ? (optionnel)',
 step2Subtitle:
 'Votre rappel est déjà confirmé. Ajoutez si vous le souhaitez votre secteur, email ou besoin prioritaire pour que votre démo de 15 min soit prête sur mesure.',
 step2SubmitIdle: 'Enregistrer ces précisions',
 step2SubmitLoading: 'Mise à jour...',
 step2SavedMessage:
 'Merci ! Vos précisions ont bien été ajoutées à votre demande de démo.',
 step2SkipBtn: 'C’est bon pour moi, merci',
 step1DoneTitle: 'Demande de rappel enregistrée !',
 step1DoneBody:
 'Olivier vous rappelle très vite sur votre mobile pour votre démo personnalisée de 15 min.',
 newRequestBtn: 'Envoyer une autre demande',
 consentPrefix:
 'J’accepte que Komero utilise ces informations pour me recontacter dans le cadre de ma demande, conformément à la nLPD (Suisse), au RGPD et à la ',
 consentPrivacyLink: 'Politique de confidentialité',
 consentSuffix: '.',
 submitIdle: 'Être rappelé pour ma démo de 15 min',
 submitLoading: 'Envoi en cours...',
 bottomReassurance:
 '100 % gratuit et sans engagement · Conforme nLPD & RGPD · Données jamais revendues',
 },
 paymentModal: {
 closeAria: 'Fermer la fenêtre de confirmation',
 kicker: 'Souscription confirmée · Paiement sécurisé Stripe (CHF)',
 title: 'Bienvenue chez Komero ! Votre espace est activé',
 introPrefix: 'Félicitations ! Votre abonnement Komero, votre',
 introBonus: 'QR code de comptoir offert',
 introAnd: ' et vos',
 introTrial: '30 jours offerts sans carte bancaire',
 introSuffix: ' sont activés. Nous vous contactons sous 2h pour finaliser la mise en route en 10 minutes.',
 bullet1Strong: 'Prise de contact sous 2h',
 bullet1Text:
 'Olivier vous appelle pour paramétrer votre espace sur ordinateur et sur téléphone en 10 minutes.',
 bullet2Strong: 'QR code à poser au comptoir, offert',
 bullet2Text:
 'préparation immédiate de votre support prêt à imprimer pour récolter des avis Google et les inscriptions SMS volontaires.',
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
 subtitle: 'Quand un habitant cherche un commerce près de chez lui, il regarde vos horaires, vos photos et vos avis avant de se déplacer. Vous tenez tout cela à jour depuis votre téléphone.',
 primaryCta: 'Recevoir mon Radar Quartier gratuit',
 secondaryCta: 'Être rappelé',
 trustLine:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique · Puis 24 ou 59 CHF/mois',
 heroCard: {
 browserUrl: 'app.komero.ch/fiche-google',
 previewLabel: 'Exemple',
 shopName: 'Boulangerie du Lac · Lausanne',
 shopSub: 'Google Business Profile connecté',
 scoreLabel: 'Informations remplies',
 scoreSub: 'Ne dit rien de votre place',
 hoursHeading: 'Fermetures & horaires exceptionnels',
 holiday1Label: 'Lundi de Pentecôte (Férié)',
 holiday1Open: 'Ouvert · 07:00–13:00',
 holiday1Closed: 'Fermé',
 holiday2Label: '1er Août (Fête nationale)',
 holiday2Closed: 'Fermé · Synchronisé',
 descLabel: 'Présentation proposée',
 descChars: '680 / 750 car.',
 descSample:
 'Boulangerie artisanale au cœur de Lausanne : tresse au beurre maison, pains au levain naturel et pâtisseries de saison…',
 syncBtn: 'Publier sur Google Maps',
 syncedBtn: 'Synchronisé sur Google Maps',
 mapsBadge: 'Google Maps à jour',
 },
 pillarsKicker: 'Trois choses à tenir à jour',
 pillarsH2: 'Ce qu’un client vérifie avant de se déplacer',
 pillars: [
 {
 badge: 'Essentiel · 24 CHF',
 title: 'Vos horaires',
 body: 'Ascension, Pentecôte, 1er Août, congés : vous dites si vous ouvrez, et à quelle heure. Votre fiche est mise à jour.',
 },
 {
 badge: 'Essentiel + Audit Premium',
 title: 'Votre présentation',
 body: 'Komero écrit ce que l’on trouve chez vous, avec vos spécialités et votre quartier. Vous relisez, vous corrigez, vous mettez en ligne.',
 },
 {
 badge: 'Synchronisation réseaux',
 title: 'Vos nouveautés',
 body: 'Une photo validée part sur votre fiche Google, Instagram et Facebook en même temps.',
 },
 ],
 whyKicker: 'La première vitrine que l’on voit',
 whyTitle: 'Une fiche juste, et personne devant une porte close',
 whyBody: 'Google vous affiche ouvert, la grille est baissée. Le client a traversé la ville pour rien, et il l’écrit parfois dans un avis. Une fiche à jour évite cela.',
 whyBullets: [
 'Interface claire sur ordinateur et sur téléphone, sans jamais ouvrir les menus complexes de Google',
 'Rappels automatiques avant les jours fériés cantonaux et fédéraux en Suisse',
 'QR code à poser au comptoir, offert + anonymisation conforme nLPD & RGPD',
 ],
 offerKicker: 'Inclus dès la formule Essentiel · Sans engagement',
 offerTitle: 'Gestion de votre Fiche Google incluse dès 24 CHF / mois',
 offerBody:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours. Conforme à la nLPD suisse et au RGPD.',
 offerEssentielLine:
 'Essentiel (24 CHF / mois) : horaires exceptionnels, jours fériés, description IA 750 car., Avis Google IA, Réseaux Sociaux et QR code à poser au comptoir, offert.',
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
 featuresDropdownAria: 'Die 6 Komero-Funktionen und der gratis QR-Code für die Theke',
 industries: 'Ihre Branche',
 industriesDropdownAria: 'Die 5 Branchenseiten von Komero Schweiz',
 bonusTitle: 'QR-Code für die Theke, gratis',
 bonusSubtitle: 'Für Google-Bewertungen und — wenn Ihre Kunden es wünschen — ihre Anmeldung für Ihre SMS',
 pricing: 'Preise',
 contact: 'Kontakt',
 demoLink: '15-Min.-Demo',
 primaryCta: 'Mein Gratis-Check',
 openMenu: 'Menü öffnen',
 closeMenu: 'Menü schliessen',
 mobileMenuAria: 'Mobiles Menü',
 mobileFeaturesHeading: 'Die 6 Funktionen & Bonus',
 mobileIndustriesHeading: 'Ihre Branche in der Schweiz',
 mobileBonusLink: 'QR-Code für die Theke, gratis',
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
 luckyWheelLink: 'QR-Code für die Theke, gratis',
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
 h1: 'Google-Bewertungen, Beiträge, verpasste Anrufe: Verlieren Sie keine Kunden mehr an die Konkurrenz.',
 baseline: 'Wir bereiten Ihre Antworten auf Google-Bewertungen, Ihre Beiträge und Ihre SMS bei verpassten Anrufen vor. Sie geben in 30 Sekunden frei und sind wieder bei Ihrer Kundschaft.',
 heroHighlights: ['30 Tage gratis (ohne Karte)', 'Automatischer Stopp', 'revDSG- & DSGVO-konform'],
 primaryCta: 'Kostenlosen Google-Check erhalten',
 secondaryCta: 'Kostenlosen Google-Check erhalten',
 trialCta: '30 Tage kostenlos testen',
 heroTrialLink: 'oder 30 Tage kostenlos testen',
 heroOfferLine:
 'SMS bei verpasstem Anruf in Premium enthalten, 59 CHF/Monat, ohne Vertragsbindung.',
 heroFounderLine: 'Für die Ladentheke gemacht, nicht fürs Büro. Sie geben zwischen zwei Kunden frei.',
 radarFormCallbackNote:
 'Sie erhalten Ihren Google-Check innert 24 Stunden per E-Mail. Kostenlos und unverbindlich.',
 sectorsLine:
 'Bäckereien · Coiffeursalons · Restaurants · Weinhandlungen · Boutiquen · Quartierläden in der Schweiz',
 reassuranceAria: 'Komero Schweiz Versprechen',
 reassuranceItems: [
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte',
 'Ohne Kreditkarte · Automatischer Stopp',
 'Danach 24 oder 59 CHF/Mt., ohne Vertragsbindung',
 'revDSG- & DSGVO-konform',
 ],
 leversKicker: '6 KI-Hebel · Google Maps & Stammkunden',
 leversH2: 'Alles, was Komero für Ihr Geschäft in 2 Minuten pro Tag erledigt',
 leversSubtitle:
 'Jeder Baustein stärkt Ihr Google-Profil, und holt Nachbarn aus Ihrem Quartier zurück — ganz ohne Fachjargon.',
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
 title: 'Instagram- und Facebook-Beiträge',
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
 title: 'SMS-Angebote',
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
 starterTitle: 'QR-Code für die Theke, gratis',
 starterSubtitle:
 'Ein QR-Code zum Ausdrucken und Aufstellen an der Theke, um Google-Bewertungen zu sammeln und — wenn Ihre Kunden es wünschen — ihre Anmeldung für Ihre SMS.',
 starterBanner:
 'Gratis enthalten in Basis (24 CHF/Monat) & Premium (59 CHF/Monat) • 30 Tage gratis ohne Kreditkarte',
 starterLinkWheel: 'Theken-QR-Code ansehen',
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
 routine: 'Instagram- und Facebook-Beiträge für Instagram, Facebook und Ihr Google-Profil',
 resultTag: 'Text und lokale Hashtags bereit zur Freigabe',
 },
 ],
 readyPrompt:
 'Bereit, Komero in Ihrem Geschäft einzusetzen? Sofort einsatzbereit, ohne Vertragsbindung.',
 readyTrialCta: '30 Tage kostenlos testen',
 readyDemoCta: '15-Min.-Demo buchen',
 featuresKicker: 'Die 6 Komero-Hebel · Auf Computer und Smartphone',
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
 demoTagline: 'Kostenloser Google-Check · Durch Das Komero-Team',
 demoTitle: 'Ihr kostenloser Google-Check im Vergleich zu Nachbarn',
 demoBody:
 'Das Komero-Team vergleicht Ihre Google-Bewertung, die Anzahl Ihrer Rezensionen und den Zustand Ihres Google-Profils mit benachbarten Geschäften derselben Branche und zeigt Ihnen das Ergebnis in 15 Minuten — unverbindlich.',
 demoCta: 'Meine Position gegenüber Nachbarn sehen',
 },
 featureTemplate: {
 modulePrefix: 'Funktion',
 formulaPrefix: 'Paket',
 beforeAfterAria: 'Vorher und mit Komero',
 problemKicker: 'Im Laden',
 solutionKicker: 'Mit Komero',
 complementaryAria: 'Weitere Komero-Funktionen',
 complementaryKicker: 'Auf Ihrem Handy und Ihrem Computer',
 complementaryH2: 'Auch interessant',
 comparePlansLink: 'Pakete in CHF vergleichen',
 moduleLabel: 'Werkzeug',
 discoverPrefix: 'Entdecken:',
 wheelBonusBadge: 'Gratis inklusive',
 wheelBonusTitle: 'QR-Code für die Theke, gratis',
 wheelBonusDesc:
 'Ein QR-Code zum Ausdrucken und Aufstellen an der Theke, um Google-Bewertungen zu sammeln und — wenn Ihre Kunden es wünschen — ihre Anmeldung für Ihre SMS.',
 wheelBonusCta: 'Theken-QR-Code ansehen',
 finalCtaKicker: 'Der erste Schritt',
 finalCtaH2: 'Sehen Sie zuerst, wo Ihr Geschäft auf Google steht',
 finalCtaBody: 'Innert 24 Stunden erhalten Sie Ihre Note, Ihre Bewertungen und Ihren Platz im Vergleich zu den Nachbarn. Kostenlos, und nützlich auch ohne Komero.',
 finalCtaPricing: 'Kostenlosen Google-Check erhalten',
 finalCtaDemo: 'Demo anfragen',
 },
 featurePages: {
 '/avis-google-ia': {
 moduleNumber: '01',
 tierLabel: 'Basis',
 tierNote: 'Antworten auf Google-Bewertungen',
 headline: 'Antworten auf Google-Bewertungen, auf Deutsch, Französisch oder Englisch',
 subtitle: 'Bevor jemand Ihr Geschäft betritt, liest er Ihre Bewertungen, und Ihre Antworten. Komero bereitet für jede Bewertung eine vor, in der Sprache des Kunden und mit seinen Worten. Sie lesen sie und geben sie frei.',
 problemTitle: 'Eine Bewertung ohne Antwort spricht für Sie',
 problemPoints: [
 'Abends nach Ladenschluss kommen die Bewertungen immer zuletzt.',
 'Eine einzige verärgerte Bewertung ohne Antwort, und die nächste Kundin zögert.',
 'Ein Tourist schreibt Englisch, eine Kundin aus Lausanne Französisch: Da muss man die Worte erst finden.',
 ],
 solutionTitle: 'Was Komero bei jeder neuen Bewertung vorbereitet',
 solutionPoints: [
 'Eine Antwort, die aufgreift, was wirklich geschrieben wurde, in derselben Sprache.',
 'Sie passen sie an, wenn Sie möchten, und geben sie frei. Nichts erscheint ohne Ihr Ja.',
 'Aus einer 5-Sterne-Bewertung wird auf Wunsch ein Beitrag für Instagram und Facebook.',
 ],
 fieldKicker: 'An der Theke',
 fieldTitle: 'Wer Sie mag, ist Ihr bester Verkäufer',
 fieldText: 'Ein Stammkunde, der Sie empfiehlt, zählt mehr als jede Werbung. Seine Worte stehen auf Google, und Ihre Antworten zeigen, wie Sie Menschen empfangen.',
 fieldBullets: [
 'Ihr Quartier und Ihr Beruf, natürlich erwähnt',
 'Ein QR-Code für die Theke, gratis',
 'Eine SMS, sobald eine Bewertung kritisch ist',
 'Nichts erscheint ohne Ihre Freigabe',
 ],
 fieldImageAlt:
 'Bäcker zeigt einer lächelnden Kundin an der Theke das Google-Maps-Profil seines Geschäfts auf dem Smartphone',
 editorialKicker: 'Was die nächste Kundin liest',
 editorialTitle: 'Drei Dinge, die eine gute Antwort über Sie sagt',
 editorialCards: [
 {
 title: 'Sie haben es gelesen',
 body: 'Wer den Butterzopf oder die gelungene Farbe erwähnt, zeigt, dass sich jemand Zeit genommen hat.',
 },
 {
 title: 'Sie stehen zu einem Fehler',
 body: 'Eine ruhige Antwort auf eine Kritik beruhigt oft mehr als eine Seite ganz ohne Kritik.',
 },
 {
 title: 'Sie sind da',
 body: 'Aktuelle Antworten zeigen, dass der Laden lebt und man willkommen ist.',
 },
 ],
 },
 '/reseaux-sociaux': {
 moduleNumber: '02',
 tierLabel: 'Basis',
 tierNote: 'Instagram und Facebook',
 headline: 'Instagram und Facebook: vom Foto an der Theke zum fertigen Beitrag',
 subtitle: 'Eine Lieferung, ein Blech frisch aus dem Ofen, ein neues Schaufenster: Sie machen das Foto, Komero schreibt den Text. Sie lesen ihn und veröffentlichen, und das Quartier weiss, was es bei Ihnen Neues gibt.',
 problemTitle: 'Warum Ihre Seite stillsteht',
 problemPoints: [
 'Zwischen zwei Kunden ist das Foto gemacht, aber die Worte fehlen.',
 'Alles muss zweimal eingegeben werden, zuerst bei Instagram, dann bei Facebook.',
 'Der Muttertag oder der Schulanfang kommt, und nichts ist bereit.',
 ],
 solutionTitle: 'Was Komero aus einem einfachen Foto macht',
 solutionPoints: [
 'Ein Text über Ihr Produkt, kein Satz von der Stange.',
 'Eine einzige Freigabe für Instagram und Facebook.',
 'Bis zu 30 Beiträge pro Monat und eine Erinnerung vor den wichtigen Daten.',
 ],
 fieldKicker: '',
 fieldTitle: '',
 fieldText: '',
 fieldBullets: [],
 fieldImageAlt: '',
 editorialKicker: 'Was Lust auf einen Besuch macht',
 editorialTitle: 'Ein guter Beitrag beantwortet eine Frage: Warum gerade heute vorbeikommen?',
 editorialCards: [
 {
 title: 'Ein konkretes Produkt',
 body: '«Zwölf Steinguttassen, keine mehr» bringt Leute in den Laden. «Entdecken Sie unsere Neuheiten» viel weniger.',
 },
 {
 title: 'Ihre Art zu sprechen',
 body: 'Genussvoll, fachkundig oder mit Humor: Sie behalten Ihren Ton und ändern vor der Veröffentlichung, was Sie möchten.',
 },
 {
 title: 'Ein Rhythmus, der hält',
 body: 'Lieber das ganze Jahr ein Beitrag pro Woche als zehn im Dezember und danach keiner.',
 },
 ],
 },
 '/repondeur-sms': {
 moduleNumber: '03',
 tierLabel: 'Premium',
 tierNote: 'SMS nach einem verpassten Anruf',
 headline: 'Verpasste Anrufe: die Reservation bleibt, auch wenn Sie keine Hand frei haben',
 subtitle: 'Sie bedienen, das Telefon klingelt. Sofort geht eine SMS mit Ihrem Text raus, und der Kunde schreibt, was er wollte: einen Termin, einen Tisch, eine Bestellung. Sie antworten, sobald Sie Zeit haben.',
 problemTitle: 'Das Telefon klingelt, Sie sind bei einem Kunden',
 problemPoints: [
 'Am Waschbecken, in der Backstube oder im Service können Sie nicht abnehmen.',
 'Wer es eilig hat, hinterlässt nicht immer eine Nachricht. Oft versucht er es woanders.',
 'Am Abend bleibt eine unbekannte Nummer, und Sie wissen nicht, worum es ging.',
 ],
 solutionTitle: 'So kommt die Anfrage zu Ihnen zurück',
 solutionPoints: [
 '1. Eine SMS geht automatisch raus, mit dem Text, den Sie gewählt haben. Sie bestätigt nichts, sie lädt zum Schreiben ein.',
 '2. Der Kunde antwortet: «Haarschnitt am Donnerstag», «eine Wähe für acht».',
 '3. Komero schlägt eine Antwort vor. Bestätigt wird erst, wenn Sie sie freigeben.',
 ],
 fieldKicker: 'Was Sie gewinnen',
 fieldTitle: 'Eine klare Anfrage statt einer unbekannten Nummer',
 fieldText: 'Sie wissen, wer angerufen hat und warum. Termin, Tisch oder Bestellung gelten erst, wenn Sie antworten.',
 fieldBullets: [
 'Termine im Salon oder im Kosmetikstudio',
 'Tischreservationen',
 'Bestellungen für Brot, Torten oder Blumen',
 'Fragen zu Öffnungszeiten oder Vorrat',
 ],
 fieldImageAlt:
 'Selbstständiger Coiffeur prüft auf dem Smartphone per SMS gerettete Terminanfragen nach einem verpassten Anruf',
 editorialKicker: 'Gut zu wissen',
 editorialTitle: 'Was von selbst rausgeht, und was auf Ihr Ja wartet',
 editorialCards: [
 {
 title: 'Die erste SMS geht automatisch',
 body: 'Es ist die einzige automatische Nachricht von Komero. Den Text wählen Sie, und Sie können sie jederzeit stoppen.',
 },
 {
 title: 'Die Antwort wartet auf Sie',
 body: 'Ein Tisch oder eine Bestellung wird nie ohne Sie bestätigt.',
 },
 {
 title: 'Das Budget ist bekannt',
 body: 'In Premium sind 150 SMS pro Monat enthalten, ohne Zusatzkosten.',
 },
 ],
 },
 '/campagnes-sms-flash': {
 moduleNumber: '04',
 tierLabel: 'Premium',
 tierNote: 'SMS an angemeldete Kunden',
 headline: 'Ein ruhiger Tag? Informieren Sie Ihre Stammkunden per SMS',
 subtitle: 'Eine Lieferung, Körbe am Abend, zwei abgesagte Termine: Sie sagen, was Sie ankündigen möchten, Komero schreibt die SMS. Sie lesen sie und senden sie an Ihre angemeldeten Kunden.',
 problemTitle: 'Ihre Stammkunden kämen, wenn sie es wüssten',
 problemPoints: [
 'Die Körbe am Abend bleiben stehen, die zwei Stühle am Dienstag bleiben leer.',
 'Ein E-Mail wird am nächsten Tag gelesen, wenn es zu spät ist.',
 'Alle einzeln anzurufen kostet den ganzen Morgen.',
 ],
 solutionTitle: 'Eine kurze Nachricht an die richtigen Leute',
 solutionPoints: [
 'Noch keine Kundenliste? Stellen Sie den QR-Code ab dem ersten Tag auf die Theke: Wer möchte, meldet sich selbst an.',
 'Eine einzige SMS, mit STOP-Hinweis.',
 'Sie geht nur an Kunden, die sich angemeldet haben, zum Beispiel an der Theke.',
 'Sie lesen und geben jeden Versand frei.',
 ],
 fieldKicker: 'Einfach gemacht',
 fieldTitle: 'Sie schreiben eine Zeile, Komero macht eine SMS daraus',
 fieldText: '«Ich habe noch acht Körbe» genügt. Komero formuliert die Nachricht, Sie wählen die Uhrzeit.',
 fieldBullets: [
 '150 SMS pro Monat in Premium enthalten, ohne Zusatzkosten',
 'Freiwillige Anmeldung Ihrer Kunden, wie es das revDSG verlangt',
 'Ihre Kundenliste gehört Ihnen',
 ],
 fieldImageAlt:
 'Unabhängiger Weinhändler zeigt ein SMS-Beispiel auf dem Smartphone an seiner Theke',
 editorialKicker: 'Drei gute Momente',
 editorialTitle: 'Wann eine SMS wirklich hilft',
 editorialCards: [
 {
 title: 'Vor Ladenschluss',
 body: 'Es bleiben Gipfeli, frische Blumen oder Tagesmenüs: Ihre Stammkunden kommen vorbei, und Sie werfen weniger weg.',
 },
 {
 title: 'Ein Termin wird frei',
 body: 'Zwei Absagen im Salon: Ihre angemeldeten Kundinnen wissen es sofort.',
 },
 {
 title: 'Eine Vorpremiere',
 body: 'Treue Kunden sehen die neue Kollektion einen Tag vor allen anderen.',
 },
 ],
 },
 '/veille-concurrence': {
 moduleNumber: '05',
 tierLabel: 'Premium',
 tierNote: 'Ihr Quartier und Ihr Monat',
 headline: 'Sehen Sie, wo Sie im Vergleich zu Ihren Nachbarn stehen',
 subtitle: 'Starten Sie mit Ihrem kostenlosen Google-Check: Note, Bewertungen und Profil im Vergleich zu 3 Geschäften in der Nähe. Danach mit Premium: am 1. jedes Monats ein Bericht auf einer Seite, mit Ihrem Platz im Vergleich zu 3 Nachbarn.',
 problemTitle: 'Wer im Laden steht, sieht die Strasse nicht',
 problemPoints: [
 'Ihnen fehlt die Zeit, zu schauen, was die Geschäfte nebenan machen.',
 'Der Markt, das verlängerte Wochenende oder das Dorffest kommt, und Sie erfahren es am Vortag.',
 'Statistiken sagen nicht, was am Montagmorgen zu tun ist.',
 ],
 solutionTitle: 'Ihr Platz im Quartier, auf einer Seite',
 solutionPoints: [
 'Am 1. des Monats, per E-Mail: Ihre Note und die Anzahl Ihrer Bewertungen neben 3 Geschäften in der Nähe, und drei Schritte für den Monat.',
 'Keine Idee? Komero schlägt Ihnen einen Beitrag vor, passend zur Saison und zu Ihrem Geschäft. Sie lesen, Sie geben frei.',
 'Werden Sie empfohlen, wenn jemand eine KI nach einer guten Adresse fragt? Der Bericht stellt diese Frage der KI von Google.',
 ],
 fieldKicker: 'Am 1. des Monats',
 fieldTitle: 'Ein Bericht, der Fakten zählt',
 fieldText: 'Keine Kurven zum Deuten. Sie sehen, was gemacht wurde und was Sie als Nächstes verbessern können.',
 fieldBullets: [
 'Verpasste Anrufe mit SMS',
 'Beantwortete Google-Bewertungen',
 'Veröffentlichte Beiträge',
 ],
 fieldImageAlt:
 'Lebhafte Einkaufsstrasse im Quartier als Beispiel für die lokale Markt- und Trendanalyse von Komero',
 editorialKicker: 'Aus dem echten Leben',
 editorialTitle: 'Drei Ideen von der Strasse',
 editorialCards: [
 {
 title: 'Der Markt am Samstag',
 body: 'Ab 8 Uhr ist die Strasse voll. Am Freitagabend ein Foto vom Schaufenster, und man denkt beim Vorbeigehen an Sie.',
 },
 {
 title: 'Die Auffahrtsbrücke',
 body: 'Ihre Nachbarn schliessen, Sie öffnen am Freitag. Man muss es nur sagen.',
 },
 {
 title: 'Regen am Dienstag',
 body: 'Der richtige Tag, um Stammkunden die zwei freien Termine anzubieten.',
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
 h1: 'QR-Code für die Theke, gratis: Google-Bewertungen sammeln und freiwillige Kontakte aufbauen',
 subtitle:
 'Ein QR-Code zum Ausdrucken und Aufstellen an der Theke, um Google-Bewertungen zu sammeln und — wenn Ihre Kunden es wünschen — ihre Anmeldung für Ihre SMS (revDSG / nLPD / FADP-konform).',
 primaryCta: '30 Tage kostenlos testen',
 secondaryCta: '15-Min.-Demo anfragen',
 imageAlt:
 'Komero QR-Code zum Ausdrucken und Aufstellen an der Theke mit Smartphone-Ansicht für die Einladung zur Google-Bewertung für alle Kunden und eine separate, freiwillige revDSG-konforme SMS-Anmeldung',
 howKicker: 'So funktioniert Ihr Theken-QR-Code',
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
 complementaryAria: 'Ergänzende Werkzeuge zu Ihrem Theken-QR-Code',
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
 title: 'SMS-Angebote',
 body: 'Holen Sie freiwillig registrierte Kunden per SMS-Aktion an ruhigen Tagen oder bei Restbeständen sofort ins Geschäft zurück.',
 cta: 'Entdecken: SMS-Angebote',
 to: '/campagnes-sms-flash',
 },
 {
 meta: 'Modul 04 · Paket Basis',
 title: 'Instagram- und Facebook-Beiträge',
 body: 'Teilen Sie Neuheiten im Schaufenster innert 15 Sekunden auf Instagram und Facebook.',
 cta: 'Entdecken: Instagram- und Facebook-Beiträge',
 to: '/reseaux-sociaux',
 },
 ],
 finalKicker: 'QR-Code für die Theke, gratis · 30 Tage gratis ohne Kreditkarte',
 finalH2: 'Aktivieren Sie Ihren Theken-QR-Code innert 24 Stunden',
 finalBody:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen, oder buchen Sie eine 15-Min.-Demo.',
 finalPricingCta: '30 Tage kostenlos testen',
 finalDemoCta: 'Demo anfragen',
 },
 pricing: {
 kicker: 'Preise Schweiz in CHF · Sichere Zahlung via Stripe',
 h1: 'Zwei Pakete, ein Preis ohne Überraschung',
 subtitle: 'Basis, wenn man Sie vor allem auf Google findet. Premium, wenn Ihr Telefon klingelt, während Sie bedienen. Preise in Franken, ohne Vertragsbindung.',
 launchBanner:
 'Startangebot: 30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen.',
 cgvPrefix: 'Ich akzeptiere die',
 cgvLinkText: 'AGB',
 cgvSuffix: ' für den direkten Abschluss des gewählten Monatspakets.',
 cgvWarning: 'Bitte setzen Sie oben das Häkchen, um zur sicheren Zahlung fortzufahren.',
 cgvAccepted: 'AGB akzeptiert: Sie können jetzt zur sicheren Zahlung fortfahren.',
 trialBadge: '30 Tage gratis',
 trialCardCta: '30 Tage kostenlos testen',
 trialCardNote: 'Ohne Kreditkarte. 30 Tage lang testen Sie alle Premium-Funktionen.',
 directCheckoutTitle: 'Bereits entschieden? Direkt abonnieren',
 directCheckoutSubtitle:
 'Starten Sie Ihr Monatsabo in CHF mit 14 Tagen gratis Testphase. Kreditkarte erforderlich, erste Abbuchung nach Ablauf der 14 Tage, sofern Sie nicht vorher kündigen. Bitte bestätigen Sie zuerst die AGB:',
 stripeRedirectNote: 'Sichere Weiterleitung zu Stripe in CHF (neuer Tab)',
 stripeLockedNote: 'Haken Sie das Feld oben an, um fortzufahren',
 reassuranceStripe: 'Monatlich kündbar, wann Sie möchten. Zahlung in CHF über Stripe.',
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
 'Sprechen Sie 15 Minuten mit Das Komero-Team, um die ideale Lösung für Ihr Geschäft in der Schweiz zu wählen.',
 helpCta: 'Beratung anfragen',
 },
 contact: {
 kicker: 'Persönlicher Kontakt · Antwort innert 24 Std. · Unverbindlich',
 h1: 'Eine Frage? Lust auf eine 15-Minuten-Demo?',
 subtitle:
 'Wir schauen uns gemeinsam 15 Minuten lang Ihren Google-Eintrag und Ihre lokale Sichtbarkeit an — einfach und unverbindlich.',
 directHeading: 'Direktkontakt Schweiz',
 phoneLabel: 'Anruf oder direkte SMS',
 emailLabel: 'E-Mail',
 locationText:
 'Video-Demo in der ganzen Schweiz (Zürich, Basel, Bern, Genf, Lausanne, Luzern…) sowie vor Ort in der Westschweiz.',
 hoursText: 'Termine flexibel zu Ihren ruhigen Zeiten, Montag bis Samstag.',
 fieldImageAlt: 'Persönliche Komero-Beratung direkt an der Theke eines Schweizer Fachgeschäfts',
 fieldCaption: 'Kostenloser Google-Check vor unserem Gespräch vorbereitet.',
 formTitle: '15-Min.-Demo anfragen (3 Angaben genügen)',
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
 step2Title: 'Noch ein kurzes Detail für Ihren kostenlosen Google-Check? (optional)',
 step2Subtitle:
 'Ihr Rückruf ist bereits bestätigt. Ergänzen Sie bei Bedarf Branche, E-Mail oder Ihr Hauptziel, damit wir Ihre 15-Min.-Demo gezielt vorbereiten.',
 step2SubmitIdle: 'Angaben ergänzen',
 step2SubmitLoading: 'Wird gespeichert...',
 step2SavedMessage:
 'Herzlichen Dank! Ihre Zusatzangaben wurden Ihrer Demo-Anfrage hinzugefügt.',
 step2SkipBtn: 'Fertig, danke',
 step1DoneTitle: 'Rückruf-Anfrage bestätigt!',
 step1DoneBody:
 'Olivier meldet sich innert 24 Stunden telefonisch für Ihre persönliche 15-Min.-Demo.',
 newRequestBtn: 'Weitere Anfrage senden',
 consentPrefix:
 'Ich bin einverstanden, dass Komero diese Angaben zur Bearbeitung meiner Anfrage gemäss revDSG (Schweiz), DSGVO und der ',
 consentPrivacyLink: 'Datenschutzerklärung',
 consentSuffix: ' verwendet.',
 submitIdle: 'Rückruf für 15-Min.-Demo anfordern',
 submitLoading: 'Wird gesendet...',
 bottomReassurance:
 '100 % kostenlos & unverbindlich · revDSG- & DSGVO-konform · Keine Weitergabe an Dritte',
 },
 paymentModal: {
 closeAria: 'Bestätigungsfenster schliessen',
 kicker: 'Anmeldung bestätigt · Sichere Zahlung via Stripe (CHF)',
 title: 'Willkommen bei Komero! Ihr Zugang ist aktiv',
 introPrefix: 'Herzliche Gratulation! Ihr Komero-Abo, Ihr',
 introBonus: 'gratis Theken-QR-Code',
 introAnd: ' und Ihre',
 introTrial: '30 Tage gratis ohne Kreditkarte',
 introSuffix: ' sind aktiviert. Wir melden uns innert 2 Stunden zur kurzen Einrichtung in 10 Minuten.',
 bullet1Strong: 'Kontaktaufnahme innert 2 Stunden',
 bullet1Text:
 'Olivier ruft Sie an, um Ihren Zugang auf Computer und Smartphone in 10 Minuten startklar zu machen.',
 bullet2Strong: 'QR-Code für die Theke, gratis',
 bullet2Text:
 'sofortige Vorbereitung Ihrer Druckvorlage für Google-Bewertungen und freiwillige SMS-Anmeldungen.',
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
 subtitle: 'Wer in der Nähe ein Geschäft sucht, schaut zuerst auf Öffnungszeiten, Fotos und Bewertungen. Das alles halten Sie vom Handy aus aktuell.',
 primaryCta: 'Kostenlosen Google-Check erhalten',
 secondaryCta: 'Rückruf erhalten',
 trustLine:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp · Danach 24 oder 59 CHF/Monat',
 heroCard: {
 browserUrl: 'app.komero.ch/google-profil',
 previewLabel: 'Beispiel',
 shopName: 'Bäckerei Sonnenschein · Zürich',
 shopSub: 'Google-Unternehmensprofil verbunden',
 scoreLabel: 'Ausgefüllte Angaben',
 scoreSub: 'Sagt nichts über Ihren Platz',
 hoursHeading: 'Feiertage & Sonderöffnungszeiten',
 holiday1Label: 'Pfingstmontag (Feiertag)',
 holiday1Open: 'Geöffnet · 07:00–13:00',
 holiday1Closed: 'Geschlossen',
 holiday2Label: '1. August (Bundesfeier)',
 holiday2Closed: 'Geschlossen · Synchronisiert',
 descLabel: 'Vorgeschlagener Text',
 descChars: '680 / 750 Zeichen',
 descSample:
 'Handwerksbäckerei im Herzen von Zürich: hausgemachter Butterzopf, frisches Sauerteigbrot und saisonale Patisserie…',
 syncBtn: 'Auf Google Maps veröffentlichen',
 syncedBtn: 'Auf Google Maps synchronisiert',
 mapsBadge: 'Google Maps aktuell',
 },
 pillarsKicker: 'Drei Dinge, die aktuell sein müssen',
 pillarsH2: 'Was Kunden prüfen, bevor sie losgehen',
 pillars: [
 {
 badge: 'Basis · 24 CHF',
 title: 'Ihre Öffnungszeiten',
 body: 'Auffahrt, Pfingsten, 1. August, Ferien: Sie sagen, ob und wann Sie öffnen. Ihr Profil wird aktualisiert.',
 },
 {
 badge: 'Basis + Premium-Audit',
 title: 'Ihre Beschreibung',
 body: 'Komero schreibt, was man bei Ihnen findet, mit Ihren Spezialitäten und Ihrem Quartier. Sie lesen, korrigieren und veröffentlichen.',
 },
 {
 badge: 'Social-Media-Sync',
 title: 'Ihre Neuheiten',
 body: 'Ein freigegebenes Foto erscheint gleichzeitig im Google-Profil, auf Instagram und Facebook.',
 },
 ],
 whyKicker: 'Das erste Schaufenster, das man sieht',
 whyTitle: 'Ein korrektes Profil, und niemand vor verschlossener Tür',
 whyBody: 'Google zeigt «geöffnet», das Gitter ist unten. Der Kunde hat die Stadt vergebens durchquert und schreibt es manchmal in eine Bewertung. Ein aktuelles Profil verhindert das.',
 whyBullets: [
 'Übersichtliche Bedienung auf Computer und Smartphone ohne verschachtelte Google-Menüs',
 'Rechtzeitige Hinweise vor kantonalen und eidgenössischen Feiertagen in der Schweiz',
 'QR-Code für die Theke, gratis + revDSG- & DSGVO-konform',
 ],
 offerKicker: 'Ab Paket Basis inklusive · Ohne Vertragsbindung',
 offerTitle: 'Google-Profilpflege bereits ab 24 CHF / Monat enthalten',
 offerBody:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen — revDSG- & DSGVO-konform.',
 offerEssentielLine:
 'Basis (24 CHF / Monat): Sonderöffnungszeiten, Feiertage, KI-Beschreibung (750 Zeichen), Google-Bewertungen KI, Social Media und QR-Code für die Theke, gratis.',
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
 featuresDropdownAria: 'The 6 Komero features and the free counter QR code',
 industries: 'Your Industry',
 industriesDropdownAria: 'The 5 Komero Switzerland industry pages',
 bonusTitle: 'Free counter QR code',
 bonusSubtitle: 'Collect Google reviews and, if your customers wish, their signup to your SMS list',
 pricing: 'Pricing',
 contact: 'Contact',
 demoLink: '15-min demo',
 primaryCta: 'My free report',
 openMenu: 'Open menu',
 closeMenu: 'Close menu',
 mobileMenuAria: 'Mobile menu',
 mobileFeaturesHeading: 'The 6 features & free bonus',
 mobileIndustriesHeading: 'Your industry in Switzerland',
 mobileBonusLink: 'Free counter QR code',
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
 luckyWheelLink: 'Free counter QR code',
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
 h1: 'Google reviews, posts, missed calls: stop losing customers to the shop across the street.',
 baseline: 'We prepare your replies to Google reviews, your local posts and your missed-call SMS. You approve in 30 seconds and get back to your customers.',
 heroHighlights: ['30 days free (no card)', 'Automatic stop', 'FADP & GDPR compliant'],
 primaryCta: 'Get my free Google report',
 secondaryCta: 'Get my free Google report',
 trialCta: 'Try 30 days free',
 heroTrialLink: 'or try 30 days free',
 heroOfferLine:
 'Missed-call SMS included in Premium, 59 CHF/month, no commitment.',
 heroFounderLine: 'Built for the shop counter, not the office. You approve between two customers.',
 radarFormCallbackNote:
 'You receive your report by email within 24 hours. Free and with no obligation.',
 sectorsLine:
 'Bakeries · Hair Salons · Restaurants · Wine Shops · Boutiques · Local Artisans in Switzerland',
 reassuranceAria: 'Komero Switzerland commitments',
 reassuranceItems: [
 '30 days free for the first 5 Swiss shops',
 'No credit card · Automatic stop',
 'Then 24 or 59 CHF/mo, no commitment',
 'Swiss FADP & GDPR compliant',
 ],
 leversKicker: '6 AI levers · Google Maps & customer retention',
 leversH2: 'Everything Komero manages for your shop in 2 minutes a day',
 leversSubtitle:
 'Every tool boosts your Google Maps profile, and drives repeat neighborhood visits — zero technical jargon.',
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
 title: 'Instagram and Facebook posts',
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
 title: 'SMS offers',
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
 title: 'Neighborhood ideas and monthly report',
 description:
 'Track your local visibility on Google and AI services, and receive a clear monthly summary on the 1st of every month.',
 proof: 'Local visibility & monthly report',
 path: '/veille-concurrence',
 },
 ],
 starterBadge: 'Free when you sign up',
 starterTitle: 'Free counter QR code',
 starterSubtitle:
 'A printable QR code to place on your counter, to collect Google reviews and, if your customers wish, their signup to your SMS list.',
 starterBanner:
 'Included free in Essential (24 CHF/mo) and Premium (59 CHF/mo) • 30 days free, no credit card',
 starterLinkWheel: 'See the counter QR code',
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
 readyDemoCta: 'Book a 15-min demo',
 featuresKicker: 'The 6 Komero levers · On computer and phone',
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
 demoTagline: 'Free Google report · Prepared by The Komero team',
 demoTitle: 'Your free Google report compared to neighbors',
 demoBody:
 'The Komero team compares your Google rating, review count, and Google profile status against nearby shops of the same type, then walks you through it in 15 minutes with no obligation.',
 demoCta: 'See my position vs. neighbors',
 },
 featureTemplate: {
 modulePrefix: 'Feature',
 formulaPrefix: 'Plan',
 beforeAfterAria: 'Before and with Komero',
 problemKicker: 'In the shop',
 solutionKicker: 'With Komero',
 complementaryAria: 'Complementary Komero features',
 complementaryKicker: 'On your phone and your computer',
 complementaryH2: 'See also',
 comparePlansLink: 'Compare CHF plans',
 moduleLabel: 'Tool',
 discoverPrefix: 'Explore',
 wheelBonusBadge: 'Included free',
 wheelBonusTitle: 'Free counter QR code',
 wheelBonusDesc:
 'A printable QR code to place on your counter, to collect Google reviews and, if your customers wish, their signup to your SMS list.',
 wheelBonusCta: 'See the counter QR code',
 finalCtaKicker: 'The first step',
 finalCtaH2: 'Start by seeing where your shop stands on Google',
 finalCtaBody: 'Within 24 hours you receive your rating, your reviews and your place next to your neighbors. It is free, and useful even if you do not choose Komero.',
 finalCtaPricing: 'Get my free Google report',
 finalCtaDemo: 'Request a demo',
 },
 featurePages: {
 '/avis-google-ia': {
 moduleNumber: '01',
 tierLabel: 'Essential',
 tierNote: 'Google review replies',
 headline: 'Google review replies, in English, French or German',
 subtitle: 'Before stepping through your door, people read your reviews, and your replies. Komero drafts one for every review, in the customer’s language and with their words. You read it, you approve it.',
 problemTitle: 'A review without a reply speaks for you',
 problemPoints: [
 'In the evening, after closing, reviews always come last.',
 'One unhappy review with no reply, and the next customer hesitates.',
 'A tourist writes in English, a customer from Bern in German: you have to find the words.',
 ],
 solutionTitle: 'What Komero prepares when a review comes in',
 solutionPoints: [
 'A reply that picks up what the customer really wrote, in their language.',
 'You edit it if you like, then approve it. Nothing is published without your say.',
 'A 5-star review can become an Instagram and Facebook post, if you wish.',
 ],
 fieldKicker: 'At the counter',
 fieldTitle: 'The people who like you are your best salespeople',
 fieldText: 'A regular who recommends your shop is worth more than an advert. Their words are on Google, and your replies show how you welcome people.',
 fieldBullets: [
 'Your neighborhood and trade, mentioned naturally',
 'A QR code for your counter, free',
 'An SMS lets you know when a review is critical',
 'Nothing is published without your approval',
 ],
 fieldImageAlt:
 'Independent baker showing his Google Maps listing on a smartphone to a smiling customer at the counter',
 editorialKicker: 'What the next customer reads',
 editorialTitle: 'Three things a good reply says about you',
 editorialCards: [
 {
 title: 'You read it',
 body: 'A reply that mentions the butter plait or the lovely color shows that someone took the time.',
 },
 {
 title: 'You can own a mistake',
 body: 'A calm reply to an unhappy customer often reassures more than a page with no criticism at all.',
 },
 {
 title: 'You are there',
 body: 'Recent replies show that the shop is alive, and that people are welcome.',
 },
 ],
 },
 '/reseaux-sociaux': {
 moduleNumber: '02',
 tierLabel: 'Essential',
 tierNote: 'Instagram and Facebook',
 headline: 'Instagram and Facebook: from a counter photo to a post ready to approve',
 subtitle: 'A delivery, a batch out of the oven, a new window display: take the photo, Komero writes the caption. You read it, you publish, and the neighborhood knows what is new.',
 problemTitle: 'Why your page is on pause',
 problemPoints: [
 'Between two customers the photo is taken, but the words do not come.',
 'Everything has to be typed twice, first on Instagram, then on Facebook.',
 'Mother’s Day or back-to-school arrives, and nothing is ready.',
 ],
 solutionTitle: 'What Komero does with a simple photo',
 solutionPoints: [
 'A caption about your product, not a ready-made sentence.',
 'One approval for Instagram and Facebook.',
 'Up to 30 posts a month, and a reminder before the dates that matter.',
 ],
 fieldKicker: '',
 fieldTitle: '',
 fieldText: '',
 fieldBullets: [],
 fieldImageAlt: '',
 editorialKicker: 'What makes people want to come',
 editorialTitle: 'A good post answers one question: why stop by today?',
 editorialCards: [
 {
 title: 'A specific product',
 body: '“Twelve stoneware cups, not one more” brings people in. “Discover what’s new”, much less so.',
 },
 {
 title: 'Your way of speaking',
 body: 'Warm, expert or playful: you keep your tone, and change whatever you like before publishing.',
 },
 {
 title: 'A pace you can keep',
 body: 'One post a week all year beats ten in December and nothing after.',
 },
 ],
 },
 '/repondeur-sms': {
 moduleNumber: '03',
 tierLabel: 'Premium',
 tierNote: 'SMS after a missed call',
 headline: 'Missed calls: keep the booking, even with your hands full',
 subtitle: 'You are serving, the phone rings. An SMS goes out at once with your text, and the customer writes what they wanted: an appointment, a table, an order. You reply when you are free.',
 problemTitle: 'The phone rings, you are with a customer',
 problemPoints: [
 'At the basin, in the bakehouse or on the floor, you cannot pick up.',
 'A customer in a hurry does not always leave a message. They often try elsewhere.',
 'In the evening there is an unknown number, and you do not know what they wanted.',
 ],
 solutionTitle: 'How the request comes back to you',
 solutionPoints: [
 '1. An SMS goes out automatically, with the text you chose. It confirms nothing, it invites them to write.',
 '2. The customer replies: “a haircut on Thursday”, “a tart for eight”.',
 '3. Komero suggests a reply. You are the one who confirms, by approving it.',
 ],
 fieldKicker: 'What you get back',
 fieldTitle: 'A clear request instead of an unknown number',
 fieldText: 'You know who called and why. The appointment, table or order is confirmed only when you reply.',
 fieldBullets: [
 'Salon and beauty appointments',
 'Table bookings',
 'Orders for bread, cakes or flowers',
 'Questions about opening hours or stock',
 ],
 fieldImageAlt:
 'Independent hairdresser checking recovered SMS booking inquiries on a smartphone after a missed call',
 editorialKicker: 'Good to know',
 editorialTitle: 'What goes out by itself, and what waits for you',
 editorialCards: [
 {
 title: 'The first SMS goes out by itself',
 body: 'It is the only automatic message from Komero. You choose the text, and you can stop it whenever you like.',
 },
 {
 title: 'The reply waits for you',
 body: 'A table or an order is never confirmed without you.',
 },
 {
 title: 'The budget is known',
 body: '150 SMS a month are included in Premium, with no overage billed.',
 },
 ],
 },
 '/campagnes-sms-flash': {
 moduleNumber: '04',
 tierLabel: 'Premium',
 tierNote: 'SMS to subscribed customers',
 headline: 'A quiet day? Let your regulars know by SMS',
 subtitle: 'A delivery, end-of-day baskets, two cancelled appointments: you say what you want to announce, Komero writes the SMS. You read it and send it to your subscribed customers.',
 problemTitle: 'Your regulars would come, if they knew',
 problemPoints: [
 'The evening baskets stay on the shelf, Tuesday’s two chairs stay empty.',
 'An email gets read the next day, when it is too late.',
 'Calling customers one by one takes the whole morning.',
 ],
 solutionTitle: 'A short message to the right people',
 solutionPoints: [
 'No customer list yet? Put the QR code on the counter from day one: those who wish sign themselves up.',
 'A single SMS, with the STOP notice.',
 'It only goes to customers who signed up, at the counter for example.',
 'You read and approve every send.',
 ],
 fieldKicker: 'Easy to keep up',
 fieldTitle: 'You write one line, Komero turns it into an SMS',
 fieldText: '“I have eight baskets left” is enough. Komero shapes the message, you pick the time.',
 fieldBullets: [
 '150 SMS a month included in Premium, no overage billed',
 'Customers sign up voluntarily, as the FADP requires',
 'Your customer list stays yours',
 ],
 fieldImageAlt:
 'Independent wine merchant showing an example SMS on a smartphone at the counter',
 editorialKicker: 'Three good moments',
 editorialTitle: 'When an SMS really helps',
 editorialCards: [
 {
 title: 'Before closing',
 body: 'Pastries, fresh flowers or daily dishes are left: your regulars stop by, and you throw away less.',
 },
 {
 title: 'A slot opens up',
 body: 'Two cancellations at the salon: your subscribed clients know right away.',
 },
 {
 title: 'A preview',
 body: 'Loyal customers see the new collection a day before everyone else.',
 },
 ],
 },
 '/veille-concurrence': {
 moduleNumber: '05',
 tierLabel: 'Premium',
 tierNote: 'Your neighborhood and your month',
 headline: 'See where you stand compared to your neighbors',
 subtitle: 'Start with your free Google report: your rating, reviews and profile next to 3 nearby shops. Then, with Premium: on the 1st of each month, a one-page report that shows where you stand next to 3 neighbors.',
 problemTitle: 'From inside the shop, you cannot see the street',
 problemPoints: [
 'You have no time to look at what neighboring shops are doing.',
 'The market, the long weekend or the village fair comes, and you hear about it the day before.',
 'Dashboards do not tell you what to do on Monday morning.',
 ],
 solutionTitle: 'Your place in the neighborhood, on one page',
 solutionPoints: [
 'On the 1st of the month, by email: your rating and number of reviews next to 3 nearby shops, and three actions for the month.',
 'Out of ideas? Komero suggests a post that fits the season and your shop. You read it, you approve it.',
 'Are you recommended when someone asks an AI for a good address? The report puts the question to Google’s AI.',
 ],
 fieldKicker: 'On the 1st of the month',
 fieldTitle: 'A report that counts facts',
 fieldText: 'No curves to interpret. You see what was done, and what to improve next.',
 fieldBullets: [
 'Missed calls followed up by SMS',
 'Google reviews answered',
 'Posts published',
 ],
 fieldImageAlt:
 'Bustling neighborhood shopping street illustrating Komero local competitor and trend analysis',
 editorialKicker: 'In real life',
 editorialTitle: 'Three ideas from the street',
 editorialCards: [
 {
 title: 'The Saturday market',
 body: 'The street is full from 8 a.m. A photo of your window on Friday evening, and people think of you as they pass.',
 },
 {
 title: 'The Ascension long weekend',
 body: 'Your neighbors close, you open on Friday. People just need to know.',
 },
 {
 title: 'Rain forecast on Tuesday',
 body: 'The day to offer the two free slots to your regulars.',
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
 h1: 'Free counter QR code: collect Google reviews and grow your voluntary SMS list',
 subtitle:
 'A printable QR code to place on your counter, to collect Google reviews and, if your customers wish, their signup to your SMS list (Swiss FADP / nLPD / revDSG compliant).',
 primaryCta: 'Try 30 days free',
 secondaryCta: 'Request a 15-min demo',
 imageAlt:
 'Komero printable QR code to place on your counter and smartphone displaying a Google review invitation for all customers and a separate optional FADP-compliant SMS signup',
 howKicker: 'How your counter QR code works',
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
 complementaryAria: 'Complementary tools connected to your counter QR code',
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
 title: 'SMS offers',
 body: 'Bring customers who voluntarily joined your list back into your shop on slow days or to clear end-of-day stock.',
 cta: 'Explore SMS offers',
 to: '/campagnes-sms-flash',
 },
 {
 meta: 'Module 04 · Essential Plan',
 title: 'Instagram and Facebook posts',
 body: 'Share daily shop highlights to Instagram and Facebook in 15 seconds from your phone.',
 cta: 'Explore Instagram and Facebook posts',
 to: '/reseaux-sociaux',
 },
 ],
 finalKicker: 'Free counter QR code · 30 days free, no credit card',
 finalH2: 'Activate your counter QR code within 24 hours',
 finalBody:
 '30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days, or book a quick 15-minute demo.',
 finalPricingCta: 'Try 30 days free',
 finalDemoCta: 'Request a demo',
 },
 pricing: {
 kicker: 'Switzerland CHF Pricing · Secure Stripe Checkout',
 h1: 'Two plans, a price you know in advance',
 subtitle: 'Essential if people mostly find you on Google. Premium if your phone rings while you are serving. Prices in Swiss francs, no commitment.',
 launchBanner:
 'Launch offer: 30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days.',
 cgvPrefix: 'I accept the ',
 cgvLinkText: 'Terms of Sale',
 cgvSuffix: ' to subscribe directly to the chosen monthly plan.',
 cgvWarning: 'Check the box above to proceed to secure checkout.',
 cgvAccepted: 'Terms accepted: you can now proceed to secure checkout.',
 trialBadge: '30 days free',
 trialCardCta: 'Try 30 days free',
 trialCardNote: 'No credit card. For 30 days, you try every Premium feature.',
 directCheckoutTitle: 'Already decided? Subscribe directly',
 directCheckoutSubtitle:
 'Start your monthly CHF subscription with a 14-day free trial. Card required, first payment when the 14 days end unless you cancel before. Check the Terms of Sale below:',
 stripeRedirectNote: 'Secure redirect to Stripe in CHF (new tab)',
 stripeLockedNote: 'Check the box above to continue',
 reassuranceStripe: 'Monthly, stop whenever you like. Payment in CHF via Stripe.',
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
 'Chat 15 minutes with The Komero team to pick the right setup for your business in Switzerland.',
 helpCta: 'Ask for advice',
 },
 contact: {
 kicker: 'Human support · Reply within 24h · No obligation',
 h1: 'Have a question? Want a 15-minute demo?',
 subtitle:
 'We spend 15 minutes reviewing your Google profile and local visibility—plainly and with no obligation.',
 directHeading: 'Direct contact (Switzerland)',
 phoneLabel: 'Direct call or SMS',
 emailLabel: 'Email',
 locationText:
 'Live video demos across all of Switzerland (Geneva, Zurich, Basel, Lausanne, Bern…) and in-person visits in Western Switzerland.',
 hoursText: 'Flexible slots during your quiet hours, Monday to Saturday.',
 fieldImageAlt: 'Personalized Komero onboarding at a local Swiss shop counter',
 fieldCaption: 'Free Google report prepared before our call.',
 formTitle: 'Book your 15-min demo (3 fields only)',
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
 step2Title: 'One quick detail to tailor your free Google report? (optional)',
 step2Subtitle:
 'Your callback is already booked. Optionally add your sector, email, or top priority so your 15-min demo is tailored to your shop.',
 step2SubmitIdle: 'Save optional details',
 step2SubmitLoading: 'Saving...',
 step2SavedMessage:
 'Thank you! Your optional details have been added to your demo request.',
 step2SkipBtn: 'All good, thanks',
 step1DoneTitle: 'Callback request confirmed!',
 step1DoneBody:
 'Olivier will call your mobile shortly for your personalized 15-min demo.',
 newRequestBtn: 'Send another request',
 consentPrefix:
 'I agree that Komero may use these details to contact me regarding my request, in accordance with the Swiss FADP, GDPR, and our ',
 consentPrivacyLink: 'Privacy Policy',
 consentSuffix: '.',
 submitIdle: 'Request a 15-min demo callback',
 submitLoading: 'Sending...',
 bottomReassurance:
 '100% free & no obligation · Swiss FADP & GDPR compliant · Never sold to third parties',
 },
 paymentModal: {
 closeAria: 'Close confirmation window',
 kicker: 'Subscription confirmed · Secure Stripe checkout (CHF)',
 title: 'Welcome to Komero! Your workspace is active',
 introPrefix: 'Congratulations! Your Komero subscription, your',
 introBonus: 'free counter QR code',
 introAnd:', and your',
 introTrial: '30 days free with no credit card',
 introSuffix: ' are active. We will contact you within 2 hours to finalize your 10-minute setup.',
 bullet1Strong: 'Onboarding call within 2 hours',
 bullet1Text:
 'Olivier will call to set up your workspace on computer and phone in 10 minutes.',
 bullet2Strong: 'Free counter QR code',
 bullet2Text:
 'immediate preparation of your printable counter display for Google reviews and voluntary SMS signups.',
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
 subtitle: 'When someone looks for a shop nearby, they check your hours, photos and reviews before setting out. You keep all of it up to date from your phone.',
 primaryCta: 'Get my free Google report',
 secondaryCta: 'Request a callback',
 trustLine:
 '30 days free for the first 5 Swiss shops, no credit card, automatic stop · Then 24 or 59 CHF/month',
 heroCard: {
 browserUrl: 'app.komero.ch/google-profile',
 previewLabel: 'Example',
 shopName: 'Lakeview Bakery · Geneva',
 shopSub: 'Google Business Profile connected',
 scoreLabel: 'Details filled in',
 scoreSub: 'Says nothing about your ranking',
 hoursHeading: 'Holiday & special hours',
 holiday1Label: 'Whit Monday (Holiday)',
 holiday1Open: 'Open · 07:00–13:00',
 holiday1Closed: 'Closed',
 holiday2Label: 'August 1 (National Day)',
 holiday2Closed: 'Closed · Synced',
 descLabel: 'Suggested text',
 descChars: '680 / 750 chars',
 descSample:
 'Artisan bakery in the heart of Geneva: homemade butter brioche, natural sourdough loaves, and seasonal pastries…',
 syncBtn: 'Publish to Google Maps',
 syncedBtn: 'Synced to Google Maps',
 mapsBadge: 'Google Maps live',
 },
 pillarsKicker: 'Three things to keep up to date',
 pillarsH2: 'What a customer checks before coming',
 pillars: [
 {
 badge: 'Essential · 24 CHF',
 title: 'Your opening hours',
 body: 'Ascension Day, Whitsun, 1 August, holidays: you say whether you open, and when. Your profile is updated.',
 },
 {
 badge: 'Essential + Premium Audit',
 title: 'Your description',
 body: 'Komero writes what people will find at your shop, with your specialties and your neighborhood. You read it, correct it and publish it.',
 },
 {
 badge: 'Social Sync',
 title: 'Your news',
 body: 'An approved photo goes to your Google profile, Instagram and Facebook at the same time.',
 },
 ],
 whyKicker: 'The first window people see',
 whyTitle: 'An accurate profile, and nobody at a closed door',
 whyBody: 'Google shows you open, the shutter is down. The customer crossed town for nothing, and sometimes writes about it in a review. An up-to-date profile prevents that.',
 whyBullets: [
 'Clean workspace on computer and phone without navigating complex Google menus',
 'Timely alerts ahead of Swiss cantonal and federal public holidays',
 'Free counter QR code + Swiss FADP & GDPR compliance',
 ],
 offerKicker: 'Included from Essential · No commitment',
 offerTitle: 'Google Business Profile management included from 24 CHF / month',
 offerBody:
 '30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days — fully compliant with Swiss FADP & GDPR.',
 offerEssentielLine:
 'Essential (24 CHF / month): special hours, holidays, 750-char AI description, AI Google Reviews, Instagram and Facebook posts, and free counter QR code.',
 offerPremiumLine:
 'Premium (59 CHF / month): everything in Essential + completeness audit, Google Posts synced with social media, missed-call SMS, Flash SMS & Market Watch.',
 offerFoot: 'Cancel anytime · Swiss FADP & GDPR compliant',
 },
 industries: INDUSTRY_TRANSLATIONS.en,
 },
};
