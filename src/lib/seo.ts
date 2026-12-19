import { SITE_CONFIG, type Language } from '../config/siteConfig';
import {
  BLOG_ARTICLES,
  getBlogArticle,
  isBlogArticlePath,
  isBlogRoutePath,
  type BlogArticlePath,
  type BlogRoutePath,
} from '../data/blogArticles';
import type { IndustryRoutePath } from '../i18n/industryTranslations';

export type FeatureRoutePath =
 | '/avis-google-ia'
 | '/reseaux-sociaux'
 | '/repondeur-sms'
 | '/repondeur-sms-whatsapp'
 | '/campagnes-sms-flash'
 | '/veille-concurrence';

export type FeatureOverviewPath = '/gestion-fiche-google' | FeatureRoutePath;

export type RoutePath =
 | '/'
 | FeatureOverviewPath
 | IndustryRoutePath
 | BlogRoutePath
 | '/tarifs'
 | '/lancement'
 | '/qui-sommes-nous'
 | '/contact'
 | '/informations-legales'
 | '/mentions-legales'
 | '/cgv'
 | '/confidentialite';

export interface PageSeoMeta {
 path: RoutePath;
 title: string;
 description: string;
 breadcrumbLabel: string;
 robots: string;
 keywords: string[];
}

export interface FaqEntry {
 id: string;
 question: string;
 answer: string;
}

export const SITE_ORIGIN = SITE_CONFIG.siteUrl;
export const FR_SITE_ORIGIN = 'https://www.komero.fr';
export const OG_IMAGE_URL = `${SITE_ORIGIN}/assets/komero-og-1200x630.png`;
export const LOGO_IMAGE_URL = `${SITE_ORIGIN}/assets/komero-logo-header.png`;

export interface HreflangAlternate {
  hrefLang: 'fr-CH' | 'fr-FR' | 'x-default';
  href: string;
}

const LEGAL_ROUTES = new Set<RoutePath>([
 '/informations-legales',
 '/mentions-legales',
 '/cgv',
 '/confidentialite',
]);

export function isLegalRoutePath(path: RoutePath): boolean {
 return LEGAL_ROUTES.has(path);
}

