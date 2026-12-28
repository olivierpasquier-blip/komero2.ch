import type { Language } from '../config/siteConfig';
import type { FaqEntry } from '../lib/seo';

export type IndustryRoutePath =
 | '/metiers/boulangerie-patisserie'
 | '/metiers/salon-coiffure-beaute'
 | '/metiers/restaurant-cafe'
 | '/metiers/caviste-epicerie-fine'
 | '/metiers/boutique-independante';

export const INDUSTRY_ROUTE_PATHS: readonly IndustryRoutePath[] = [
 '/metiers/boulangerie-patisserie',
 '/metiers/salon-coiffure-beaute',
 '/metiers/restaurant-cafe',
 '/metiers/caviste-epicerie-fine',
 '/metiers/boutique-independante',
] as const;

export type IndustryIconId = 'bakery' | 'salon' | 'restaurant' | 'wine' | 'retail';

export interface IndustryMockupAction {
 id: string;
 tabLabel: string;
 channelTag: string;
 customerName: string;
 timestamp: string;
 incomingLabel: string;
 incomingText: string;
 aiDraftLabel: string;
 aiDraftText: string;
 metaNote: string;
 ctaIdle: string;
 ctaDone: string;
 doneSubtext: string;
}

export interface IndustryDailyMoment {
 timeBadge: string;
 title: string;
 toolBadge: string;
 beforeText: string;
 afterText: string;
 resultTag: string;
}

export interface IndustryPageCopy {
 path: IndustryRoutePath;
 icon: IndustryIconId;
 name: string;
 shortSubtitle: string;
 badge: string;
 h1: string;
 subtitle: string;
 heroHighlights: readonly [string, string, string];
 trustLine: string;
 mockup: {
 browserUrl: string;
 shopName: string;
 shopMeta: string;
 kpiA: string;
 kpiB: string;
 actions: readonly [IndustryMockupAction, IndustryMockupAction];
 };
 moments: readonly [IndustryDailyMoment, IndustryDailyMoment, IndustryDailyMoment];
 faqs: readonly [FaqEntry, FaqEntry, FaqEntry];
}

export interface IndustrySectionUi {
 radarCta: string;
 startCta: string;
 previewBadge: string;
 momentsKicker: string;
 momentsHeading: string;
 momentsSubtitle: string;
 beforeLabel: string;
 afterLabel: string;
 offerKicker: string;
 offerTitle: string;
 offerBody: string;
 offerEssentielLine: string;
 offerPremiumLine: string;
 offerRadarNote: string;
 offerFoot: string;
 faqKicker: string;
 faqHeading: string;
 otherIndustriesKicker: string;
 otherIndustriesHeading: string;
 discoverLabel: string;
}

export interface IndustryTranslationsBundle {
 ui: IndustrySectionUi;
 items: Record<IndustryRoutePath, IndustryPageCopy>;
}

