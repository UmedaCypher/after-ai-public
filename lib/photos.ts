// Photos des vignettes d'Actualités : Unsplash (licence Unsplash, usage commercial libre).
// Photos couleur, recadrées 1200 × 675, WebP q72 (scripts hors dépôt).
// Un article sans entrée ici garde sa couverture générée (components/Cover.tsx).
export interface Photo { src: string; author: string; authorUrl: string; photoUrl: string }

const u = (slug: string, author: string, user: string, page: string): Photo => ({
  src: `/images/actualites/${slug}.webp`,
  author,
  authorUrl: `https://unsplash.com/@${user}?utm_source=after_ai&utm_medium=referral`,
  photoUrl: `https://unsplash.com/photos/${page}?utm_source=after_ai&utm_medium=referral`,
});

export const photos: Record<string, Photo> = {
  'adopt-ai-2026-ce-qu-il-faut-retenir': u('adopt-ai-2026-ce-qu-il-faut-retenir', 'Alexandre Pellaes', 'apellaes', 'speaker-on-stage-addressing-large-audience-6vAjp0pscX0'),
  'agents-ia-de-quoi-parle-t-on': u('agents-ia-de-quoi-parle-t-on', 'Franck V.', 'possessedphotography', 'closeup-photo-of-white-robot-arm-jIBMSMs4_kA'),
  'ai-act-2-decembre-2026-ce-qui-change': u('ai-act-2-decembre-2026-ce-qui-change', 'Guillaume Périgois', 'guillaumeperigois', 'row-of-european-union-flags-0NRkVddA2fw'),
  'ai-act-ce-que-les-entreprises-doivent-verifier': u('ai-act-ce-que-les-entreprises-doivent-verifier', 'Carl Gruner', 'squads_cap', 'three-european-flags-flying-in-front-of-a-building-dxQ6ISn7_tQ'),
  'anthropic-exposition-theorique-usage-reel': u('anthropic-exposition-theorique-usage-reel', 'Luke Chesser', 'lukechesser', 'graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00'),
  'automatiser-taches-administratives-guide': u('automatiser-taches-administratives-guide', '2H Media', '2hmedia', 'a-laptop-computer-sitting-on-top-of-a-wooden-desk-3q4V539j_bw'),
  'banque-de-france-adoption-ia-entreprises': u('banque-de-france-adoption-ia-entreprises', 'Francisco Mamani', 'impressed', 'gray-and-beige-buildings-YGH2qAQIbCc'),
  'charte-ia-interne-modele': u('charte-ia-interne-modele', 'Scott Graham', 'amstram', 'man-writing-on-paper-OQMZwNd3ThU'),
  'cinq-automatisations-tpe-sans-developpeur': u('cinq-automatisations-tpe-sans-developpeur', 'Ellicia', 'ellicia_', 'woman-standing-beside-the-table-24HcJhf0u6M'),
  'comptes-rendus-automatiser-confidentialite': u('comptes-rendus-automatiser-confidentialite', 'Campaign Creators', 'campaign_creators', 'man-standing-in-front-of-people-sitting-beside-table-with-laptop-computers-gMsnXqILjp4'),
  'etats-unis-ia-28-pourcent-suppressions-novembre': u('etats-unis-ia-28-pourcent-suppressions-novembre', 'Michael Discenza', 'mdisc', '5omwAMDxmkU'),
  'financer-sa-formation-ia': u('financer-sa-formation-ia', 'Unseen Studio', 'uns__nstudio', 'person-writing-on-brown-wooden-table-near-white-ceramic-mug-s9CC2SKySJM'),
  'france-travail-38-pourcent-employeurs-ia': u('france-travail-38-pourcent-employeurs-ia', 'Cherrydeck', 'cherrydeck', 'people-sitting-on-chair-in-front-of-laptop-computers-rMILC1PIwM0'),
  'ia-embauche-jeunes-ne-pas-remplacer-juniors': u('ia-embauche-jeunes-ne-pas-remplacer-juniors', 'Christina @ wocintechchat.com', 'wocintechchat', 'two-women-sitting-on-chair-eF7HN40WbAQ'),
  'ia-territoires-metropoles-exposees': u('ia-territoires-metropoles-exposees', 'Timelab', 'timelabpro', 'aerial-view-of-arc-de-triomphe-UjuN5kHdO-I'),
  'impulsion-ia-2027-calendrier': u('impulsion-ia-2027-calendrier', 'Louis Paulin', 'louispaulin', 'brown-concrete-building-during-daytime-9OqcpagG4-A'),
  'insee-18-pourcent-entreprises-ia': u('insee-18-pourcent-entreprises-ia', 'Remy Gieling', 'gieling', 'people-working-at-factory-assembly-line-KP6XQIEjjPA'),
  'jeunes-actifs-embauche-metiers-exposes': u('jeunes-actifs-embauche-metiers-exposes', 'Flow Clark', 'flowclark', 'people-walking-on-white-hallway-f05DMgkXDOc'),
  'metiers-a-cinq-ans-vision-employeurs': u('metiers-a-cinq-ans-vision-employeurs', 'ThisisEngineering', 'thisisengineering', 'engineers-working-in-automotive-factory-WjOWazUPAss'),
  'metiers-du-support-etudes-exposition': u('metiers-du-support-etudes-exposition', 'Wesley Tingey', 'wesleyphotography', 'stacks-of-paper-documents-and-file-folders-snNHKZ-mGfE'),
  'modeles-ouverts-ou-fermes': u('modeles-ouverts-ou-fermes', 'Taylor Vick', 'tvick', 'cable-network-M5tzZtFCOfs'),
  'mon-metier-va-t-il-disparaitre': u('mon-metier-va-t-il-disparaitre', 'Hamish Duncan', 'hambourine', 'man-wearing-gray-and-black-crew-neck-shirt-standing-and-looking-out-window-jo8iiwArHfM'),
  'ocde-ia-peu-de-licenciements-entree-carriere': u('ocde-ia-peu-de-licenciements-entree-carriere', 'Headway', 'headwayio', 'crowd-of-people-sitting-on-chairs-inside-room-F2KRf_QfCqw'),
  'offres-emploi-metiers-exposes-decrochent': u('offres-emploi-metiers-exposes-decrochent', 'Mina Rad', 'miinrad', 'a-man-and-a-woman-shaking-hands-in-front-of-a-laptop-qFSQFSmfZkA'),
  'pme-par-ou-commencer-avec-l-ia': u('pme-par-ou-commencer-avec-l-ia', 'Glenn Carstens-Peters', 'glenncarstenspeters', 'person-using-macbook-pro-npxXWgQ33ZQ'),
  'temoignage-assistante-de-direction': u('temoignage-assistante-de-direction', 'Christin Hume', 'christinhumephoto', 'person-using-macbook-hBuwVLcYTnA'),
  'temoignage-dirigeant-btp-devis': u('temoignage-dirigeant-btp-devis', 'Scott Blake', 'sunburned_surveyor', 'seven-construction-workers-standing-on-white-field-x-ghf9LjrVg'),
  'trier-l-actualite-de-l-ia': u('trier-l-actualite-de-l-ia', 'Priscilla Du Preez', 'priscilladupreez', 'BjhUu6BpUZA'),
  'austin-lau-figma-publicites-claude-code': u('austin-lau-figma-publicites-claude-code', 'Bernd Dittrich', 'hdbernd', 'computer-screen-displaying-code-and-terminal-output-fmH6yLBwEPw'),
  'chatgpt-travail-mail-client-confidentiel': u('chatgpt-travail-mail-client-confidentiel', 'Kaitlyn Baker', 'kaitlynbaker', 'person-using-laptop-vZJdYl5JVXY'),
  'ia-tpe-pme-usages-france-num': u('ia-tpe-pme-usages-france-num', 'Omar Lopez', 'omarlopez1', 'a-woman-standing-in-front-of-a-counter-oovoC0zQjxw'),
  'portland-trail-blazers-ia-avis-clients': u('portland-trail-blazers-ia-avis-clients', 'Markus Spiske', 'markusspiske', 'BfphcCvhl6E'),
  'preparer-entretien-embauche-chatgpt': u('preparer-entretien-embauche-chatgpt', 'Vitaly Gariev', 'silverkblack', 'woman-in-suit-interviews-man-across-table-Hl1HIQ0fmQk'),
  'rentabilite-ia-entreprise-calcul': u('rentabilite-ia-entreprise-calcul', 'Jakub Żerdzicki', 'jakubzerdzicki', 'a-calculator-sitting-on-top-of-a-table-next-to-a-laptop-8wLZi9OhsWU'),
  'mairie-deliberations-ia-la-haye': u('mairie-deliberations-ia-la-haye', 'T', 'tanyabarrow', 'mairie-building-with-an-open-iron-gate-mOxJx6Juwj4'),
  'restaurants-prix-menu-chatgpt': u('restaurants-prix-menu-chatgpt', 'Samuel Boyer', 'sam_boyer', 'person-working-in-small-restaurant-kitchen-Z4VdUlj16Qw'),
  'chatbot-air-canada-erreur-responsabilite': u('chatbot-air-canada-erreur-responsabilite', 'Wesley Tingey', 'wesleyphotography', 'a-view-of-the-wing-of-an-airplane-through-a-window-NRwAGwJLGH4'),
  'ia-gain-de-temps-mesurer-etude-metr': u('ia-gain-de-temps-mesurer-etude-metr', 'Maria', 'lyumotech', 'a-clock-sitting-on-top-of-a-desk-next-to-a-laptop-l0yH9VSRIs8'),
  'cpf-formation-ia-2027': u('cpf-formation-ia-2027', 'Sébastien Bloesch', 'sbloesch', 'a-building-with-two-flags-flying-in-front-of-it-co6ez9eRf8U'),
  'chatgpt-mairie-usages-caches-agents': u('chatgpt-mairie-usages-caches-agents', 'Vitaly Gariev', 'silverkblack', 'colleagues-collaborating-around-a-table-in-an-office-yM3blOV977Q'),
};

export const getPhoto = (slug: string): Photo | undefined => photos[slug];
