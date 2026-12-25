import { SITE_CONFIG, type Language, type SiteConfig } from '../config/siteConfig';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  includePortalAction?: boolean;
}

export interface LegalBundle {
  mentionsLegales: LegalSection[];
  cgvArticles: LegalSection[];
  confidentialite: LegalSection[];
}

export function buildLegalContent(
  config: SiteConfig = SITE_CONFIG,
  lang: Language = 'fr'
): LegalBundle {
  if (lang === 'de') {
    return {
      mentionsLegales: [
        {
          id: 'editeur',
          heading: '1. Betreiber der Website komero.ch',
          paragraphs: [
            `Die Website komero.ch wird herausgegeben von: ${config.legalIdentityFull}.`,
            'Rechtsform: Einzelunternehmen (französisches Recht — Entreprise individuelle, EI).',
            `Verantwortlich für die Veröffentlichung: ${config.legalEntityName}.`,
            `E-Mail: ${config.contactEmail} — Telefon: ${config.contactPhoneDisplay}.`,
            `Mehrwertsteuerhinweis: ${config.legalVatMention}.`,
          ],
        },
        {
          id: 'hebergement',
          heading: '2. Hosting',
          paragraphs: [
            `Die Website und die zugehörigen Dienste werden gehostet von ${config.legalHostName}, 440 N Barranca Avenue #4133, Covina, CA 91723, USA (${config.legalHostWebsite}).`,
          ],
        },
        {
          id: 'propriete',
          heading: '3. Geistiges Eigentum',
          paragraphs: [
            'Alle Inhalte der Website komero.ch (Texte, visuelle Elemente, Mockups, Logos, Quellcode, Struktur und Marke Komero) sind urheberrechtlich geschützt. Jede unbefugte Vervielfältigung oder Nutzung ist untersagt.',
          ],
        },
        {
          id: 'contact',
          heading: '4. Kontakt & Support',
          paragraphs: [
            `Bei Fragen zum Dienst, zu Ihren Daten oder zur Verwaltung Ihres Abos erreichen Sie uns unter ${config.contactEmail} oder telefonisch unter ${config.contactPhoneDisplay}.`,
          ],
        },
      ],
      cgvArticles: [
        {
          id: 'art-1',
          heading: 'Artikel 1 — Gegenstand & Geltungsbereich (B2B Schweiz)',
          paragraphs: [
            `Diese Allgemeinen Geschäftsbedingungen (AGB) regeln die vertraglichen Beziehungen zwischen ${config.legalIdentityFull} (nachfolgend « Komero ») und jedem selbstständigen Gewerbetreibenden, Handwerker oder lokalen Geschäft (nachfolgend « Kunde »), das ein Komero-Abonnement auf komero.ch abschliesst.`,
            'Die Komero-Dienste richten sich ausschliesslich an Gewerbetreibende und Unternehmen (B2B).',
          ],
        },
        {
          id: 'art-2',
          heading: 'Artikel 2 — Beschreibung der Pakete',
          paragraphs: [
            'Paket Basis: KI-Antworten auf Google-Bewertungen mit 1-Klick-Freigabe, Pflege Ihres Google-Unternehmensprofils (reguläre & Sonderöffnungszeiten, Schweizer Feiertage, KI-Beschreibung bis 750 Zeichen), Social Media Express (Instagram & Facebook), Zugang auf PC & Smartphone (PWA) sowie gratis Starter Pack Kontakte & Google-Bewertungen (QR-Code zum Ausdrucken und Aufstellen an der Theke).',
            'Paket Premium: gesamter Umfang des Pakets Basis inklusive gratis Starter Pack + Vollständigkeits-Audit & Google-Beiträge + automatische Begrüssungs-SMS bei verpassten Anrufen mit vom Geschäft gewähltem Text, Flash-SMS-Aktionen mit STOP-Hinweis, lokale Marktbeobachtung im Quartier und monatlicher Aktivitätsbericht in CHF.',
          ],
        },
        {
          id: 'art-3',
          heading: 'Artikel 3 — Preise in CHF & Zahlungsbedingungen',
          paragraphs: [
            `Die Preise werden in Schweizer Franken (CHF) angegeben: Paket Basis zu 24 CHF/Monat und Paket Premium zu 59 CHF/Monat. ${config.legalVatMention}.`,
            'Im Rahmen des Schweizer Startangebots erhalten die ersten 5 Schweizer Geschäfte 30 Tage gratis Testphase ohne Kreditkarte und mit automatischem Ende nach 30 Tagen. Danach erfolgt bei freiwilliger Weiterführung die monatliche Zahlung in CHF per Kreditkarte über den sicheren Zahlungsdienst Stripe.',
            'Bei direktem Abschluss über die Zahlungsschaltflächen auf der Preisseite beginnt das Monatsabo mit einer kostenlosen Testphase von 14 Tagen. Dafür ist eine Kreditkarte erforderlich. Ohne Kündigung vor Ablauf der 14 Tage wird der Monatspreis automatisch abgebucht und danach jeden Monat. Dieses Angebot ist nicht mit dem Startangebot von 30 Tagen kombinierbar.',
            'Nach jeder Zahlung wird automatisch eine Geschäftsrechnung in CHF per E-Mail versendet.',
          ],
        },
        {
          id: 'art-4',
          heading: 'Artikel 4 — Laufzeit, ohne Vertragsbindung & 1-Klick-Kündigung',
          paragraphs: [
            'Die monatlichen Abonnements Basis und Premium laufen ohne Mindestlaufzeit und verlängern sich monatlich stillschweigend.',
            `Sie können Ihr Abo jederzeit mit 1 Klick über Ihr Stripe-Kundenportal oder per E-Mail an ${config.subscriptionEmail} vor dem nächsten Abrechnungsdatum verwalten, ändern oder kündigen — ohne Gebühren oder Kündigungsfrist. Jeder bereits begonnene Abrechnungsmonat bleibt geschuldet.`,
          ],
          includePortalAction: true,
        },
        {
          id: 'art-5',
          heading: 'Artikel 5 — Menschliche Freigabe & Kundenverantwortung',
          paragraphs: [
            'Nur die Begrüssungs-SMS bei verpasstem Anruf (Paket Premium) wird automatisch mit einem vom Kunden gewählten Text versendet. Jede Antwort auf Google-Bewertungen, jede Aktualisierung des Google-Profils, jeder Instagram-/Facebook-Beitrag und jede Flash-SMS-Aktion wird vorab vom Kunden freigegeben.',
            'Der Kunde garantiert, für den Versand von Flash-SMS über die gültige Einwilligung (Opt-in) seiner Kontakte gemäss dem Schweizer revDSG und der DSGVO zu verfügen.',
          ],
        },
        {
          id: 'art-6',
          heading: 'Artikel 6 — Verfügbarkeit & Haftung',
          paragraphs: [
            'Komero verpflichtet sich zu einer sorgfältigen Bereitstellung der Plattform (Mittelverpflichtung). Eine Haftung für Ausfälle externer Drittplattformen (Google, Meta/Instagram, Mobilfunknetze, Stripe) ist ausgeschlossen.',
            'Soweit gesetzlich zulässig, ist die Gesamthaftung von Komero auf die vom Kunden in den letzten drei (3) Monaten bezahlten Abogebühren begrenzt.',
          ],
        },
        {
          id: 'art-7',
          heading: 'Artikel 7 — Geistiges Eigentum & Kundendaten',
          paragraphs: [
            'Die Plattform Komero, Marke, Oberfläche und Technologien bleiben ausschliessliches Eigentum von Komero. Der Kunde erhält für die Dauer seines Abos ein nicht ausschliessliches Nutzungsrecht.',
            'Die gesammelten Kundenkontakte bleiben zu 100 % Eigentum des Kunden und können jederzeit im Standardformat exportiert werden.',
          ],
        },
        {
          id: 'art-8',
          heading: 'Artikel 8 — Anwendbares Recht & Gerichtsstand',
          paragraphs: [
            'Diese AGB unterliegen dem am Geschäftssitz von Komero anwendbaren Recht, vorbehaltlich zwingender gesetzlicher Bestimmungen. Vor jedem Rechtsweg suchen die Parteien eine einvernehmliche Lösung.',
          ],
        },
      ],
      confidentialite: [
        {
          id: 'responsable',
          heading: '1. Verantwortlicher (revDSG Schweiz & DSGVO)',
          paragraphs: [
            `Verantwortlich für die Datenbearbeitung auf komero.ch ist ${config.legalIdentityFull}.`,
            `Datenschutz-Kontakt: ${config.contactEmail} — Telefon: ${config.contactPhoneDisplay}.`,
          ],
        },
        {
          id: 'donnees-collectees',
          heading: '2. Bearbeitete Daten & Zwecke',
          paragraphs: [
            'Über das Kontakt- und Demo-Formular erhebt Komero ausschliesslich die von Ihnen eingegebenen Daten (Geschäftsname, PLZ/Ort, Telefonnummer oder E-Mail je nach Formular sowie optional Branche, Anliegen und Nachricht), um Ihre Anfrage zu bearbeiten und Ihre Demo vorzubereiten.',
            'Im Rahmen des laufenden Dienstes werden die für Google-Bewertungen, Social-Media-Beiträge und SMS erforderlichen Daten gemäss revDSG (Schweiz) und DSGVO mit aktiver Anonymisierung vor der KI-Verarbeitung behandelt.',
          ],
        },
        {
          id: 'cookies-analytics',
          heading: '3. Cookies & Reichweitenmessung',
          paragraphs: [
            'Solange Sie nicht zugestimmt haben, lädt komero.ch Google Tag Manager nicht und setzt keine nicht notwendigen Cookies.',
            'Beim ersten Besuch bietet Ihnen ein Cookie-Banner drei gleichwertige Optionen: « Alle ablehnen », « Alle akzeptieren » oder « Anpassen » (Reichweitenmessung und Marketing). Erst nach Ihrer Zustimmung wird Google Tag Manager (GTM-NH87K4J4) geladen und Ihre Auswahl über Google Consent Mode v2 (analytics_storage, ad_storage, ad_user_data, ad_personalization) übermittelt.',
            'Wenn Sie der Reichweitenmessung zustimmen, misst Google Analytics Seitenaufrufe und erfolgreich abgesendete Formulare, ohne personenbezogene Angaben (Name, Telefonnummer oder E-Mail) zu übertragen.',
            'Ihre Entscheidung wird 6 Monate lokal in Ihrem Browser gespeichert und kann jederzeit über den Link « Cookies verwalten » im Footer geändert oder widerrufen werden. Bei einem Widerruf der Reichweitenmessung werden die _ga-Cookies gelöscht.',
          ],
        },
        {
          id: 'sous-traitants',
          heading: '4. Auftragsbearbeiter & Hosting',
          paragraphs: [
            'Ihre Daten werden niemals an Dritte verkauft. Die Bearbeitung erfolgt ausschliesslich durch ausgewählte technische Auftragsbearbeiter: Vercel Inc. (Website-Hosting, 440 N Barranca Avenue #4133, Covina, CA 91723, USA), Stripe (sichere Zahlungen in CHF), Make (Automatisierung) und Twilio (SMS-Versand mit STOP-Verwaltung).',
          ],
        },
        {
          id: 'conservation-droits',
          heading: '5. Aufbewahrung & Ihre Rechte (revDSG & DSGVO)',
          paragraphs: [
            'Kontaktanfragen werden höchstens 3 Jahre nach dem letzten Kontakt aufbewahrt; Rechnungsdaten gemäss gesetzlicher Aufbewahrungspflicht.',
            `Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung und Herausgabe Ihrer Daten per E-Mail an ${config.contactEmail}.`,
          ],
        },
      ],
    };
  }

  if (lang === 'en') {
    return {
      mentionsLegales: [
        {
          id: 'editeur',
          heading: '1. Publisher of komero.ch',
          paragraphs: [
            `The website komero.ch is published by: ${config.legalIdentityFull}.`,
            'Legal status: Sole proprietorship (French law — Entreprise individuelle, EI).',
            `Publication director: ${config.legalEntityName}.`,
            `Email: ${config.contactEmail} — Phone: ${config.contactPhoneDisplay}.`,
            `VAT notice: ${config.legalVatMention}.`,
          ],
        },
        {
          id: 'hebergement',
          heading: '2. Hosting',
          paragraphs: [
            `This website and its associated services are hosted by ${config.legalHostName}, 440 N Barranca Avenue #4133, Covina, CA 91723, USA (${config.legalHostWebsite}).`,
          ],
        },
        {
          id: 'propriete',
          heading: '3. Intellectual Property',
          paragraphs: [
            'All content on komero.ch (copy, visuals, mockups, logos, code, layout, and the Komero brand) is protected by intellectual property law. Any unauthorized reproduction or commercial reuse is prohibited.',
          ],
        },
        {
          id: 'contact',
          heading: '4. Contact & Support',
          paragraphs: [
            `For any question about the service, your data, or subscription management, please contact ${config.contactEmail} or call ${config.contactPhoneDisplay}.`,
          ],
        },
      ],
      cgvArticles: [
        {
          id: 'art-1',
          heading: 'Article 1 — Scope & Purpose (B2B Switzerland)',
          paragraphs: [
            `These Terms of Sale govern the contractual relationship between ${config.legalIdentityFull} (hereafter “Komero”) and any independent shopkeeper, artisan, or business (hereafter “the Client”) subscribing to Komero on komero.ch.`,
            'Komero services are strictly reserved for business professionals (B2B).',
          ],
        },
        {
          id: 'art-2',
          heading: 'Article 2 — Description of Plans',
          paragraphs: [
            'Essential Plan: AI Google Review replies with 1-click approval, Google Business Profile management (regular & special hours, Swiss public holidays, AI description up to 750 characters), Express Social Media (Instagram & Facebook), Desktop & Mobile PWA access, plus the free Contacts & Google Reviews Starter Pack (printable QR code to place on your counter).',
            'Premium Plan: Full Essential Plan including the free Starter Pack + Completeness audit & Google Posts + automatic missed-call SMS with a text chosen by the shopkeeper, Flash SMS campaigns with STOP opt-out, local competitor watch, and monthly activity report in CHF.',
          ],
        },
        {
          id: 'art-3',
          heading: 'Article 3 — CHF Pricing & Payment Terms',
          paragraphs: [
            `Prices are displayed in Swiss Francs (CHF): Essential Plan at 24 CHF/month and Premium Plan at 59 CHF/month. ${config.legalVatMention}.`,
            'Under the Switzerland launch offer, the first 5 Swiss shops receive 30 days free with no credit card required and automatic termination after 30 days. Afterwards, if the Client chooses to continue, payments are billed monthly in CHF by credit card via Stripe.',
            'When subscribing directly through the payment buttons on the pricing page, the monthly subscription starts with a 14-day free trial. A credit card is required. Unless cancelled before the 14 days end, the monthly price is charged automatically, then every month. This trial cannot be combined with the 30-day launch offer.',
            'A professional business invoice in CHF is automatically emailed after each payment.',
          ],
        },
        {
          id: 'art-4',
          heading: 'Article 4 — Duration, No Lock-In & 1-Click Cancellation',
          paragraphs: [
            'Monthly Essential and Premium subscriptions have no minimum lock-in period and renew automatically each month.',
            `You may manage, update, or cancel your subscription anytime in 1 click via the Stripe Customer Portal or by emailing ${config.subscriptionEmail} before your renewal date, with no fees or penalties. Any billing period already started remains due.`,
          ],
          includePortalAction: true,
        },
        {
          id: 'art-5',
          heading: 'Article 5 — Human Validation & Client Responsibility',
          paragraphs: [
            'Only the missed-call welcome SMS (Premium plan) is sent automatically, using a text chosen by the Client. Every Google review reply, Google Profile update, Instagram/Facebook post, and Flash SMS campaign requires the Client’s prior approval.',
            'The Client warrants that all contacts messaged via Flash SMS have provided valid opt-in consent in compliance with the Swiss FADP and GDPR.',
          ],
        },
        {
          id: 'art-6',
          heading: 'Article 6 — Availability & Liability',
          paragraphs: [
            'Komero uses reasonable efforts to keep the platform available. Komero is not liable for outages caused by third-party platforms (Google, Meta/Instagram, telecom networks, Stripe).',
            'To the fullest extent permitted by law, Komero’s aggregate financial liability is capped at the subscription fees paid by the Client over the preceding three (3) months.',
          ],
        },
        {
          id: 'art-7',
          heading: 'Article 7 — Intellectual Property & Client Data',
          paragraphs: [
            'The Komero platform, brand, interface, and software remain the exclusive property of Komero. The Client is granted a non-exclusive right of use for the duration of their subscription.',
            'Customer contacts collected by the Client remain 100% the Client’s property and can be exported in standard format at any time.',
          ],
        },
        {
          id: 'art-8',
          heading: 'Article 8 — Governing Law & Dispute Resolution',
          paragraphs: [
            'These Terms of Sale are governed by the law applicable at Komero’s place of business, subject to mandatory legal provisions. Both parties agree to seek an amicable resolution before any legal action.',
          ],
        },
      ],
      confidentialite: [
        {
          id: 'responsable',
          heading: '1. Data Controller (Swiss FADP & GDPR)',
          paragraphs: [
            `The data controller for personal data processed on komero.ch is ${config.legalIdentityFull}.`,
            `Privacy contact: ${config.contactEmail} — Phone: ${config.contactPhoneDisplay}.`,
          ],
        },
        {
          id: 'donnees-collectees',
          heading: '2. Data Collected & Purposes',
          paragraphs: [
            'Through the contact and demo request form, Komero only collects the details you submit (business name, postal code/city, mobile phone or email depending on the form, plus optional sector, topic, and message) to handle your inquiry and prepare your demonstration.',
            'Within the active platform, data needed for Google reviews, social posts, and SMS is processed strictly under the Swiss FADP and GDPR, with active anonymization before AI processing.',
          ],
        },
        {
          id: 'cookies-analytics',
          heading: '3. Cookies & Audience Measurement',
          paragraphs: [
            'Until you grant consent, komero.ch does not load Google Tag Manager and sets no non-essential cookies.',
            'On your first visit, a cookie banner offers three equal choices: “Reject all”, “Accept all”, or “Customize” (audience measurement and marketing). Only after acceptance is Google Tag Manager (GTM-NH87K4J4) loaded, passing your selection via Google Consent Mode v2 (analytics_storage, ad_storage, ad_user_data, ad_personalization).',
            'When audience measurement is enabled, Google Analytics records page views and successful form submissions without transmitting personal data (such as your name, phone number, or email).',
            'Your preference is stored locally in your browser for 6 months and can be updated or withdrawn at any time via the “Manage cookies” link in the footer. When audience measurement consent is withdrawn, _ga cookies are deleted.',
          ],
        },
        {
          id: 'sous-traitants',
          heading: '4. Sub-Processors & Hosting',
          paragraphs: [
            'Your data is never sold to third parties. It is processed exclusively by vetted technical sub-processors: Vercel Inc. (website hosting, 440 N Barranca Avenue #4133, Covina, CA 91723, USA), Stripe (secure CHF payments), Make (automation), and Twilio (SMS delivery with STOP opt-out handling).',
          ],
        },
        {
          id: 'conservation-droits',
          heading: '5. Retention & Your Rights (Swiss FADP & GDPR)',
          paragraphs: [
            'Prospect inquiries are retained for a maximum of 3 years after last contact; billing records follow statutory retention periods.',
            `You may exercise your rights of access, rectification, deletion, restriction, and portability at any time by emailing ${config.contactEmail}.`,
          ],
        },
      ],
    };
  }

  return {
    mentionsLegales: [
      {
        id: 'editeur',
        heading: '1. Éditeur du site komero.ch',
        paragraphs: [
          `Le site komero.ch est édité par : ${config.legalIdentityFull}.`,
          `Statut : ${config.legalStatus}.`,
          `Directeur de la publication : ${config.legalEntityName}.`,
          `E-mail : ${config.contactEmail} — Téléphone : ${config.contactPhoneDisplay}.`,
          `Mention TVA : ${config.legalVatMention}.`,
        ],
      },
      {
        id: 'hebergement',
        heading: '2. Hébergement',
        paragraphs: [
          `Le site et ses infrastructures associées sont hébergés par ${config.legalHostName}, ${config.legalHostAddress} (${config.legalHostWebsite}).`,
        ],
      },
      {
        id: 'propriete',
        heading: '3. Propriété intellectuelle',
        paragraphs: [
          'L’ensemble des éléments présents sur le site komero.ch (textes, visuels, maquettes interactives, logos, code source, architecture et marque Komero) est protégé par le droit de la propriété intellectuelle. Toute reproduction ou utilisation sans autorisation préalable écrite est interdite.',
        ],
      },
      {
        id: 'contact',
        heading: '4. Contact et support',
        paragraphs: [
          `Pour toute question relative au service, à vos données personnelles ou à la gestion de votre abonnement, écrivez à ${config.contactEmail} ou appelez le ${config.contactPhoneDisplay}.`,
        ],
      },
    ],
    cgvArticles: [
      {
        id: 'art-1',
        heading: 'Article 1 — Objet et champ d’application (B2B Suisse)',
        paragraphs: [
          `Les présentes Conditions Générales de Vente (CGV) régissent exclusivement les relations contractuelles entre ${config.legalIdentityFull} (ci-après « Komero ») et tout commerçant, artisan ou professionnel indépendant (ci-après « le Client ») souscrivant un abonnement Komero sur le site komero.ch.`,
          'Les services Komero sont strictement réservés à une clientèle professionnelle (B2B).',
        ],
      },
      {
        id: 'art-2',
        heading: 'Article 2 — Description des formules',
        paragraphs: [
          'Formule Essentiel : Réponses aux Avis Google avec validation en 1 clic, Gestion de votre Fiche Google (horaires réguliers et exceptionnels, jours fériés suisses, description IA jusqu’à 750 caractères), Réseaux Sociaux Express (Instagram & Facebook), accès PC & Mobile (PWA) et Starter Pack Contacts & Avis Google offert (QR code à imprimer et à poser au comptoir).',
          'Formule Premium : intégralité de la Formule Essentiel (incluant Réponses aux Avis Google, Gestion de votre Fiche Google et Starter Pack offert) + Audit de complétude & Google Posts + Rattrapage d’appels manqués par SMS automatique (texte choisi par le commerçant), Campagnes Promo Flash SMS avec mention STOP, Visibilité IA & Bilan d’activité mensuel.',
        ],
      },
      {
        id: 'art-3',
        heading: 'Article 3 — Tarifs en CHF et modalités de paiement',
        paragraphs: [
          `Les tarifs sont indiqués en francs suisses (CHF) : Formule Essentiel à 24 CHF/mois et Formule Premium à 59 CHF/mois. ${config.legalVatMention}.`,
          'Dans le cadre de l’offre de lancement, les 5 premiers commerces suisses bénéficient de 30 jours offerts, sans carte bancaire, avec arrêt automatique à la fin des 30 jours. Ensuite, si le Client choisit librement de continuer, le paiement s’effectue mensuellement en francs suisses (CHF) par carte bancaire via la plateforme de paiement sécurisée Stripe.',
          'En cas de souscription directe depuis les boutons de paiement de la page Tarifs, l’abonnement mensuel débute par un essai gratuit de 14 jours. Une carte bancaire est demandée. Sans résiliation avant la fin des 14 jours, le prix mensuel est prélevé automatiquement, puis chaque mois. Cet essai n’est pas cumulable avec l’offre de lancement de 30 jours.',
          'Une facture professionnelle en CHF est transmise automatiquement par email après chaque échéance.',
        ],
      },
      {
        id: 'art-4',
        heading: 'Article 4 — Durée, sans engagement et résiliation en 1 clic',
        paragraphs: [
          'Les abonnements mensuels Essentiel et Premium sont conclus sans engagement de durée minimale et se renouvellent tacitement chaque mois.',
          `Pour gérer, modifier ou résilier votre abonnement sans engagement en 1 clic, accédez à votre portail client Stripe ou écrivez-nous directement à ${config.subscriptionEmail} avant la date d’échéance, sans frais ni préavis. Tout mois d’abonnement entamé reste dû.`,
        ],
        includePortalAction: true,
      },
      {
        id: 'art-5',
        heading: 'Article 5 — Validation humaine et responsabilité du Client',
        paragraphs: [
          'Seul le SMS d’appel manqué (Formule Premium) part automatiquement, avec un texte choisi par le Client. Le Client valide chaque réponse aux avis Google, chaque mise à jour de Fiche Google, chaque post Instagram ou Facebook et chaque campagne SMS Flash avant publication ou envoi.',
          'Le Client garantit disposer du consentement préalable (opt-in) de ses contacts pour tout envoi de SMS promotionnels, conformément à la nLPD (Suisse) et au RGPD.',
        ],
      },
      {
        id: 'art-6',
        heading: 'Article 6 — Disponibilité et limitation de responsabilité',
        paragraphs: [
          'Komero est tenu à une obligation de moyens concernant la disponibilité de la plateforme. Sa responsabilité ne saurait être engagée en cas d’interruption imputable à un service tiers (Google, Meta/Instagram, opérateurs télécoms, Stripe).',
          'En toute hypothèse, et sauf faute lourde ou dol, la responsabilité financière totale de Komero est plafonnée au montant encaissé auprès du Client au cours des trois (3) derniers mois.',
        ],
      },
      {
        id: 'art-7',
        heading: 'Article 7 — Propriété intellectuelle et propriété des données',
        paragraphs: [
          'La plateforme Komero, la marque, le logo, l’interface et les algorithmes demeurent la propriété exclusive de Komero. Le Client bénéficie d’un droit d’utilisation personnel et non exclusif pendant la durée de son abonnement.',
          'Le fichier client constitué par le Client lui appartient à 100 % et reste exportable à tout moment au format standard.',
        ],
      },
      {
        id: 'art-8',
        heading: 'Article 8 — Droit applicable et règlement des litiges',
        paragraphs: [
          'Les présentes Conditions Générales de Vente sont soumises au droit applicable au siège de Komero, sous réserve des dispositions impératives applicables. En cas de différend, les parties s’engagent à rechercher une solution amiable avant toute procédure judiciaire.',
        ],
      },
    ],
    confidentialite: [
      {
        id: 'responsable',
        heading: '1. Responsable du traitement (nLPD Suisse & RGPD)',
        paragraphs: [
          `Le responsable du traitement des données personnelles collectées sur komero.ch est ${config.legalIdentityFull}.`,
          `Contact protection des données : ${config.contactEmail} — Téléphone : ${config.contactPhoneDisplay}.`,
        ],
      },
      {
        id: 'donnees-collectees',
        heading: '2. Données collectées et finalités',
        paragraphs: [
          'Via le formulaire de contact et de demande de démo, Komero collecte uniquement les données que vous transmettez (nom du commerce, NPA/ville, téléphone portable ou e-mail selon le formulaire, et de façon facultative secteur, sujet et message) afin de traiter votre demande et préparer votre démonstration.',
          'Dans le cadre de l’utilisation du service, les données nécessaires à la gestion de vos avis Google, réseaux sociaux et SMS sont traitées conformément à la Loi fédérale suisse sur la protection des données (nLPD) et au RGPD, avec anonymisation active avant traitement par l’IA.',
        ],
      },
      {
        id: 'cookies-analytics',
        heading: '3. Cookies et mesure d’audience',
        paragraphs: [
          'Tant que vous n’avez pas donné votre accord, le site komero.ch ne charge pas Google Tag Manager et ne dépose aucun cookie non essentiel.',
          'Lors de votre première visite, un bandeau vous propose trois choix au même niveau : « Tout refuser », « Tout accepter » ou « Personnaliser » (mesure d’audience et marketing). Ce n’est qu’après votre acceptation que Google Tag Manager (GTM-NH87K4J4) est chargé et que vos choix sont transmis via Google Consent Mode v2 (analytics_storage, ad_storage, ad_user_data, ad_personalization).',
          'Si vous acceptez la mesure d’audience, Google Analytics mesure les pages consultées et les envois de formulaires réussis sans transmettre de données personnelles (nom, téléphone ou e-mail).',
          'Votre choix est mémorisé localement dans votre navigateur pendant 6 mois et peut être modifié ou retiré à tout moment depuis le lien « Gérer mes cookies » dans le pied de page. En cas de retrait de la mesure d’audience, les cookies _ga sont supprimés.',
        ],
      },
      {
        id: 'sous-traitants',
        heading: '4. Sous-traitants et hébergement',
        paragraphs: [
          'Vos données ne sont jamais revendues à des tiers. Elles sont traitées uniquement par des sous-traitants techniques sélectionnés pour leur conformité à la nLPD et au RGPD : Vercel Inc. (hébergement du site, 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis), Stripe (paiement sécurisé en CHF), Make (automatisation) et Twilio (acheminement SMS avec gestion automatique du STOP).',
        ],
      },
      {
        id: 'conservation-droits',
        heading: '5. Conservation et exercice de vos droits (nLPD & RGPD)',
        paragraphs: [
          'Les données de contact prospects sont conservées 3 ans maximum après le dernier échange ; les données de facturation sont conservées conformément aux obligations légales comptables.',
          `Vous disposez à tout moment d’un droit d’accès, de rectification, d’effacement, de limitation et de portabilité de vos données en écrivant à ${config.contactEmail}.`,
        ],
      },
    ],
  };
}

const DEFAULT_FR_LEGAL = buildLegalContent(SITE_CONFIG, 'fr');
export const MENTIONS_LEGALES_SECTIONS = DEFAULT_FR_LEGAL.mentionsLegales;
export const CGV_ARTICLES = DEFAULT_FR_LEGAL.cgvArticles;
export const CONFIDENTIALITE_SECTIONS = DEFAULT_FR_LEGAL.confidentialite;

