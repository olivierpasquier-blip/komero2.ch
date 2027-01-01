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
 momentsHeading: string;
 momentsIntro: string;
 moments: readonly [IndustryDailyMoment, IndustryDailyMoment, IndustryDailyMoment];
 faqs: readonly [FaqEntry, FaqEntry, FaqEntry];
}

export interface IndustrySectionUi {
 radarCta: string;
 startCta: string;
 previewBadge: string;
 momentsKicker: string;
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
 shortSubtitle: 'Appels au comptoir, paniers du soir par SMS & jours fériés suisses',
 badge: 'Boulangerie & Pâtisserie · Suisse',
 h1: 'Les mains dans la pâte ou au comptoir ? Un SMS répond, vos posts vous attendent.',
 subtitle:
 'Quand le téléphone sonne pendant le service, seul le SMS d’appel manqué part automatiquement, avec le texte que vous avez choisi (formule Premium). Vos réponses aux avis Google, vos posts et vos SMS de paniers du soir sont toujours relus et validés par vous avant envoi.',
 heroHighlights: [
 'SMS automatique sur appel manqué avec votre texte (Premium)',
 'Paniers du soir annoncés par SMS, validés par vous',
 'QR code à poser au comptoir, offert',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts aux 5 premiers commerces suisses · Sans carte bancaire · Arrêt automatique',
 mockup: {
 browserUrl: 'app.komero.ch/boulangerie',
 shopName: 'Boulangerie du Lac · Lausanne',
 shopMeta: 'Exemple · Fiche Google & boîte SMS',
 kpiA: 'Appel manqué : SMS auto',
 kpiB: 'Posts, avis & SMS : vous validez',
 actions: [
 {
 id: 'missed-call',
 tabLabel: 'Appel à midi',
 channelTag: 'SMS appel manqué',
 customerName: 'Lukas M.',
 timestamp: 'Midi · Au comptoir',
 incomingLabel: 'Appel manqué + message reçu par SMS',
 incomingText:
 '« Bonjour, il vous reste une tresse au beurre et 2 tartelettes aux framboises pour 17h30 ? »',
 aiDraftLabel: 'Réponse SMS préparée à valider',
 aiDraftText:
 'Bonjour Lukas, merci pour votre message. Votre tresse au beurre et vos 2 tartelettes sont mises de côté au comptoir jusqu’à 18h30. À tout à l’heure — Boulangerie du Lac.',
 metaNote: 'Vous relisez et validez votre réponse avant envoi · Conforme nLPD',
 ctaIdle: 'Valider et envoyer le SMS',
 ctaDone: 'SMS envoyé à Lukas M.',
 doneSubtext: 'Exemple · Réponse envoyée après votre validation',
 },
 {
 id: 'flash-sms',
 tabLabel: 'Paniers du soir',
 channelTag: 'SMS Flash · mention STOP comprise',
 customerName: '120 clients inscrits',
 timestamp: '17h30 · Fin de journée',
 incomingLabel: 'Exemple de campagne à préparer',
 incomingText:
 '8 paniers de pains au levain et viennoiseries du jour disponibles avant la fermeture à 19h00.',
 aiDraftLabel: 'Brouillon de SMS préparé à valider',
 aiDraftText:
 'Boulangerie du Lac : 8 paniers du soir à 12 CHF dès 17h45 au comptoir. Répondez OUI pour mettre le vôtre de côté. STOP 36180',
 metaNote: '150 SMS par mois inclus, sans dépassement facturé · Clients inscrits volontairement (nLPD)',
 ctaIdle: 'Valider et envoyer (120 clients inscrits)',
 ctaDone: 'Exemple envoyé à 120 clients inscrits',
 doneSubtext: 'Exemple · Campagne envoyée uniquement après votre validation',
 },
 ],
 },
 momentsHeading: 'Une journée au fournil, avec Komero',
 momentsIntro: 'Ça sent bon depuis cinq heures, la file s’allonge à midi, et il reste trois pains ce soir. Komero prend le relais pendant que vous êtes au four ou en caisse.',
 moments: [
 {
 timeBadge: 'À midi au comptoir',
 title: 'Le gâteau de samedi ne part pas chez le voisin',
 toolBadge: 'SMS d’appel manqué (Premium)',
 beforeText: 'Vous enfournez, le téléphone sonne. La cliente voulait un gâteau pour douze. Elle raccroche, et appelle ailleurs.',
 afterText: 'Avec Premium, seul le SMS d’appel manqué part seul, avec votre texte. Elle vous écrit sa commande. Vous la confirmez dès que vous avez une main libre.',
 resultTag: 'C’est vous qui confirmez la commande',
 },
 {
 timeBadge: 'En fin d’après-midi',
 title: 'Il reste cinq pains, et des habitués qui rentrent du travail',
 toolBadge: 'SMS Flash (Premium)',
 beforeText: 'Les pains spéciaux sont encore là en fin d’après-midi. Demain, ils seront perdus.',
 afterText: 'Vous écrivez un SMS court à vos clients inscrits, avec la mention STOP. Vous relisez, vous validez, ils passent en rentrant.',
 resultTag: 'Moins de pain jeté',
 },
 {
 timeBadge: 'Veille de jour férié',
 title: 'Ouvert à l’Ascension ? Google le sait',
 toolBadge: 'Fiche Google & avis (Essentiel)',
 beforeText: 'Tout le quartier se pose la question. La réponse est sur votre porte, pas sur votre fiche.',
 afterText: 'Vous confirmez l’horaire depuis votre téléphone. Et pour l’avis sur votre tresse au beurre, la réponse est prête : vous la validez avant publication.',
 resultTag: 'Personne ne se déplace pour rien',
 },
 ],
 faqs: [
 {
 id: 'bakery-faq-1',
 question: 'Est-ce que Komero répond aux avis Google ou envoie mes SMS de paniers tout seul ?',
 answer:
 'Non. Chaque réponse aux avis Google, chaque post et chaque campagne SMS est relu et validé par vous avant envoi ou publication. Seul le SMS d’appel manqué part seul, avec le texte que vous avez choisi, dans la formule Premium (59 CHF/mois).',
 },
 {
 id: 'bakery-faq-2',
 question: 'Comment constituer ma liste SMS sans ralentir la file au comptoir ?',
 answer:
 'Un QR code à poser au comptoir, offert dans les formules Essentiel (24 CHF/mois) et Premium (59 CHF/mois), permet à tous vos clients de laisser un avis Google. Une inscription SMS facultative et séparée leur est aussi proposée, conforme à la nLPD, avec mention STOP comprise et 150 SMS par mois inclus, sans dépassement facturé.',
 },
 {
 id: 'bakery-faq-3',
 question: 'Puis-je mettre à jour mes horaires pour les jours fériés cantonaux ?',
 answer:
 'Oui, dès la formule Essentiel à 24 CHF/mois : vous mettez à jour vos horaires pour le 1er Août, le Jeûne fédéral, l’Ascension ou vos vacances depuis votre ordinateur ou votre téléphone.',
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
 momentsHeading: 'Un jeudi au salon, avec Komero',
 momentsIntro: 'Une couleur qui pose, une cliente au bac, une autre qui appelle. On vient chez vous pour être écoutée : Komero s’occupe de celles qui ne sont pas encore dans le fauteuil.',
 moments: [
 {
 timeBadge: 'Au bac à shampoing',
 title: 'Elle voulait un balayage jeudi',
 toolBadge: 'SMS d’appel manqué (Premium)',
 beforeText: 'Vous avez les mains dans la couleur. Elle tombe sur la messagerie, et cherche un autre salon.',
 afterText: 'Avec Premium, seul le SMS d’appel manqué part seul, avec votre texte ou votre lien de rendez-vous. Elle vous dit ce qu’elle veut, vous lui proposez un créneau entre deux clientes.',
 resultTag: 'Le rendez-vous se prend quand vous êtes prête',
 },
 {
 timeBadge: 'Désistement de dernière minute',
 title: 'Une annulation, et un fauteuil vide',
 toolBadge: 'SMS Flash (Premium)',
 beforeText: 'Deux clientes annulent le mardi après-midi. Les appeler une par une prendrait l’heure que vous venez de perdre.',
 afterText: 'Vous prévenez par SMS vos clientes inscrites. Vous relisez et vous validez avant l’envoi.',
 resultTag: 'Vos habituées sont prévenues en premier',
 },
 {
 timeBadge: 'Entre deux clientes',
 title: 'Ce blond-là mérite d’être vu',
 toolBadge: 'Avis Google & réseaux (Essentiel)',
 beforeText: 'La photo est belle. Elle reste dans votre téléphone avec les trois cents autres.',
 afterText: 'Vous l’envoyez à Komero, qui écrit la légende. Vous relisez et vous validez avant publication sur Instagram, Facebook et Google.',
 resultTag: 'Votre travail se voit, avec l’accord de la cliente',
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
 momentsHeading: 'Du premier café au dernier couvert',
 momentsIntro: 'À midi, tout va vite. Une table qui appelle, une ardoise qui change, un avis qui tombe à 23 h. Komero suit le rythme, et attend votre feu vert.',
 moments: [
 {
 timeBadge: 'Avant le service',
 title: 'L’ardoise est prête. Le quartier le sait',
 toolBadge: 'Réseaux sociaux (Essentiel)',
 beforeText: 'La craie est à peine sèche, les premiers clients arrivent. Le post attendra demain, et les filets de perche seront finis.',
 afterText: 'Une photo de l’assiette, et le texte est prêt. Vous relisez et vous validez avant publication, avant que les bureaux ne choisissent où dîner.',
 resultTag: 'Votre plat du jour est vu le jour même',
 },
 {
 timeBadge: 'En plein service',
 title: '12 h 40, trois assiettes en main',
 toolBadge: 'SMS d’appel manqué (Premium)',
 beforeText: 'Le téléphone sonne. Quatre couverts pour ce soir, peut-être. Personne ne peut décrocher.',
 afterText: 'Avec Premium, seul le SMS d’appel manqué part seul. Il invite le client à écrire le jour, l’heure et le nombre de couverts. Après le service, vous confirmez la table.',
 resultTag: 'Aucune table réservée sans votre accord',
 },
 {
 timeBadge: 'Fin de service',
 title: '23 h, un avis tombe',
 toolBadge: 'Avis Google & fiche Google (Essentiel)',
 beforeText: '« Service un peu long. » Vous êtes debout depuis sept heures, ce n’est pas le moment d’écrire.',
 afterText: 'La réponse est prête le lendemain matin, calme et précise. Vous la relisez et vous la validez avant publication.',
 resultTag: 'Une réponse à froid, pas à chaud',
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
 shortSubtitle: 'Photos d’arrivages, avis Google & invitations dégustation par SMS',
 badge: 'Caviste & Épicerie Fine · Suisse',
 h1: 'Un nouvel arrivage en cave ? Une photo prépare votre post, vous validez.',
 subtitle:
 'Vous photographiez une bouteille ou un plateau au comptoir : Komero prépare le post et vos réponses aux avis Google. Vous relisez et vous validez chaque post, chaque réponse et chaque campagne SMS avant envoi. Seul le SMS d’appel manqué part seul, avec votre texte, dans la formule Premium.',
 heroHighlights: [
 'Posts d’arrivage et réponses aux avis relus et validés par vous',
 'QR code à poser au comptoir, offert (avis Google & SMS facultatif)',
 'Invitations dégustation envoyées par SMS après votre validation',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts aux 5 premiers commerces suisses · Sans carte bancaire · Arrêt automatique',
 mockup: {
 browserUrl: 'app.komero.ch/caviste',
 shopName: 'Cave & Épicerie du Vignoble · Vevey',
 shopMeta: 'Exemple · Arrivages & boîte SMS',
 kpiA: 'Appel manqué : SMS auto',
 kpiB: 'Posts, avis & SMS : vous validez',
 actions: [
 {
 id: 'tasting-sms',
 tabLabel: 'Invitation dégustation',
 channelTag: 'SMS Flash · mention STOP comprise',
 customerName: '120 clients inscrits',
 timestamp: 'Jeudi après-midi · Liste comptoir',
 incomingLabel: 'Exemple de dégustation à annoncer',
 incomingText:
 'Dégustation Chasselas de Lavaux et fromages d’alpage vendredi de 17h30 à 20h00 en boutique.',
 aiDraftLabel: 'Brouillon de SMS préparé à valider',
 aiDraftText:
 'Cave du Vignoble (Vevey) : vendredi 17h30–20h, dégustation Chasselas de Lavaux et fromages d’alpage en boutique. Répondez OUI pour passer. STOP 36180',
 metaNote: '150 SMS par mois inclus, sans dépassement facturé · Clients inscrits volontairement (nLPD)',
 ctaIdle: 'Valider et envoyer (120 clients inscrits)',
 ctaDone: 'Exemple envoyé à 120 clients inscrits',
 doneSubtext: 'Exemple · Invitation envoyée uniquement après votre validation',
 },
 {
 id: 'arrival-post',
 tabLabel: 'Photo d’arrivage',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Arrivage de la semaine',
 timestamp: 'Matin · Déballage des caisses',
 incomingLabel: 'Photo de bouteille prise au comptoir',
 incomingText:
 'Nouveau millésime de Pinot Noir du Valais et fromages affinés arrivés cette semaine en boutique.',
 aiDraftLabel: 'Brouillon de post préparé à valider',
 aiDraftText:
 'Nouvel arrivage en cave à Vevey : le nouveau millésime de Pinot Noir du Valais est arrivé en rayon, avec notre sélection de fromages affinés pour le week-end. Conseils d’accords au comptoir. #CavisteVevey #VinsSuisses #EpicerieFine',
 metaNote: 'Vous relisez et modifiez si besoin avant publication sur Instagram, Facebook et Google.',
 ctaIdle: 'Valider et publier le post',
 ctaDone: 'Post publié après validation',
 doneSubtext: 'Exemple · Publié uniquement après votre feu vert',
 },
 ],
 },
 momentsHeading: 'Le conseil d’abord, du comptoir à l’écran',
 momentsIntro: 'On vient chez vous pour une bouteille, on repart avec une histoire de vigneron. Komero vous aide à raconter ce que vous racontez déjà, à ceux qui ne sont pas encore entrés.',
 moments: [
 {
 timeBadge: 'Au déballage des caisses',
 title: 'Une caisse à ouvrir, une histoire à raconter',
 toolBadge: 'Réseaux sociaux (Essentiel)',
 beforeText: 'Un vigneron de Lavaux que vous suivez depuis des années, un gruyère d’alpage. Vous en parlez très bien, mais seulement à ceux qui sont là.',
 afterText: 'Vous prenez la photo et vous dites l’essentiel : le lieu, le cépage, l’affinage. Komero écrit la légende. Vous relisez et vous validez avant publication.',
 resultTag: 'Un texte factuel, relu par vous',
 },
 {
 timeBadge: 'En conseil en boutique',
 title: 'Le téléphone sonne en plein conseil',
 toolBadge: 'SMS d’appel manqué (Premium)',
 beforeText: 'Vous êtes devant les rayons avec un client. On vous appelle pour un panier garni, et personne ne répond.',
 afterText: 'Avec Premium, seul le SMS d’appel manqué part seul, avec votre texte. Le client vous écrit sa demande, vous répondez quand vous êtes libre.',
 resultTag: 'Le client présent reste votre priorité',
 },
 {
 timeBadge: 'Avant une dégustation',
 title: 'Les fromages arrivent vendredi',
 toolBadge: 'QR code de comptoir & SMS Flash (Premium)',
 beforeText: 'Vos habitués ne l’apprennent qu’en passant devant la vitrine.',
 afterText: 'Vous prévenez par SMS vos clients inscrits : fromages d’alpage, terrines, jus artisanaux. Vous relisez et vous validez avant l’envoi, mention STOP comprise.',
 resultTag: 'Une invitation, à des clients inscrits',
 },
 ],
 faqs: [
 {
 id: 'wine-faq-1',
 question: 'Est-ce que Komero publie mes posts, mes réponses aux avis ou mes invitations SMS tout seul ?',
 answer:
 'Non. Chaque réponse aux avis Google, chaque post et chaque campagne SMS est relu et validé par vous avant envoi ou publication. Seul le SMS d’appel manqué part seul, avec le texte que vous avez choisi, dans la formule Premium (59 CHF/mois).',
 },
 {
 id: 'wine-faq-2',
 question: 'Comment mes clients laissent-ils un avis Google et s’inscrivent-ils à mes SMS ?',
 answer:
 'Un QR code à poser au comptoir est offert dans les formules Essentiel (24 CHF/mois) et Premium (59 CHF/mois). Tous vos clients peuvent laisser un avis Google, et ceux qui le souhaitent s’inscrivent séparément à vos SMS (conforme nLPD, mention STOP comprise). Votre liste vous appartient et reste exportable à tout moment.',
 },
 {
 id: 'wine-faq-3',
 question: 'Le ton des brouillons convient-il à une cave ou une épicerie fine ?',
 answer:
 'Oui. Nous réglons avec vous le ton de votre maison à la mise en route (sobre, terroir ou chaleureux) pour vos posts, vos réponses aux avis Google et vos SMS, et vous pouvez modifier chaque brouillon avant de valider.',
 },
 ],
 },

 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 icon: 'retail',
 name: 'Boutique Indépendante',
 shortSubtitle: 'Photos de vitrine, horaires sur Google & SMS à vos inscrits',
 badge: 'Boutique Indépendante · Suisse',
 h1: 'En boutique avec vos clients ? Vos posts et réponses vous attendent, prêts à valider.',
 subtitle:
 'Mode, fleuriste, déco, librairie ou concept store : Komero prépare vos posts depuis une photo en boutique, vos réponses aux avis Google et vos SMS. Vous relisez et vous validez chaque réponse, chaque post et chaque campagne avant envoi. Seul le SMS d’appel manqué part seul, avec votre texte, dans la formule Premium.',
 heroHighlights: [
 'Posts de nouveautés et réponses aux avis validés par vous',
 'Horaires exceptionnels et jours fériés mis à jour sur Google',
 'SMS d’appel manqué automatique (Premium) & SMS Flash validés',
 ],
 trustLine:
 '24 ou 59 CHF/mois · 30 jours offerts aux 5 premiers commerces suisses · Sans carte bancaire · Arrêt automatique',
 mockup: {
 browserUrl: 'app.komero.ch/boutique',
 shopName: 'Boutique L’Atelier · Neuchâtel',
 shopMeta: 'Exemple · Fiche Google & boîte SMS',
 kpiA: 'Appel manqué : SMS auto',
 kpiB: 'Posts, avis & SMS : vous validez',
 actions: [
 {
 id: 'new-collection',
 tabLabel: 'Nouveauté en boutique',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Nouvelle vitrine',
 timestamp: 'Matin · Ouverture boutique',
 incomingLabel: 'Photo prise devant votre étalage',
 incomingText:
 'Nouvelle sélection de céramiques artisanales et bouquets de saison installés en vitrine.',
 aiDraftLabel: 'Brouillon de post préparé à valider',
 aiDraftText:
 'Nouveauté en boutique cette semaine à Neuchâtel : notre sélection de céramiques artisanales et bouquets de saison vient d’arriver en vitrine. Passez les découvrir au magasin. #CommerceLocal #Artisanat #Neuchâtel',
 metaNote: 'Vous relisez et modifiez si besoin avant publication sur Instagram, Facebook et Google.',
 ctaIdle: 'Valider et publier le post',
 ctaDone: 'Post publié après validation',
 doneSubtext: 'Exemple · Publié uniquement après votre feu vert',
 },
 {
 id: 'vip-relaunch',
 tabLabel: 'SMS à vos inscrits',
 channelTag: 'SMS Flash · mention STOP comprise',
 customerName: '120 clients inscrits',
 timestamp: 'Mercredi · Journée calme',
 incomingLabel: 'Exemple d’annonce de saison',
 incomingText:
 'Prévenir vos clients inscrits au comptoir de l’arrivée de la nouvelle collection cette semaine.',
 aiDraftLabel: 'Brouillon de SMS préparé à valider',
 aiDraftText:
 'Boutique L’Atelier (Neuchâtel) : la nouvelle collection est en rayon. -15 % jusqu’à samedi sur présentation de ce SMS. STOP 36180',
 metaNote: '150 SMS par mois inclus, sans dépassement facturé · Clients inscrits volontairement (nLPD)',
 ctaIdle: 'Valider et envoyer (120 clients inscrits)',
 ctaDone: 'Exemple envoyé à 120 clients inscrits',
 doneSubtext: 'Exemple · Campagne envoyée uniquement après votre validation',
 },
 ],
 },
 momentsHeading: 'Les trois gestes d’une belle boutique',
 momentsIntro: 'Une vitrine que l’on change, une pièce que l’on a choisie, une cliente que l’on reconnaît. Komero prolonge cela au-delà de votre rue.',
 moments: [
 {
 timeBadge: 'À l’ouverture',
 title: 'La vitrine est refaite. Elle se voit d’ici',
 toolBadge: 'Réseaux sociaux (Essentiel)',
 beforeText: 'Vous y avez passé la matinée. Seuls les passants de la rue en profitent.',
 afterText: 'Une photo, et Komero écrit une légende sobre, sur la pièce et son histoire. Vous relisez et vous validez avant publication.',
 resultTag: 'Vos pièces sont vues avant la visite',
 },
 {
 timeBadge: 'Jours fériés et ouvertures spéciales',
 title: 'Le dimanche d’ouverture ne se devine pas',
 toolBadge: 'Fiche Google & avis (Essentiel)',
 beforeText: 'Vous ouvrez exceptionnellement en décembre. Google vous affiche fermé, et la cliente reste chez elle.',
 afterText: 'Vous confirmez vos horaires sur votre fiche depuis votre téléphone ou votre caisse.',
 resultTag: 'Une adresse sur laquelle on peut compter',
 },
 {
 timeBadge: 'Conseil client ou jour calme',
 title: 'Vos clientes fidèles, un jour avant les autres',
 toolBadge: 'SMS appel manqué & SMS Flash (Premium)',
 beforeText: 'Elles aimeraient découvrir la collection en premier. Vous n’avez ni leurs numéros, ni le temps de les appeler.',
 afterText: 'Elles s’inscrivent au comptoir, si elles le souhaitent. Vous les invitez par SMS, après relecture.',
 resultTag: 'Une invitation, pas une publicité',
 },
 ],
 faqs: [
 {
 id: 'retail-faq-1',
 question: 'Est-ce que Komero publie mes posts, répond aux avis ou envoie mes SMS tout seul ?',
 answer:
 'Non. Chaque réponse aux avis Google, chaque post et chaque campagne SMS est relu et validé par vous avant envoi ou publication. Seul le SMS d’appel manqué part seul, avec le texte que vous avez choisi, dans la formule Premium (59 CHF/mois).',
 },
 {
 id: 'retail-faq-2',
 question: 'Faut-il un matériel particulier ou des connaissances en marketing ?',
 answer:
 'Non. Komero fonctionne directement sur ordinateur et sur téléphone, et nous faisons la mise en route avec vous. Vous relisez et validez vos brouillons entre deux clients.',
 },
 {
 id: 'retail-faq-3',
 question: 'Puis-je commencer par Essentiel à 24 CHF/mois puis passer à Premium ?',
 answer:
 'Oui, sans engagement. Vous profitez d’abord de 30 jours offerts aux 5 premiers commerces suisses (sans carte bancaire, arrêt automatique à la fin des 30 jours), puis vous choisissez Essentiel à 24 CHF/mois ou Premium à 59 CHF/mois, avec le QR code à poser au comptoir, offert.',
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
 beforeLabel: 'Ohne Komero',
 afterLabel: 'Mit Komero',
 offerKicker: 'Startangebot Schweiz · 30 Tage gratis ohne Kreditkarte',
 offerTitle: 'Basis 24 CHF/Monat oder Premium 59 CHF/Monat — 30 Tage gratis',
 offerBody:
 '30 Tage gratis für die ersten 5 Schweizer Geschäfte, ohne Kreditkarte, automatischer Stopp nach 30 Tagen — revDSG- und DSGVO-konform.',
 offerEssentielLine:
 'Basis (24 CHF / Monat): Google-Profil und Schweizer Feiertage, Antworten auf Google-Bewertungen, Instagram- und Facebook-Beiträge sowie QR-Code für die Theke, gratis.',
 offerPremiumLine:
 'Premium (59 CHF / Monat): alles aus Basis + automatische SMS bei verpasstem Anruf, SMS-Angebote (inkl. STOP) und monatlicher Aktivitätsbericht.',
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
 shortSubtitle: 'Anrufe an der Theke, Abendsäckli per SMS & Feiertage',
 badge: 'Bäckerei & Konditorei · Schweiz',
 h1: 'Hände im Teig oder an der Theke? Eine SMS antwortet, Ihre Beiträge warten auf Sie.',
 subtitle:
 'Wenn das Telefon während des Betriebs klingelt, geht nur die SMS bei verpasstem Anruf automatisch raus, mit Ihrem gewählten Text (Paket Premium). Ihre Antworten auf Google-Bewertungen, Beiträge und SMS-Aktionen lesen Sie immer gegen und geben sie vor dem Versand frei.',
 heroHighlights: [
 'Automatische SMS bei verpasstem Anruf mit Ihrem Text (Premium)',
 'Abendsäckli per SMS ankündigen, von Ihnen freigegeben',
 'QR-Code für die Theke, gratis',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis für die ersten 5 Schweizer Geschäfte · Ohne Kreditkarte · Automatischer Stopp',
 mockup: {
 browserUrl: 'app.komero.ch/baeckerei',
 shopName: 'Bäckerei Sonnenschein · Zürich',
 shopMeta: 'Beispiel · Google-Profil & SMS-Posteingang',
 kpiA: 'Verpasster Anruf: Auto-SMS',
 kpiB: 'Posts, Antworten & SMS: Sie geben frei',
 actions: [
 {
 id: 'missed-call',
 tabLabel: 'Anruf am Mittag',
 channelTag: 'SMS bei verpasstem Anruf',
 customerName: 'Lukas M.',
 timestamp: 'Mittag · An der Theke',
 incomingLabel: 'Verpasster Anruf + Antwort per SMS',
 incomingText:
 '«Grüezi, haben Sie noch einen Butterzopf und 2 Himbeertörtli für 17:30 Uhr zum Zurücklegen?»',
 aiDraftLabel: 'SMS-Antwort zur Freigabe vorbereitet',
 aiDraftText:
 'Grüezi Lukas, danke für Ihre Nachricht. Ihr Butterzopf und 2 Himbeertörtli liegen bis 18:30 Uhr an der Theke bereit. Bis später — Bäckerei Sonnenschein.',
 metaNote: 'Sie lesen gegen und geben Ihre Antwort vor dem Versand frei · revDSG-konform',
 ctaIdle: 'Prüfen und SMS senden',
 ctaDone: 'SMS an Lukas M. gesendet',
 doneSubtext: 'Beispiel · Antwort nach Ihrer Freigabe gesendet',
 },
 {
 id: 'flash-sms',
 tabLabel: 'Abendsäckli SMS',
 channelTag: 'Flash-SMS · STOP-Hinweis inbegriffen',
 customerName: '120 angemeldete Kunden',
 timestamp: '17:30 · Feierabend',
 incomingLabel: 'Beispiel für eine Aktion vor Ladenschluss',
 incomingText:
 '8 Säckli mit Sauerteigbrot und Gebäck vom Tag noch vor 19:00 Uhr abzugeben.',
 aiDraftLabel: 'SMS-Entwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Bäckerei Sonnenschein : 8 Abendsäckli für 12 CHF ab 17:45 an der Theke. Mit JA antworten zum Zurücklegen. STOP 36180',
 metaNote: '150 SMS pro Monat inklusive, ohne Zusatzkosten · Freiwillig angemeldete Kunden (revDSG)',
 ctaIdle: 'Prüfen & senden (120 angemeldete Kunden)',
 ctaDone: 'Beispiel an 120 angemeldete Kunden gesendet',
 doneSubtext: 'Beispiel · Erst nach Ihrer Freigabe gesendet',
 },
 ],
 },
 momentsHeading: 'Ein Tag in der Backstube, mit Komero',
 momentsIntro: 'Seit fünf Uhr duftet es, am Mittag wird die Schlange länger, und heute Abend bleiben drei Brote. Komero übernimmt, während Sie am Ofen oder an der Kasse stehen.',
 moments: [
 {
 timeBadge: 'Mittags an der Theke',
 title: 'Die Torte für Samstag geht nicht zum Nachbarn',
 toolBadge: 'SMS bei verpasstem Anruf (Premium)',
 beforeText: 'Sie schieben ein, das Telefon klingelt. Die Kundin wollte eine Torte für zwölf. Sie legt auf und ruft woanders an.',
 afterText: 'Mit Premium geht nur die SMS bei verpasstem Anruf automatisch raus, mit Ihrem Text. Die Kundin schreibt ihre Bestellung. Sie bestätigen, sobald Sie eine Hand frei haben.',
 resultTag: 'Bestätigt wird erst durch Sie',
 },
 {
 timeBadge: 'Am späten Nachmittag',
 title: 'Fünf Brote übrig, und Stammkunden auf dem Heimweg',
 toolBadge: 'Flash-SMS (Premium)',
 beforeText: 'Am späten Nachmittag sind die Spezialbrote noch da. Morgen sind sie verloren.',
 afterText: 'Sie schreiben eine kurze SMS an Ihre angemeldeten Kunden, mit STOP-Hinweis. Sie lesen, geben frei, und sie kommen vorbei.',
 resultTag: 'Weniger Brot im Abfall',
 },
 {
 timeBadge: 'Vor Feiertagen',
 title: 'An Auffahrt offen? Google weiss es',
 toolBadge: 'Google-Profil & Bewertungen (Basis)',
 beforeText: 'Das ganze Quartier fragt sich das. Die Antwort hängt an Ihrer Tür, nicht in Ihrem Profil.',
 afterText: 'Sie bestätigen die Zeiten am Handy. Und für die Bewertung Ihres Butterzopfs liegt die Antwort bereit: Sie geben sie vor der Veröffentlichung frei.',
 resultTag: 'Niemand kommt vergebens',
 },
 ],
 faqs: [
 {
 id: 'bakery-faq-1',
 question: 'Antwortet Komero selbstständig auf Bewertungen oder sendet meine Abendsäckli-SMS allein?',
 answer:
 'Nein. Jede Antwort auf Google-Bewertungen, jeder Beitrag und jede SMS-Aktion wird von Ihnen vor Versand oder Veröffentlichung gegengelesen und freigegeben. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem gewählten Text, im Paket Premium (59 CHF/Monat).',
 },
 {
 id: 'bakery-faq-2',
 question: 'Wie baue ich meine SMS-Liste auf, ohne die Schlange an der Theke aufzuhalten?',
 answer:
 'Ein QR-Code für die Theke, gratis in Basis (24 CHF/Monat) und Premium (59 CHF/Monat) enthalten, lädt alle Kunden zu einer Google-Bewertung ein. Separat und freiwillig können sie sich revDSG-konform für Ihre SMS anmelden — STOP-Hinweis inbegriffen, 150 SMS pro Monat inklusive, ohne Zusatzkosten.',
 },
 {
 id: 'bakery-faq-3',
 question: 'Kann ich kantonale Feiertage und Ferien direkt anpassen?',
 answer:
 'Ja, bereits im Paket Basis für 24 CHF/Monat: Sie aktualisieren 1. August, Auffahrt, Pfingstmontag oder Ferien direkt am Computer oder Smartphone.',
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
 momentsHeading: 'Ein Donnerstag im Salon, mit Komero',
 momentsIntro: 'Eine Farbe wirkt ein, eine Kundin am Waschbecken, eine andere ruft an. Zu Ihnen kommt man, weil Sie zuhören: Komero kümmert sich um alle, die noch nicht im Stuhl sitzen.',
 moments: [
 {
 timeBadge: 'Am Waschbecken',
 title: 'Sie wollte Strähnen am Donnerstag',
 toolBadge: 'SMS bei verpasstem Anruf (Premium)',
 beforeText: 'Ihre Hände sind voller Farbe. Die Kundin landet auf der Combox und sucht einen anderen Salon.',
 afterText: 'Mit Premium geht nur die SMS bei verpasstem Anruf automatisch raus, mit Ihrem Text oder Ihrem Terminlink. Sie schreibt, was sie möchte, Sie schlagen zwischen zwei Kundinnen einen Termin vor.',
 resultTag: 'Der Termin passt in Ihren Ablauf',
 },
 {
 timeBadge: 'Kurzfristige Absage',
 title: 'Eine Absage, und ein leerer Stuhl',
 toolBadge: 'Flash-SMS (Premium)',
 beforeText: 'Zwei Kundinnen sagen den Dienstagnachmittag ab. Alle einzeln anzurufen würde die Stunde kosten, die Sie gerade verloren haben.',
 afterText: 'Sie informieren Ihre angemeldeten Kundinnen per SMS. Sie lesen und geben vor dem Versand frei.',
 resultTag: 'Stammkundinnen erfahren es zuerst',
 },
 {
 timeBadge: 'Zwischen zwei Kundinnen',
 title: 'Dieses Blond darf man sehen',
 toolBadge: 'Google-Bewertungen & Social Media (Basis)',
 beforeText: 'Das Foto ist schön. Es bleibt bei den dreihundert anderen auf Ihrem Handy.',
 afterText: 'Sie schicken es an Komero, das den Text schreibt. Sie lesen und geben vor der Veröffentlichung auf Instagram, Facebook und Google frei.',
 resultTag: 'Ihre Arbeit wird sichtbar, mit Einverständnis der Kundin',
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
 momentsHeading: 'Vom ersten Kaffee bis zum letzten Gedeck',
 momentsIntro: 'Am Mittag geht alles schnell. Ein Anruf für einen Tisch, eine neue Tagestafel, eine Bewertung um 23 Uhr. Komero hält Schritt und wartet auf Ihr Ja.',
 moments: [
 {
 timeBadge: 'Vor dem Service',
 title: 'Die Tafel steht. Das Quartier weiss es',
 toolBadge: 'Social Media (Basis)',
 beforeText: 'Die Kreide ist kaum trocken, die ersten Gäste kommen. Der Beitrag wartet bis morgen, und die Eglifilets sind weg.',
 afterText: 'Ein Foto vom Teller, und der Text ist bereit. Sie lesen und geben vor der Veröffentlichung frei, bevor die Büros entscheiden, wo sie essen.',
 resultTag: 'Ihr Tagesmenü wird am selben Tag gesehen',
 },
 {
 timeBadge: 'Mitten im Service',
 title: '12.40 Uhr, drei Teller in der Hand',
 toolBadge: 'SMS bei verpasstem Anruf (Premium)',
 beforeText: 'Das Telefon klingelt. Vielleicht vier Personen für heute Abend. Niemand kann abnehmen.',
 afterText: 'Mit Premium geht nur die SMS bei verpasstem Anruf automatisch raus. Sie lädt den Gast ein, Tag, Uhrzeit und Personenzahl zu schreiben. Nach dem Service bestätigen Sie den Tisch.',
 resultTag: 'Kein Tisch ohne Ihre Zusage',
 },
 {
 timeBadge: 'Nach dem Service',
 title: '23 Uhr, eine Bewertung kommt',
 toolBadge: 'Google-Bewertungen & Profil (Basis)',
 beforeText: '«Service etwas langsam.» Sie sind seit sieben Uhr auf den Beinen, das ist nicht der Moment zum Schreiben.',
 afterText: 'Am nächsten Morgen liegt die Antwort bereit, ruhig und genau. Sie lesen sie und geben sie vor der Veröffentlichung frei.',
 resultTag: 'Mit kühlem Kopf geantwortet',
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
 shortSubtitle: 'Neuheiten-Fotos, Google-Bewertungen & Degustations-SMS',
 badge: 'Weinhandlung & Feinkost · Schweiz',
 h1: 'Neue Lieferung im Keller? Ein Foto bereitet Ihren Beitrag vor, Sie geben frei.',
 subtitle:
 'Sie fotografieren eine Flasche oder ein Käsebrett an der Theke: Komero bereitet den Beitrag und Ihre Antworten auf Google-Bewertungen vor. Sie lesen jeden Beitrag, jede Antwort und jede SMS-Aktion vor dem Versand gegen und geben sie frei. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem Text, im Paket Premium.',
 heroHighlights: [
 'Neuheiten-Beiträge und Google-Antworten von Ihnen geprüft',
 'QR-Code für die Theke, gratis (Bewertungen & freiwillige SMS)',
 'Degustations-Einladungen per SMS erst nach Ihrer Freigabe',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis für die ersten 5 Schweizer Geschäfte · Ohne Kreditkarte · Automatischer Stopp',
 mockup: {
 browserUrl: 'app.komero.ch/weinhandlung',
 shopName: 'Wein & Feinkost Rebberg · Bern',
 shopMeta: 'Beispiel · Neuheiten & SMS-Posteingang',
 kpiA: 'Verpasster Anruf: Auto-SMS',
 kpiB: 'Posts, Antworten & SMS: Sie geben frei',
 actions: [
 {
 id: 'tasting-sms',
 tabLabel: 'Degustation per SMS',
 channelTag: 'Flash-SMS · STOP-Hinweis inbegriffen',
 customerName: '120 angemeldete Kunden',
 timestamp: 'Donnerstagnachmittag · Thekenliste',
 incomingLabel: 'Beispiel einer Degustation im Laden',
 incomingText:
 'Degustation Walliser Pinot Noir und gereifter Alpkäse am Freitag von 17:30 bis 20:00 Uhr.',
 aiDraftLabel: 'SMS-Entwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Wein & Feinkost Rebberg (Bern): Freitag 17:30–20 Uhr Degustation Walliser Pinot Noir & Alpkäse im Laden. Mit JA anmelden. STOP 36180',
 metaNote: '150 SMS pro Monat inklusive, ohne Zusatzkosten · Freiwillig angemeldete Kunden (revDSG)',
 ctaIdle: 'Prüfen & senden (120 angemeldete Kunden)',
 ctaDone: 'Beispiel an 120 angemeldete Kunden gesendet',
 doneSubtext: 'Beispiel · Einladung erst nach Ihrer Freigabe gesendet',
 },
 {
 id: 'arrival-post',
 tabLabel: 'Neuheiten-Foto',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Wochen-Neuheit',
 timestamp: 'Vormittag · Kisten auspacken',
 incomingLabel: 'Foto der Flasche an der Theke aufgenommen',
 incomingText:
 'Neuer Jahrgang Petite Arvine aus dem Wallis und gereifte Alpkäse frisch im Laden.',
 aiDraftLabel: 'Beitragsentwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Frisch im Keller in Bern eingetroffen: der neue Jahrgang Petite Arvine aus dem Wallis sowie unsere Auswahl an gereiftem Alpkäse fürs Wochenende. Beratung direkt an der Theke. #WeinhandlungBern #SchweizerWein #Feinkost',
 metaNote: 'Sie lesen kurz gegen und passen bei Bedarf an, bevor auf Instagram, Facebook und Google gepostet wird.',
 ctaIdle: 'Prüfen und Beitrag veröffentlichen',
 ctaDone: 'Beitrag nach Freigabe veröffentlicht',
 doneSubtext: 'Beispiel · Erst nach Ihrer Freigabe veröffentlicht',
 },
 ],
 },
 momentsHeading: 'Zuerst die Beratung, von der Theke bis zum Bildschirm',
 momentsIntro: 'Man kommt wegen einer Flasche und geht mit der Geschichte eines Winzers. Komero hilft Ihnen, das weiterzuerzählen, auch denen, die noch nicht im Laden waren.',
 moments: [
 {
 timeBadge: 'Beim Auspacken der Kisten',
 title: 'Eine Kiste zum Öffnen, eine Geschichte zum Erzählen',
 toolBadge: 'Social Media (Basis)',
 beforeText: 'Ein Winzer aus dem Lavaux, den Sie seit Jahren begleiten, ein Alpkäse. Sie erzählen wunderbar davon, aber nur denen, die gerade da sind.',
 afterText: 'Sie machen das Foto und sagen das Wesentliche: Ort, Rebsorte, Reifung. Komero schreibt den Text. Sie lesen und geben vor der Veröffentlichung frei.',
 resultTag: 'Ein sachlicher Text, von Ihnen geprüft',
 },
 {
 timeBadge: 'Während einer Beratung im Laden',
 title: 'Das Telefon klingelt mitten in der Beratung',
 toolBadge: 'SMS bei verpasstem Anruf (Premium)',
 beforeText: 'Sie stehen mit einem Kunden vor dem Regal. Jemand ruft wegen eines Geschenkkorbs an, und niemand antwortet.',
 afterText: 'Mit Premium geht nur die SMS bei verpasstem Anruf automatisch raus, mit Ihrem Text. Der Kunde schreibt sein Anliegen, Sie antworten, sobald Sie frei sind.',
 resultTag: 'Der Kunde vor Ihnen geht vor',
 },
 {
 timeBadge: 'Vor einer Degustation',
 title: 'Am Freitag kommt der Käse',
 toolBadge: 'Theken-QR-Code & Flash-SMS (Premium)',
 beforeText: 'Stammkunden erfahren es nur, wenn sie am Schaufenster vorbeigehen.',
 afterText: 'Sie informieren Ihre angemeldeten Kunden per SMS: Alpkäse, Terrinen, Säfte vom Hof. Sie lesen und geben vor dem Versand frei, mit STOP-Hinweis.',
 resultTag: 'Eine Einladung an angemeldete Kunden',
 },
 ],
 faqs: [
 {
 id: 'wine-faq-1',
 question: 'Veröffentlicht Komero meine Beiträge, Bewertungsantworten oder SMS-Einladungen allein?',
 answer:
 'Nein. Jede Antwort auf eine Google-Bewertung, jeder Beitrag und jede SMS-Aktion wird von Ihnen vor Versand oder Veröffentlichung gegengelesen und freigegeben. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem gewählten Text, im Paket Premium (59 CHF/Monat).',
 },
 {
 id: 'wine-faq-2',
 question: 'Wie geben Kunden eine Google-Bewertung ab und melden sich für meine SMS an?',
 answer:
 'Ein QR-Code für die Theke, gratis in Basis (24 CHF/Monat) und Premium (59 CHF/Monat) enthalten, steht an Ihrer Theke bereit. Alle Kunden können eine Google-Bewertung abgeben und sich separat und freiwillig für Ihre SMS anmelden (revDSG, STOP-Hinweis inbegriffen). Ihre Liste gehört Ihnen und ist jederzeit exportierbar.',
 },
 {
 id: 'wine-faq-3',
 question: 'Passt der Stil der Entwürfe zu einer Weinhandlung oder Feinkost-Boutique?',
 answer:
 'Ja. Bei der gemeinsamen Einrichtung legen wir den Ton Ihres Hauses fest (sachlich, persönlich oder genussvoll) — für Beiträge, Google-Antworten und SMS. Und Sie können jeden Entwurf vor der Freigabe anpassen.',
 },
 ],
 },

 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 icon: 'retail',
 name: 'Einzelhandel & Boutique',
 shortSubtitle: 'Schaufenster-Fotos, Google-Zeiten & SMS an angemeldete Kunden',
 badge: 'Einzelhandel & Boutique · Schweiz',
 h1: 'Im Laden bei Ihrer Kundschaft? Beiträge und Antworten warten prüfbereit auf Sie.',
 subtitle:
 'Mode, Blumen, Einrichtung, Buchhandlung oder Concept Store: Komero bereitet Beiträge aus einem Ladenfoto, Ihre Antworten auf Google-Bewertungen und Ihre SMS vor. Sie lesen jede Antwort, jeden Beitrag und jede SMS-Aktion vor dem Versand gegen und geben sie frei. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem Text, im Paket Premium.',
 heroHighlights: [
 'Neuheiten-Beiträge und Google-Antworten von Ihnen freigegeben',
 'Sonderöffnungszeiten und Feiertage auf Google aktuell halten',
 'Auto-SMS bei verpasstem Anruf (Premium) & freigegebene Flash-SMS',
 ],
 trustLine:
 '24 oder 59 CHF/Monat · 30 Tage gratis für die ersten 5 Schweizer Geschäfte · Ohne Kreditkarte · Automatischer Stopp',
 mockup: {
 browserUrl: 'app.komero.ch/boutique',
 shopName: 'Boutique Werkstatthaus · Luzern',
 shopMeta: 'Beispiel · Google-Profil & SMS-Posteingang',
 kpiA: 'Verpasster Anruf: Auto-SMS',
 kpiB: 'Posts, Antworten & SMS: Sie geben frei',
 actions: [
 {
 id: 'new-collection',
 tabLabel: 'Neuheit im Laden',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Neues Schaufenster',
 timestamp: 'Morgen · Ladenöffnung',
 incomingLabel: 'Foto direkt vor der Auslage aufgenommen',
 incomingText:
 'Neue handgemachte Keramik und saisonale Sträusse frisch im Schaufenster aufgebaut.',
 aiDraftLabel: 'Beitragsentwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Neu diese Woche in unserer Boutique in Luzern: unsere Auswahl an handgemachter Keramik und saisonalen Sträussen steht im Schaufenster. Schauen Sie gerne im Laden vorbei. #LokalEinkaufen #Handwerk #Luzern',
 metaNote: 'Sie lesen kurz gegen und passen bei Bedarf an, bevor auf Instagram, Facebook und Google gepostet wird.',
 ctaIdle: 'Prüfen und Beitrag veröffentlichen',
 ctaDone: 'Beitrag nach Freigabe veröffentlicht',
 doneSubtext: 'Beispiel · Erst nach Ihrer Freigabe veröffentlicht',
 },
 {
 id: 'vip-relaunch',
 tabLabel: 'SMS an Angemeldete',
 channelTag: 'Flash-SMS · STOP-Hinweis inbegriffen',
 customerName: '120 angemeldete Kunden',
 timestamp: 'Mittwoch · Ruhiger Tag',
 incomingLabel: 'Beispiel für eine Saison-Ankündigung',
 incomingText:
 'Freiwillig an der Theke angemeldete Kunden auf die neue Kollektion hinweisen.',
 aiDraftLabel: 'SMS-Entwurf zur Freigabe vorbereitet',
 aiDraftText:
 'Boutique Werkstatthaus (Luzern): die neue Kollektion ist da. -15 % bis Samstag gegen Vorzeigen dieser SMS. STOP 36180',
 metaNote: '150 SMS pro Monat inklusive, ohne Zusatzkosten · Freiwillig angemeldete Kunden (revDSG)',
 ctaIdle: 'Prüfen & senden (120 angemeldete Kunden)',
 ctaDone: 'Beispiel an 120 angemeldete Kunden gesendet',
 doneSubtext: 'Beispiel · Kampagne erst nach Ihrer Freigabe gesendet',
 },
 ],
 },
 momentsHeading: 'Die drei Handgriffe einer schönen Boutique',
 momentsIntro: 'Ein Schaufenster, das man neu gestaltet, ein Stück, das man ausgesucht hat, eine Kundin, die man kennt. Komero trägt das über Ihre Strasse hinaus.',
 moments: [
 {
 timeBadge: 'Bei Ladenöffnung',
 title: 'Das Schaufenster ist neu. Man sieht es auch von weiter weg',
 toolBadge: 'Social Media (Basis)',
 beforeText: 'Sie haben den ganzen Morgen daran gearbeitet. Nur wer vorbeigeht, hat etwas davon.',
 afterText: 'Ein Foto, und Komero schreibt einen schlichten Text über das Stück und seine Geschichte. Sie lesen und geben vor der Veröffentlichung frei.',
 resultTag: 'Ihre Stücke werden vor dem Besuch gesehen',
 },
 {
 timeBadge: 'Feiertage und Sonderöffnungen',
 title: 'Ein offener Sonntag lässt sich nicht erraten',
 toolBadge: 'Google-Profil & Bewertungen (Basis)',
 beforeText: 'Sie öffnen ausnahmsweise im Dezember. Google zeigt geschlossen an, und die Kundin bleibt zu Hause.',
 afterText: 'Sie bestätigen die Zeiten in Ihrem Profil, am Handy oder an der Kasse.',
 resultTag: 'Eine Adresse, auf die man zählen kann',
 },
 {
 timeBadge: 'Beratung oder ruhiger Tag',
 title: 'Ihre treuen Kundinnen, einen Tag früher',
 toolBadge: 'Anruf-SMS & Flash-SMS (Premium)',
 beforeText: 'Sie würden die Kollektion gern zuerst sehen. Ihnen fehlen die Nummern und die Zeit zum Anrufen.',
 afterText: 'Wer möchte, meldet sich an der Theke an. Sie laden per SMS ein, nachdem Sie den Text gelesen haben.',
 resultTag: 'Eine Einladung, keine Werbung',
 },
 ],
 faqs: [
 {
 id: 'retail-faq-1',
 question: 'Veröffentlicht Komero meine Beiträge, Bewertungsantworten oder SMS ohne meine Freigabe?',
 answer:
 'Nein. Jede Antwort auf Google-Bewertungen, jeder Beitrag und jede SMS-Aktion wird von Ihnen vor Versand oder Veröffentlichung gegengelesen und freigegeben. Nur die SMS bei verpasstem Anruf geht automatisch raus, mit Ihrem gewählten Text, im Paket Premium (59 CHF/Monat).',
 },
 {
 id: 'retail-faq-2',
 question: 'Brauche ich spezielle Geräte oder Marketing-Kenntnisse?',
 answer:
 'Nein. Komero läuft direkt auf Computer und Smartphone, und wir richten es gemeinsam mit Ihnen ein. Sie lesen die vorbereiteten Entwürfe einfach zwischen zwei Kunden gegen.',
 },
 {
 id: 'retail-faq-3',
 question: 'Kann ich mit Basis (24 CHF/Monat) starten und später auf Premium wechseln?',
 answer:
 'Ja, ohne Vertragsbindung. Sie starten mit 30 Tagen gratis für die ersten 5 Schweizer Geschäfte (ohne Kreditkarte, automatischer Stopp nach 30 Tagen) und wählen danach Basis (24 CHF/Monat) oder Premium (59 CHF/Monat), inklusive QR-Code für die Theke, gratis.',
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
 shortSubtitle: 'Counter calls, evening bags by SMS & Swiss holidays',
 badge: 'Bakery & Pastry Shop · Switzerland',
 h1: 'Hands in dough or at the counter? An SMS replies, your posts wait for you.',
 subtitle:
 'When the phone rings while you serve, only the missed-call SMS goes out automatically, using the text you chose (Premium plan). Your Google review replies, social posts, and evening-bag SMS campaigns are always reviewed and approved by you before sending.',
 heroHighlights: [
 'Automatic missed-call SMS with your chosen text (Premium)',
 'Evening bags shared by SMS, approved by you',
 'Free counter QR code',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free for the first 5 Swiss shops · No credit card · Automatic stop',
 mockup: {
 browserUrl: 'app.komero.ch/bakery',
 shopName: 'Boulangerie du Lac · Lausanne',
 shopMeta: 'Example · Google profile & SMS inbox',
 kpiA: 'Missed call: Auto SMS',
 kpiB: 'Posts, reviews & SMS: you approve',
 actions: [
 {
 id: 'missed-call',
 tabLabel: 'Midday call',
 channelTag: 'Missed-call SMS',
 customerName: 'Lukas M.',
 timestamp: 'Midday · At the counter',
 incomingLabel: 'Missed call + SMS reply received',
 incomingText:
 '“Hi! Do you still have a butter braided loaf and 2 raspberry tarts to hold until 5:30 PM?”',
 aiDraftLabel: 'SMS reply drafted for your approval',
 aiDraftText:
 'Hi Lukas, thanks for your message. Your butter loaf and 2 raspberry tarts are set aside at the counter until 6:30 PM. See you soon — Boulangerie du Lac.',
 metaNote: 'Read over and approve your reply before sending · Swiss FADP compliant',
 ctaIdle: 'Approve and send SMS',
 ctaDone: 'SMS sent to Lukas M.',
 doneSubtext: 'Example · Reply sent after your approval',
 },
 {
 id: 'flash-sms',
 tabLabel: 'Evening bags SMS',
 channelTag: 'Flash SMS · STOP notice included',
 customerName: '120 subscribed customers',
 timestamp: '5:30 PM · End of day',
 incomingLabel: 'Example end-of-day campaign',
 incomingText:
 '8 fresh sourdough and pastry bags available before closing at 7:00 PM.',
 aiDraftLabel: 'SMS draft ready for your approval',
 aiDraftText:
 'Boulangerie du Lac: 8 evening bags at 12 CHF from 5:45 PM at the counter. Reply YES to hold yours. STOP 36180',
 metaNote: '150 SMS per month included, no extra charges · Voluntarily subscribed customers (FADP)',
 ctaIdle: 'Approve & send (120 subscribed customers)',
 ctaDone: 'Example sent to 120 subscribed customers',
 doneSubtext: 'Example · Campaign sent only after your approval',
 },
 ],
 },
 momentsHeading: 'A day in the bakehouse, with Komero',
 momentsIntro: 'It has smelled good since five, the queue grows at noon, and three loaves are left tonight. Komero takes over while you are at the oven or the till.',
 moments: [
 {
 timeBadge: 'Midday at the counter',
 title: 'Saturday’s cake does not go next door',
 toolBadge: 'Missed-call SMS (Premium)',
 beforeText: 'You are loading the oven, the phone rings. She wanted a cake for twelve. She hangs up and calls someone else.',
 afterText: 'With Premium, only the missed-call SMS goes out by itself, with your text. She writes her order. You confirm it as soon as you have a hand free.',
 resultTag: 'You are the one who confirms',
 },
 {
 timeBadge: 'Late afternoon',
 title: 'Five loaves left, and regulars on their way home',
 toolBadge: 'Flash SMS (Premium)',
 beforeText: 'The specialty breads are still there in the late afternoon. Tomorrow they are lost.',
 afterText: 'You write a short SMS to your subscribed customers, with the STOP notice. You read it, approve it, and they stop by.',
 resultTag: 'Less bread thrown away',
 },
 {
 timeBadge: 'Before public holidays',
 title: 'Open on Ascension Day? Google knows',
 toolBadge: 'Google profile & reviews (Essential)',
 beforeText: 'The whole neighborhood is asking. The answer is on your door, not on your profile.',
 afterText: 'You confirm your hours from your phone. And the reply to the review of your butter plait is ready: you approve it before publication.',
 resultTag: 'Nobody comes for nothing',
 },
 ],
 faqs: [
 {
 id: 'bakery-faq-1',
 question: 'Does Komero reply to Google reviews or send evening-bag SMS on its own?',
 answer:
 'No. Every Google review reply, every post, and every SMS campaign is reviewed and approved by you before sending or publishing. Only the missed-call SMS goes out automatically, using the text you chose, in the Premium plan (59 CHF/month).',
 },
 {
 id: 'bakery-faq-2',
 question: 'How do I build an SMS list without slowing down the counter line?',
 answer:
 'A free counter QR code, included in both Essential (24 CHF/month) and Premium (59 CHF/month), lets all customers leave a Google review. A separate, optional Swiss FADP-compliant SMS signup is also offered, with STOP notice included and 150 SMS per month included, no extra charges.',
 },
 {
 id: 'bakery-faq-3',
 question: 'Can I update cantonal public holiday hours from my phone?',
 answer:
 'Yes, starting with the Essential plan at 24 CHF/month: update August 1, Ascension, Whit Monday, or annual holidays right from your computer or phone.',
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
 momentsHeading: 'A Thursday at the salon, with Komero',
 momentsIntro: 'A color developing, a client at the basin, another one calling. People come to you to be listened to: Komero looks after those who are not in the chair yet.',
 moments: [
 {
 timeBadge: 'At the shampoo bowl',
 title: 'She wanted highlights on Thursday',
 toolBadge: 'Missed-call SMS (Premium)',
 beforeText: 'Your hands are covered in color. She reaches voicemail, and looks for another salon.',
 afterText: 'With Premium, only the missed-call SMS goes out by itself, with your text or your booking link. She says what she wants, you offer a slot between two clients.',
 resultTag: 'Bookings happen when you are ready',
 },
 {
 timeBadge: 'Last-minute cancellation',
 title: 'A cancellation, and an empty chair',
 toolBadge: 'Flash SMS (Premium)',
 beforeText: 'Two clients cancel Tuesday afternoon. Calling everyone would take the hour you just lost.',
 afterText: 'You let your subscribed clients know by SMS. You read it and approve it before it is sent.',
 resultTag: 'Your regulars hear first',
 },
 {
 timeBadge: 'Between two clients',
 title: 'That blonde deserves to be seen',
 toolBadge: 'Google reviews & social (Essential)',
 beforeText: 'The photo is lovely. It stays on your phone with the other three hundred.',
 afterText: 'You send it to Komero, which writes the caption. You read it and approve it before publication on Instagram, Facebook and Google.',
 resultTag: 'Your work is seen, with the client’s consent',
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
 momentsHeading: 'From the first coffee to the last table',
 momentsIntro: 'At noon everything moves fast. A call for a table, a new daily special, a review at 11 p.m. Komero keeps pace, and waits for your go-ahead.',
 moments: [
 {
 timeBadge: 'Before service',
 title: 'The board is ready. The neighborhood knows',
 toolBadge: 'Social media (Essential)',
 beforeText: 'The chalk is barely dry, the first guests arrive. The post will wait until tomorrow, and the perch fillets will be gone.',
 afterText: 'A photo of the plate, and the text is ready. You read it and approve it before publication, before the offices choose where to have lunch.',
 resultTag: 'Your daily special is seen the same day',
 },
 {
 timeBadge: 'During service',
 title: '12:40, three plates in hand',
 toolBadge: 'Missed-call SMS (Premium)',
 beforeText: 'The phone rings. Four people for tonight, perhaps. Nobody can pick up.',
 afterText: 'With Premium, only the missed-call SMS goes out by itself. It invites the guest to write the day, time and number of people. After service, you confirm the table.',
 resultTag: 'No table booked without your say',
 },
 {
 timeBadge: 'After service',
 title: '11 p.m., a review comes in',
 toolBadge: 'Google reviews & profile (Essential)',
 beforeText: '“Service a bit slow.” You have been on your feet since seven, this is no time to write.',
 afterText: 'The reply is ready the next morning, calm and precise. You read it and approve it before publication.',
 resultTag: 'Answered with a cool head',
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
 shortSubtitle: 'New-arrival photos, Google reviews & tasting SMS',
 badge: 'Wine Shop & Delicatessen · Switzerland',
 h1: 'New arrival in the cellar? One photo drafts your post, you approve.',
 subtitle:
 'Take a photo of a bottle or cheese board at the counter: Komero drafts the post and your Google review replies. You review and approve every post, every reply, and every SMS campaign before sending. Only the missed-call SMS goes out automatically, using the text you chose, in the Premium plan.',
 heroHighlights: [
 'New-arrival posts and review replies reviewed and approved by you',
 'Free counter QR code (Google reviews & optional SMS)',
 'Tasting SMS invitations sent only after your approval',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free for the first 5 Swiss shops · No credit card · Automatic stop',
 mockup: {
 browserUrl: 'app.komero.ch/wineshop',
 shopName: 'Cave & Épicerie du Vignoble · Vevey',
 shopMeta: 'Example · New arrivals & SMS inbox',
 kpiA: 'Missed call: Auto SMS',
 kpiB: 'Posts, reviews & SMS: you approve',
 actions: [
 {
 id: 'tasting-sms',
 tabLabel: 'Tasting SMS invite',
 channelTag: 'Flash SMS · STOP notice included',
 customerName: '120 subscribed customers',
 timestamp: 'Thursday afternoon · Counter list',
 incomingLabel: 'Example in-shop tasting to announce',
 incomingText:
 'Lavaux Chasselas and alpine cheese tasting this Friday from 5:30 to 8:00 PM in the shop.',
 aiDraftLabel: 'SMS draft ready for your approval',
 aiDraftText:
 'Cave du Vignoble (Vevey): Friday 5:30–8 PM, Lavaux Chasselas & alpine cheese tasting in the shop. Reply YES to stop by. STOP 36180',
 metaNote: '150 SMS per month included, no extra charges · Voluntarily subscribed customers (FADP)',
 ctaIdle: 'Approve & send (120 subscribed customers)',
 ctaDone: 'Example sent to 120 subscribed customers',
 doneSubtext: 'Example · Invitation sent only after your approval',
 },
 {
 id: 'arrival-post',
 tabLabel: 'New arrival photo',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'Weekly arrival',
 timestamp: 'Morning · Unpacking cases',
 incomingLabel: 'Bottle photo taken at the counter',
 incomingText:
 'New Valais Pinot Noir vintage and aged alpine cheeses just unpacked in the shop.',
 aiDraftLabel: 'Post draft ready for your approval',
 aiDraftText:
 'Just unpacked in the cellar in Vevey: our new Valais Pinot Noir vintage is on the shelves alongside our selection of aged alpine cheeses for the weekend. Pairing advice at the counter. #VeveyWineShop #SwissWines #FineFoods',
 metaNote: 'Read over and edit if needed before publishing to Instagram, Facebook, and Google.',
 ctaIdle: 'Approve and publish post',
 ctaDone: 'Post published after approval',
 doneSubtext: 'Example · Published only after your go-ahead',
 },
 ],
 },
 momentsHeading: 'Advice first, from the counter to the screen',
 momentsIntro: 'People come for a bottle and leave with a winemaker’s story. Komero helps you tell it to those who have not stepped in yet.',
 moments: [
 {
 timeBadge: 'Unpacking cases',
 title: 'A case to open, a story to tell',
 toolBadge: 'Social media (Essential)',
 beforeText: 'A Lavaux winemaker you have followed for years, an alpine cheese. You speak of them beautifully, but only to those who are there.',
 afterText: 'You take the photo and say the essentials: the place, the grape, the ageing. Komero writes the caption. You read it and approve it before publication.',
 resultTag: 'A factual text, checked by you',
 },
 {
 timeBadge: 'Advising a customer in-store',
 title: 'The phone rings while you are advising',
 toolBadge: 'Missed-call SMS (Premium)',
 beforeText: 'You are at the shelves with a customer. Someone calls about a gift basket, and nobody answers.',
 afterText: 'With Premium, only the missed-call SMS goes out by itself, with your text. The customer writes their request, you reply when you are free.',
 resultTag: 'The customer in front of you comes first',
 },
 {
 timeBadge: 'Before a tasting evening',
 title: 'The cheeses arrive on Friday',
 toolBadge: 'Counter QR code & Flash SMS (Premium)',
 beforeText: 'Your regulars only find out when they walk past the window.',
 afterText: 'You let your subscribed customers know by SMS: alpine cheeses, terrines, craft juices. You read it and approve it before it is sent, STOP notice included.',
 resultTag: 'An invitation to customers who signed up',
 },
 ],
 faqs: [
 {
 id: 'wine-faq-1',
 question: 'Does Komero publish my posts, review replies, or tasting SMS on its own?',
 answer:
 'No. Every Google review reply, every post, and every SMS campaign is reviewed and approved by you before sending or publishing. Only the missed-call SMS goes out automatically, using the text you chose, in the Premium plan (59 CHF/month).',
 },
 {
 id: 'wine-faq-2',
 question: 'How do customers leave a Google review and sign up for my SMS updates?',
 answer:
 'A free counter QR code is included in both Essential (24 CHF/month) and Premium (59 CHF/month). Every customer can leave a Google review, and anyone who wishes can sign up separately for your SMS list (Swiss FADP compliant, STOP notice included). Your list belongs to you and can be exported anytime.',
 },
 {
 id: 'wine-faq-3',
 question: 'Does the tone of the drafts suit a curated wine shop or delicatessen?',
 answer:
 'Yes. During setup together, we match your shop’s voice (refined, warm, or concise) across posts, Google replies, and SMS, and you can edit every draft before approving.',
 },
 ],
 },

 '/metiers/boutique-independante': {
 path: '/metiers/boutique-independante',
 icon: 'retail',
 name: 'Independent Retail Shop',
 shortSubtitle: 'Window photos, Google hours & SMS to subscribed shoppers',
 badge: 'Independent Retail Shop · Switzerland',
 h1: 'In the shop with your customers? Your posts and replies wait for your approval.',
 subtitle:
 'Fashion, florist, home decor, bookstore, or concept store: Komero drafts posts from a photo taken in your shop, your Google review replies, and your SMS campaigns. You review and approve every reply, every post, and every campaign before sending. Only the missed-call SMS goes out automatically, using the text you chose, in the Premium plan.',
 heroHighlights: [
 'New-arrival posts and review replies approved by you',
 'Special and holiday hours kept up to date on Google',
 'Automatic missed-call SMS (Premium) & approved Flash SMS',
 ],
 trustLine:
 '24 or 59 CHF/month · 30 days free for the first 5 Swiss shops · No credit card · Automatic stop',
 mockup: {
 browserUrl: 'app.komero.ch/boutique',
 shopName: 'Boutique L’Atelier · Neuchâtel',
 shopMeta: 'Example · Google profile & SMS inbox',
 kpiA: 'Missed call: Auto SMS',
 kpiB: 'Posts, reviews & SMS: you approve',
 actions: [
 {
 id: 'new-collection',
 tabLabel: 'New in store',
 channelTag: 'Instagram, Facebook & Google',
 customerName: 'New window display',
 timestamp: 'Morning · Shop opening',
 incomingLabel: 'Photo taken in front of your display',
 incomingText:
 'Fresh selection of handcrafted ceramics and seasonal bouquets set up in the window.',
 aiDraftLabel: 'Post draft ready for your approval',
 aiDraftText:
 'New in store this week in Neuchâtel: our selection of handcrafted ceramics and seasonal bouquets is now in the window. Stop by the shop to see them in person. #ShopLocal #Craftsmanship #Neuchatel',
 metaNote: 'Read over and edit if needed before publishing to Instagram, Facebook, and Google.',
 ctaIdle: 'Approve and publish post',
 ctaDone: 'Post published after approval',
 doneSubtext: 'Example · Published only after your go-ahead',
 },
 {
 id: 'vip-relaunch',
 tabLabel: 'SMS to subscribers',
 channelTag: 'Flash SMS · STOP notice included',
 customerName: '120 subscribed customers',
 timestamp: 'Wednesday · Quiet day',
 incomingLabel: 'Example seasonal announcement',
 incomingText:
 'Let customers who voluntarily signed up at checkout know the new collection is in store.',
 aiDraftLabel: 'SMS draft ready for your approval',
 aiDraftText:
 'Boutique L’Atelier (Neuchâtel): the new collection is on the shelves. 15% off until Saturday when showing this SMS. STOP 36180',
 metaNote: '150 SMS per month included, no extra charges · Voluntarily subscribed customers (FADP)',
 ctaIdle: 'Approve & send (120 subscribed customers)',
 ctaDone: 'Example sent to 120 subscribed customers',
 doneSubtext: 'Example · Campaign sent only after your approval',
 },
 ],
 },
 momentsHeading: 'The three gestures of a beautiful shop',
 momentsIntro: 'A window you change, a piece you chose, a customer you recognize. Komero carries that beyond your street.',
 moments: [
 {
 timeBadge: 'At opening',
 title: 'The window is new. It can be seen from here',
 toolBadge: 'Social media (Essential)',
 beforeText: 'You spent the morning on it. Only people walking by enjoy it.',
 afterText: 'One photo, and Komero writes a simple caption about the piece and its story. You read it and approve it before publication.',
 resultTag: 'Your pieces are seen before the visit',
 },
 {
 timeBadge: 'Public holidays & special openings',
 title: 'Nobody guesses that you open on Sunday',
 toolBadge: 'Google profile & reviews (Essential)',
 beforeText: 'You open exceptionally in December. Google shows you closed, and the customer stays home.',
 afterText: 'You confirm your hours on your profile from your phone or your till.',
 resultTag: 'An address people can count on',
 },
 {
 timeBadge: 'Advising a customer or quiet weekday',
 title: 'Your loyal customers, a day before the others',
 toolBadge: 'Missed-call SMS & Flash SMS (Premium)',
 beforeText: 'They would love to see the collection first. You have neither their numbers nor the time to call.',
 afterText: 'They sign up at the counter, if they wish. You invite them by SMS, once you have read the text.',
 resultTag: 'An invitation, not an advert',
 },
 ],
 faqs: [
 {
 id: 'retail-faq-1',
 question: 'Does Komero publish posts, reply to reviews, or send SMS on its own?',
 answer:
 'No. Every Google review reply, every post, and every SMS campaign is reviewed and approved by you before sending or publishing. Only the missed-call SMS goes out automatically, using the text you chose, in the Premium plan (59 CHF/month).',
 },
 {
 id: 'retail-faq-2',
 question: 'Do I need special equipment or marketing experience?',
 answer:
 'No. Komero works directly on computer and phone, and we set it up with you. You simply read over and approve prepared drafts between two customers.',
 },
 {
 id: 'retail-faq-3',
 question: 'Can I start on Essential (24 CHF/month) and switch to Premium later?',
 answer:
 'Yes, with no commitment. You first receive 30 days free for the first 5 Swiss shops (no credit card, automatic stop after 30 days), then choose Essential at 24 CHF/month or Premium at 59 CHF/month, with your free counter QR code included.',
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
