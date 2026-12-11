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
  | '/contact'
  | '/a-propos'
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
export const OG_IMAGE_URL = `${SITE_ORIGIN}/assets/komero-og-1200x630.png`;
export const LOGO_IMAGE_URL = `${SITE_ORIGIN}/assets/komero-logo-header.png`;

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
      title: 'Komero : avis Google, réseaux et SMS pour commerçants',
      description:
        'Vos avis Google, votre fiche Google, vos réseaux sociaux et vos appels manqués gérés simplement avec votre validation en 1 clic. Assistant IA en Suisse.',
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
        'Horaires exceptionnels, jours fériés suisses, description IA et actualités synchronisées sur Google Maps en 1 clic. Inclus dès 19,90 CHF/mois.',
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
        'Répondez en 1 clic à vos avis Google conforme nLPD & RGPD, recevez des alertes SMS et suivez votre visibilité locale sur Google Maps.',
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
        'Rattrapez vos appels au rush par SMS, vendez vos invendus du soir par SMS Flash (STOP) et soignez votre visibilité locale en Suisse. Dès 19,90 CHF.',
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
        'Publiez votre plat du jour sur Instagram et Facebook, rattrapez les réservations par SMS et soignez vos avis Google en Suisse. Dès 19,90 CHF.',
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
        'Mettez en avant vos nouveautés sur Instagram, Facebook et Google Maps, fidélisez par SMS et gérez vos avis Google en 1 clic.',
      breadcrumbLabel: 'Boutique Indépendante',
      robots: 'index, follow',
      keywords: ['marketing boutique indépendante Suisse', 'avis Google boutique'],
    },
    '/tarifs': {
      path: '/tarifs',
      title: 'Tarifs Komero Suisse en CHF — Sans engagement',
      description:
        'Comparez Komero Essentiel (19,90 CHF/mois) et Premium (49,90 CHF/mois) sans engagement, avec Starter Pack Contacts inclus.',
      breadcrumbLabel: 'Tarifs',
      robots: 'index, follow',
      keywords: ['tarifs Komero Suisse CHF', 'abonnement 19,90 CHF', 'abonnement 49,90 CHF'],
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
    '/a-propos': {
      path: '/a-propos',
      title: 'À propos de Komero | Assistant IA pour commerçants',
      description:
        'Identité de l’éditeur Olivier PASQUIER (EI), coordonnées et présentation de Komero, assistant IA pour commerçants et artisans indépendants.',
      breadcrumbLabel: 'À propos',
      robots: 'index, follow',
      keywords: ['à propos Komero', 'Olivier PASQUIER EI', 'assistant IA commerçants'],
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
        'CGV B2B en 8 articles des abonnements Komero Suisse en CHF (19,90 et 49,90 CHF), paiement Stripe et résiliation 1 clic.',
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
      title: 'Komero: Google-Bewertungen, Social Media & SMS',
      description:
        'Google-Bewertungen, Google-Profil, Social Media und verpasste Anrufe einfach verwaltet mit Ihrer 1-Klick-Freigabe. KI-Assistent für die Schweiz.',
      breadcrumbLabel: 'Startseite',
      robots: 'index, follow',
      keywords: ['KI-Assistent Geschäfte Schweiz', 'Google-Bewertungen KI'],
    },
    '/gestion-fiche-google': {
      path: '/gestion-fiche-google',
      title: 'Pflege Ihres Google-Unternehmensprofils | Komero',
      description:
        'Sonderöffnungszeiten, Schweizer Feiertage, KI-Beschreibung und Beiträge auf Google Maps mit 1 Klick. Ab 19,90 CHF/Monat.',
      breadcrumbLabel: 'Google-Profil pflegen',
      robots: 'index, follow',
      keywords: ['Google Unternehmensprofil Schweiz', 'Google Maps Öffnungszeiten'],
    },
    '/avis-google-ia': {
      path: '/avis-google-ia',
      title: 'Google-Bewertungen & lokale Sichtbarkeit | Komero',
      description:
        'Beantworten Sie Google-Bewertungen mit 1 Klick (revDSG & DSGVO), erhalten Sie SMS-Alarme und verfolgen Sie Ihre lokale Sichtbarkeit.',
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
        'Verpasste Anrufe per SMS auffangen, Abend-Restbestände per Flash-SMS (STOP) verkaufen und lokale Sichtbarkeit stärken. Ab 19,90 CHF.',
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
        'Tagesmenü auf Instagram & Facebook posten, verpasste Tischreservationen per SMS auffangen und Google-Bewertungen pflegen. Ab 19,90 CHF.',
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
        'Neuheiten auf Instagram, Facebook und Google Maps teilen, Stammkunden per SMS informieren und Bewertungen mit 1 Klick beantworten.',
      breadcrumbLabel: 'Einzelhandel & Boutique',
      robots: 'index, follow',
      keywords: ['Boutique Marketing Schweiz'],
    },
    '/tarifs': {
      path: '/tarifs',
      title: 'Preise Komero Schweiz in CHF — Ohne Bindung',
      description:
        'Vergleichen Sie Basis (19,90 CHF/Mt.) und Premium (49,90 CHF/Mt.) ohne Vertragsbindung inklusive Starter Pack Kontakte.',
      breadcrumbLabel: 'Preise',
      robots: 'index, follow',
      keywords: ['Komero Preise Schweiz CHF'],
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
    '/a-propos': {
      path: '/a-propos',
      title: 'Über Komero | KI-Assistent für lokale Geschäfte',
      description:
        'Rechtliche Identität von Olivier PASQUIER (EI), Kontaktdaten und Vorstellung von Komero für unabhängige Geschäfte und Handwerker.',
      breadcrumbLabel: 'Über uns',
      robots: 'index, follow',
      keywords: ['Über Komero', 'Olivier PASQUIER EI'],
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
        'AGB in 8 Artikeln für Komero-Abos in CHF (19,90 & 49,90 CHF), Stripe-Zahlung und 1-Klick-Kündigung.',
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
      title: 'Komero: Google Reviews, Social Media & SMS',
      description:
        'Your Google reviews, Google Profile, social media, and missed calls managed simply with your 1-click approval. AI assistant in Switzerland.',
      breadcrumbLabel: 'Home',
      robots: 'index, follow',
      keywords: ['AI assistant local shops Switzerland', 'Google review replies AI'],
    },
    '/gestion-fiche-google': {
      path: '/gestion-fiche-google',
      title: 'Google Business Profile Management | Komero',
      description:
        'Special hours, Swiss public holidays, AI description, and updates synced to Google Maps in 1 click. Included from 19.90 CHF/month.',
      breadcrumbLabel: 'Google Business Profile',
      robots: 'index, follow',
      keywords: ['Google Business Profile Switzerland'],
    },
    '/avis-google-ia': {
      path: '/avis-google-ia',
      title: 'AI Google Reviews & Local Visibility | Komero',
      description:
        'Reply to Google reviews in 1 click (Swiss FADP & GDPR compliant), get instant SMS alerts, and track your local visibility.',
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
        'Auto-text missed rush callers, sell unsold evening bags via Flash SMS (STOP), and boost local visibility in Switzerland. From 19.90 CHF.',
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
        'Post your daily special on Instagram & Facebook, save missed booking calls via SMS, and manage Google reviews in Switzerland. From 19.90 CHF.',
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
        'Showcase new arrivals on Instagram, Facebook, and Google Maps, re-engage regulars by SMS, and reply to Google reviews in 1 click.',
      breadcrumbLabel: 'Independent Boutique',
      robots: 'index, follow',
      keywords: ['independent boutique marketing Switzerland'],
    },
    '/tarifs': {
      path: '/tarifs',
      title: 'Komero Switzerland Pricing in CHF — No Lock-In',
      description:
        'Compare Essential (19.90 CHF/mo) and Premium (49.90 CHF/mo) with no commitment and the Contacts Starter Pack included.',
      breadcrumbLabel: 'Pricing',
      robots: 'index, follow',
      keywords: ['Komero Switzerland pricing CHF'],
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
    '/a-propos': {
      path: '/a-propos',
      title: 'About Komero | AI Assistant for Local Shops',
      description:
        'Legal identity of Olivier PASQUIER (EI), contact details, and overview of Komero, AI assistant for independent shops and artisans.',
      breadcrumbLabel: 'About',
      robots: 'index, follow',
      keywords: ['About Komero', 'Olivier PASQUIER EI'],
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
        '8-article B2B Terms of Sale for Komero Switzerland CHF subscriptions (19.90 & 49.90 CHF), Stripe billing, and 1-click cancellation.',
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

export function buildOrganizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Komero',
    legalName: 'Olivier PASQUIER, entrepreneur individuel',
    url: SITE_ORIGIN,
    email: 'contact@komero.fr',
    telephone: '+33768496626',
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
            'KI-Assistent für unabhängige Geschäfte und Handwerker in der Schweiz: Antworten auf Google-Bewertungen, Google-Unternehmensprofil, Social Media Express, verpasste Anrufe per SMS und Flash-SMS-Aktionen.',
          essentielName: 'Komero Paket Basis (Monatlich CHF)',
          essentielDesc:
            'Antworten auf Google-Bewertungen + Pflege Ihres Google-Unternehmensprofils + Social Media Express + Starter Pack Kontakte inklusive.',
          premiumName: 'Komero Paket Premium (Monatlich CHF)',
          premiumDesc:
            'Komplettes Basis-Paket + automatische SMS bei verpasstem Anruf + Flash-SMS-Aktionen + KI-Sichtbarkeit & Monatsbericht in CHF.',
        }
      : lang === 'en'
        ? {
            description:
              'AI assistant for independent shops and artisans in Switzerland: Google Review Replies, Google Business Profile management, Express Social Media, Missed-Call Recovery by SMS, and Flash SMS Campaigns.',
            essentielName: 'Komero Essential Plan (Monthly CHF)',
            essentielDesc:
              'Google Review Replies + Google Business Profile management + Express Social Media + Contacts Starter Pack included.',
            premiumName: 'Komero Premium Plan (Monthly CHF)',
            premiumDesc:
              'Full Essential Plan + automatic missed-call SMS + Flash SMS Campaigns + AI Visibility & Monthly Report in CHF.',
          }
        : {
            description:
              'Assistant IA pour commerçants et artisans indépendants en Suisse : Réponses aux Avis Google, Gestion de votre Fiche Google, Réseaux Sociaux Express, Rattrapage d’appels manqués et Campagnes Promo Flash SMS.',
            essentielName: 'Komero Formule Essentiel (Mensuel CHF)',
            essentielDesc:
              'Réponses aux Avis Google + Gestion de votre Fiche Google + Réseaux Sociaux Express + Starter Pack Contacts offert.',
            premiumName: 'Komero Formule Premium (Mensuel CHF)',
            premiumDesc:
              'Tout le pack Essentiel + Rattrapage d’appels manqués par SMS + Campagnes Promo Flash SMS + Visibilité IA & Bilan mensuel en CHF.',
          };

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Komero',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    url: SITE_ORIGIN,
    description: copy.description,
    offers: [
      {
        '@type': 'Offer',
        name: copy.essentielName,
        price: '19.90',
        priceCurrency: 'CHF',
        url: `${SITE_ORIGIN}/tarifs`,
        description: copy.essentielDesc,
      },
      {
        '@type': 'Offer',
        name: copy.premiumName,
        price: '49.90',
        priceCurrency: 'CHF',
        url: `${SITE_ORIGIN}/tarifs`,
        description: copy.premiumDesc,
      },
    ],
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