export const INDUSTRY_TRANSLATIONS: Record<Language, IndustryTranslationsBundle> = {
 fr: {
 ui: {
 radarCta: 'Voir ma position face à mes voisins',
 startCta: 'Essayer 30 jours gratuitement',
 previewBadge: 'Exemple',
 momentsKicker: '3 moments du quotidien · Avant / Avec Komero',
 momentsHeading: 'Ce qui change concrètement dans votre commerce',
 momentsSubtitle:
 'Pensé pour les commerçants et artisans indépendants en Suisse. Vous gérez tout depuis votre ordinateur ou votre téléphone, entre deux clients.',
 beforeLabel: 'Avant Komero',
 afterLabel: 'Avec Komero',
 offerKicker: 'Offre de lancement Suisse · 30 jours offerts sans carte bancaire',
 offerTitle: 'Essentiel 24 CHF/mois ou Premium 59 CHF/mois — 30 jours offerts',
 offerBody:
 '30 jours offerts aux 5 premiers commerces suisses, sans carte bancaire, arrêt automatique à la fin des 30 jours. Conforme à la nLPD suisse et au RGPD européen.',
 offerEssentielLine:
 'Essentiel (24 CHF / mois) : fiche Google et jours fériés suisses, réponses aux avis Google, posts Instagram et Facebook, et QR code à poser au comptoir, offert.',
 offerPremiumLine:
 'Premium (59 CHF / mois) : tout Essentiel + SMS automatique sur appel manqué, campagnes SMS Flash (mention STOP incluse) et bilan d’activité mensuel.',
 offerRadarNote:
 'Vous voulez d’abord voir où vous vous situez face aux commerces de votre NPA ? Demandez votre bilan Google gratuit.',
 offerFoot: 'Sans engagement · Résiliable simplement · Conforme nLPD & RGPD',
 faqKicker: 'Questions fréquentes métier',
 faqHeading: 'Les réponses claires avant de démarrer en Suisse',
 otherIndustriesKicker: 'Autres métiers accompagnés en Suisse',
 otherIndustriesHeading: 'Komero s’adapte à chaque commerce de quartier',
 discoverLabel: 'Voir la page métier',
 },
 items: {
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 icon: 'bakery',
 name: 'Boulangerie & Pâtisserie',
 shortSubtitle: 'Appels du midi, paniers invendus par SMS & jours fériés suisses',
 badge: 'Boulangerie & Pâtisserie · Suisse',
 h1: 'Rattrapez chaque commande au rush du midi et écoulez vos invendus du soir simplement.',
 subtitle:
 'Pendant que vous servez au comptoir, Komero répond automatiquement par SMS aux appels manqués, vend vos paniers du soir par SMS Flash et renforce la visibilité locale de votre boulangerie dans votre NPA.',
 heroHighlights: [
 'SMS automatique sur appel manqué au rush',
 'Paniers invendus écoulés par SMS Flash',
 'QR code à poser au comptoir, offert',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts sans carte bancaire · Arrêt automatique · Conforme nLPD & RGPD',
 mockup: {
 browserUrl: 'app.komero.ch/boulangerie',
 shopName: 'Boulangerie du Lac · 1003 Lausanne',
 shopMeta: '4,9★ Google Maps · NPA 1003 · 184 clients SMS',
 kpiA: 'SMS appel manqué : Auto',
 kpiB: 'Promo Flash SMS : Prêt',
 actions: [
 {
 id: 'missed-call',
 tabLabel: 'Appel manqué (12h15)',
 channelTag: 'Répondeur SMS · Auto',
 customerName: 'Lukas M.',
 timestamp: '12h15 · Rush comptoir',
 incomingLabel: 'Appel manqué détecté + réponse client',
 incomingText:
 '« Bonjour, il vous reste une tresse au beurre et 2 tartelettes aux framboises pour 17h30 ? »',
 aiDraftLabel: 'Réponse SMS prête à valider',
 aiDraftText:
 'Bonjour Lukas, merci pour votre appel ! Votre tresse au beurre et vos 2 tartelettes sont réservées au comptoir jusqu’à 18h30. À tout à l’heure — Boulangerie du Lac.',
 metaNote: 'SMS envoyé automatiquement · Conforme nLPD',
 ctaIdle: 'Envoyer la confirmation SMS',
 ctaDone: 'Confirmation envoyée à Lukas M.',
 doneSubtext: 'Commande sauvegardée · Client rassuré sans quitter la caisse',
 },
 {
 id: 'flash-sms',
 tabLabel: 'Invendus SMS Flash (17h30)',
 channelTag: 'Promo Flash SMS · 142/150 car.',
 customerName: 'Camille R. + 183 fidèles',
 timestamp: '17h30 · Fin de journée',
 incomingLabel: 'Objectif du jour',
 incomingText:
 '8 paniers surprise pains au levain & viennoiseries du jour à écouler avant 19h00.',
 aiDraftLabel: 'Campagne SMS Flash prête (STOP inclus)',
 aiDraftText:
 'Boulangerie du Lac (1003): 8 paniers anti-gaspi du soir à 12 CHF dès 17h45. Répondez OUI pour réserver le vôtre ! STOP au 36180',
 metaNote: '132 / 150 car. · Mention STOP conforme · SMS direct',
 ctaIdle: 'Lancer le SMS Flash (184 contacts)',
 ctaDone: 'SMS Flash envoyé à 184 clients',
 doneSubtext: 'SMS Flash envoyé à vos contacts volontaires · 0 % commission',
 },
 ],
 },
 moments: [
 {
 timeBadge: '12h15 · Rush du midi',
 title: 'Appels manqués au comptoir suivis automatiquement par SMS',
 toolBadge: 'Rattrapage d’appels manqués',
 beforeText:
 'Queue jusqu’à la porte : le téléphone sonne dans le vide, les commandes de gâteaux ou de tresses partent chez le concurrent d’à côté.',
 afterText:
 'Un SMS automatique part avec le texte de votre choix (vos horaires ou votre lien) et permet au client d’écrire sa demande. Vous répondez dès que la file se calme.',
 resultTag: 'SMS d’accueil envoyé automatiquement sans interrompre le service',
 },
 {
 timeBadge: '17h30 · Paniers du soir',
 title: 'Écoulez vos invendus par SMS Flash (150 car. max + STOP)',
 toolBadge: 'Campagnes Promo Flash SMS',
 beforeText:
 'Pains spéciaux et pâtisseries du jour restent sur les étagères à la fermeture ou sont bradés avec de lourdes commissions sur des applis tierces.',
 afterText:
 'Vous envoyez simplement un SMS court conforme STOP à votre fichier clients constitué au comptoir : vos habitués du quartier passent tout récupérer.',
 resultTag: '0 % de commission · SMS direct & STOP inclus',
 },
 {
 timeBadge: 'Veille de jour férié · 2 min',
 title: 'Horaires jours fériés suisses & avis Google toujours impeccables',
 toolBadge: 'Fiche Google & Avis IA',
 beforeText:
 'À l’Ascension, Pentecôte ou au 1er Août, Google affiche de mauvais horaires et vos avis Google restent sans réponse faute de temps.',
 afterText:
 'Horaires exceptionnels mis à jour simplement sur Google Maps et réponses locales rédigées par l’IA pour renforcer votre visibilité locale.',
 resultTag: 'Signal fort Google Maps · Note 4,8★ préservée',
 },
 ],
 faqs: [
 {
 id: 'bakery-faq-1',
 question: 'Comment constituer ma liste SMS clients sans ralentir la file au comptoir ?',
 answer:
 'Un QR code à imprimer et à poser au comptoir est offert dès votre inscription (Essentiel 24 CHF/mois ou Premium 59 CHF/mois). Tous vos clients peuvent le scanner pour récolter des avis Google et, s’ils le souhaitent, s’inscrire séparément à vos SMS (conforme nLPD).',
 },
 {
 id: 'bakery-faq-2',
 question: 'Mes SMS Flash pour paniers invendus respectent-ils la loi suisse (nLPD & STOP) ?',
 answer:
 'Oui. Chaque campagne SMS est calibrée sous 150 caractères, inclut automatiquement la mention de désinscription STOP et s’adresse uniquement aux clients ayant donné leur accord explicite au comptoir.',
 },
 {
 id: 'bakery-faq-3',
 question: 'Puis-je mettre à jour mes horaires d’ouverture pour les jours fériés cantonaux ?',
 answer:
 'Oui, dès la formule Essentiel à 24 CHF/mois : vous activez ou ajustez vos horaires pour le 1er Août, le Jeûne fédéral, l’Ascension ou vos vacances annuelles simplement depuis votre téléphone, sans ouvrir la console complexe de Google.',
 },
 ],
 },

 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 icon: 'salon',
 name: 'Salon de Coiffure & Beauté',
 shortSubtitle: 'Appels au bac à shampoing, créneaux libérés par SMS & posts préparés',
 badge: 'Salon de Coiffure & Beauté · Suisse',
 h1: 'Les mains dans la couleur ? Komero répond par SMS et prépare vos posts.',
 subtitle:
 'Quand le téléphone sonne au bac à shampoing, un SMS part automatiquement avec le texte que vous avez choisi. Pour vos avis Google et vos photos avant/après, Komero prépare les brouillons : vous relisez, vous validez, rien n’est publié sans votre accord.',
 heroHighlights: [
 'SMS automatique sur appel manqué avec votre texte',
 'Clientes inscrites prévenues par SMS si un créneau se libère',
 'Avis Google et posts relus et validés par vous',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts aux 5 premiers commerces suisses · Sans carte bancaire · Arrêt automatique',
 mockup: {
 browserUrl: 'app.komero.ch/coiffure',
 shopName: 'Salon Atelier Lumière · Genève',
 shopMeta: 'Exemple · Fiche Google & boîte SMS',
 kpiA: 'Appel manqué : SMS auto',
 kpiB: 'Posts & avis : vous validez',
 actions: [
 {
 id: 'shampoo-call',
 tabLabel: 'Appel au bac',
 channelTag: 'SMS appel manqué',
 customerName: 'Elena V.',
 timestamp: 'Matin · Bac à shampoing',
 incomingLabel: 'Appel manqué + réponse reçue par SMS',
 incomingText:
 '« Bonjour ! Auriez-vous un créneau vendredi matin pour un balayage et une coupe ? »',
 aiDraftLabel: 'Réponse SMS préparée à valider',
 aiDraftText:
 'Bonjour Elena, j’étais avec une cliente. J’ai une place vendredi matin à 09h30 pour votre balayage et votre coupe. Je vous la note ? — Atelier Lumière',
 metaNote: 'Vous pouvez aussi inclure votre lien Salonkee, Planity ou Treatwell dans votre SMS.',
 ctaIdle: 'Valider et envoyer le SMS',
 ctaDone: 'SMS envoyé à Elena V.',
 doneSubtext: 'Exemple · Réponse envoyée après votre validation',
 },
 {
 id: 'before-after',
 tabLabel: 'Photo avant/après',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Camille R. (avec son accord)',
 timestamp: 'Après le brushing',
 incomingLabel: 'Photo prise au téléphone dans le salon',
 incomingText:
 'Balayage naturel et brushing souple réalisés au salon.',
 aiDraftLabel: 'Brouillon de post préparé à valider',
 aiDraftText:
 'Balayage naturel et brushing souple réalisés cette semaine au salon à Genève. Envie d’un peu de lumière pour la saison ? Prenez rendez-vous au salon ou par message. #CoiffeurGenève #Balayage',
 metaNote: 'Vous relisez et modifiez si besoin avant publication sur Instagram, Facebook et Google.',
 ctaIdle: 'Valider et publier le post',
 ctaDone: 'Post publié après validation',
 doneSubtext: 'Exemple · Publié uniquement après votre feu vert',
 },
 ],
 },
 moments: [
 {
 timeBadge: 'Au bac à shampoing',
 title: 'Un appel manqué : votre cliente reçoit votre SMS aussitôt',
 toolBadge: 'SMS d’appel manqué (Premium)',
 beforeText:
 'Les mains dans la couleur ou le shampoing, vous ne pouvez pas décrocher. La cliente raccroche et appelle un autre salon.',
 afterText:
 'Seul le SMS d’appel manqué part automatiquement, avec le texte que vous avez choisi et votre lien de prise de rendez-vous. La cliente peut aussi vous écrire sa demande par SMS.',
 resultTag: 'Vous restez avec votre cliente, le lien ne se coupe pas',
 },
 {
 timeBadge: 'Désistement de dernière minute',
 title: 'Un créneau se libère : vous prévenez vos clientes inscrites par SMS',
 toolBadge: 'SMS Flash (Premium)',
 beforeText:
 'Une cliente annule au dernier moment et le fauteuil reste vide une partie de l’après-midi.',
 afterText:
 'Vous préparez un SMS court avec la mention STOP incluse et vous l’envoyez, après relecture, aux clientes qui se sont inscrites volontairement au comptoir.',
 resultTag: 'Envoi décidé par vous à votre liste volontaire (nLPD)',
 },
 {
 timeBadge: 'Entre deux clientes',
 title: 'Vos photos avant/après et vos réponses aux avis prêtes à valider',
 toolBadge: 'Avis Google & réseaux (Essentiel)',
 beforeText:
 'Vos plus belles coupes restent dans votre téléphone et les avis Google attendent le soir, quand la journée est déjà finie.',
 afterText:
 'Vous prenez une photo au salon : Komero prépare le texte du post et les réponses à vos avis Google. Vous relisez et vous validez chaque réponse et chaque post avant publication.',
 resultTag: 'Rien n’est publié sans votre validation',
 },
 ],
 faqs: [
 {
 id: 'salon-faq-1',
 question: 'Komero fonctionne-t-il avec mon agenda en ligne (Salonkee, Planity, Treatwell) ?',
 answer:
 'Oui. Vous indiquez l’adresse de votre agenda en ligne dans Komero. Elle est intégrée au texte du SMS d’appel manqué et dans vos SMS quand un créneau se libère.',
 },
 {
 id: 'salon-faq-2',
 question: 'Est-ce que Komero publie des réponses aux avis ou des posts sans mon accord ?',
 answer:
 'Non. Chaque réponse à un avis Google et chaque post Instagram, Facebook ou Google est relu et validé par vous avant publication. Seul le SMS d’appel manqué part automatiquement, avec le texte que vous avez choisi.',
 },
 {
 id: 'salon-faq-3',
 question: 'Comment inviter mes clientes à laisser un avis Google au salon ?',
 answer:
 'Un QR code à poser au comptoir, offert dans les formules Essentiel (24 CHF/mois) et Premium (59 CHF/mois), permet à toutes vos clientes de laisser un avis Google. Une inscription SMS facultative et séparée leur est aussi proposée, conforme à la nLPD.',
 },
 ],
 },

 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 icon: 'restaurant',
 name: 'Restaurant & Café',
 shortSubtitle: 'Ardoise du jour, appels pendant le service & avis Google validés',
 badge: 'Restaurant & Café · Suisse',
 h1: 'En cuisine ou en salle ? Vos appels manqués reçoivent un SMS, vos posts vous attendent.',
 subtitle:
 'Pendant le service, un appel manqué déclenche automatiquement un SMS avec le texte que vous avez choisi. Pour votre plat du jour et vos avis Google, Komero prépare les textes : vous relisez et vous validez avant publication.',
 heroHighlights: [
 'SMS automatique sur appel manqué pendant le service',
 'Plat du jour préparé depuis une photo, validé par vous',
 'Réponses aux avis Google relues et validées avant envoi',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts aux 5 premiers commerces suisses · Sans carte bancaire · Arrêt automatique',
 mockup: {
 browserUrl: 'app.komero.ch/restaurant',
 shopName: 'Bistrot du Marché · Lausanne',
 shopMeta: 'Exemple · Plat du jour & avis Google',
 kpiA: 'Appel manqué : SMS auto',
 kpiB: 'Posts & avis : vous validez',
 actions: [
 {
 id: 'daily-dish',
 tabLabel: 'Plat du jour',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Cuisine du jour',
 timestamp: 'Avant le service de midi',
 incomingLabel: 'Photo prise au passe-plat avec votre téléphone',
 incomingText:
 'Filets de perche du lac façon meunière, pommes allumettes et salade fraîche.',
 aiDraftLabel: 'Brouillon de post préparé à valider',
 aiDraftText:
 'À l’ardoise ce midi au Bistrot du Marché : filets de perche du lac façon meunière, pommes allumettes et salade fraîche. La terrasse est ouverte pour le service de midi. #Lausanne #PlatDuJour #Bistrot',
 metaNote: 'Vous relisez et validez avant publication sur Instagram, Facebook et votre fiche Google.',
 ctaIdle: 'Valider et publier le post',
 ctaDone: 'Post publié après validation',
 doneSubtext: 'Exemple · Publié uniquement après votre feu vert',
 },
 {
 id: 'review-reply',
 tabLabel: 'Avis Google',
 channelTag: 'Réponse avis Google',
 customerName: 'Camille R.',
 timestamp: 'Après le service · Google Maps',
 incomingLabel: 'Exemple d’avis reçu sur Google',
 incomingText:
 '« Accueil chaleureux en terrasse, filets de perche très bons et service attentif pour la pause de midi. »',
 aiDraftLabel: 'Brouillon de réponse préparé à valider',
 aiDraftText:
 'Merci Camille pour votre visite au Bistrot du Marché à Lausanne. Toute l’équipe est ravie que nos filets de perche et la terrasse vous aient plu. Au plaisir de vous revoir bientôt.',
 metaNote: 'Vous relisez et modifiez si vous le souhaitez avant publication sur Google.',
 ctaIdle: 'Valider et publier la réponse',
 ctaDone: 'Réponse publiée après validation',
 doneSubtext: 'Exemple · Réponse publiée uniquement après votre accord',
 },
 ],
 },
 moments: [
 {
 timeBadge: 'Avant le service',
 title: 'Une photo du plat du jour : votre post est prêt à relire',
 toolBadge: 'Réseaux sociaux (Essentiel)',
 beforeText:
 'L’ardoise est écrite, la salle se met en place, mais personne n’a le temps de rédiger un post Instagram, Facebook et Google avant l’ouverture.',
 afterText:
 'Vous prenez une photo au passe-plat : Komero rédige le texte avec les hashtags de votre quartier. Vous relisez et vous validez avant publication.',
 resultTag: 'Chaque post est validé par vous avant publication',
 },
 {
 timeBadge: 'En plein service',
 title: 'Le téléphone sonne : votre client reçoit votre SMS aussitôt',
 toolBadge: 'SMS d’appel manqué (Premium)',
 beforeText:
 'En salle ou en cuisine, impossible de répondre au téléphone. Les clients qui veulent réserver pour le soir raccrochent et appellent ailleurs.',
 afterText:
 'Seul le SMS d’appel manqué part automatiquement, avec le texte que vous avez choisi : votre lien de réservation ou une invitation à indiquer l’heure et le nombre de couverts par SMS.',
 resultTag: 'Vous restez concentré sur la salle et la cuisine',
 },
 {
 timeBadge: 'Fin de service',
 title: 'Vos réponses aux avis Google préparées, prêtes à valider',
 toolBadge: 'Avis Google & fiche Google (Essentiel)',
 beforeText:
 'Les avis clients s’accumulent entre les deux services, et un avis mitigé peut rester sans réponse plusieurs jours.',
 afterText:
 'Komero vous prévient par SMS en cas d’avis critique et prépare une réponse adaptée à chaque avis. Vous relisez, vous validez, puis vous retournez à votre équipe.',
 resultTag: 'Chaque réponse aux avis est validée par vous',
 },
 ],
 faqs: [
 {
 id: 'resto-faq-1',
 question: 'Est-ce que Komero répond aux avis Google ou publie mes plats du jour tout seul ?',
 answer:
 'Non. Vous relisez et validez chaque réponse aux avis Google et chaque post avant publication. Seul le SMS d’appel manqué part automatiquement, avec le texte que vous avez choisi.',
 },
 {
 id: 'resto-faq-2',
 question: 'Puis-je mettre mon lien TheFork, Local.ch ou mon site dans le SMS d’appel manqué ?',
 answer:
 'Oui. Vous choisissez librement le texte de votre SMS d’appel manqué : votre lien de réservation en ligne ou une invitation à écrire l’heure et le nombre de personnes par SMS.',
 },
 {
 id: 'resto-faq-3',
 question: 'Le QR code à poser au comptoir, offert, fonctionne-t-il aussi près de la caisse ou avec l’addition ?',
 answer:
 'Oui. Le QR code à poser au comptoir, offert dès la formule Essentiel (24 CHF/mois) et en Premium (59 CHF/mois), peut se placer au comptoir, près du terminal ou sur les tables pour inviter tous vos clients à laisser un avis Google, avec une inscription SMS facultative et séparée conforme à la nLPD.',
 },
 ],
 },

 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 icon: 'wine',
 name: 'Caviste & Épicerie Fine',
 shortSubtitle: 'Photos d’arrivages, QR avis Google & soirées dégustation par SMS',
 badge: 'Caviste & Épicerie Fine · Suisse',
 h1: 'Préparez vos posts d’arrivage depuis une photo et invitez vos habitués par SMS.',
 subtitle:
 'Mettez en valeur vos crus suisses, fromages affinés et produits du terroir sur Instagram, Facebook et Google Maps, bâtissez votre fichier VIP au comptoir (nLPD) et invitez vos habitués simplement.',
 heroHighlights: [
 'Photo d’arrivage préparée en 15 s',
 'QR code avis Google & SMS facultatif au comptoir (nLPD)',
 'Invitations dégustation envoyées par SMS',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts sans carte bancaire · Arrêt automatique · Conforme nLPD & RGPD',
 mockup: {
 browserUrl: 'app.komero.ch/caviste',
 shopName: 'Cave & Épicerie du Vignoble · 1800 Vevey',
 shopMeta: '4,9★ Google Maps · 162 clients VIP SMS · NPA 1800',
 kpiA: 'Post arrivage : 15 s',
 kpiB: 'Invitation SMS : Prête',
 actions: [
 {
 id: 'tasting-sms',
 tabLabel: 'Invitation dégustation SMS',
 channelTag: 'Promo Flash SMS · 140/150 car.',
 customerName: 'Lukas M. + 161 VIP',
 timestamp: 'Jeudi 16h00 · Fichier comptoir',
 incomingLabel: 'Événement boutique à annoncer',
 incomingText:
 'Dégustation Chasselas de Lavaux & fromages d’alpage vendredi 17h30–20h00 (18 places).',
 aiDraftLabel: 'SMS VIP prêt à envoyer (STOP inclus)',
 aiDraftText:
 'Cave du Vignoble (Vevey): Vendredi 17h30, dégustation Chasselas de Lavaux & fromages d’alpage offerte aux fidèles. Répondez OUI ! STOP 36180',
 metaNote: '142 / 150 car. · Opt-in comptoir nLPD · SMS direct',
 ctaIdle: 'Inviter mes 162 clients VIP',
 ctaDone: '162 invitations SMS envoyées',
 doneSubtext: 'Invitations envoyées à vos inscrits · Mention STOP incluse',
 },
 {
 id: 'arrival-post',
 tabLabel: 'Arrivage terroir (15 s)',
 channelTag: 'IG + FB + Google Maps',
 customerName: 'Elena V. (avis 5★ récent)',
 timestamp: '10h15 · Déballage caisses',
 incomingLabel: 'Photo de bouteille & étal prise au comptoir',
 incomingText:
 'Nouveau millésime Pinot Noir du Valais & truffes fraîches en boutique cette semaine.',
 aiDraftLabel: 'Légende + hashtags locaux rédigés par l’IA',
 aiDraftText:
 'Nouvel arrivage en cave à Vevey ✨ Le nouveau millésime de Pinot Noir du Valais vient d’arriver en boutique, parfait pour vos tablées du week-end. Conseils accords sur place ! #CavisteVevey #VinsSuisses #EpicerieFine',
 metaNote: 'Publié sur Instagram, Facebook & Google Business simplement',
 ctaIdle: 'Publier l’arrivage',
 ctaDone: 'Arrivage publié sur 3 canaux',
 doneSubtext: 'Fiche Google & réseaux animés sans quitter la boutique',
 },
 ],
 },
 moments: [
 {
 timeBadge: '10h15 · Nouvel arrivage',
 title: 'Photo d’arrivage publiée en 15 s sur vos réseaux & Google',
 toolBadge: 'Réseaux Sociaux Express',
 beforeText:
 'De superbes cuvées et produits fins arrivent chaque semaine, mais seuls les passants devant la vitrine le savent.',
 afterText:
 'Photographiez la bouteille ou l’étal : Komero rédige un texte soigné avec les accords et publie sur Instagram, Facebook et Google Maps en 15 s.',
 resultTag: 'Votre arrivage partagé sur Instagram, Facebook et Google',
 },
 {
 timeBadge: 'Passage en caisse · 15 s',
 title: 'Avis Google & inscription SMS facultative au comptoir via QR code (nLPD)',
 toolBadge: 'QR code à poser au comptoir, offert',
 beforeText:
 'Après leur visite, beaucoup de clients oublient de laisser un avis Google et vous n’avez pas de moyen simple de les prévenir des arrivages.',
 afterText:
 'Grâce à votre QR code de comptoir, tous vos clients peuvent laisser un avis Google et, s’ils le souhaitent, s’inscrire séparément à votre fichier SMS conforme nLPD.',
 resultTag: 'Fichier clients propriétaire & avis Google ouverts à tous',
 },
 {
 timeBadge: 'Jeudi 16h · Soirée dégustation',
 title: 'Invitez vos habitués à vos dégustations et ventes privées par SMS',
 toolBadge: 'Campagnes Promo Flash SMS',
 beforeText:
 'Les newsletters finissent dans les spams et vos dégustations du vendredi manquent parfois de visibilité auprès de vos habitués.',
 afterText:
 'Un SMS court et élégant part à vos clients volontaires du quartier pour annoncer votre dégustation, avec mention STOP incluse.',
 resultTag: 'Invitation SMS directe avec mention STOP incluse',
 },
 ],
 faqs: [
 {
 id: 'wine-faq-1',
 question: 'Le ton des textes IA convient-il à une cave ou une épicerie fine haut de gamme ?',
 answer:
 'Oui. Lors de la mise en route (en 10 minutes), Komero calibre le ton exact de votre maison (chaleureux, terroir, gastronomique ou sobre) pour vos posts d’arrivages, vos réponses aux avis Google et vos invitations SMS.',
 },
 {
 id: 'wine-faq-2',
 question: 'Mon fichier clients SMS m’appartient-il intégralement en conformité avec la nLPD ?',
 answer:
 'Oui à 100 %. Chaque contact est collecté avec consentement explicite au comptoir (nLPD / revDSG & RGPD), jamais partagé avec des tiers et exportable à tout moment.',
 },
 {
 id: 'wine-faq-3',
 question: 'Que se passe-t-il si un client appelle pendant que je conseille en boutique ?',
 answer:
 'Avec la formule Premium (59 CHF/mois), Komero envoie un SMS automatique pour indiquer que vous êtes en conseil client et lui permettre de demander la disponibilité d’un vin ou d’un panier garni.',
 },
 ],
 },

 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 icon: 'retail',
 name: 'Boutique Indépendante',
 shortSubtitle: 'Nouveautés multi-canaux, horaires à jour & relance fidèles SMS',
 badge: 'Boutique Indépendante · Suisse',
 h1: 'Faites entrer les habitants de votre quartier en boutique en 2 minutes par jour.',
 subtitle:
 'Mode, déco, fleuriste, librairie ou concept store : Komero diffuse vos nouveautés sur Instagram, Facebook & Google, tient vos horaires exceptionnels à jour simplement et relance vos clients fidèles par SMS.',
 heroHighlights: [
 'Nouveautés publiées sur IG, FB & Google',
 'Horaires exceptionnels & fériés à jour simplement',
 'Relance clients fidèles par SMS (STOP & nLPD)',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts sans carte bancaire · Arrêt automatique · Conforme nLPD & RGPD',
 mockup: {
 browserUrl: 'app.komero.ch/boutique',
 shopName: 'Boutique L’Atelier · 2000 Neuchâtel',
 shopMeta: '4,9★ Google Maps · Fiche 96 % · 195 fidèles SMS',
 kpiA: 'IG + FB + Google : 15 s',
 kpiB: 'Horaires Maps : À jour',
 actions: [
 {
 id: 'new-collection',
 tabLabel: 'Nouveauté vitrine (15 s)',
 channelTag: 'IG + FB + Google Maps',
 customerName: 'Nouvelle vitrine',
 timestamp: '09h30 · Ouverture boutique',
 incomingLabel: 'Photo prise devant votre étalage',
 incomingText:
 'Nouvelle sélection céramique artisanale & bouquets de saison fraîchement arrivés.',
 aiDraftLabel: 'Post multi-canaux généré par Komero',
 aiDraftText:
 'Nouveauté en boutique cette semaine ! Venez découvrir notre sélection fraîchement arrivée en magasin à Neuchâtel. ✨ #CommerceLocal #Artisanat #BoutiqueDeQuartier',
 metaNote: 'Synchronisé sur Instagram, Facebook et votre Fiche Google Maps',
 ctaIdle: 'Publier sur IG, FB & Google',
 ctaDone: 'Nouveauté publiée sur 3 canaux',
 doneSubtext: 'Vitrine digitale active · Trafic local Google Maps boosté',
 },
 {
 id: 'vip-relaunch',
 tabLabel: 'Relance fidèles SMS',
 channelTag: 'Promo Flash SMS · 136/150 car.',
 customerName: 'Camille R. + 194 fidèles',
 timestamp: 'Mercredi 11h00 · Avant-première',
 incomingLabel: 'Annonce vente privée / journée calme',
 incomingText:
 'Inviter vos clientes fidèles du quartier à découvrir la nouvelle collection avec -15 %.',
 aiDraftLabel: 'SMS fidélité prêt (STOP inclus)',
 aiDraftText:
 'Boutique L’Atelier (2000): Nouvelle collection arrivée ! -15% réservés à nos fidèles jusqu’à samedi sur présentation de ce SMS. STOP 36180',
 metaNote: '138 / 150 car. · Fichier comptoir nLPD · Sans commission',
 ctaIdle: 'Envoyer à mes 195 fidèles',
 ctaDone: 'SMS envoyé à 195 clients fidèles',
 doneSubtext: 'Visites en magasin générées dès l’après-midi',
 },
 ],
 },
 moments: [
 {
 timeBadge: '09h30 · Nouvelle vitrine',
 title: 'Mise en avant des nouveautés sur Instagram, Facebook & Google',
 toolBadge: 'Réseaux Sociaux Express',
 beforeText:
 'Vous recevez de superbes pièces chaque semaine mais manquez d’heures le soir pour animer régulièrement vos réseaux et votre fiche Google.',
 afterText:
 'Une photo prise au comptoir suffit : Komero écrit une légende engageante avec hashtags locaux et publie sur les 3 plateformes en 15 s.',
 resultTag: 'Votre boutique reste présente dans l’esprit du quartier',
 },
 {
 timeBadge: 'Fériés & soldes',
 title: 'Horaires exceptionnels et fiche Google toujours à jour',
 toolBadge: 'Gestion de votre Fiche Google',
 beforeText:
 'Ouverture spéciale avant Noël, pont férié cantonal ou fermeture inventaire : un mauvais horaire sur Google fait perdre des visites.',
 afterText:
 'Vous mettez à jour vos horaires exceptionnels et votre description IA (750 car.) simplement depuis Komero, synchronisés aussitôt sur Google Maps.',
 resultTag: 'Horaires synchronisés sur votre fiche Google Maps',
 },
 {
 timeBadge: 'Jour calme',
 title: 'Relance de vos clients fidèles par SMS conforme nLPD',
 toolBadge: 'QR code de comptoir & SMS Flash',
 beforeText:
 'Face aux géants en ligne, il est difficile de faire revenir vos acheteurs d’un jour sans budget publicitaire lourd.',
 afterText:
 'Votre QR code de comptoir remplit votre fichier client volontaire et vous permet d’envoyer une offre privée directe par SMS.',
 resultTag: 'SMS privé envoyé à votre fichier clients volontaires',
 },
 ],
 faqs: [
 {
 id: 'retail-faq-1',
 question: 'Quels types de boutiques indépendantes utilisent Komero en Suisse ?',
 answer:
 'Fleuristes, boutiques de prêt-à-porter, décoration, librairies, opticiens, bijouteries, concept stores et artisans créateurs : tout commerce de proximité qui veut renforcer sa visibilité locale et fidéliser sa clientèle.',
 },
 {
 id: 'retail-faq-2',
 question: 'Faut-il des compétences en marketing ou un ordinateur spécial ?',
 answer:
 'Non. Komero s’installe en 10 minutes et fonctionne directement sur ordinateur et sur téléphone. Tout se valide simplement en 2 minutes par jour.',
 },
 {
 id: 'retail-faq-3',
 question: 'Puis-je commencer par Essentiel à 24 CHF/mois puis passer à Premium ?',
 answer:
 'Oui, sans engagement. Vous profitez de 30 jours offerts aux 5 premiers commerces suisses (sans carte bancaire, arrêt automatique à la fin des 30 jours), puis choisissez Essentiel à 24 CHF/mois ou Premium à 59 CHF/mois, modifiable ou résiliable à tout moment.',
 },
 ],
 },
 },
 },

 de: {
 ui: {
 radarCta: 'Meine Position gegenüber Nachbarn sehen',
 startCta: '30 Tage kostenlos testen',
 previewBadge: 'Beispiel',
 momentsKicker: '3 Momente aus dem Alltag · Vorher / Mit Komero',
 momentsHeading: 'Was sich in Ihrem Geschäft konkret verändert',
 momentsSubtitle:
 'Für unabhängige Geschäfte und Handwerksbetriebe in der Schweiz gemacht. Sie steuern alles am Computer oder am Handy, zwischen zwei Kunden.',
 beforeLabel: 'Ohne Komero',
 afterLabel: 'Mit Komero',
 offerKicker: 'Startangebot Schweiz · 30 Tage gratis ohne Kreditkarte',
 offerTitle: 'Basis 24 CHF/Monat oder Premium 59 CHF/Monat — 30 Tage gratis',
 offerBody:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen — revDSG- und DSGVO-konform.',
 offerEssentielLine:
 'Basis (24 CHF / Monat): Google-Profil und Schweizer Feiertage, Antworten auf Google-Bewertungen, Instagram- und Facebook-Beiträge sowie QR-Code für die Theke, gratis.',
 offerPremiumLine:
 'Premium (59 CHF / Monat): alles aus Basis + automatische SMS bei verpasstem Anruf, Flash-SMS-Aktionen (inkl. STOP) und monatlicher Aktivitätsbericht.',
 offerRadarNote:
 'Möchten Sie zuerst sehen, wo Ihr Geschäft in Ihrer PLZ gegenüber der Nachbarschaft steht? Fordern Sie Ihren kostenlosen Google-Check an.',
 offerFoot: 'Ohne Vertragsbindung · Jederzeit einfach kündbar · revDSG- & DSGVO-konform',
 faqKicker: 'Häufige Branchenfragen',
 faqHeading: 'Klare Antworten vor Ihrem Start in der Schweiz',
 otherIndustriesKicker: 'Weitere Branchen in der Schweiz',
 otherIndustriesHeading: 'Komero passt sich jedem Quartiergeschäft an',
 discoverLabel: 'Branchenseite ansehen',
 },
 items: {
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 icon: 'bakery',
 name: 'Bäckerei & Konditorei',
 shortSubtitle: 'Mittagsanrufe, Restbestände per SMS & Feiertage',
 badge: 'Bäckerei & Konditorei · Schweiz',
 h1: 'Sichern Sie jede Bestellung im Mittagsandrang und verkaufen Sie Abend-Restbestände direkt.',
 subtitle:
 'Während Sie an der Theke bedienen, beantwortet Komero verpasste Anrufe automatisch per SMS, verkauft Ihre Abend-Überraschungstüten per SMS-Flash und stärkt die lokale Sichtbarkeit Ihrer Bäckerei in Ihrer PLZ.',
 heroHighlights: [
 'Auto-SMS bei verpasstem Anruf im Mittagsandrang',
 'Restbestände am Abend per SMS-Flash verkaufen',
 'QR-Code für die Theke, gratis',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis ohne Kreditkarte · Automatischer Stopp · revDSG- & DSGVO-konform',
 mockup: {
 browserUrl: 'app.komero.ch/baeckerei',
 shopName: 'Bäckerei Sonnenschein · 8008 Zürich',
 shopMeta: '4,9★ Google Maps · PLZ 8008 · 184 SMS-Stammkunden',
 kpiA: 'Anruf-SMS: Auto',
 kpiB: 'SMS-Flash: Bereit',
 actions: [
 {
 id: 'missed-call',
 tabLabel: 'Verpasster Anruf (12:15)',
 channelTag: 'SMS-Antwort · Auto',
 customerName: 'Lukas M.',
 timestamp: '12:15 · Mittagsandrang',
 incomingLabel: 'Verpasster Anruf + Kundenantwort',
 incomingText:
 '«Grüezi, haben Sie noch einen Butterzopf und 2 Himbeertörtli für 17:30 Uhr zum Zurücklegen?»',
 aiDraftLabel: 'SMS-Antwort bereit',
 aiDraftText:
 'Grüezi Lukas, danke für Ihren Anruf! Ihr Butterzopf und 2 Himbeertörtli liegen bis 18:30 Uhr an der Theke bereit. Bis später — Bäckerei Sonnenschein.',
 metaNote: 'Automatische Begrüssungs-SMS · revDSG-konform',
 ctaIdle: 'Bestätigung per SMS senden',
 ctaDone: 'SMS an Lukas M. gesendet',
 doneSubtext: 'Bestellung gesichert ohne die Kasse zu verlassen',
 },
 {
 id: 'flash-sms',
 tabLabel: 'Restbestände SMS (17:30)',
 channelTag: 'SMS-Flash · 138/150 Zeichen',
 customerName: 'Camille R. + 183 Kunden',
 timestamp: '17:30 · Feierabend',
 incomingLabel: 'Tagesziel vor Ladenschluss',
 incomingText:
 '8 Anti-Foodwaste-Säckli mit Sauerteigbrot & Gebäck vor 19:00 Uhr im Quartier verkaufen.',
 aiDraftLabel: 'SMS-Flash-Kampagne bereit (inkl. STOP)',
 aiDraftText:
 'Bäckerei Sonnenschein (8008): 8 frische Abend-Säckli für 12 CHF ab 17:45! Mit JA antworten zum Reservieren. STOP an 36180',
 metaNote: '125 / 150 Zeichen · STOP-Vermerk inklusive · Direkte SMS',
 ctaIdle: 'SMS-Flash starten (184 Kontakte)',
 ctaDone: 'SMS-Flash an 184 Kunden gesendet',
 doneSubtext: 'SMS-Flash an Ihre Kontakte gesendet · 0 % Kommission',
 },
 ],
 },
 moments: [
 {
 timeBadge: '12:15 · Mittagsandrang',
 title: 'Verpasste Anrufe an der Theke automatisch per SMS beantworten',
 toolBadge: 'Verpasste Anrufe auffangen',
 beforeText:
 'Schlange bis zur Tür: Das Telefon klingelt ins Leere und Torten- oder Zopfbestellungen landen bei der Konkurrenz.',
 afterText:
 'Automatisch geht eine SMS mit Ihrem gewählten Text raus, sodass Kunden ihr Anliegen schreiben können. Sie antworten, sobald Ruhe einkehrt.',
 resultTag: 'Begrüssungs-SMS automatisch gesendet ohne Unterbrechung',
 },
 {
 timeBadge: '17:30 · Abend-Restbestände',
 title: 'Restbestände per SMS-Flash verkaufen (max. 150 Zeichen + STOP)',
 toolBadge: 'Flash-SMS-Aktionen',
 beforeText:
 'Spezialbrote und Patisserie bleiben am Abend liegen oder müssen mit hohen App-Provisionen abgegeben werden.',
 afterText:
 'Ein kurzer, revDSG-konformer SMS-Flash an Ihre eigene Theken-Kundenliste genügt: Ihre Quartier-Stammkunden holen alles direkt ab.',
 resultTag: '0 % Provision · Direkte SMS inkl. STOP',
 },
 {
 timeBadge: 'Vor Feiertagen · 2 Min.',
 title: 'Schweizer Feiertage & Google-Bewertungen immer aktuell',
 toolBadge: 'Google-Profil & KI-Bewertungen',
 beforeText:
 'An Auffahrt, Pfingsten oder am 1. August zeigt Google falsche Zeiten und Google-Bewertungen bleiben unbeantwortet.',
 afterText:
 'Sonderöffnungszeiten direkt auf Google Maps synchronisiert und lokale KI-Antworten für mehr Sichtbarkeit vor Ort.',
 resultTag: 'Starkes Google-Maps-Signal · 4,8★-Schnitt geschützt',
 },
 ],
 faqs: [
 {
 id: 'bakery-faq-1',
 question: 'Wie baue ich meine SMS-Kundenliste auf, ohne die Schlange an der Theke aufzuhalten?',
 answer:
 'Ein QR-Code zum Ausdrucken und Aufstellen an der Theke ist bei jedem Abo gratis dabei (Basis 24 CHF/Mt. oder Premium 59 CHF/Mt.). Alle Kunden können ihn scannen, um eine Google-Bewertung abzugeben, und sich — wenn sie es wünschen — in einem separaten Schritt revDSG-konform für Ihre SMS anmelden.',
 },
 {
 id: 'bakery-faq-2',
 question: 'Sind SMS-Flash-Aktionen für Abend-Restbestände in der Schweiz (revDSG) zulässig?',
 answer:
 'Ja. Jede SMS bleibt unter 150 Zeichen, enthält automatisch den STOP-Abmeldehinweis und geht ausschliesslich an Stammkunden mit dokumentiertem Opt-in.',
 },
 {
 id: 'bakery-faq-3',
 question: 'Kann ich kantonale Feiertage und Betriebsferien direkt am Handy anpassen?',
 answer:
 'Ja, bereits ab dem Basis-Paket für 24 CHF/Monat: Aktualisieren Sie 1. August, Auffahrt, Pfingstmontag oder Ferien direkt — ganz ohne komplizierte Google-Menüs.',
 },
 ],
 },

 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 icon: 'salon',
 name: 'Coiffeur & Kosmetikstudio',
 shortSubtitle: 'Anrufe am Waschbecken, freie Termine per SMS & vorbereitete Beiträge',
 badge: 'Coiffeur & Kosmetikstudio · Schweiz',
 h1: 'Hände in der Farbe? Komero antwortet per SMS und bereitet Ihre Beiträge vor.',
 subtitle:
 'Wenn das Telefon am Waschbecken klingelt, geht automatisch eine SMS mit Ihrem gewählten Text raus. Ihre Antworten auf Google-Bewertungen und Vorher/Nachher-Beiträge bereitet Komero vor: Sie lesen gegen, Sie geben frei, nichts erscheint ohne Ihr Okay.',
 heroHighlights: [
 'Automatische SMS bei verpasstem Anruf mit Ihrem Text',
 'Angemeldete Kundinnen per SMS bei freien Terminen informieren',
 'Google-Antworten und Beiträge von Ihnen geprüft und freigegeben',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis für die ersten 5 Schweizer Geschäfte · Ohne Kreditkarte · Automatischer Stopp',
 mockup: {
 browserUrl: 'app.komero.ch/coiffeur',
 shopName: 'Coiffeur Atelier Seefeld · Zürich',
 shopMeta: 'Beispiel · Google-Profil & SMS-Posteingang',
 kpiA: 'Verpasster Anruf: Auto-SMS',
 kpiB: 'Posts & Antworten: Sie geben frei',
 actions: [
 {
 id: 'shampoo-call',
 tabLabel: 'Anruf am Waschbecken',
 channelTag: 'SMS bei verpasstem Anruf',
 customerName: 'Elena V.',
 timestamp: 'Vormittag · Am Waschbecken',
 incomingLabel: 'Verpasster Anruf + Antwort per SMS',
 incomingText:
 '«Grüezi! Haben Sie am Freitagmorgen noch einen Termin für Balayage und Schneiden frei?»',
 aiDraftLabel: 'SMS-Antwort zur Freigabe vorbereitet',
 aiDraftText:
 'Grüezi Elena, ich war gerade bei einer Kundin. Am Freitag um 09:30 Uhr ist noch ein Termin für Balayage und Schneiden frei. Soll ich ihn für Sie eintragen? — Atelier Seefeld',
 metaNote: 'Sie können auch Ihren Salonkee-, Planity- oder Treatwell-Link in die SMS einfügen.',
 ctaIdle: 'Prüfen und SMS senden',
 ctaDone: 'SMS an Elena V. gesendet',
 doneSubtext: 'Beispiel · Antwort nach Ihrer Freigabe gesendet',
 },
 {
 id: 'before-after',
 tabLabel: 'Vorher/Nachher-Foto',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Camille R. (mit Einverständnis)',
 timestamp: 'Nach dem Styling',
 incomingLabel: 'Handyfoto direkt im Salon aufgenommen',
 incomingText:
 'Natürliches Balayage und weiches Styling im Salon.',
 aiDraftLabel: 'Beitragsentwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Natürliches Balayage und weiches Styling diese Woche in unserem Salon in Zürich. Lust auf frisches Licht im Haar? Melden Sie sich im Salon oder per Nachricht. #CoiffeurZürich #Balayage',
 metaNote: 'Sie lesen kurz gegen und passen bei Bedarf an, bevor auf Instagram, Facebook und Google gepostet wird.',
 ctaIdle: 'Prüfen und Beitrag veröffentlichen',
 ctaDone: 'Beitrag nach Freigabe veröffentlicht',
 doneSubtext: 'Beispiel · Erst nach Ihrer Freigabe veröffentlicht',
 },
 ],
 },
 moments: [
 {
 timeBadge: 'Am Waschbecken',
 title: 'Verpasster Anruf: Ihre Kundin erhält sofort Ihre SMS',
 toolBadge: 'SMS bei verpasstem Anruf (Premium)',
 beforeText:
 'Mit Farbe oder Shampoo an den Händen können Sie nicht abnehmen. Die Kundin legt auf und ruft den nächsten Salon an.',
 afterText:
 'Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem gewählten Text und Ihrem Buchungslink. Die Kundin kann ihren Terminwunsch auch direkt per SMS schreiben.',
 resultTag: 'Sie bleiben bei Ihrer Kundin, der Kontakt reisst nicht ab',
 },
 {
 timeBadge: 'Kurzfristige Absage',
 title: 'Ein Termin wird frei: Sie informieren angemeldete Kundinnen per SMS',
 toolBadge: 'Flash-SMS (Premium)',
 beforeText:
 'Eine Kundin sagt kurzfristig ab und der Stuhl bleibt am Nachmittag leer.',
 afterText:
 'Sie bereiten eine kurze SMS mit STOP-Hinweis vor und senden sie nach Ihrer Prüfung an die Kundinnen, die sich freiwillig an der Theke eingetragen haben.',
 resultTag: 'Sie entscheiden selbst über den Versand an Ihre freiwillige Liste (revDSG)',
 },
 {
 timeBadge: 'Zwischen zwei Kundinnen',
 title: 'Vorher/Nachher-Fotos und Antworten auf Bewertungen zur Freigabe bereit',
 toolBadge: 'Google-Bewertungen & Social Media (Basis)',
 beforeText:
 'Ihre schönsten Frisuren bleiben auf dem Handy liegen und Google-Bewertungen warten bis nach Feierabend.',
 afterText:
 'Sie machen ein Foto im Salon: Komero bereitet den Beitragstext und die Antworten auf Ihre Google-Bewertungen vor. Sie lesen jede Antwort und jeden Beitrag gegen und geben sie vor der Veröffentlichung frei.',
 resultTag: 'Nichts wird ohne Ihre Freigabe veröffentlicht',
 },
 ],
 faqs: [
 {
 id: 'salon-faq-1',
 question: 'Funktioniert Komero mit meinem Online-Kalender (Salonkee, Planity, Treatwell)?',
 answer:
 'Ja. Sie hinterlegen die Adresse Ihres Online-Kalenders in Komero. Sie wird in den Text Ihrer SMS bei verpasstem Anruf und in Ihre SMS bei freien Terminen übernommen.',
 },
 {
 id: 'salon-faq-2',
 question: 'Veröffentlicht Komero Antworten auf Bewertungen oder Beiträge ohne meine Zustimmung?',
 answer:
 'Nein. Jede Antwort auf eine Google-Bewertung und jeder Beitrag auf Instagram, Facebook oder Google wird von Ihnen gegengelesen und freigegeben. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem gewählten Text.',
 },
 {
 id: 'salon-faq-3',
 question: 'Wie lade ich meine Kundinnen im Salon zu einer Google-Bewertung ein?',
 answer:
 'Ein QR-Code für die Theke, gratis in Basis (24 CHF/Monat) und Premium (59 CHF/Monat) enthalten, lädt alle Kundinnen zu einer Google-Bewertung ein. Separat und freiwillig können sie sich revDSG-konform für Ihre SMS-Liste eintragen.',
 },
 ],
 },

 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 icon: 'restaurant',
 name: 'Restaurant & Café',
 shortSubtitle: 'Tagesmenü, Anrufe im Service & freigegebene Google-Antworten',
 badge: 'Restaurant & Café · Schweiz',
 h1: 'In der Küche oder im Service? Verpasste Anrufe erhalten eine SMS, Ihre Beiträge warten auf Sie.',
 subtitle:
 'Während des Service löst ein verpasster Anruf automatisch eine SMS mit Ihrem gewählten Text aus. Für Ihr Tagesmenü und Ihre Google-Bewertungen bereitet Komero die Texte vor: Sie lesen gegen und geben vor der Veröffentlichung frei.',
 heroHighlights: [
 'Automatische SMS bei verpasstem Anruf im Service',
 'Tagesmenü aus einem Foto vorbereitet, von Ihnen freigegeben',
 'Antworten auf Google-Bewertungen vor Veröffentlichung geprüft',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis für die ersten 5 Schweizer Geschäfte · Ohne Kreditkarte · Automatischer Stopp',
 mockup: {
 browserUrl: 'app.komero.ch/restaurant',
 shopName: 'Bistro am Marktplatz · Basel',
 shopMeta: 'Beispiel · Tagesmenü & Google-Bewertungen',
 kpiA: 'Verpasster Anruf: Auto-SMS',
 kpiB: 'Posts & Antworten: Sie geben frei',
 actions: [
 {
 id: 'daily-dish',
 tabLabel: 'Tagesmenü',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Küche',
 timestamp: 'Vor dem Mittagsservice',
 incomingLabel: 'Handyfoto direkt am Pass aufgenommen',
 incomingText:
 'Knusprige Eglifilets mit Tartarsauce, Salzkartoffeln und frischem Tagessalat.',
 aiDraftLabel: 'Beitragsentwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Heute Mittag auf der Tafel im Bistro am Marktplatz: knusprige Eglifilets mit hausgemachter Tartarsauce und frischem Tagessalat. Die Terrasse ist zum Mittagessen offen. #Basel #Tagesmenü #Bistro',
 metaNote: 'Sie lesen gegen und geben frei, bevor auf Instagram, Facebook und Google gepostet wird.',
 ctaIdle: 'Prüfen und Beitrag veröffentlichen',
 ctaDone: 'Beitrag nach Freigabe veröffentlicht',
 doneSubtext: 'Beispiel · Erst nach Ihrer Freigabe veröffentlicht',
 },
 {
 id: 'review-reply',
 tabLabel: 'Google-Bewertung',
 channelTag: 'Antwort Google-Bewertung',
 customerName: 'Camille R.',
 timestamp: 'Nach dem Service · Google Maps',
 incomingLabel: 'Beispiel einer Google-Bewertung',
 incomingText:
 '«Herzlicher Empfang auf der Terrasse, feine Eglifilets und aufmerksamer Service für die Mittagspause.»',
 aiDraftLabel: 'Antwortentwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Herzlichen Dank, Camille, für Ihren Besuch im Bistro am Marktplatz in Basel. Unser ganzes Team freut sich, dass Ihnen die Eglifilets und unsere Terrasse gefallen haben. Bis bald!',
 metaNote: 'Sie lesen kurz gegen und ändern bei Bedarf, bevor die Antwort auf Google erscheint.',
 ctaIdle: 'Prüfen und Antwort veröffentlichen',
 ctaDone: 'Antwort nach Freigabe veröffentlicht',
 doneSubtext: 'Beispiel · Erst nach Ihrer Zustimmung veröffentlicht',
 },
 ],
 },
 moments: [
 {
 timeBadge: 'Vor dem Service',
 title: 'Ein Foto vom Tagesmenü: Ihr Beitrag liegt bereit zum Gegenlesen',
 toolBadge: 'Social Media (Basis)',
 beforeText:
 'Die Tafel ist geschrieben, die Tische sind gedeckt, aber vor dem Mittagsservice fehlt die Zeit für Instagram, Facebook und Google.',
 afterText:
 'Sie machen ein Foto am Pass: Komero schreibt den Text mit lokalen Hashtags. Sie lesen gegen und geben frei, bevor der Beitrag veröffentlicht wird.',
 resultTag: 'Jeder Beitrag wird von Ihnen vor der Veröffentlichung freigegeben',
 },
 {
 timeBadge: 'Mitten im Service',
 title: 'Das Telefon klingelt: Ihr Gast erhält sofort Ihre SMS',
 toolBadge: 'SMS bei verpasstem Anruf (Premium)',
 beforeText:
 'Im Service oder in der Küche können Sie nicht ans Telefon gehen. Gäste für den Abend legen auf und reservieren anderswo.',
 afterText:
 'Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem gewählten Text: Ihrem Reservationslink oder der Einladung, Uhrzeit und Personenzahl per SMS zu schreiben.',
 resultTag: 'Sie bleiben ganz beim Service und bei der Küche',
 },
 {
 timeBadge: 'Nach dem Service',
 title: 'Ihre Antworten auf Google-Bewertungen vorbereitet und prüfbereit',
 toolBadge: 'Google-Bewertungen & Profil (Basis)',
 beforeText:
 'Zwischen Mittag und Abend bleiben Bewertungen liegen, und eine kritische Rückmeldung fällt erst Tage später auf.',
 afterText:
 'Bei einer kritischen Bewertung erhalten Sie sofort eine SMS, und Komero bereitet für jede Bewertung eine passende Antwort vor. Sie lesen gegen, Sie geben frei.',
 resultTag: 'Jede Bewertungsantwort wird von Ihnen freigegeben',
 },
 ],
 faqs: [
 {
 id: 'resto-faq-1',
 question: 'Antwortet Komero selbstständig auf Google-Bewertungen oder postet mein Tagesmenü allein?',
 answer:
 'Nein. Sie lesen jede Antwort auf eine Google-Bewertung und jeden Beitrag vor der Veröffentlichung gegen und geben sie frei. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem gewählten Text.',
 },
 {
 id: 'resto-faq-2',
 question: 'Kann ich meinen TheFork-, Local.ch- oder Website-Link in der SMS bei verpasstem Anruf verwenden?',
 answer:
 'Ja. Sie wählen den Text Ihrer SMS bei verpasstem Anruf frei: mit Ihrem Online-Reservationslink oder mit der Einladung, Uhrzeit und Personenzahl direkt per SMS zu schreiben.',
 },
 {
 id: 'resto-faq-3',
 question: 'Funktioniert der QR-Code für die Theke, gratis, auch an der Kasse oder mit der Rechnung?',
 answer:
 'Ja. Der QR-Code für die Theke, gratis in Basis (24 CHF/Monat) und Premium (59 CHF/Monat) enthalten, passt an die Theke, neben das Kartengerät oder auf den Tisch, um alle Gäste zu einer Google-Bewertung einzuladen — mit separater, freiwilliger SMS-Anmeldung gemäss revDSG.',
 },
 ],
 },

 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 icon: 'wine',
 name: 'Weinhandlung & Feinkost',
 shortSubtitle: 'Neuheiten-Fotos, QR Google-Bewertungen & Degustations-SMS',
 badge: 'Weinhandlung & Feinkost · Schweiz',
 h1: 'Bereiten Sie Neuheiten-Posts aus einem Foto vor und laden Sie Stammkunden per SMS ein.',
 subtitle:
 'Zeigen Sie neue Jahrgänge, Alpkäse und Spezialitäten auf Instagram, Facebook & Google Maps, laden Sie alle Kunden an der Theke zu Google-Bewertungen ein und bauen Sie separat Ihre freiwillige VIP-SMS-Liste (revDSG) auf.',
 heroHighlights: [
 'Neuheiten-Foto in 15 Sek. vorbereitet',
 'QR-Code Google-Bewertungen & optionale SMS (revDSG)',
 'Degustations-Einladungen per SMS-Flash',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis ohne Kreditkarte · Automatischer Stopp · revDSG- & DSGVO-konform',
 mockup: {
 browserUrl: 'app.komero.ch/weinhandlung',
 shopName: 'Wein & Feinkost Rebberg · 3011 Bern',
 shopMeta: '4,9★ Google Maps · 162 VIP-SMS-Kontakte · PLZ 3011',
 kpiA: 'Neuheiten-Post: 15 Sek.',
 kpiB: 'SMS-Einladung: Bereit',
 actions: [
 {
 id: 'tasting-sms',
 tabLabel: 'Degustation per SMS',
 channelTag: 'SMS-Flash · 139/150 Zeichen',
 customerName: 'Lukas M. + 161 VIPs',
 timestamp: 'Donnerstag 16:00 · Kundenliste',
 incomingLabel: 'Laden-Event ankündigen',
 incomingText:
 'Degustation Walliser Pinot Noir & gereifter Alpkäse am Freitag 17:30–20:00 (18 Plätze).',
 aiDraftLabel: 'VIP-SMS bereit (inkl. STOP)',
 aiDraftText:
 'Wein & Feinkost Rebberg (3011): Fr 17:30 gratis Degustation Walliser Pinot Noir & Alpkäse für Stammkunden! Mit JA reservieren. STOP 36180',
 metaNote: '140 / 150 Zeichen · revDSG Opt-in · Direkte SMS',
 ctaIdle: '162 VIP-Kunden einladen',
 ctaDone: '162 SMS-Einladungen gesendet',
 doneSubtext: 'Einladungen an Ihre Kontakte gesendet · STOP-Hinweis inklusive',
 },
 {
 id: 'arrival-post',
 tabLabel: 'Neuer Jahrgang (15 Sek.)',
 channelTag: 'IG + FB + Google Maps',
 customerName: 'Elena V. (5★-Bewertung)',
 timestamp: '10:15 · Wareneingang',
 incomingLabel: 'Foto der Flasche an der Theke',
 incomingText:
 'Frisch eingetroffen: Walliser Petite Arvine & handwerkliche Trüffel-Spezialitäten.',
 aiDraftLabel: 'KI-Text & lokale Hashtags bereit',
 aiDraftText:
 'Frisch im Keller in Bern eingetroffen ✨ Der neue Jahrgang Petite Arvine aus dem Wallis wartet auf Ihre Wochenend-Tafel. Persönliche Beratung direkt im Laden! #WeinhandlungBern #SchweizerWein #Feinkost',
 metaNote: 'Direkt auf Instagram, Facebook & Google-Profil veröffentlicht',
 ctaIdle: 'Neuheit direkt posten',
 ctaDone: 'Auf allen 3 Kanälen live',
 doneSubtext: 'Google-Profil & Social Media aktuell ohne Mehraufwand',
 },
 ],
 },
 moments: [
 {
 timeBadge: '10:15 · Wareneingang',
 title: 'Foto neuer Weine & Delikatessen in 15 Sek. veröffentlichen',
 toolBadge: 'Social Media Express',
 beforeText:
 'Jede Woche treffen besondere Tropfen und Spezialitäten ein, doch nur zufällige Laufkundschaft erfährt davon.',
 afterText:
 'Flasche oder Theke fotografieren: Komero schreibt Genusstipps mit lokalen Hashtags und postet in 15 Sek. auf Instagram, Facebook & Google.',
 resultTag: 'Ihre Neuheit geteilt auf Instagram, Facebook & Google',
 },
 {
 timeBadge: 'An der Kasse · 15 Sek.',
 title: 'Google-Bewertungen & freiwillige SMS-Anmeldung per QR-Code (revDSG)',
 toolBadge: 'QR-Code für die Theke, gratis',
 beforeText:
 'Nach dem Besuch vergessen viele Kunden, eine Google-Bewertung zu schreiben, und es fehlt ein einfacher Weg für Neuheiten-Infos.',
 afterText:
 'Mit Ihrem Theken-QR-Code laden Sie alle Kunden zu einer Google-Bewertung ein und bieten separat eine freiwillige, revDSG-konforme SMS-Anmeldung an.',
 resultTag: 'Eigene Stammkunden-Datenbank & offene Google-Bewertungen',
 },
 {
 timeBadge: 'Donnerstag 16:00 · Event',
 title: 'Laden Sie Stammkunden per SMS zu Degustationen ein',
 toolBadge: 'Flash-SMS-Aktionen',
 beforeText:
 'E-Mail-Newsletter gehen im Postfach unter und Degustationen bleiben bei Stammkunden manchmal unbemerkt.',
 afterText:
 'Eine kurze, stilvolle SMS erreicht Ihre freiwillig angemeldeten Stammkunden direkt, inklusive STOP-Hinweis.',
 resultTag: 'Direkte SMS-Einladung mit STOP-Hinweis inklusive',
 },
 ],
 faqs: [
 {
 id: 'wine-faq-1',
 question: 'Passt der Schreibstil der KI zu einer gehobenen Weinhandlung oder Feinkost-Boutique?',
 answer:
 'Ja. Bei der 10-minütigen Einrichtung legen Sie den genauen Ton Ihres Hauses fest (fachkundig, genussvoll, persönlich oder schlicht) — für Posts, Bewertungsantworten und VIP-SMS.',
 },
 {
 id: 'wine-faq-2',
 question: 'Gehört meine SMS-Kundenliste vollständig mir und entspricht sie dem revDSG?',
 answer:
 'Zu 100 %. Jeder Kontakt wird mit klarem Einverständnis an der Theke erfasst (Schweizer revDSG & DSGVO), nie weitergegeben und bleibt jederzeit exportierbar.',
 },
 {
 id: 'wine-faq-3',
 question: 'Was passiert bei Anrufen während einer intensiven Kundenberatung?',
 answer:
 'Im Premium-Paket (59 CHF/Monat) sendet Komero automatisch eine höfliche SMS, damit Kunden ihren Weinwunsch oder Geschenkkorb direkt schriftlich anfragen können.',
 },
 ],
 },

 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 icon: 'retail',
 name: 'Einzelhandel & Boutique',
 shortSubtitle: 'Neuheiten überall live, 1-Klick-Zeiten & Stammkunden-SMS',
 badge: 'Einzelhandel & Boutique · Schweiz',
 h1: 'Holen Sie die Nachbarschaft in 2 Minuten pro Tag direkt in Ihre Boutique.',
 subtitle:
 'Mode, Blumen, Einrichtung, Buchhandlung oder Concept Store: Komero teilt Ihre Neuheiten auf Instagram, Facebook & Google, hält Sonderöffnungszeiten direkt aktuell und aktiviert Stammkunden per SMS.',
 heroHighlights: [
 'Neuheiten gleichzeitig auf IG, FB & Google',
 'Sonderöffnungszeiten & Feiertage direkt',
 'Stammkunden-SMS (STOP & revDSG-konform)',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis ohne Kreditkarte · Automatischer Stopp · revDSG- & DSGVO-konform',
 mockup: {
 browserUrl: 'app.komero.ch/boutique',
 shopName: 'Boutique Werkstatthaus · 6003 Luzern',
 shopMeta: '4,9★ Google Maps · Profil 96 % · 195 SMS-Stammkunden',
 kpiA: 'IG + FB + Google: 15 Sek.',
 kpiB: 'Maps-Zeiten: Aktuell',
 actions: [
 {
 id: 'new-collection',
 tabLabel: 'Schaufenster-Neuheit (15 Sek.)',
 channelTag: 'IG + FB + Google Maps',
 customerName: 'Neues Sortiment',
 timestamp: '09:30 · Ladenöffnung',
 incomingLabel: 'Foto direkt im Geschäft gemacht',
 incomingText:
 'Frisch eingetroffene handgemachte Keramik & saisonale Geschenkideen.',
 aiDraftLabel: 'Multi-Kanal-Post von Komero bereit',
 aiDraftText:
 'Neu diese Woche in unserer Boutique in Luzern! Entdecken Sie unsere frisch eingetroffene Auswahl direkt im Laden. ✨ #LokalEinkaufen #Handwerk #QuartierBoutique',
 metaNote: 'Synchronisiert auf Instagram, Facebook & Google-Unternehmensprofil',
 ctaIdle: 'Auf IG, FB & Google posten',
 ctaDone: 'Neuheit auf 3 Kanälen live',
 doneSubtext: 'Digitales Schaufenster aktiv · Mehr Google-Maps-Besuche',
 },
 {
 id: 'vip-relaunch',
 tabLabel: 'Stammkunden-SMS',
 channelTag: 'SMS-Flash · 134/150 Zeichen',
 customerName: 'Camille R. + 194 Kunden',
 timestamp: 'Mittwoch 11:00 · Vorverkauf',
 incomingLabel: 'Ruhigen Nachmittag beleben',
 incomingText:
 'Stammkunden im Quartier exklusiv zur neuen Kollektion mit -15 % einladen.',
 aiDraftLabel: 'Stammkunden-SMS bereit (inkl. STOP)',
 aiDraftText:
 'Boutique Werkstatthaus (6003): Neue Kollektion ist da! -15% exklusiv für Stammkunden bis Samstag gegen Vorzeigen dieser SMS. STOP 36180',
 metaNote: '136 / 150 Zeichen · Eigene revDSG-Kundenliste · 0 % Provision',
 ctaIdle: 'An 195 Stammkunden senden',
 ctaDone: 'SMS an 195 Stammkunden gesendet',
 doneSubtext: 'Sofortige Ladenbesuche bereits am Nachmittag',
 },
 ],
 },
 moments: [
 {
 timeBadge: '09:30 · Neues Schaufenster',
 title: 'Neuheiten sofort auf Instagram, Facebook & Google zeigen',
 toolBadge: 'Social Media Express',
 beforeText:
 'Wunderschöne neue Stücke treffen ein, aber abends fehlt die Zeit, regelmässig auf allen Kanälen zu posten.',
 afterText:
 'Ein Foto im Laden genügt: Komero schreibt den Text mit Quartier-Hashtags und postet in 15 Sek. auf Instagram, Facebook & Google Maps.',
 resultTag: 'Ihr Geschäft bleibt in der ganzen PLZ präsent',
 },
 {
 timeBadge: 'Feiertage & Verkauf',
 title: 'Sonderöffnungszeiten & Google-Profil direkt pflegen',
 toolBadge: 'Google-Profil verwalten',
 beforeText:
 'Sonntagsverkauf, kantonaler Feiertag oder Inventur: falsche Google-Zeiten sorgen für enttäuschte Kunden vor verschlossener Tür.',
 afterText:
 'Sonderöffnungszeiten und Ihre KI-optimierte Beschreibung (750 Zeichen) werden direkt auf Google Maps aktualisiert.',
 resultTag: 'Öffnungszeiten auf Ihrem Google-Profil synchronisiert',
 },
 {
 timeBadge: 'Ruhiger Tag',
 title: 'Stammkunden gezielt per revDSG-konformer SMS informieren',
 toolBadge: 'Theken-QR-Code & SMS-Flash',
 beforeText:
 'Gegen Online-Riesen ist es schwer, Einmalkäufer ohne teure Online-Werbung wieder ins Geschäft zu bringen.',
 afterText:
 'Ihr Theken-QR-Code baut Ihre freiwillige Kundenliste an der Kasse auf — Ihre SMS-Einladung erreicht Stammkunden direkt.',
 resultTag: 'Persönliche SMS an Ihre freiwillige Kundenliste',
 },
 ],
 faqs: [
 {
 id: 'retail-faq-1',
 question: 'Für welche unabhängigen Läden in der Schweiz ist Komero geeignet?',
 answer:
 'Blumenläden, Modeboutiquen, Wohn- & Dekogeschäfte, Buchhandlungen, Optiker, Schmuckateliers und Concept Stores — kurz: für jedes unabhängige Geschäft, das lokal auf Google Maps wachsen will.',
 },
 {
 id: 'retail-faq-2',
 question: 'Brauche ich Marketing-Kenntnisse oder spezielle Hardware?',
 answer:
 'Nein. Komero ist in 10 Minuten einsatzbereit und funktioniert direkt auf Computer und Smartphone. Alle Aktionen bestätigen Sie direkt in 2 Minuten täglich.',
 },
 {
 id: 'retail-faq-3',
 question: 'Kann ich mit Basis (24 CHF/Monat) starten und später auf Premium wechseln?',
 answer:
 'Ja, jederzeit und ohne Vertragsbindung. Sie starten mit 30 Tagen gratis für die ersten 5 Schweizer Geschäfte (ohne Kreditkarte, automatischer Stopp) und wählen danach Basis (24 CHF/Mt.) oder Premium (59 CHF/Mt.).',
 },
 ],
 },
 },
 },

 en: {
 ui: {
 radarCta: 'See my position vs. neighbors',
 startCta: 'Try 30 days free',
 previewBadge: 'Example',
 momentsKicker: '3 everyday moments · Before / With Komero',
 momentsHeading: 'What concretely changes in your shop',
 momentsSubtitle:
 'Designed for independent shops and artisans in Switzerland. Manage everything from your computer or phone, between two customers.',
 beforeLabel: 'Before Komero',
 afterLabel: 'With Komero',
 offerKicker: 'Switzerland launch offer · 30 days free, no credit card',
 offerTitle: 'Essential 24 CHF/month or Premium 59 CHF/month — 30 days free',
 offerBody:
 '30 days free for the first 5 Swiss shops, no credit card, automatic stop after 30 days — fully compliant with Swiss FADP and European GDPR.',
 offerEssentielLine:
 'Essential (24 CHF / month): Google profile and Swiss public holidays, Google review replies, Instagram and Facebook posts, and a free counter QR code.',
 offerPremiumLine:
 'Premium (59 CHF / month): everything in Essential + automatic missed-call SMS, Flash SMS campaigns (STOP included), and monthly activity summary.',
 offerRadarNote:
 'Want to see how your shop compares with nearby businesses in your Swiss postal code first? Request your free Google report.',
 offerFoot: 'No commitment · simple cancel · Swiss FADP & GDPR compliant',
 faqKicker: 'Industry FAQ',
 faqHeading: 'Straight answers before getting started in Switzerland',
 otherIndustriesKicker: 'Other local industries in Switzerland',
 otherIndustriesHeading: 'Komero adapts to every neighborhood shop',
 discoverLabel: 'View industry page',
 },
 items: {
 '/metiers/boulangerie-patisserie': {
 path: '/metiers/boulangerie-patisserie',
 icon: 'bakery',
 name: 'Bakery & Pastry Shop',
 shortSubtitle: 'Midday call SMS, unsold evening bags & Swiss holidays',
 badge: 'Bakery & Pastry Shop · Switzerland',
 h1: 'Save every lunch-rush order automatically and clear evening unsold bakes effortlessly.',
 subtitle:
 'While you serve the counter queue, Komero auto-texts missed callers, sells evening surprise bags via Flash SMS, and strengthens your bakery’s local visibility in your postal code.',
 heroHighlights: [
 'Automatic missed-call SMS during peak rush',
 'Unsold evening bags cleared via Flash SMS',
 'Free counter QR code',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free, no credit card · Automatic stop · Swiss FADP & GDPR compliant',
 mockup: {
 browserUrl: 'app.komero.ch/bakery',
 shopName: 'Boulangerie du Lac · 1003 Lausanne',
 shopMeta: '4.9★ Google Maps · ZIP 1003 · 184 SMS regulars',
 kpiA: 'Missed-call SMS: Auto',
 kpiB: 'Flash SMS: Ready',
 actions: [
 {
 id: 'missed-call',
 tabLabel: 'Missed call (12:15)',
 channelTag: 'Auto SMS',
 customerName: 'Lukas M.',
 timestamp: '12:15 · Lunch rush',
 incomingLabel: 'Missed call + customer text reply',
 incomingText:
 '“Hi! Do you still have a butter braided loaf and 2 raspberry tarts to hold until 5:30 PM?”',
 aiDraftLabel: 'SMS reply ready to approve',
 aiDraftText:
 'Hi Lukas, thanks for calling! Your butter loaf and 2 raspberry tarts are reserved at the counter until 6:30 PM. See you soon — Boulangerie du Lac.',
 metaNote: 'Welcome SMS sent automatically · Swiss FADP compliant',
 ctaIdle: 'Send SMS confirmation',
 ctaDone: 'Confirmation sent to Lukas M.',
 doneSubtext: 'Order saved without leaving the counter',
 },
 {
 id: 'flash-sms',
 tabLabel: 'Unsold bags SMS (17:30)',
 channelTag: 'Flash SMS · 136/150 chars',
 customerName: 'Camille R. + 183 regulars',
 timestamp: '17:30 · End of day',
 incomingLabel: 'Evening zero-waste goal',
 incomingText:
 '8 fresh sourdough & pastry surprise bags to clear before 7:00 PM closing.',
 aiDraftLabel: 'Flash SMS campaign ready (STOP included)',
 aiDraftText:
 'Boulangerie du Lac (1003): 8 fresh evening surprise bags for 12 CHF from 5:45 PM! Reply YES to reserve yours. STOP to 36180',
 metaNote: '125 / 150 chars · STOP opt-out included · Direct SMS',
 ctaIdle: 'Send Flash SMS (184 contacts)',
 ctaDone: 'Flash SMS sent to 184 regulars',
 doneSubtext: 'Flash SMS sent to your opted-in list · 0% third-party commission',
 },
 ],
 },
 moments: [
 {
 timeBadge: '12:15 · Lunch rush',
 title: 'Missed counter calls followed up automatically by SMS',
 toolBadge: 'Missed-Call Recovery',
 beforeText:
 'Queue out the door: the phone rings unanswered and custom cake or bread orders go to the bakery down the street.',
 afterText:
 'An automatic SMS goes out with the message you choose and lets customers text their request. You reply once the queue clears.',
 resultTag: 'Welcome SMS sent automatically without pausing service',
 },
 {
 timeBadge: '17:30 · Evening unsold bakes',
 title: 'Clear end-of-day bags via Flash SMS (max 150 chars + STOP)',
 toolBadge: 'Flash SMS Promo Campaigns',
 beforeText:
 'Specialty loaves and pastries sit unsold at closing time or lose heavy margins to third-party discount apps.',
 afterText:
 'Send a crisp, STOP-compliant SMS to your own countertop customer list: local regulars walk right in to pick up every bag.',
 resultTag: '0% app commission · Direct SMS with STOP',
 },
 {
 timeBadge: 'Before Swiss holidays · 2 min',
 title: 'Swiss holiday hours & Google reviews always spotless',
 toolBadge: 'Google Profile & AI Reviews',
 beforeText:
 'On Ascension, Whit Monday, or August 1, Google shows wrong hours and Google reviews pile up with no replies.',
 afterText:
 'Special hours sync to Google Maps effortlessly while AI-crafted local replies strengthen your local visibility.',
 resultTag: 'Strong Google Maps ranking · 4.8★ rating protected',
 },
 ],
 faqs: [
 {
 id: 'bakery-faq-1',
 question: 'How do I build an SMS customer list without slowing down the checkout line?',
 answer:
 'A printable QR code to place on your counter is included free in both Essential (24 CHF/mo) and Premium (59 CHF/mo). All customers can scan it to leave a Google review and, if they wish, sign up separately to your Swiss FADP-compliant SMS list.',
 },
 {
 id: 'bakery-faq-2',
 question: 'Are Flash SMS alerts for unsold bags compliant with Swiss FADP & STOP rules?',
 answer:
 'Yes. Every campaign stays under 150 characters, automatically appends the STOP opt-out line, and only reaches customers who explicitly opted in at your counter.',
 },
 {
 id: 'bakery-faq-3',
 question: 'Can I update cantonal public holiday hours right from my phone?',
 answer:
 'Yes, starting from the Essential plan at 24 CHF/month: toggle August 1, Ascension, Whit Monday, or annual vacation hours effortlessly without touching complex Google dashboards.',
 },
 ],
 },

 '/metiers/salon-coiffure-beaute': {
 path: '/metiers/salon-coiffure-beaute',
 icon: 'salon',
 name: 'Hair & Beauty Salon',
 shortSubtitle: 'Shampoo-bowl SMS, open slots by SMS & ready-to-approve posts',
 badge: 'Hair & Beauty Salon · Switzerland',
 h1: 'Hands in color? Komero texts missed callers and drafts your posts.',
 subtitle:
 'When the phone rings at the shampoo bowl, an SMS goes out automatically with the text you chose. For your Google reviews and before/after photos, Komero drafts the text: you read over, you approve, and nothing is published without your say-so.',
 heroHighlights: [
 'Automatic missed-call SMS with your chosen text',
 'Notify subscribed clients by SMS when a slot opens',
 'Google replies and posts reviewed and approved by you',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free for the first 5 Swiss shops · No credit card · Automatic stop',
 mockup: {
 browserUrl: 'app.komero.ch/salon',
 shopName: 'Atelier Lumière Salon · Geneva',
 shopMeta: 'Example · Google profile & SMS inbox',
 kpiA: 'Missed call: Auto SMS',
 kpiB: 'Posts & reviews: you approve',
 actions: [
 {
 id: 'shampoo-call',
 tabLabel: 'Call at the bowl',
 channelTag: 'Missed-call SMS',
 customerName: 'Elena V.',
 timestamp: 'Morning · Shampoo bowl',
 incomingLabel: 'Missed call + SMS reply received',
 incomingText:
 '“Hi! Would you have an opening Friday morning for a balayage and haircut?”',
 aiDraftLabel: 'SMS reply drafted for your approval',
 aiDraftText:
 'Hi Elena, I was with a client. I have Friday at 09:30 open for your balayage and haircut. Would you like me to book that slot for you? — Atelier Lumière',
 metaNote: 'You can also include your Salonkee, Planity, or Treatwell link in your SMS.',
 ctaIdle: 'Approve and send SMS',
 ctaDone: 'SMS sent to Elena V.',
 doneSubtext: 'Example · Reply sent after your approval',
 },
 {
 id: 'before-after',
 tabLabel: 'Before/after photo',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Camille R. (with consent)',
 timestamp: 'After styling',
 incomingLabel: 'Phone photo taken in the salon',
 incomingText:
 'Natural balayage and soft blowout finished in the salon.',
 aiDraftLabel: 'Post draft ready for your approval',
 aiDraftText:
 'Natural balayage and soft blowout finished this week at the salon in Geneva. Looking for a little extra light this season? Book at the salon or send us a message. #GenevaHairSalon #Balayage',
 metaNote: 'Read over and edit if needed before publishing to Instagram, Facebook, and Google.',
 ctaIdle: 'Approve and publish post',
 ctaDone: 'Post published after approval',
 doneSubtext: 'Example · Published only after your go-ahead',
 },
 ],
 },
 moments: [
 {
 timeBadge: 'At the shampoo bowl',
 title: 'A missed call: your client receives your SMS right away',
 toolBadge: 'Missed-call SMS (Premium)',
 beforeText:
 'With dye or shampoo on your hands, you cannot pick up. The caller hangs up and tries another salon.',
 afterText:
 'Only the missed-call SMS goes out automatically, using the text you chose and your online booking link. Your client can also text back their preferred time.',
 resultTag: 'You stay with your client without losing the thread',
 },
 {
 timeBadge: 'Last-minute cancellation',
 title: 'A slot opens up: alert your subscribed clients by SMS',
 toolBadge: 'Flash SMS (Premium)',
 beforeText:
 'A client cancels at the last minute and your chair sits empty for part of the afternoon.',
 afterText:
 'You prepare a short SMS with STOP included and send it, after checking it, to clients who voluntarily signed up at your counter.',
 resultTag: 'You choose when to text your voluntary list (FADP)',
 },
 {
 timeBadge: 'Between two clients',
 title: 'Your before/after photos and review replies ready to approve',
 toolBadge: 'Google reviews & social (Essential)',
 beforeText:
 'Your best cuts stay in your phone gallery and Google reviews wait until evening, when your day is already over.',
 afterText:
 'Take a photo in the salon: Komero prepares the post text and your Google review replies. You read over and approve every reply and every post before publication.',
 resultTag: 'Nothing goes live without your approval',
 },
 ],
 faqs: [
 {
 id: 'salon-faq-1',
 question: 'Does Komero work with my online booking calendar (Salonkee, Planity, Treatwell)?',
 answer:
 'Yes. Add your online booking address in Komero and it is included in your missed-call SMS text and in your open-slot SMS alerts.',
 },
 {
 id: 'salon-faq-2',
 question: 'Does Komero publish review replies or posts without my approval?',
 answer:
 'No. Every Google review reply and every Instagram, Facebook, or Google post is reviewed and approved by you before publication. Only the missed-call SMS goes out automatically, using the text you chose.',
 },
 {
 id: 'salon-faq-3',
 question: 'How do I invite salon clients to leave a Google review?',
 answer:
 'A free counter QR code, included in both Essential (24 CHF/month) and Premium (59 CHF/month), lets every client leave a Google review. A separate, optional SMS signup is also offered in full Swiss FADP compliance.',
 },
 ],
 },

 '/metiers/restaurant-cafe': {
 path: '/metiers/restaurant-cafe',
 icon: 'restaurant',
 name: 'Restaurant & Café',
 shortSubtitle: 'Daily special, service-hour calls & approved Google replies',
 badge: 'Restaurant & Café · Switzerland',
 h1: 'In the kitchen or on the floor? Missed calls get an SMS, your posts wait for you.',
 subtitle:
 'During service, a missed call automatically triggers an SMS with the text you chose. For your daily special and Google reviews, Komero drafts the text: you read over and approve before publication.',
 heroHighlights: [
 'Automatic missed-call SMS during service',
 'Daily special drafted from one photo, approved by you',
 'Google review replies reviewed and approved before publishing',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free for the first 5 Swiss shops · No credit card · Automatic stop',
 mockup: {
 browserUrl: 'app.komero.ch/restaurant',
 shopName: 'Bistrot du Marché · Lausanne',
 shopMeta: 'Example · Daily special & Google reviews',
 kpiA: 'Missed call: Auto SMS',
 kpiB: 'Posts & reviews: you approve',
 actions: [
 {
 id: 'daily-dish',
 tabLabel: 'Daily special',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Kitchen',
 timestamp: 'Before lunch service',
 incomingLabel: 'Phone photo taken at the kitchen pass',
 incomingText:
 'Pan-seared Lake Geneva perch fillets, crispy fries, and fresh market salad.',
 aiDraftLabel: 'Post draft ready for your approval',
 aiDraftText:
 'On the board for lunch at Bistrot du Marché: pan-seared Lake Geneva perch fillets, crispy fries, and fresh market salad. The terrace is open for lunch service. #Lausanne #DailySpecial #Bistro',
 metaNote: 'Read over and approve before publishing to Instagram, Facebook, and your Google profile.',
 ctaIdle: 'Approve and publish post',
 ctaDone: 'Post published after approval',
 doneSubtext: 'Example · Published only after your go-ahead',
 },
 {
 id: 'review-reply',
 tabLabel: 'Google review',
 channelTag: 'Google review reply',
 customerName: 'Camille R.',
 timestamp: 'After service · Google Maps',
 incomingLabel: 'Example Google review',
 incomingText:
 '“Warm welcome on the terrace, delicious perch fillets, and attentive service for a lunch break.”',
 aiDraftLabel: 'Reply draft ready for your approval',
 aiDraftText:
 'Thank you Camille for visiting Bistrot du Marché in Lausanne. Our whole team is delighted you enjoyed the lake perch fillets and the terrace. We hope to see you again soon.',
 metaNote: 'Read over and adjust if you like before publishing on Google.',
 ctaIdle: 'Approve and publish reply',
 ctaDone: 'Reply published after approval',
 doneSubtext: 'Example · Published only after your approval',
 },
 ],
 },
 moments: [
 {
 timeBadge: 'Before service',
 title: 'One photo of your daily special: your post is ready to review',
 toolBadge: 'Social media (Essential)',
 beforeText:
 'The chalkboard is written and tables are set, but nobody has time to write Instagram, Facebook, and Google posts before doors open.',
 afterText:
 'Take a photo at the pass: Komero writes the caption with local hashtags. You read over and approve before anything is published.',
 resultTag: 'Every post is approved by you before publication',
 },
 {
 timeBadge: 'During service',
 title: 'The phone rings: your guest receives your SMS right away',
 toolBadge: 'Missed-call SMS (Premium)',
 beforeText:
 'On the floor or in the kitchen, you cannot answer the phone. Guests calling to book for the evening hang up and call elsewhere.',
 afterText:
 'Only the missed-call SMS goes out automatically, using the text you chose: your booking link or an invitation to text back the time and party size.',
 resultTag: 'You stay focused on your dining room and kitchen',
 },
 {
 timeBadge: 'After service',
 title: 'Your Google review replies drafted and ready to approve',
 toolBadge: 'Google reviews & profile (Essential)',
 beforeText:
 'Customer reviews pile up between lunch and dinner, and a mixed review can sit unanswered for days.',
 afterText:
 'Komero alerts you by SMS on critical reviews and drafts a tailored reply for every review. You read over, you approve, and you get back to your team.',
 resultTag: 'Every review reply is approved by you',
 },
 ],
 faqs: [
 {
 id: 'resto-faq-1',
 question: 'Does Komero reply to Google reviews or publish my daily specials on its own?',
 answer:
 'No. You read over and approve every Google review reply and every post before publication. Only the missed-call SMS goes out automatically, using the text you chose.',
 },
 {
 id: 'resto-faq-2',
 question: 'Can I put my TheFork, Local.ch, or website link in the missed-call SMS?',
 answer:
 'Yes. You choose the exact text of your missed-call SMS: your online booking link or an invitation to text back the time and number of guests.',
 },
 {
 id: 'resto-faq-3',
 question: 'Does the free counter QR code also work by the register or with the bill?',
 answer:
 'Yes. The free counter QR code, included in Essential (24 CHF/month) and Premium (59 CHF/month), can sit at the counter, by the payment terminal, or on tables to invite all guests to leave a Google review, with a separate, optional Swiss FADP-compliant SMS signup.',
 },
 ],
 },

 '/metiers/caviste-epicerie-fine': {
 path: '/metiers/caviste-epicerie-fine',
 icon: 'wine',
 name: 'Wine Shop & Delicatessen',
 shortSubtitle: 'New-arrival posts, QR Google reviews & tasting SMS',
 badge: 'Wine Shop & Delicatessen · Switzerland',
 h1: 'Prepare new-arrival posts from one photo and invite regulars by SMS.',
 subtitle:
 'Highlight Swiss vintages, alpine cheeses, and gourmet arrivals across Instagram, Facebook & Google Maps, invite all customers to leave a Google review at the counter, and offer a separate optional VIP SMS signup (FADP).',
 heroHighlights: [
 'New-arrival photo prepared in 15 s',
 'Printable QR code Google reviews & optional SMS (FADP)',
 'Tasting invitations sent via Flash SMS',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free, no credit card · Automatic stop · Swiss FADP & GDPR compliant',
 mockup: {
 browserUrl: 'app.komero.ch/wineshop',
 shopName: 'Cave & Épicerie du Vignoble · 1800 Vevey',
 shopMeta: '4.9★ Google Maps · 162 VIP SMS regulars · ZIP 1800',
 kpiA: 'Arrival post: 15 s',
 kpiB: 'SMS invite: Ready',
 actions: [
 {
 id: 'tasting-sms',
 tabLabel: 'Tasting SMS invite',
 channelTag: 'Flash SMS · 139/150 chars',
 customerName: 'Lukas M. + 161 VIPs',
 timestamp: 'Thursday 16:00 · Counter list',
 incomingLabel: 'In-shop tasting to announce',
 incomingText:
 'Lavaux Chasselas & alpine cheese tasting this Friday 5:30–8:00 PM (18 spots).',
 aiDraftLabel: 'VIP SMS invite ready (STOP included)',
 aiDraftText:
 'Cave du Vignoble (1800): Friday 5:30 PM complimentary Lavaux Chasselas & alpine cheese tasting for regulars! Reply YES to join. STOP 36180',
 metaNote: '139 / 150 chars · Countertop FADP opt-in · Direct SMS',
 ctaIdle: 'Invite my 162 VIP regulars',
 ctaDone: '162 SMS invites delivered',
 doneSubtext: 'SMS invitations sent to your opted-in regulars · STOP included',
 },
 {
 id: 'arrival-post',
 tabLabel: 'New vintage post (15 s)',
 channelTag: 'IG + FB + Google Maps',
 customerName: 'Elena V. (recent 5★ review)',
 timestamp: '10:15 · Unpacking cases',
 incomingLabel: 'Bottle & counter photo taken on mobile',
 incomingText:
 'Fresh arrival: Valais Pinot Noir new vintage & seasonal truffle delicacies.',
 aiDraftLabel: 'AI caption & local hashtags ready',
 aiDraftText:
 'Just arrived in the cellar in Vevey ✨ Our new Valais Pinot Noir vintage is now on the shelves — ideal for weekend dinners. Stop by for pairing advice! #VeveyWineShop #SwissWines #FineFoods',
 metaNote: 'Published to Instagram, Facebook & Google Profile effortlessly',
 ctaIdle: 'Publish arrival',
 ctaDone: 'Arrival live on all 3 channels',
 doneSubtext: 'Google Maps & social feeds fresh without leaving the counter',
 },
 ],
 },
 moments: [
 {
 timeBadge: '10:15 · New arrival',
 title: 'New-arrival photo live in 15 s on social & Google Maps',
 toolBadge: 'Express Social Media',
 beforeText:
 'Remarkable bottles and gourmet foods arrive every week, yet only passers-by glancing in the window know about them.',
 afterText:
 'Snap the bottle or counter display: Komero crafts pairing notes with local hashtags and publishes to Instagram, Facebook, and Google in 15 s.',
 resultTag: 'Your new arrival shared on Instagram, Facebook & Google',
 },
 {
 timeBadge: 'At checkout · 15 s',
 title: 'Printable QR code for Google reviews & optional SMS (Swiss FADP)',
 toolBadge: 'Free counter QR code',
 beforeText:
 'Once they get home, many shoppers simply forget to post a Google review and have no easy way to hear about new arrivals.',
 afterText:
 'With your counter QR code, all customers can leave a Google review and, if they wish, join your FADP-compliant SMS list in a separate step.',
 resultTag: 'Owned VIP customer list & Google reviews open to all',
 },
 {
 timeBadge: 'Thursday 16:00 · Tasting night',
 title: 'Invite regulars to your tastings and private sales by SMS',
 toolBadge: 'Flash SMS Promo Campaigns',
 beforeText:
 'Email newsletters get buried in promotions tabs and Friday evening tastings can go unnoticed by regulars.',
 afterText:
 'A crisp, tasteful SMS reaches your opted-in neighborhood regulars directly, with STOP opt-out included.',
 resultTag: 'Direct SMS invitation with STOP opt-out included',
 },
 ],
 faqs: [
 {
 id: 'wine-faq-1',
 question: 'Does the AI writing style suit a curated wine shop or gourmet delicatessen?',
 answer:
 'Yes. During your 10-minute setup, Komero adapts to your exact tone of voice (warm, artisanal, refined, or concise) across arrival posts, Google review replies, and tasting invites.',
 },
 {
 id: 'wine-faq-2',
 question: 'Do I fully own my SMS customer list under the Swiss FADP?',
 answer:
 '100% yes. Every contact opts in explicitly at your counter (Swiss FADP & GDPR), is never shared, and can be exported anytime.',
 },
 {
 id: 'wine-faq-3',
 question: 'What happens if a customer calls while I am advising someone in-store?',
 answer:
 'On the Premium plan (59 CHF/month), Komero sends an automatic SMS letting the caller know you are assisting a shopper and inviting them to text their bottle or gift-hamper request.',
 },
 ],
 },

 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 icon: 'retail',
 name: 'Independent Retail Shop',
 shortSubtitle: 'New arrivals everywhere, always-accurate hours & VIP SMS',
 badge: 'Independent Retail Shop · Switzerland',
 h1: 'Bring neighborhood shoppers through your door in 2 minutes a day.',
 subtitle:
 'Fashion, florist, home decor, bookstore, or concept store: Komero showcases new arrivals on Instagram, Facebook & Google, keeps special hours live effortlessly, and re-engages regulars by SMS.',
 heroHighlights: [
 'New arrivals posted to IG, FB & Google',
 'Special & holiday hours updated effortlessly',
 'Loyal shopper SMS follow-up (STOP & FADP)',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free, no credit card · Automatic stop · Swiss FADP & GDPR compliant',
 mockup: {
 browserUrl: 'app.komero.ch/boutique',
 shopName: 'Boutique L’Atelier · 2000 Neuchâtel',
 shopMeta: '4.9★ Google Maps · 96% profile · 195 SMS regulars',
 kpiA: 'IG + FB + Google: 15 s',
 kpiB: 'Maps hours: Up to date',
 actions: [
 {
 id: 'new-collection',
 tabLabel: 'Window arrival (15 s)',
 channelTag: 'IG + FB + Google Maps',
 customerName: 'New collection',
 timestamp: '09:30 · Shop opening',
 incomingLabel: 'Photo snapped at your display table',
 incomingText:
 'Freshly arrived handcrafted ceramics and seasonal local gift pieces.',
 aiDraftLabel: 'Multi-channel post generated by Komero',
 aiDraftText:
 'New in store this week! Come explore our freshly arrived selection right in our neighborhood shop in Neuchâtel. ✨ #ShopLocal #Craftsmanship #NeighborhoodBoutique',
 metaNote: 'Synced across Instagram, Facebook & your Google Business Profile',
 ctaIdle: 'Publish to IG, FB & Google',
 ctaDone: 'New arrival live on 3 channels',
 doneSubtext: 'Digital storefront active · Local Google Maps traffic lifted',
 },
 {
 id: 'vip-relaunch',
 tabLabel: 'Regulars SMS offer',
 channelTag: 'Flash SMS · 135/150 chars',
 customerName: 'Camille R. + 194 regulars',
 timestamp: 'Wednesday 11:00 · VIP preview',
 incomingLabel: 'Boost a quiet afternoon',
 incomingText:
 'Invite loyal local shoppers to preview the new collection with 15% off.',
 aiDraftLabel: 'Loyalty SMS ready (STOP included)',
 aiDraftText:
 'Boutique L’Atelier (2000): New collection just landed! Enjoy 15% off for regulars until Saturday when showing this SMS. STOP 36180',
 metaNote: '132 / 150 chars · Countertop FADP list · Zero ad spend',
 ctaIdle: 'Send to my 195 regulars',
 ctaDone: 'SMS sent to 195 regular shoppers',
 doneSubtext: 'In-store visits arriving that very afternoon',
 },
 ],
 },
 moments: [
 {
 timeBadge: '09:30 · Fresh display',
 title: 'Highlight new arrivals on Instagram, Facebook & Google',
 toolBadge: 'Express Social Media',
 beforeText:
 'Great new pieces land in store every week, yet you never have spare evening hours to post consistently everywhere.',
 afterText:
 'One quick photo at the counter is enough: Komero writes an engaging caption with local hashtags and publishes to all 3 channels in 15 s.',
 resultTag: 'Your shop stays top-of-mind across your postal code',
 },
 {
 timeBadge: 'Holidays & sales',
 title: 'Special hours & Google Business Profile updated effortlessly',
 toolBadge: 'Google Profile Management',
 beforeText:
 'Holiday openings, cantonal public holidays, or stocktake closures: outdated Google hours turn away motivated shoppers.',
 afterText:
 'Update special hours and your AI-tuned 750-char description effortlessly inside Komero — synced straight to Google Maps.',
 resultTag: 'Hours synced to your Google Business Profile',
 },
 {
 timeBadge: 'Quiet weekday',
 title: 'Reach loyal shoppers by FADP-compliant SMS',
 toolBadge: 'Counter QR code & Flash SMS',
 beforeText:
 'Competing with online giants makes it hard to turn one-time visitors into repeat regulars without costly ads.',
 afterText:
 'Your counter QR code builds your voluntary customer list at checkout so a direct private SMS reaches your regulars directly.',
 resultTag: 'Direct SMS sent to your opted-in regular shoppers',
 },
 ],
 faqs: [
 {
 id: 'retail-faq-1',
 question: 'Which independent retail shops use Komero in Switzerland?',
 answer:
 'Florists, clothing boutiques, home decor stores, bookshops, opticians, jewelers, concept stores, and craft studios — any local shop looking to climb Google Maps and build loyal repeat foot traffic.',
 },
 {
 id: 'retail-faq-2',
 question: 'Do I need marketing expertise or special store equipment?',
 answer:
 'Not at all. Komero sets up in 10 minutes and works directly on computer and phone. Every action is validated effortlessly in 2 minutes a day.',
 },
 {
 id: 'retail-faq-3',
 question: 'Can I start on Essential (24 CHF/month) and upgrade to Premium anytime?',
 answer:
 'Yes, with zero commitment. Start with 30 days free for the first 5 Swiss shops (no credit card, automatic stop after 30 days), then pick Essential (24 CHF/month) or Premium (59 CHF/month) whenever you choose.',
 },
 ],
 },
 },
 },
};

export function getIndustryList(lang: Language): IndustryPageCopy[] {
 const bundle = INDUSTRY_TRANSLATIONS[lang];
 return INDUSTRY_ROUTE_PATHS.map((path) => bundle.items[path]);
}

export function getIndustryCopy(path: IndustryRoutePath, lang: Language): IndustryPageCopy {
 return INDUSTRY_TRANSLATIONS[lang].items[path];
}

export function getIndustryFaq(path: IndustryRoutePath, lang: Language): FaqEntry[] {
 return [...INDUSTRY_TRANSLATIONS[lang].items[path].faqs];
}

export function isIndustryRoutePath(path: string): path is IndustryRoutePath {
 return (INDUSTRY_ROUTE_PATHS as readonly string[]).includes(path);
}