export const PAGE_SEO_BY_LANG: Record<Language, Record<RoutePath, PageSeoMeta>> = {
 fr: {
 '/': {
 path: '/',
 title: 'Komero : avis Google, réseaux et SMS en Suisse romande',
 description:
 "Komero prépare vos réponses aux avis Google, vos posts et vos SMS d'appels manqués. Vous validez. 30 jours offerts aux 5 premiers commerces suisses.",
 breadcrumbLabel: 'Accueil',
 robots: 'index, follow',
 keywords: [
 'assistant IA commerçant Suisse romande',
 'réponse avis Google Suisse',
 'gestion fiche Google Suisse',
 'rattrapage appels manqués SMS',
 ],
 },
 '/gestion-fiche-google': {
 path: '/gestion-fiche-google',
 title: 'Fiche Google : horaires et jours fériés suisses | Komero',
 description:
 'Mettez à jour votre fiche Google en Suisse romande : horaires spéciaux, jours fériés cantonaux et description IA prêts en 1 clic dès 24 CHF/mois.',
 breadcrumbLabel: 'Gestion de votre Fiche Google',
 robots: 'index, follow',
 keywords: [
 'fiche Google Suisse romande',
 'horaires jours fériés suisses Google Maps',
 'Google Business Profile commerçant Suisse',
 ],
 },
 '/avis-google-ia': {
 path: '/avis-google-ia',
 title: 'Réponses aux avis Google pour commerçants suisses | Komero',
 description:
 'Répondez aux avis Google de votre clientèle multilingue en Suisse, recevez une alerte SMS et suivez votre visibilité locale en toute conformité nLPD.',
 breadcrumbLabel: 'Réponses aux Avis Google',
 robots: 'index, follow',
 keywords: [
 'avis Google commerçant Suisse',
 'réponse avis Google multilingue',
 'visibilité locale Google Maps Romandie',
 ],
 },
 '/reseaux-sociaux': {
 path: '/reseaux-sociaux',
 title: 'Posts Instagram et Facebook pour commerçants suisses',
 description:
 'Depuis une photo prise en boutique en Suisse romande, Komero prépare vos posts Instagram et Facebook avec hashtags locaux. Vous validez avant envoi.',
 breadcrumbLabel: 'Réseaux Sociaux Express',
 robots: 'index, follow',
 keywords: [
 'réseaux sociaux commerçant Suisse romande',
 'posts Instagram Facebook boutique Suisse',
 ],
 },
 '/repondeur-sms': {
 path: '/repondeur-sms-whatsapp',
 title: 'SMS automatique sur appel manqué en Suisse | Komero',
 description:
 'Un appel manqué en boutique en Suisse ? Komero envoie un SMS d’accueil sur numéros suisses avec lien de rendez-vous et centralise vos réponses.',
 breadcrumbLabel: 'Rattrapage d’appels manqués',
 robots: 'index, follow',
 keywords: [
 'SMS appel manqué Suisse',
 'répondeur SMS commerçant Suisse romande',
 ],
 },
 '/repondeur-sms-whatsapp': {
 path: '/repondeur-sms-whatsapp',
 title: 'SMS automatique sur appel manqué en Suisse | Komero',
 description:
 'Un appel manqué en boutique en Suisse ? Komero envoie un SMS d’accueil sur numéros suisses avec lien de rendez-vous et centralise vos réponses.',
 breadcrumbLabel: 'Rattrapage d’appels manqués',
 robots: 'index, follow',
 keywords: [
 'SMS appel manqué Suisse',
 'répondeur SMS commerçant Suisse romande',
 ],
 },
 '/campagnes-sms-flash': {
 path: '/campagnes-sms-flash',
 title: 'Campagnes SMS flash pour commerces suisses | Komero',
 description:
 'Remplissez vos créneaux creux en Romandie grâce aux campagnes SMS flash conformes nLPD : 150 SMS/mois plafonnés et mention STOP automatique.',
 breadcrumbLabel: 'Campagnes Promo Flash SMS',
 robots: 'index, follow',
 keywords: [
 'campagne SMS flash Suisse',
 'marketing SMS commerçant Romandie nLPD',
 ],
 },
 '/veille-concurrence': {
 path: '/veille-concurrence',
 title: 'Veille locale et bilan mensuel, commerces suisses | Komero',
 description:
 'Suivez votre visibilité locale en Suisse romande, observez les commerces de votre quartier et recevez chaque 1er du mois votre bilan clair en CHF.',
 breadcrumbLabel: 'Visibilité IA & Bilan mensuel',
 robots: 'index, follow',
 keywords: [
 'veille locale commerçant Suisse',
 'bilan mensuel CHF commerce romand',
 ],
 },
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 title: 'Komero pour boulangeries et pâtisseries en Romandie',
 description:
 'Boulangeries et pâtisseries en Romandie : rattrapez vos appels au rush par SMS, vendez vos invendus par SMS flash nLPD et soignez vos avis Google.',
 breadcrumbLabel: 'Boulangerie & Pâtisserie',
 robots: 'index, follow',
 keywords: ['boulangerie Suisse romande', 'SMS invendus boulangerie Romandie'],
 },
 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 title: 'Komero pour salons de coiffure et beauté en Romandie',
 description:
 'Salons de coiffure et instituts en Romandie : SMS d’appel manqué avec lien d’agenda, relance des créneaux creux et publications Instagram validées.',
 breadcrumbLabel: 'Salon de Coiffure & Beauté',
 robots: 'index, follow',
 keywords: ['SMS appel manqué coiffeur Romandie', 'avis Google institut beauté Suisse'],
 },
 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 title: 'Komero pour restaurants et cafés en Romandie',
 description:
 'Restaurants et cafés en Romandie : publiez le menu du jour sur Instagram, rattrapez les réservations par SMS et répondez aux avis Google multilingues.',
 breadcrumbLabel: 'Restaurant & Café',
 robots: 'index, follow',
 keywords: ['avis Google restaurant Romandie', 'SMS réservation restaurant Suisse'],
 },
 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 title: 'Komero pour cavistes et épiceries fines en Romandie',
 description:
 'Cavistes et épiceries fines en Romandie : partagez vos arrivages, récoltez contacts et avis 5★ au comptoir (nLPD) et remplissez vos dégustations.',
 breadcrumbLabel: 'Caviste & Épicerie Fine',
 robots: 'index, follow',
 keywords: ['fidélisation caviste Romandie', 'SMS dégustation épicerie fine Suisse'],
 },
 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 title: 'Komero pour boutiques indépendantes en Romandie',
 description:
 'Boutiques indépendantes en Romandie : mettez vos nouveautés en valeur sur Instagram et Google Maps, fidélisez par SMS et répondez à vos avis Google.',
 breadcrumbLabel: 'Boutique Indépendante',
 robots: 'index, follow',
 keywords: ['marketing boutique indépendante Romandie', 'avis Google boutique Suisse'],
 },
 '/tarifs': {
 path: '/tarifs',
 title: 'Tarifs Komero Suisse : dès 24 CHF par mois',
 description:
 'Essentiel à 24 CHF et Premium à 59 CHF par mois, sans engagement. 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire.',
 breadcrumbLabel: 'Tarifs',
 robots: 'index, follow',
 keywords: ['tarifs Komero Suisse CHF', 'abonnement 24 CHF', 'abonnement 59 CHF'],
 },
 '/lancement': {
 path: '/lancement',
 title: '30 jours offerts aux commerces suisses | Komero',
 description:
 "Réservez l'un des 5 premiers essais gratuits de 30 jours en Suisse : avis Google, posts et SMS d'appels manqués. Sans carte bancaire, arrêt automatique.",
 breadcrumbLabel: 'Offre de lancement',
 robots: 'index, follow',
 keywords: ['offre lancement Komero Suisse', '30 jours offerts sans carte bancaire'],
 },
 '/qui-sommes-nous': {
 path: '/qui-sommes-nous',
 title: "Qui sommes-nous : l'équipe Komero | Suisse romande",
 description:
 'Découvrez Olivier Pasquier, 15 ans de retail dont Genève et Vésenaz, et Mathieu Guillemot, directeur technique derrière Komero pour la Suisse romande.',
 breadcrumbLabel: 'Qui sommes-nous',
 robots: 'index, follow',
 keywords: ['qui sommes-nous Komero', 'Olivier Pasquier', 'Mathieu Guillemot'],
 },
 '/blog': {
 path: '/blog',
 title: 'Blog Komero : avis Google et visibilité en Romandie',
 description:
 'Guides pratiques pour commerçants de Suisse romande : jours fériés suisses sur Google, réponses aux avis et communication bilingue.',
 breadcrumbLabel: 'Blog',
 robots: 'index, follow',
 keywords: ['blog Komero Suisse romande', 'avis Google Suisse', 'visibilité locale Romandie'],
 },
 '/blog/jours-feries-geneve-horaires-google': {
 path: '/blog/jours-feries-geneve-horaires-google',
 title: BLOG_ARTICLES[0].seoTitle,
 description: BLOG_ARTICLES[0].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[0].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[0].keywords,
 },
 '/blog/repondre-avis-google-lausanne': {
 path: '/blog/repondre-avis-google-lausanne',
 title: BLOG_ARTICLES[1].seoTitle,
 description: BLOG_ARTICLES[1].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[1].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[1].keywords,
 },
 '/blog/commerce-fribourg-francais-allemand': {
 path: '/blog/commerce-fribourg-francais-allemand',
 title: BLOG_ARTICLES[2].seoTitle,
 description: BLOG_ARTICLES[2].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[2].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[2].keywords,
 },
 '/contact': {
 path: '/contact',
 title: 'Contact et démo de 5 minutes | Komero Suisse',
 description:
 'Commerçants en Suisse romande : demandez votre diagnostic visibilité gratuit ou une démo de 5 minutes via contact@komero.fr ou au +33 7 68 49 66 26.',
 breadcrumbLabel: 'Contact & Démo',
 robots: 'index, follow',
 keywords: ['démo Komero Suisse', 'contact@komero.fr'],
 },
 '/informations-legales': {
 path: '/informations-legales',
 title: 'Informations légales | Komero Suisse',
 description:
 'Mentions légales, Conditions Générales de Vente B2B en CHF et politique de confidentialité nLPD et RGPD du site komero.ch.',
 breadcrumbLabel: 'Informations légales',
 robots: 'noindex, follow',
 keywords: ['informations légales Komero'],
 },
 '/mentions-legales': {
 path: '/mentions-legales',
 title: 'Mentions légales | Komero Suisse',
 description:
 'Mentions légales du site komero.ch pour les commerçants suisses, édité par Olivier PASQUIER (EI) et hébergé en Europe chez OVH SAS.',
 breadcrumbLabel: 'Mentions légales',
 robots: 'noindex, follow',
 keywords: ['mentions légales Komero'],
 },
 '/cgv': {
 path: '/cgv',
 title: 'Conditions Générales de Vente (CGV) | Komero Suisse',
 description:
 'CGV B2B en 8 articles des abonnements Komero Suisse en CHF (24 et 59 CHF/mois), paiement Stripe et résiliation en 1 clic.',
 breadcrumbLabel: 'CGV',
 robots: 'noindex, follow',
 keywords: ['CGV Komero Suisse'],
 },
 '/confidentialite': {
 path: '/confidentialite',
 title: 'Politique de confidentialité (nLPD) | Komero Suisse',
 description:
 'Protection des données sur komero.ch conforme à la nLPD suisse et au RGPD : hébergement en Europe, sous-traitants et exercice de vos droits.',
 breadcrumbLabel: 'Confidentialité',
 robots: 'noindex, follow',
 keywords: ['confidentialité Komero', 'nLPD Suisse'],
 },
 },
 de: {
 '/': {
 path: '/',
 title: 'Komero: Google-Bewertungen, Social & SMS in der Schweiz',
 description:
 'Komero bereitet Ihre Google-Antworten, Posts und SMS bei verpassten Anrufen vor. Sie geben frei. 30 Tage gratis für die ersten 5 Schweizer Geschäfte.',
 breadcrumbLabel: 'Startseite',
 robots: 'index, follow',
 keywords: ['KI-Assistent Geschäfte Schweiz', 'Google-Bewertungen Schweiz'],
 },
 '/gestion-fiche-google': {
 path: '/gestion-fiche-google',
 title: 'Google-Profil: Öffnungszeiten & Feiertage CH | Komero',
 description:
 'Halten Sie Ihr Google-Profil in der Schweiz aktuell: Sonderöffnungszeiten, kantonale Feiertage und KI-Beschreibung mit 1 Klick ab 24 CHF/Monat.',
 breadcrumbLabel: 'Google-Profil pflegen',
 robots: 'index, follow',
 keywords: ['Google Unternehmensprofil Schweiz', 'Schweizer Feiertage Google Maps'],
 },
 '/avis-google-ia': {
 path: '/avis-google-ia',
 title: 'Google-Bewertungen für Schweizer Geschäfte | Komero',
 description:
 'Antworten Sie mehrsprachig auf Google-Bewertungen in der Schweiz, erhalten Sie SMS-Alarme und verfolgen Sie Ihre lokale Sichtbarkeit revDSG-konform.',
 breadcrumbLabel: 'Antworten auf Google-Bewertungen',
 robots: 'index, follow',
 keywords: ['Google-Bewertungen Schweiz', 'mehrsprachige Antworten revDSG'],
 },
 '/reseaux-sociaux': {
 path: '/reseaux-sociaux',
 title: 'Instagram- & Facebook-Posts für Schweizer Geschäfte',
 description:
 'Aus einem Foto im Laden erstellt Komero Instagram- und Facebook-Posts mit lokalen Schweizer Hashtags. Sie prüfen und geben vor dem Posten frei.',
 breadcrumbLabel: 'Social Media Express',
 robots: 'index, follow',
 keywords: ['Social Media Geschäft Schweiz', 'Instagram Facebook Lokalhandel'],
 },
 '/repondeur-sms': {
 path: '/repondeur-sms-whatsapp',
 title: 'Auto-SMS bei verpasstem Anruf in der Schweiz | Komero',
 description:
 'Anruf im Kundenandrang verpasst? Komero sendet sofort eine freundliche SMS an Schweizer Nummern mit Buchungslink und bündelt alle Antworten.',
 breadcrumbLabel: 'Verpasste Anrufe per SMS',
 robots: 'index, follow',
 keywords: ['Auto-SMS verpasster Anruf Schweiz', 'SMS Schweizer Nummern'],
 },
 '/repondeur-sms-whatsapp': {
 path: '/repondeur-sms-whatsapp',
 title: 'Auto-SMS bei verpasstem Anruf in der Schweiz | Komero',
 description:
 'Anruf im Kundenandrang verpasst? Komero sendet sofort eine freundliche SMS an Schweizer Nummern mit Buchungslink und bündelt alle Antworten.',
 breadcrumbLabel: 'Verpasste Anrufe per SMS',
 robots: 'index, follow',
 keywords: ['Auto-SMS verpasster Anruf Schweiz', 'SMS Schweizer Nummern'],
 },
 '/campagnes-sms-flash': {
 path: '/campagnes-sms-flash',
 title: 'Flash-SMS-Aktionen für Schweizer Geschäfte | Komero',
 description:
 'Beleben Sie ruhige Tage in der Schweiz mit revDSG-konformen Flash-SMS an Stammkunden: 150 SMS pro Monat gedeckelt und automatischer STOP-Hinweis.',
 breadcrumbLabel: 'Flash-SMS-Aktionen',
 robots: 'index, follow',
 keywords: ['SMS-Kampagne Geschäft Schweiz', 'Flash-SMS revDSG'],
 },
 '/veille-concurrence': {
 path: '/veille-concurrence',
 title: 'Quartier-Beobachtung & CHF-Bericht Schweiz | Komero',
 description:
 'Verfolgen Sie Ihre lokale Sichtbarkeit in der Schweiz, beobachten Sie Ihr Quartier und erhalten Sie am 1. jedes Monats Ihren klaren Bericht in CHF.',
 breadcrumbLabel: 'KI-Sichtbarkeit & Monatsbericht',
 robots: 'index, follow',
 keywords: ['lokale Sichtbarkeit Schweiz', 'Monatsbericht CHF'],
 },
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 title: 'Komero für Bäckereien & Konditoreien in der Schweiz',
 description:
 'Für Schweizer Bäckereien & Konditoreien: verpasste Anrufe per SMS auffangen, Restbestände per Flash-SMS (revDSG) verkaufen und Bewertungen pflegen.',
 breadcrumbLabel: 'Bäckerei & Konditorei',
 robots: 'index, follow',
 keywords: ['Bäckerei Marketing Schweiz', 'Konditorei SMS Schweiz'],
 },
 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 title: 'Komero für Coiffeure & Kosmetikstudios in der Schweiz',
 description:
 'Für Coiffeure & Kosmetikstudios in der Schweiz: Auto-SMS mit Buchungslink, Terminlücken per Flash-SMS füllen und freigegebene Instagram-Posts.',
 breadcrumbLabel: 'Coiffeur & Kosmetikstudio',
 robots: 'index, follow',
 keywords: ['Coiffeur SMS Schweiz', 'Kosmetikstudio Google Bewertungen'],
 },
 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 title: 'Komero für Restaurants & Cafés in der Schweiz',
 description:
 'Für Restaurants & Cafés in der Schweiz: Tagesmenü auf Instagram teilen, verpasste Reservationen per SMS retten und mehrsprachige Reviews beantworten.',
 breadcrumbLabel: 'Restaurant & Café',
 robots: 'index, follow',
 keywords: ['Restaurant Google Bewertungen Schweiz', 'Café SMS Reservation'],
 },
 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 title: 'Komero für Weinhandlungen & Feinkost in der Schweiz',
 description:
 'Für Weinhandlungen & Feinkost in der Schweiz: Neuheiten teilen, Kontakte & 5★-Bewertungen per QR (revDSG) sammeln und Degustationen füllen.',
 breadcrumbLabel: 'Weinhandlung & Feinkost',
 robots: 'index, follow',
 keywords: ['Weinhandlung Kundenbindung Schweiz', 'Feinkost SMS Schweiz'],
 },
 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 title: 'Komero für Boutiquen & Detailhandel in der Schweiz',
 description:
 'Für unabhängige Boutiquen in der Schweiz: Neuheiten auf Instagram & Google Maps zeigen, Stammkunden per SMS erreichen und Bewertungen beantworten.',
 breadcrumbLabel: 'Einzelhandel & Boutique',
 robots: 'index, follow',
 keywords: ['Boutique Marketing Schweiz', 'Detailhandel Google Profil'],
 },
 '/tarifs': {
 path: '/tarifs',
 title: 'Preise Komero Schweiz: ab 24 CHF pro Monat',
 description:
 'Basis für 24 CHF und Premium für 59 CHF pro Monat, ohne Vertragsbindung. 30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte.',
 breadcrumbLabel: 'Preise',
 robots: 'index, follow',
 keywords: ['Komero Preise Schweiz CHF', '24 CHF', '59 CHF'],
 },
 '/lancement': {
 path: '/lancement',
 title: '30 Tage gratis für Schweizer Geschäfte | Komero',
 description:
 'Reservieren Sie einen der 5 kostenlosen 30-Tage-Tests in der Schweiz: Google-Bewertungen, Posts und Auto-SMS. Ohne Kreditkarte, automatischer Stopp.',
 breadcrumbLabel: 'Startangebot',
 robots: 'index, follow',
 keywords: ['Startangebot Komero Schweiz', '30 Tage gratis ohne Kreditkarte'],
 },
 '/qui-sommes-nous': {
 path: '/qui-sommes-nous',
 title: 'Über uns: das Komero-Team | Komero Schweiz',
 description:
 'Lernen Sie Olivier Pasquier (15 Jahre Detailhandel, u. a. in Genf und Vésenaz) und Mathieu Guillemot (CTO) hinter Komero für die Schweiz kennen.',
 breadcrumbLabel: 'Über uns',
 robots: 'index, follow',
 keywords: ['Über uns Komero', 'Olivier Pasquier', 'Mathieu Guillemot'],
 },
 '/blog': {
 path: '/blog',
 title: 'Komero Blog: Google-Bewertungen & Sichtbarkeit Schweiz',
 description:
 'Praxisnahe Leitfäden für Geschäfte in der Schweiz: kantonale Feiertage im Google-Profil, Antworten auf Bewertungen und zweisprachige Posts.',
 breadcrumbLabel: 'Blog',
 robots: 'index, follow',
 keywords: ['Komero Blog Schweiz', 'Google-Bewertungen Schweiz'],
 },
 '/blog/jours-feries-geneve-horaires-google': {
 path: '/blog/jours-feries-geneve-horaires-google',
 title: BLOG_ARTICLES[0].seoTitle,
 description: BLOG_ARTICLES[0].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[0].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[0].keywords,
 },
 '/blog/repondre-avis-google-lausanne': {
 path: '/blog/repondre-avis-google-lausanne',
 title: BLOG_ARTICLES[1].seoTitle,
 description: BLOG_ARTICLES[1].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[1].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[1].keywords,
 },
 '/blog/commerce-fribourg-francais-allemand': {
 path: '/blog/commerce-fribourg-francais-allemand',
 title: BLOG_ARTICLES[2].seoTitle,
 description: BLOG_ARTICLES[2].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[2].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[2].keywords,
 },
 '/contact': {
 path: '/contact',
 title: 'Kontakt & 5-Minuten-Demo | Komero Schweiz',
 description:
 'Für Geschäfte in der Schweiz: fordern Sie Ihren kostenlosen Quartier-Radar oder eine 5-Min.-Demo über contact@komero.fr oder +33 7 68 49 66 26 an.',
 breadcrumbLabel: 'Kontakt & Demo',
 robots: 'index, follow',
 keywords: ['Komero Demo Schweiz', 'contact@komero.fr'],
 },
 '/informations-legales': {
 path: '/informations-legales',
 title: 'Rechtliche Hinweise | Komero Schweiz',
 description:
 'Impressum, B2B-AGB in CHF und Datenschutzerklärung nach Schweizer revDSG und DSGVO für die Website komero.ch.',
 breadcrumbLabel: 'Rechtliches',
 robots: 'noindex, follow',
 keywords: ['Impressum Komero'],
 },
 '/mentions-legales': {
 path: '/mentions-legales',
 title: 'Impressum | Komero Schweiz',
 description:
 'Impressum von komero.ch für Schweizer Geschäfte, herausgegeben von Olivier PASQUIER (EI) und gehostet in Europa bei OVH SAS.',
 breadcrumbLabel: 'Impressum',
 robots: 'noindex, follow',
 keywords: ['Impressum Komero'],
 },
 '/cgv': {
 path: '/cgv',
 title: 'Allgemeine Geschäftsbedingungen (AGB) | Komero Schweiz',
 description:
 'B2B-AGB in 8 Artikeln für Komero-Schweiz-Abos in CHF (24 und 59 CHF/Monat), sichere Stripe-Zahlung und 1-Klick-Kündigung.',
 breadcrumbLabel: 'AGB',
 robots: 'noindex, follow',
 keywords: ['AGB Komero Schweiz'],
 },
 '/confidentialite': {
 path: '/confidentialite',
 title: 'Datenschutzerklärung (revDSG) | Komero Schweiz',
 description:
 'Datenschutz auf komero.ch gemäss Schweizer revDSG und DSGVO: europäisches Hosting, Auftragsbearbeiter und Ihre Betroffenenrechte.',
 breadcrumbLabel: 'Datenschutz',
 robots: 'noindex, follow',
 keywords: ['Datenschutz Komero', 'revDSG Schweiz'],
 },
 },
 en: {
 '/': {
 path: '/',
 title: 'Komero: Google Reviews, Social & SMS in Switzerland',
 description:
 'Komero drafts your Google review replies, social posts, and missed-call SMS. You approve. 30 days free for the first 5 Swiss shops, no credit card.',
 breadcrumbLabel: 'Home',
 robots: 'index, follow',
 keywords: ['AI assistant local shops Switzerland', 'Google review replies Switzerland'],
 },
 '/gestion-fiche-google': {
 path: '/gestion-fiche-google',
 title: 'Google Profile: Swiss Hours & Public Holidays | Komero',
 description:
 'Keep your Google Business Profile up to date in Switzerland: special hours, cantonal public holidays, and AI description synced from 24 CHF/month.',
 breadcrumbLabel: 'Google Business Profile',
 robots: 'index, follow',
 keywords: ['Google Business Profile Switzerland', 'Swiss holidays Google Maps'],
 },
 '/avis-google-ia': {
 path: '/avis-google-ia',
 title: 'Google Review Replies for Swiss Local Shops | Komero',
 description:
 'Reply to multilingual Google reviews in Switzerland, get instant SMS alerts, and track your local visibility in full Swiss FADP compliance.',
 breadcrumbLabel: 'Google Review Replies',
 robots: 'index, follow',
 keywords: ['Google reviews AI Switzerland', 'multilingual review replies FADP'],
 },
 '/reseaux-sociaux': {
 path: '/reseaux-sociaux',
 title: 'Instagram & Facebook Posts for Swiss Local Shops',
 description:
 'From one photo taken in your Swiss shop, Komero drafts Instagram and Facebook posts with local hashtags. You review and approve before publishing.',
 breadcrumbLabel: 'Express Social Media',
 robots: 'index, follow',
 keywords: ['social media local shop Switzerland', 'Instagram Facebook Swiss shop'],
 },
 '/repondeur-sms': {
 path: '/repondeur-sms-whatsapp',
 title: 'Missed-Call Auto-SMS for Swiss Shops | Komero',
 description:
 'Missed a call in your Swiss shop? Komero sends a warm welcome SMS to Swiss numbers with your booking link and centralizes replies on PC & mobile.',
 breadcrumbLabel: 'Missed-Call Recovery',
 robots: 'index, follow',
 keywords: ['missed call SMS Switzerland', 'auto SMS Swiss numbers'],
 },
 '/repondeur-sms-whatsapp': {
 path: '/repondeur-sms-whatsapp',
 title: 'Missed-Call Auto-SMS for Swiss Shops | Komero',
 description:
 'Missed a call in your Swiss shop? Komero sends a warm welcome SMS to Swiss numbers with your booking link and centralizes replies on PC & mobile.',
 breadcrumbLabel: 'Missed-Call Recovery',
 robots: 'index, follow',
 keywords: ['missed call SMS Switzerland', 'auto SMS Swiss numbers'],
 },
 '/campagnes-sms-flash': {
 path: '/campagnes-sms-flash',
 title: 'Flash SMS Campaigns for Swiss Local Shops | Komero',
 description:
 'Fill quiet hours in Switzerland with FADP-compliant Flash SMS campaigns to loyal regulars: 150 capped SMS/month and automatic STOP opt-out.',
 breadcrumbLabel: 'Flash SMS Promo Campaigns',
 robots: 'index, follow',
 keywords: ['Flash SMS campaign Switzerland', 'Swiss FADP SMS marketing'],
 },
 '/veille-concurrence': {
 path: '/veille-concurrence',
 title: 'Local Watch & Monthly CHF Report Switzerland | Komero',
 description:
 'Track your local visibility in Switzerland, monitor nearby competitors, and receive your clear monthly CHF summary on the 1st of every month.',
 breadcrumbLabel: 'AI Visibility & Monthly Report',
 robots: 'index, follow',
 keywords: ['local visibility Switzerland', 'monthly CHF report'],
 },
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 title: 'Komero for Bakeries & Pastry Shops in Switzerland',
 description:
 'For Swiss bakeries & pastry shops: catch rush-hour calls by SMS, sell evening extras via FADP Flash SMS, and grow 5★ Google reviews effortlessly.',
 breadcrumbLabel: 'Bakery & Pastry Shop',
 robots: 'index, follow',
 keywords: ['bakery marketing Switzerland', 'pastry shop SMS Switzerland'],
 },
 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 title: 'Komero for Hair & Beauty Salons in Switzerland',
 description:
 'For Swiss hair & beauty salons: missed-call SMS with your booking link, fill empty chairs via Flash SMS, and approve Instagram posts in seconds.',
 breadcrumbLabel: 'Hair & Beauty Salon',
 robots: 'index, follow',
 keywords: ['hair salon missed call SMS Switzerland', 'beauty salon Google reviews'],
 },
 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 title: 'Komero for Restaurants & Cafés in Switzerland',
 description:
 'For Swiss restaurants & cafés: share daily specials on Instagram, save missed table bookings by SMS, and reply to multilingual Google reviews.',
 breadcrumbLabel: 'Restaurant & Café',
 robots: 'index, follow',
 keywords: ['restaurant Google reviews Switzerland', 'café booking SMS'],
 },
 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 title: 'Komero for Wine Shops & Delis in Switzerland',
 description:
 'For Swiss wine shops & delis: share new arrivals, collect FADP contacts and 5★ Google reviews via countertop QR, and fill tastings by SMS.',
 breadcrumbLabel: 'Wine Shop & Deli',
 robots: 'index, follow',
 keywords: ['wine shop loyalty Switzerland', 'deli SMS tastings'],
 },
 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 title: 'Komero for Independent Boutiques in Switzerland',
 description:
 'For independent Swiss boutiques: showcase new arrivals on Instagram & Google Maps, re-engage regulars by SMS, and reply to Google reviews fast.',
 breadcrumbLabel: 'Independent Boutique',
 robots: 'index, follow',
 keywords: ['independent boutique marketing Switzerland', 'retail Google reviews'],
 },
 '/tarifs': {
 path: '/tarifs',
 title: 'Komero Switzerland Pricing: from 24 CHF a Month',
 description:
 'Essential at 24 CHF and Premium at 59 CHF per month, no commitment. 30 days free for the first 5 Swiss shops, no credit card required.',
 breadcrumbLabel: 'Pricing',
 robots: 'index, follow',
 keywords: ['Komero Switzerland pricing CHF', '24 CHF', '59 CHF'],
 },
 '/lancement': {
 path: '/lancement',
 title: '30 Days Free for Swiss Local Shops | Komero',
 description:
 'Reserve one of the first 5 free 30-day trials in Switzerland: Google reviews, social posts, and missed-call SMS. No card required, automatic stop.',
 breadcrumbLabel: 'Launch Offer',
 robots: 'index, follow',
 keywords: ['Komero Switzerland launch offer', '30 days free no credit card'],
 },
 '/qui-sommes-nous': {
 path: '/qui-sommes-nous',
 title: 'About Us: the Komero Team | Komero Switzerland',
 description:
 'Meet Olivier Pasquier (15 years in retail including Geneva & Vésenaz) and Mathieu Guillemot (CTO) building Komero for Swiss local businesses.',
 breadcrumbLabel: 'About Us',
 robots: 'index, follow',
 keywords: ['About Komero', 'Olivier Pasquier', 'Mathieu Guillemot'],
 },
 '/blog': {
 path: '/blog',
 title: 'Komero Blog: Google Reviews & Local Visibility CH',
 description:
 'Practical guides for Swiss local shopkeepers: cantonal public holidays on Google, replying to reviews, and bilingual customer outreach.',
 breadcrumbLabel: 'Blog',
 robots: 'index, follow',
 keywords: ['Komero blog Switzerland', 'Google reviews Switzerland'],
 },
 '/blog/jours-feries-geneve-horaires-google': {
 path: '/blog/jours-feries-geneve-horaires-google',
 title: BLOG_ARTICLES[0].seoTitle,
 description: BLOG_ARTICLES[0].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[0].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[0].keywords,
 },
 '/blog/repondre-avis-google-lausanne': {
 path: '/blog/repondre-avis-google-lausanne',
 title: BLOG_ARTICLES[1].seoTitle,
 description: BLOG_ARTICLES[1].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[1].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[1].keywords,
 },
 '/blog/commerce-fribourg-francais-allemand': {
 path: '/blog/commerce-fribourg-francais-allemand',
 title: BLOG_ARTICLES[2].seoTitle,
 description: BLOG_ARTICLES[2].seoDescription,
 breadcrumbLabel: BLOG_ARTICLES[2].seoTitle,
 robots: 'index, follow',
 keywords: BLOG_ARTICLES[2].keywords,
 },
 '/contact': {
 path: '/contact',
 title: 'Contact & 5-Minute Demo | Komero Switzerland',
 description:
 'Swiss local shopkeepers: request your free Neighborhood Radar or a 5-minute video demo via contact@komero.fr or by calling +33 7 68 49 66 26.',
 breadcrumbLabel: 'Contact & Demo',
 robots: 'index, follow',
 keywords: ['Komero demo Switzerland', 'contact@komero.fr'],
 },
 '/informations-legales': {
 path: '/informations-legales',
 title: 'Legal Information | Komero Switzerland',
 description:
 'Legal notice, B2B Terms of Sale in CHF, and Swiss FADP & GDPR privacy policy for komero.ch.',
 breadcrumbLabel: 'Legal Info',
 robots: 'noindex, follow',
 keywords: ['Komero legal notice'],
 },
 '/mentions-legales': {
 path: '/mentions-legales',
 title: 'Legal Notice | Komero Switzerland',
 description:
 'Legal notice for komero.ch serving Swiss shops, published by Olivier PASQUIER (sole proprietor, EI) and hosted in Europe by OVH SAS.',
 breadcrumbLabel: 'Legal Notice',
 robots: 'noindex, follow',
 keywords: ['Komero legal notice'],
 },
 '/cgv': {
 path: '/cgv',
 title: 'Terms of Sale (B2B CHF) | Komero Switzerland',
 description:
 '8-article B2B Terms of Sale for Komero Switzerland CHF subscriptions (24 and 59 CHF/month), Stripe billing, and 1-click cancellation.',
 breadcrumbLabel: 'Terms of Sale',
 robots: 'noindex, follow',
 keywords: ['Komero Terms of Sale'],
 },
 '/confidentialite': {
 path: '/confidentialite',
 title: 'Privacy Policy (Swiss FADP) | Komero Switzerland',
 description:
 'Data protection policy for komero.ch under Swiss FADP and GDPR: European hosting, vetted sub-processors, and how to exercise your rights.',
 breadcrumbLabel: 'Privacy Policy',
 robots: 'noindex, follow',
 keywords: ['Komero privacy policy', 'Swiss FADP'],
 },
 },
};

