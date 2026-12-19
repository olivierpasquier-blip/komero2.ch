import { SITE_CONFIG, type Language } from '../config/siteConfig';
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
 title: 'Komero : avis Google, réseaux et SMS pour commerçants suisses — 30 jours offerts',
 description:
 'Komero prépare vos réponses aux avis Google, vos posts et vos SMS d’appels manqués. Vous validez. 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire.',
 breadcrumbLabel: 'Accueil',
 robots: 'index, follow',
 keywords: [
 'assistant IA commerçant Suisse',
 'réponse avis Google IA',
 'gestion fiche Google Suisse',
 'rattrapage appels manqués SMS',
 ],
 },
 '/gestion-fiche-google': {
 path: '/gestion-fiche-google',
 title: 'Gestion de votre Fiche Google en Suisse | Komero',
 description:
 'Horaires exceptionnels, jours fériés suisses, description IA et actualités synchronisées sur Google Maps simplement. Inclus dès 24 CHF/mois.',
 breadcrumbLabel: 'Gestion de votre Fiche Google',
 robots: 'index, follow',
 keywords: [
 'gestion fiche Google Suisse',
 'Google Business Profile commerçant',
 'horaires jours fériés Google Maps',
 ],
 },
 '/avis-google-ia': {
 path: '/avis-google-ia',
 title: 'Avis Google IA & visibilité locale | Komero',
 description:
 'Répondez simplement à vos avis Google conforme nLPD & RGPD, recevez des alertes SMS et suivez votre visibilité locale sur Google Maps.',
 breadcrumbLabel: 'Réponses aux Avis Google',
 robots: 'index, follow',
 keywords: [
 'avis Google IA Suisse',
 'réponse avis Google',
 'visibilité locale Google Maps',
 ],
 },
 '/reseaux-sociaux': {
 path: '/reseaux-sociaux',
 title: 'Réseaux Sociaux Express pour commerçants | Komero',
 description:
 'Prenez une photo en boutique sur votre mobile : Komero rédige la légende et les hashtags locaux puis publie sur Instagram et Facebook.',
 breadcrumbLabel: 'Réseaux Sociaux Express',
 robots: 'index, follow',
 keywords: [
 'réseaux sociaux commerçant Suisse',
 'publication Instagram Facebook commerce',
 ],
 },
 '/repondeur-sms': {
 path: '/repondeur-sms-whatsapp',
 title: 'Rattrapage d’appels manqués par SMS | Komero',
 description:
 'Un appel manqué en plein rush ? Komero envoie aussitôt un SMS chaleureux et centralise vos réponses SMS sur PC et mobile.',
 breadcrumbLabel: 'Rattrapage d’appels manqués',
 robots: 'index, follow',
 keywords: [
 'rattrapage appel manqué SMS',
 'répondeur SMS commerçant Suisse',
 ],
 },
 '/repondeur-sms-whatsapp': {
 path: '/repondeur-sms-whatsapp',
 title: 'Rattrapage d’appels manqués par SMS | Komero',
 description:
 'Un appel manqué en plein rush ? Komero envoie aussitôt un SMS chaleureux et centralise vos réponses SMS sur PC et mobile.',
 breadcrumbLabel: 'Rattrapage d’appels manqués',
 robots: 'index, follow',
 keywords: [
 'rattrapage appel manqué SMS',
 'répondeur SMS commerçant Suisse',
 ],
 },
 '/campagnes-sms-flash': {
 path: '/campagnes-sms-flash',
 title: 'Campagnes Promo Flash SMS en Suisse | Komero',
 description:
 'Écoulez vos invendus ou remplissez un jour calme avec un SMS ciblé conforme nLPD et mention STOP auprès de vos clients fidèles.',
 breadcrumbLabel: 'Campagnes Promo Flash SMS',
 robots: 'index, follow',
 keywords: [
 'campagne SMS commerçant Suisse',
 'promo flash SMS nLPD',
 ],
 },
 '/veille-concurrence': {
 path: '/veille-concurrence',
 title: 'Visibilité IA & Bilan mensuel | Komero',
 description:
 'Suivez votre visibilité locale, analysez les commerces de votre quartier et recevez chaque 1er du mois votre bilan mensuel en CHF.',
 breadcrumbLabel: 'Visibilité IA & Bilan mensuel',
 robots: 'index, follow',
 keywords: [
 'visibilité IA commerce local',
 'bilan mensuel commerçant Suisse',
 ],
 },
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 title: 'Komero pour Boulangerie & Pâtisserie en Suisse',
 description:
 'Rattrapez vos appels au rush par SMS, vendez vos invendus du soir par SMS Flash (STOP) et soignez votre visibilité locale en Suisse. Dès 24 CHF.',
 breadcrumbLabel: 'Boulangerie & Pâtisserie',
 robots: 'index, follow',
 keywords: ['assistant IA boulangerie Suisse', 'SMS invendus boulangerie'],
 },
 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 title: 'Komero pour Salon de Coiffure & Beauté en Suisse',
 description:
 'SMS automatique sur appel manqué avec lien d’agenda en ligne, créneaux creux relancés par SMS Flash et photos avant/après sur IG, FB et Google.',
 breadcrumbLabel: 'Salon de Coiffure & Beauté',
 robots: 'index, follow',
 keywords: ['SMS appel manqué coiffeur Suisse', 'avis Google institut beauté'],
 },
 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 title: 'Komero pour Restaurant & Café en Suisse',
 description:
 'Publiez votre plat du jour sur Instagram et Facebook, rattrapez les réservations par SMS et soignez vos avis Google en Suisse. Dès 24 CHF.',
 breadcrumbLabel: 'Restaurant & Café',
 robots: 'index, follow',
 keywords: ['avis Google restaurant Suisse', 'SMS réservation restaurant'],
 },
 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 title: 'Komero pour Caviste & Épicerie Fine en Suisse',
 description:
 'Publiez vos arrivages, récoltez contacts et avis 5★ au comptoir (nLPD) et remplissez vos dégustations par SMS en Suisse.',
 breadcrumbLabel: 'Caviste & Épicerie Fine',
 robots: 'index, follow',
 keywords: ['fidélisation caviste Suisse', 'SMS dégustation épicerie fine'],
 },
 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 title: 'Komero pour Boutique Indépendante en Suisse',
 description:
 'Mettez en avant vos nouveautés sur Instagram, Facebook et Google Maps, fidélisez par SMS et gérez vos avis Google simplement.',
 breadcrumbLabel: 'Boutique Indépendante',
 robots: 'index, follow',
 keywords: ['marketing boutique indépendante Suisse', 'avis Google boutique'],
 },
 '/tarifs': {
 path: '/tarifs',
 title: 'Tarifs Komero Suisse en CHF — 30 jours offerts aux 5 premiers commerces',
 description:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire et arrêt automatique. Ensuite, Essentiel 24 CHF/mois ou Premium 59 CHF/mois.',
 breadcrumbLabel: 'Tarifs',
 robots: 'index, follow',
 keywords: ['tarifs Komero Suisse CHF', 'abonnement 24 CHF', 'abonnement 59 CHF'],
 },
 '/lancement': {
 path: '/lancement',
 title: 'Offre de lancement Suisse : 30 jours offerts sans carte bancaire | Komero',
 description:
 'Réservez l’une des 5 places de lancement en Suisse romande : 30 jours offerts, sans carte bancaire, arrêt automatique et mise en route accompagnée.',
 breadcrumbLabel: 'Offre de lancement',
 robots: 'index, follow',
 keywords: ['offre lancement Komero Suisse', '30 jours offerts sans carte bancaire'],
 },
 '/qui-sommes-nous': {
 path: '/qui-sommes-nous',
 title: 'Qui sommes-nous | Komero Suisse — Fait par des gens du terrain',
 description:
 'Découvrez Olivier Pasquier (fondateur, 15 ans de retail en France et en Suisse) et Mathieu Guillemot (directeur technique) derrière Komero.',
 breadcrumbLabel: 'Qui sommes-nous',
 robots: 'index, follow',
 keywords: ['qui sommes-nous Komero', 'Olivier Pasquier', 'Mathieu Guillemot'],
 },
 '/contact': {
 path: '/contact',
 title: 'Contact & Démo 5 min — Komero Suisse',
 description:
 'Recevez votre Radar Quartier gratuit ou réservez une démo de 5 min en visio partout en Suisse via contact@komero.fr ou au +33 7 68 49 66 26.',
 breadcrumbLabel: 'Contact & Démo',
 robots: 'index, follow',
 keywords: ['démo Komero Suisse', 'contact@komero.fr'],
 },
 '/informations-legales': {
 path: '/informations-legales',
 title: 'Informations légales | Komero',
 description:
 'Mentions légales, Conditions Générales de Vente B2B en CHF et politique de confidentialité nLPD & RGPD de Komero.',
 breadcrumbLabel: 'Informations légales',
 robots: 'noindex, follow',
 keywords: ['informations légales Komero'],
 },
 '/mentions-legales': {
 path: '/mentions-legales',
 title: 'Mentions légales | Komero',
 description:
 'Mentions légales du site komero.ch édité par Olivier PASQUIER, entrepreneur individuel (EI) et hébergé chez OVH SAS.',
 breadcrumbLabel: 'Mentions légales',
 robots: 'noindex, follow',
 keywords: ['mentions légales Komero'],
 },
 '/cgv': {
 path: '/cgv',
 title: 'Conditions Générales de Vente (CGV) | Komero',
 description:
        'CGV B2B en 8 articles des abonnements Komero Suisse en CHF (24 et 59 CHF), paiement Stripe et résiliation 1 clic.',
 breadcrumbLabel: 'CGV',
 robots: 'noindex, follow',
 keywords: ['CGV Komero Suisse'],
 },
 '/confidentialite': {
 path: '/confidentialite',
 title: 'Politique de confidentialité (nLPD & RGPD) | Komero',
 description:
 'Politique de protection des données de komero.ch conforme à la nLPD suisse et au RGPD : sous-traitants, hébergement Europe et vos droits.',
 breadcrumbLabel: 'Confidentialité',
 robots: 'noindex, follow',
 keywords: ['confidentialité Komero', 'nLPD Suisse'],
 },
 },
 de: {
 '/': {
 path: '/',
 title: 'Komero: Google-Bewertungen, Social Media & SMS — 30 Tage gratis',
 description:
 'Komero bereitet Ihre Google-Antworten, Posts und SMS bei verpassten Anrufen vor. Sie geben frei. 30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte.',
 breadcrumbLabel: 'Startseite',
 robots: 'index, follow',
 keywords: ['KI-Assistent Geschäfte Schweiz', 'Google-Bewertungen KI'],
 },
 '/gestion-fiche-google': {
 path: '/gestion-fiche-google',
 title: 'Pflege Ihres Google-Unternehmensprofils | Komero',
 description:
 'Sonderöffnungszeiten, Schweizer Feiertage, KI-Beschreibung und Beiträge auf Google Maps direkt. Ab 24 CHF/Monat.',
 breadcrumbLabel: 'Google-Profil pflegen',
 robots: 'index, follow',
 keywords: ['Google Unternehmensprofil Schweiz', 'Google Maps Öffnungszeiten'],
 },
 '/avis-google-ia': {
 path: '/avis-google-ia',
 title: 'Google-Bewertungen & lokale Sichtbarkeit | Komero',
 description:
 'Beantworten Sie Google-Bewertungen direkt (revDSG & DSGVO), erhalten Sie SMS-Alarme und verfolgen Sie Ihre lokale Sichtbarkeit.',
 breadcrumbLabel: 'Antworten auf Google-Bewertungen',
 robots: 'index, follow',
 keywords: ['Google-Bewertungen KI Schweiz', 'lokale Sichtbarkeit'],
 },
 '/reseaux-sociaux': {
 path: '/reseaux-sociaux',
 title: 'Social Media Express für lokale Geschäfte | Komero',
 description:
 'Machen Sie ein Foto im Laden: Komero schreibt den Text mit lokalen Hashtags und veröffentlicht auf Instagram und Facebook.',
 breadcrumbLabel: 'Social Media Express',
 robots: 'index, follow',
 keywords: ['Social Media lokales Geschäft Schweiz'],
 },
 '/repondeur-sms': {
 path: '/repondeur-sms-whatsapp',
 title: 'Verpasste Anrufe per SMS auffangen | Komero',
 description:
 'Anruf im Kundenandrang verpasst? Komero sendet automatisch eine freundliche SMS und bündelt Ihre SMS-Antworten auf PC und Handy.',
 breadcrumbLabel: 'Verpasste Anrufe per SMS',
 robots: 'index, follow',
 keywords: ['Auto-SMS verpasster Anruf Schweiz'],
 },
 '/repondeur-sms-whatsapp': {
 path: '/repondeur-sms-whatsapp',
 title: 'Verpasste Anrufe per SMS auffangen | Komero',
 description:
 'Anruf im Kundenandrang verpasst? Komero sendet automatisch eine freundliche SMS und bündelt Ihre SMS-Antworten auf PC und Handy.',
 breadcrumbLabel: 'Verpasste Anrufe per SMS',
 robots: 'index, follow',
 keywords: ['Auto-SMS verpasster Anruf Schweiz'],
 },
 '/campagnes-sms-flash': {
 path: '/campagnes-sms-flash',
 title: 'Flash-SMS-Aktionen in der Schweiz | Komero',
 description:
 'Verkaufen Sie Restbestände oder beleben Sie ruhige Tage mit revDSG-konformen SMS inklusive STOP an Ihre Stammkunden.',
 breadcrumbLabel: 'Flash-SMS-Aktionen',
 robots: 'index, follow',
 keywords: ['SMS-Kampagne Geschäft Schweiz', 'Flash-SMS revDSG'],
 },
 '/veille-concurrence': {
 path: '/veille-concurrence',
 title: 'KI-Sichtbarkeit & Monatsbericht | Komero',
 description:
 'Verfolgen Sie Ihre lokale Sichtbarkeit im Quartier und erhalten Sie am 1. jedes Monats Ihren Monatsbericht in CHF.',
 breadcrumbLabel: 'KI-Sichtbarkeit & Monatsbericht',
 robots: 'index, follow',
 keywords: ['lokale Sichtbarkeit Schweiz', 'Monatsbericht CHF'],
 },
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 title: 'Komero für Bäckerei & Konditorei in der Schweiz',
 description:
 'Verpasste Anrufe per SMS auffangen, Abend-Restbestände per Flash-SMS (STOP) verkaufen und lokale Sichtbarkeit stärken. Ab 24 CHF.',
 breadcrumbLabel: 'Bäckerei & Konditorei',
 robots: 'index, follow',
 keywords: ['Bäckerei Marketing Schweiz'],
 },
 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 title: 'Komero für Coiffeur & Kosmetikstudio Schweiz',
 description:
 'Auto-SMS mit Online-Buchungslink bei verpassten Anrufen, Terminlücken per Flash-SMS füllen und Vorher/Nachher auf IG, FB & Google.',
 breadcrumbLabel: 'Coiffeur & Kosmetikstudio',
 robots: 'index, follow',
 keywords: ['Coiffeur SMS verpasste Anrufe Schweiz'],
 },
 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 title: 'Komero für Restaurant & Café in der Schweiz',
 description:
 'Tagesmenü auf Instagram & Facebook posten, verpasste Tischreservationen per SMS auffangen und Google-Bewertungen pflegen. Ab 24 CHF.',
 breadcrumbLabel: 'Restaurant & Café',
 robots: 'index, follow',
 keywords: ['Restaurant Google Bewertungen Schweiz'],
 },
 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 title: 'Komero für Weinhandlung & Feinkost Schweiz',
 description:
 'Wein-Neuheiten posten, Kontakte & 5★-Bewertungen per QR (revDSG) sammeln und Degustationen per SMS füllen.',
 breadcrumbLabel: 'Weinhandlung & Feinkost',
 robots: 'index, follow',
 keywords: ['Weinhandlung Kundenbindung Schweiz'],
 },
 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 title: 'Komero für Einzelhandel & Boutique Schweiz',
 description:
 'Neuheiten auf Instagram, Facebook und Google Maps teilen, Stammkunden per SMS informieren und Bewertungen direkt beantworten.',
 breadcrumbLabel: 'Einzelhandel & Boutique',
 robots: 'index, follow',
 keywords: ['Boutique Marketing Schweiz'],
 },
 '/tarifs': {
 path: '/tarifs',
 title: 'Preise Komero Schweiz in CHF — 30 Tage gratis für die ersten 5 Geschäfte',
 description:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte ohne Kreditkarte mit automatischem Ende. Danach Basis 24 CHF/Mt. oder Premium 59 CHF/Mt.',
 breadcrumbLabel: 'Preise',
 robots: 'index, follow',
 keywords: ['Komero Preise Schweiz CHF'],
 },
 '/lancement': {
 path: '/lancement',
 title: 'Startangebot Schweiz: 30 Tage gratis ohne Kreditkarte | Komero',
 description:
 'Sichern Sie sich einen der 5 Startplätze in der Schweiz: 30 Tage gratis, ohne Kreditkarte, automatisches Ende und begleiteter Start.',
 breadcrumbLabel: 'Startangebot',
 robots: 'index, follow',
 keywords: ['Startangebot Komero Schweiz', '30 Tage gratis ohne Kreditkarte'],
 },
 '/qui-sommes-nous': {
 path: '/qui-sommes-nous',
 title: 'Über uns | Komero Schweiz — Von Praxisprofis für Geschäfte',
 description:
 'Lernen Sie Olivier Pasquier (Gründer, 15 Jahre Detailhandel in Frankreich & der Schweiz) und Mathieu Guillemot (CTO) hinter Komero kennen.',
 breadcrumbLabel: 'Über uns',
 robots: 'index, follow',
 keywords: ['Über uns Komero', 'Olivier Pasquier', 'Mathieu Guillemot'],
 },
 '/contact': {
 path: '/contact',
 title: 'Kontakt & 5-Min.-Demo — Komero Schweiz',
 description:
 'Erhalten Sie Ihren kostenlosen Quartier-Radar oder eine 5-Min.-Video-Demo in der ganzen Schweiz über contact@komero.fr oder +33 7 68 49 66 26.',
 breadcrumbLabel: 'Kontakt & Demo',
 robots: 'index, follow',
 keywords: ['Komero Demo Schweiz', 'contact@komero.fr'],
 },
 '/informations-legales': {
 path: '/informations-legales',
 title: 'Rechtliche Hinweise | Komero',
 description:
 'Impressum, B2B-AGB in CHF und Datenschutzerklärung nach Schweizer revDSG und DSGVO für komero.ch.',
 breadcrumbLabel: 'Rechtliches',
 robots: 'noindex, follow',
 keywords: ['Impressum Komero'],
 },
 '/mentions-legales': {
 path: '/mentions-legales',
 title: 'Impressum | Komero',
 description:
 'Impressum der Website komero.ch herausgegeben von Olivier PASQUIER, Einzelunternehmen (EI) und gehostet bei OVH SAS.',
 breadcrumbLabel: 'Impressum',
 robots: 'noindex, follow',
 keywords: ['Impressum Komero'],
 },
 '/cgv': {
 path: '/cgv',
 title: 'Allgemeine Geschäftsbedingungen (AGB) | Komero',
 description:
 'AGB in 8 Artikeln für Komero-Abos in CHF (24 & 59 CHF), Stripe-Zahlung und 1-Klick-Kündigung.',
 breadcrumbLabel: 'AGB',
 robots: 'noindex, follow',
 keywords: ['AGB Komero Schweiz'],
 },
 '/confidentialite': {
 path: '/confidentialite',
 title: 'Datenschutzerklärung (revDSG & DSGVO) | Komero',
 description:
 'Datenschutz auf komero.ch gemäss Schweizer revDSG und DSGVO: Auftragsbearbeiter, Hosting in Europa und Ihre Rechte.',
 breadcrumbLabel: 'Datenschutz',
 robots: 'noindex, follow',
 keywords: ['Datenschutz Komero', 'revDSG Schweiz'],
 },
 },
 en: {
 '/': {
 path: '/',
 title: 'Komero: Google Reviews, Social Media & SMS — 30 Days Free',
 description:
 'Komero drafts your Google review replies, social posts, and missed-call SMS. You approve. 30 days free for the first 5 Swiss shops, no credit card required.',
 breadcrumbLabel: 'Home',
 robots: 'index, follow',
 keywords: ['AI assistant local shops Switzerland', 'Google review replies AI'],
 },
 '/gestion-fiche-google': {
 path: '/gestion-fiche-google',
 title: 'Google Business Profile Management | Komero',
 description:
 'Special hours, Swiss public holidays, AI description, and updates synced to Google Maps effortlessly. Included from 24 CHF/month.',
 breadcrumbLabel: 'Google Business Profile',
 robots: 'index, follow',
 keywords: ['Google Business Profile Switzerland'],
 },
 '/avis-google-ia': {
 path: '/avis-google-ia',
 title: 'AI Google Reviews & Local Visibility | Komero',
 description:
 'Reply to Google reviews effortlessly (Swiss FADP & GDPR compliant), get instant SMS alerts, and track your local visibility.',
 breadcrumbLabel: 'Google Review Replies',
 robots: 'index, follow',
 keywords: ['Google reviews AI Switzerland', 'local visibility Google Maps'],
 },
 '/reseaux-sociaux': {
 path: '/reseaux-sociaux',
 title: 'Express Social Media for Local Shops | Komero',
 description:
 'Take a photo in your shop on mobile: Komero drafts the caption and local hashtags then publishes to Instagram and Facebook.',
 breadcrumbLabel: 'Express Social Media',
 robots: 'index, follow',
 keywords: ['social media local shop Switzerland'],
 },
 '/repondeur-sms': {
 path: '/repondeur-sms-whatsapp',
 title: 'Missed-Call SMS Auto-Reply | Komero',
 description:
 'Missed a call during peak hours? Komero sends a warm welcome SMS automatically and centralizes your SMS replies on desktop and mobile.',
 breadcrumbLabel: 'Missed-Call Recovery',
 robots: 'index, follow',
 keywords: ['missed call SMS Switzerland'],
 },
 '/repondeur-sms-whatsapp': {
 path: '/repondeur-sms-whatsapp',
 title: 'Missed-Call SMS Auto-Reply | Komero',
 description:
 'Missed a call during peak hours? Komero sends a warm welcome SMS automatically and centralizes your SMS replies on desktop and mobile.',
 breadcrumbLabel: 'Missed-Call Recovery',
 robots: 'index, follow',
 keywords: ['missed call SMS Switzerland'],
 },
 '/campagnes-sms-flash': {
 path: '/campagnes-sms-flash',
 title: 'Flash SMS Promo Campaigns | Komero',
 description:
 'Clear unsold stock or fill quiet hours with Swiss FADP-compliant Flash SMS campaigns with STOP opt-out to your loyal regulars.',
 breadcrumbLabel: 'Flash SMS Promo Campaigns',
 robots: 'index, follow',
 keywords: ['Flash SMS campaign Switzerland'],
 },
 '/veille-concurrence': {
 path: '/veille-concurrence',
 title: 'AI Visibility & Monthly Report | Komero',
 description:
 'Monitor your local visibility, keep an eye on neighborhood activity, and receive your monthly CHF summary on the 1st of every month.',
 breadcrumbLabel: 'AI Visibility & Monthly Report',
 robots: 'index, follow',
 keywords: ['local visibility Switzerland', 'monthly CHF report'],
 },
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 title: 'Komero for Bakeries & Pastry Shops in Switzerland',
 description:
 'Auto-text missed rush callers, sell unsold evening bags via Flash SMS (STOP), and boost local visibility in Switzerland. From 24 CHF.',
 breadcrumbLabel: 'Bakery & Pastry Shop',
 robots: 'index, follow',
 keywords: ['bakery marketing Switzerland'],
 },
 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 title: 'Komero for Hair & Beauty Salons in Switzerland',
 description:
 'Catch missed calls by SMS with your booking link, fill empty slots via Flash SMS, and post before/after photos on IG, FB & Google.',
 breadcrumbLabel: 'Hair & Beauty Salon',
 robots: 'index, follow',
 keywords: ['hair salon missed call SMS Switzerland'],
 },
 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 title: 'Komero for Restaurants & Cafés in Switzerland',
 description:
 'Post your daily special on Instagram & Facebook, save missed booking calls via SMS, and manage Google reviews in Switzerland. From 24 CHF.',
 breadcrumbLabel: 'Restaurant & Café',
 robots: 'index, follow',
 keywords: ['restaurant Google reviews Switzerland'],
 },
 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 title: 'Komero for Wine Shops & Delis in Switzerland',
 description:
 'Share new arrivals, collect 5★ Google reviews & FADP contacts via countertop QR, and fill tastings by SMS in Switzerland.',
 breadcrumbLabel: 'Wine Shop & Deli',
 robots: 'index, follow',
 keywords: ['wine shop loyalty Switzerland'],
 },
 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 title: 'Komero for Independent Boutiques in Switzerland',
 description:
 'Showcase new arrivals on Instagram, Facebook, and Google Maps, re-engage regulars by SMS, and reply to Google reviews effortlessly.',
 breadcrumbLabel: 'Independent Boutique',
 robots: 'index, follow',
 keywords: ['independent boutique marketing Switzerland'],
 },
 '/tarifs': {
 path: '/tarifs',
 title: 'Komero Switzerland Pricing in CHF — 30 Days Free for the First 5 Shops',
 description:
 '30 days free for the first 5 Swiss shops with no credit card and automatic stop. Then Essential 24 CHF/mo or Premium 59 CHF/mo.',
 breadcrumbLabel: 'Pricing',
 robots: 'index, follow',
 keywords: ['Komero Switzerland pricing CHF'],
 },
 '/lancement': {
 path: '/lancement',
 title: 'Switzerland Launch Offer: 30 Days Free, No Credit Card | Komero',
 description:
 'Reserve one of the 5 launch spots in Switzerland: 30 days free, no credit card required, automatic stop, and guided onboarding.',
 breadcrumbLabel: 'Launch Offer',
 robots: 'index, follow',
 keywords: ['Komero Switzerland launch offer', '30 days free no credit card'],
 },
 '/qui-sommes-nous': {
 path: '/qui-sommes-nous',
 title: 'About Us | Komero Switzerland — Built by Retail & Tech Specialists',
 description:
 'Meet Olivier Pasquier (founder, 15 years in specialty retail across France & Switzerland) and Mathieu Guillemot (CTO) behind Komero.',
 breadcrumbLabel: 'About Us',
 robots: 'index, follow',
 keywords: ['About Komero', 'Olivier Pasquier', 'Mathieu Guillemot'],
 },
 '/contact': {
 path: '/contact',
 title: 'Contact & 5-Min Demo — Komero Switzerland',
 description:
 'Request your free Neighborhood Radar or a 5-minute video demo anywhere in Switzerland via contact@komero.fr or +33 7 68 49 66 26.',
 breadcrumbLabel: 'Contact & Demo',
 robots: 'index, follow',
 keywords: ['Komero demo Switzerland', 'contact@komero.fr'],
 },
 '/informations-legales': {
 path: '/informations-legales',
 title: 'Legal Information | Komero',
 description:
        'Legal notice, B2B Terms of Sale in CHF, and Swiss FADP & GDPR privacy policy for komero.ch.',
 breadcrumbLabel: 'Legal Info',
 robots: 'noindex, follow',
 keywords: ['Komero legal notice'],
 },
 '/mentions-legales': {
 path: '/mentions-legales',
 title: 'Legal Notice | Komero',
 description:
 'Legal notice for komero.ch published by Olivier PASQUIER, sole proprietor (EI) and hosted by OVH SAS.',
 breadcrumbLabel: 'Legal Notice',
 robots: 'noindex, follow',
 keywords: ['Komero legal notice'],
 },
 '/cgv': {
 path: '/cgv',
      title: 'Terms of Sale (B2B CHF) | Komero',
 description:
        '8-article B2B Terms of Sale for Komero Switzerland CHF subscriptions (24 & 59 CHF), Stripe billing, and 1-click cancellation.',
      breadcrumbLabel: 'Terms of Sale',
 robots: 'noindex, follow',
      keywords: ['Komero Terms of Sale'],
 },
 '/confidentialite': {
 path: '/confidentialite',
 title: 'Privacy Policy (Swiss FADP & GDPR) | Komero',
 description:
 'Data protection policy for komero.ch under Swiss FADP and GDPR: sub-processors, European hosting, and your rights.',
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

export function getHreflangAlternates(path: RoutePath): HreflangAlternate[] {
 if (isLegalRoutePath(path)) {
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
 const copy =
 lang === 'de'
 ? {
 description:
 'KI-Assistent für unabhängige Geschäfte und Handwerker in der Schweiz: Antworten auf Google-Bewertungen, Google-Unternehmensprofil, Social Media Express, verpasste Anrufe per SMS und Flash-SMS-Aktionen. Startangebot: 30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte.',
 essentielName: 'Komero Paket Basis (24 CHF/Monat)',
 essentielDesc:
 'Antworten auf Google-Bewertungen + Pflege Ihres Google-Unternehmensprofils + Social Media Express + Starter Pack Kontakte inklusive.',
 premiumName: 'Komero Paket Premium (59 CHF/Monat)',
 premiumDesc:
 'Komplettes Basis-Paket + automatische SMS bei verpasstem Anruf + Flash-SMS-Aktionen + KI-Sichtbarkeit & Monatsbericht in CHF.',
 }
 : lang === 'en'
 ? {
 description:
 'AI assistant for independent shops and artisans in Switzerland: Google Review Replies, Google Business Profile management, Express Social Media, Missed-Call Recovery by SMS, and Flash SMS Campaigns. Launch offer: 30 days free for the first 5 Swiss shops, no credit card required.',
 essentielName: 'Komero Essential Plan (24 CHF/month)',
 essentielDesc:
 'Google Review Replies + Google Business Profile management + Express Social Media + Contacts Starter Pack included.',
 premiumName: 'Komero Premium Plan (59 CHF/month)',
 premiumDesc:
 'Full Essential Plan + automatic missed-call SMS + Flash SMS Campaigns + AI Visibility & Monthly Report in CHF.',
 }
 : {
 description:
 'Assistant IA pour commerçants et artisans indépendants en Suisse : Réponses aux Avis Google, Gestion de votre Fiche Google, Réseaux Sociaux Express, Rattrapage d’appels manqués et Campagnes Promo Flash SMS. Offre de lancement : 30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire.',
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

 if (path !== '/') {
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
