import { SITE_CONFIG, type Language } from '../config/siteConfig';

/** WhatsApp est un canal de contact avec l'équipe Komero, pas une fonction du produit. */
export const WHATSAPP_COPY: Record<
  Language,
  { message: string; short: string; long: string; cardLabel: string; cardText: string }
> = {
  fr: {
    message: 'Bonjour, je tiens un commerce en Suisse et j’aimerais en savoir plus sur Komero.',
    short: 'WhatsApp',
    long: 'Écrivez-nous sur WhatsApp',
    cardLabel: 'WhatsApp',
    cardText: 'Écrivez-nous un message',
  },
  de: {
    message: 'Guten Tag, ich führe ein Geschäft in der Schweiz und möchte mehr über Komero erfahren.',
    short: 'WhatsApp',
    long: 'Schreiben Sie uns auf WhatsApp',
    cardLabel: 'WhatsApp',
    cardText: 'Nachricht senden',
  },
  en: {
    message: 'Hello, I run a shop in Switzerland and would like to know more about Komero.',
    short: 'WhatsApp',
    long: 'Message us on WhatsApp',
    cardLabel: 'WhatsApp',
    cardText: 'Send us a message',
  },
};

export function getWhatsAppUrl(language: Language): string {
  const number = SITE_CONFIG.contactPhoneE164.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(WHATSAPP_COPY[language].message)}`;
}