export const PAGE_SEO: Record<RoutePath, PageSeoMeta> = PAGE_SEO_BY_LANG.fr;

export function getPageSeo(path: RoutePath, lang: Language = 'fr'): PageSeoMeta {
 return PAGE_SEO_BY_LANG[lang][path] ?? PAGE_SEO_BY_LANG[lang]['/'];
}

const VALID_ROUTES = new Set<RoutePath>(Object.keys(PAGE_SEO_BY_LANG.fr) as RoutePath[]);

export function normalizeRoutePath(pathname: string): RoutePath {
 const cleaned = pathname.replace(/\/+$/, '') || '/';
 if (cleaned === '/repondeur-sms-whatsapp') {
 return '/repondeur-sms-whatsapp';
 }
 if (cleaned === '/assistant-whatsapp-appel-manque') {
 return '/repondeur-sms-whatsapp';
 }
 if (cleaned === '/a-propos' || cleaned === '/qui-suis-je') {
 return '/qui-sommes-nous';
 }
 if (
 cleaned === '/roue-de-la-chance' ||
 cleaned === '/roue-de-la-fortune' ||
 cleaned === '/roue-chance' ||
 cleaned === '/commander' ||
 cleaned === '/offres'
) {
 return '/tarifs';
 }
 if (VALID_ROUTES.has(cleaned as RoutePath)) {
 return cleaned as RoutePath;
 }
 return '/';
}

export function getCanonicalUrl(path: RoutePath): string {
 const canonicalPath =
 path === '/repondeur-sms' ? '/repondeur-sms-whatsapp' : path;
 return canonicalPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${canonicalPath}`;
}

export function getPageOgImage(path: RoutePath): string {
 if (isBlogArticlePath(path)) {
 const article = getBlogArticle(path);
 return `${SITE_ORIGIN}${article.headerImage.src}`;
 }
 return OG_IMAGE_URL;
}

export function getPageOgType(path: RoutePath): 'article' | 'website' {
 return isBlogArticlePath(path) ? 'article' : 'website';
}

export function getHreflangAlternates(path: RoutePath): HreflangAlternate[] {
 if (isLegalRoutePath(path) || isBlogRoutePath(path)) {
 return [];
 }
 const canonicalPath =
 path === '/repondeur-sms' ? '/repondeur-sms-whatsapp' : path;
 const suffix = canonicalPath === '/' ? '/' : canonicalPath;
 const chUrl = `${SITE_ORIGIN}${suffix}`;
 const frUrl = `${FR_SITE_ORIGIN}${suffix}`;
 return [
 { hrefLang: 'fr-CH', href: chUrl },
 { hrefLang: 'fr-FR', href: frUrl },
 { hrefLang: 'x-default', href: frUrl },
 ];
}

export function buildOrganizationJsonLd(): Record<string, unknown> {
 return {
 '@context': 'https://schema.org',
 '@type': 'Organization',
 name: 'Komero',
 legalName: 'Olivier PASQUIER, entrepreneur individuel',
 url: `${SITE_ORIGIN}/`,
 logo: LOGO_IMAGE_URL,
 email: SITE_CONFIG.contactEmail,
 telephone: SITE_CONFIG.contactPhoneE164,
 address: {
 '@type': 'PostalAddress',
 streetAddress: '34 chemin des Balmes',
 postalCode: '69110',
 addressLocality: 'Sainte-Foy-lès-Lyon',
 addressCountry: 'FR',
 },
 areaServed: 'CH',
 identifier: {
 '@type': 'PropertyValue',
 propertyID: 'SIRET',
 value: '50450034900023',
 },
 };
}

export function buildSoftwareApplicationJsonLd(lang: Language = 'fr'): Record<string, unknown> {
 const homeDescription = PAGE_SEO_BY_LANG[lang]['/'].description;
 const copy =
 lang === 'de'
 ? {
 description: homeDescription,
 essentielName: 'Komero Paket Basis (24 CHF/Monat)',
 essentielDesc:
 'Antworten auf Google-Bewertungen + Pflege Ihres Google-Unternehmensprofils + Social Media Express + Starter Pack Kontakte inklusive.',
 premiumName: 'Komero Paket Premium (59 CHF/Monat)',
 premiumDesc:
 'Komplettes Basis-Paket + automatische SMS bei verpasstem Anruf + Flash-SMS-Aktionen + KI-Sichtbarkeit & Monatsbericht in CHF.',
 }
 : lang === 'en'
 ? {
 description: homeDescription,
 essentielName: 'Komero Essential Plan (24 CHF/month)',
 essentielDesc:
 'Google Review Replies + Google Business Profile management + Express Social Media + Contacts Starter Pack included.',
 premiumName: 'Komero Premium Plan (59 CHF/month)',
 premiumDesc:
 'Full Essential Plan + automatic missed-call SMS + Flash SMS Campaigns + AI Visibility & Monthly Report in CHF.',
 }
 : {
 description: homeDescription,
 essentielName: 'Komero Formule Essentiel (24 CHF/mois)',
 essentielDesc:
 'Réponses aux Avis Google + Gestion de votre Fiche Google + Réseaux Sociaux Express + Starter Pack Contacts offert.',
 premiumName: 'Komero Formule Premium (59 CHF/mois)',
 premiumDesc:
 'Tout le pack Essentiel + Rattrapage d’appels manqués par SMS + Campagnes Promo Flash SMS + Visibilité IA & Bilan mensuel en CHF.',
 };

 return {
 '@context': 'https://schema.org',
 '@type': 'SoftwareApplication',
 name: 'Komero',
 applicationCategory: 'BusinessApplication',
 operatingSystem: 'Web, iOS, Android',
 url: `${SITE_ORIGIN}/`,
 description: copy.description,
 offers: [
 {
 '@type': 'Offer',
 name: copy.essentielName,
 price: SITE_CONFIG.priceEssentielValue,
 priceCurrency: 'CHF',
 url: `${SITE_ORIGIN}/tarifs`,
 description: copy.essentielDesc,
 },
 {
 '@type': 'Offer',
 name: copy.premiumName,
 price: SITE_CONFIG.pricePremiumValue,
 priceCurrency: 'CHF',
 url: `${SITE_ORIGIN}/tarifs`,
 description: copy.premiumDesc,
 },
 ],
 };
}

export function buildTeamPersonsJsonLd(
 lang: Language = 'fr',
 mathieuLinkedInUrl: string = SITE_CONFIG.mathieuLinkedInUrl
): Record<string, unknown> {
 const roles =
 lang === 'de'
 ? { olivier: 'Gründer', mathieu: 'Technischer Leiter' }
 : lang === 'en'
 ? { olivier: 'Founder', mathieu: 'Chief Technology Officer' }
 : { olivier: 'Fondateur', mathieu: 'Directeur technique' };

 const olivierPerson: Record<string, unknown> = {
 '@type': 'Person',
 name: 'Olivier Pasquier',
 jobTitle: roles.olivier,
 url: `${SITE_ORIGIN}/qui-sommes-nous`,
 image: `${SITE_ORIGIN}/images/olivier-pasquier.jpg`,
 };

 const mathieuPerson: Record<string, unknown> = {
 '@type': 'Person',
 name: 'Mathieu Guillemot',
 jobTitle: roles.mathieu,
 url: `${SITE_ORIGIN}/qui-sommes-nous`,
 image: `${SITE_ORIGIN}/images/mathieu-guillemot.jpg`,
 };

 if (mathieuLinkedInUrl && /^https?:\/\//i.test(mathieuLinkedInUrl)) {
 mathieuPerson.sameAs = [mathieuLinkedInUrl];
 }

 return {
 '@context': 'https://schema.org',
 '@graph': [olivierPerson, mathieuPerson],
 };
}

export function buildFaqPageJsonLd(entries: FaqEntry[]): Record<string, unknown> {
 return {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: entries.map((item) => ({
 '@type': 'Question',
 name: item.question,
 acceptedAnswer: {
 '@type': 'Answer',
 text: item.answer,
 },
 })),
 };
}

export function buildArticleJsonLd(path: BlogArticlePath): Record<string, unknown> {
 const article = getBlogArticle(path);
 return {
 '@context': 'https://schema.org',
 '@type': 'Article',
 headline: article.h1,
 description: article.seoDescription,
 image: `${SITE_ORIGIN}${article.headerImage.src}`,
 datePublished: article.datePublished,
 dateModified: article.dateModified,
 inLanguage: 'fr-CH',
 mainEntityOfPage: {
 '@type': 'WebPage',
 '@id': getCanonicalUrl(path),
 },
 author: {
 '@type': 'Organization',
 name: 'Komero',
 url: `${SITE_ORIGIN}/`,
 },
 publisher: {
 '@type': 'Organization',
 name: 'Komero',
 url: `${SITE_ORIGIN}/`,
 logo: {
 '@type': 'ImageObject',
 url: LOGO_IMAGE_URL,
 },
 },
 };
}

export function buildBreadcrumbJsonLd(
 path: RoutePath,
 lang: Language = 'fr'
): Record<string, unknown> {
 const homeLabel = lang === 'de' ? 'Startseite' : lang === 'en' ? 'Home' : 'Accueil';
 const items: Array<Record<string, unknown>> = [
 {
 '@type': 'ListItem',
 position: 1,
 name: homeLabel,
 item: `${SITE_ORIGIN}/`,
 },
 ];

 if (isBlogArticlePath(path)) {
 const pageMeta = getPageSeo(path, lang);
 items.push({
 '@type': 'ListItem',
 position: 2,
 name: 'Blog',
 item: getCanonicalUrl('/blog'),
 });
 items.push({
 '@type': 'ListItem',
 position: 3,
 name: pageMeta.breadcrumbLabel,
 item: getCanonicalUrl(path),
 });
 } else if (path !== '/') {
 const pageMeta = getPageSeo(path, lang);
 items.push({
 '@type': 'ListItem',
 position: 2,
 name: pageMeta.breadcrumbLabel,
 item: getCanonicalUrl(path),
 });
 }

 return {
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 itemListElement: items,
 };
}
