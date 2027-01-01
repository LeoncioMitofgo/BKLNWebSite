import type { ProjectText } from '../../content'

export const projects: Record<string, ProjectText> = {
  'bkln-en-odoo': {
    title: 'BKLN sur Odoo',
    description: 'Nous gérons notre propre entreprise sur Odoo, avec la comptabilité de la Guinée équatoriale, et nous avons une entreprise de démonstration complète : achats importés à leur coût réel, entrepôts à Malabo et à Bata, ventes, factures, projets facturés à l’heure et maintenance.',
    longDescription:
      'Avant de déployer Odoo dans une organisation, nous l’utilisons chez nous. BKLN Software & Systems est gérée sur Odoo avec la localisation officielle de la Guinée équatoriale : le plan comptable SYSCOHADA, la TVA et le franc CFA comme devise principale, avec l’euro à sa parité fixe et le dollar à son taux de change pour les achats à l’étranger.\n\nÀ côté, nous avons une entreprise de démonstration qui achète, stocke et vend, et que nous montrons en direct à qui le demande, pour voir à quoi ressemblerait son quotidien avant de décider. Une opportunité entre dans le CRM, devient un devis puis une commande, l’entrepôt livre et la facture se crée toute seule. Ce qui est encaissé et ce qui reste à payer sont toujours visibles.\n\nC’est sur le coût des importations que la différence se voit le plus. Le fret, la douane et le transport depuis le port arrivent sur des factures séparées, parfois des semaines après l’achat. Odoo les répartit sur la marchandise reçue et met à jour le coût de chaque produit : dans la démonstration, un ordinateur portable acheté 410 000 FCFA coûte en réalité 544 436 FCFA une fois en entrepôt. Les marges se calculent avec ce chiffre, pas avec le prix d’achat.\n\nLe stock est suivi par entrepôt, à Malabo et à Bata, avec un numéro de série pour les équipements qui en ont besoin. Les services sont facturés au réalisé : à la confirmation d’une commande d’installation, le projet est créé, l’équipe saisit ses heures sur chaque tâche et la facture reprend les heures réelles (42 sur les 60 prévues dans l’exemple). Le même système planifie l’entretien des groupes électrogènes, des véhicules et des serveurs, et regroupe les frais de déplacement du personnel avec leur validation.\n\nNous ne chargeons pas les données à la main : nous les importons avec des programmes qui vérifient chaque étape, comme lorsque nous reprenons dans Odoo les tableurs d’un client. Les captures proviennent de notre Odoo avec des données de démonstration : clients, produits, montants et personnes sont fictifs.',
    sector: 'Gestion d’entreprise (ERP)',
    tagline: 'Achats importés à leur coût réel, entrepôts à Malabo et à Bata, et la comptabilité de la Guinée équatoriale dans un seul système.',
    challenges: [
      'Comptabilité de la Guinée équatoriale (SYSCOHADA, TVA, francs CFA) avec des fournisseurs qui facturent en euros et en dollars',
      'Connaître le coût réel des importations quand le fret, la douane et le transport arrivent sur des factures séparées, des semaines plus tard',
      'Deux entrepôts dans deux villes et des équipements à suivre un par un par numéro de série',
      'Facturer les services selon les heures réellement travaillées, sans tableurs parallèles',
      'Charger les données de base et les documents sans erreurs de saisie, de façon reproductible',
    ],
    solutions: [
      'Localisation officielle de la Guinée équatoriale ; euro à la parité fixe de 655,957 FCFA et dollar avec un taux de change daté',
      'Coûts logistiques répartis par valeur ou par quantité sur chaque réception, avec coût moyen par produit',
      'Un entrepôt par ville avec transferts internes, réceptions et livraisons, et numéros de série dès la réception',
      'Des services qui créent leur projet à la confirmation de la commande ; les heures des tâches passent directement sur la facture',
      'Données et documents chargés par XML-RPC avec des scripts idempotents qui vérifient chaque étape',
    ],
  },
  'bkln-marketplace': {
    description: 'Un site de petites annonces pour toute la Guinée équatoriale : achat et vente entre particuliers et professionnels, messagerie en temps réel, boutiques Premium et panneau de modération. Pensé pour le mobile et les connexions lentes.',
    longDescription:
      'La Guinée équatoriale n’avait pas de site d’achat-vente pensé pour son marché : des prix en francs CFA, des acheteurs qui naviguent presque toujours sur leur téléphone et très peu de paiements par carte. BKLN Marketplace est notre propre produit pour combler ce manque : des annonces de toutes sortes, des voitures et des appartements aux téléphones, aux meubles ou aux services, à Malabo, à Bata et dans le reste du pays.\n\nTout le monde peut consulter les annonces sans créer de compte. Avec un compte, on publie une annonce en quatre étapes depuis son téléphone, on enregistre ses favoris et on discute avec le vendeur dans une messagerie avec photos en temps réel, sans donner son numéro. Si le vendeur le souhaite, un bouton WhatsApp apparaît aussi, mais seulement pour les utilisateurs connectés : le numéro n’est jamais public et n’apparaît jamais sur Google.\n\nIl y a deux formules. La formule Normale est gratuite. La formule Premium, de 1 à 12 mois, donne plus d’annonces en même temps, plus de photos, une place parmi les annonces à la une et une boutique avec sa propre adresse. Comme presque personne ne paie par carte, Premium se règle à notre bureau de Malabo ou, depuis une autre ville, par une agence de transfert d’argent, et nous l’activons depuis le panneau d’administration. La plateforme est prête pour ajouter le paiement mobile plus tard.\n\nPour que le site reste digne de confiance, tout utilisateur peut signaler une annonce ou une conversation : au troisième signalement, l’annonce est masquée automatiquement jusqu’à ce qu’un modérateur l’examine. Les annonces contenant des termes interdits ne sont pas publiées, et le panneau réunit les paiements, les signalements et les utilisateurs, avec un journal de chaque action.\n\nTout est pensé pour un Android d’entrée de gamme en 3G : les photos sont compressées sur le téléphone avant l’envoi, chaque écran arrive du serveur en un seul aller-retour et le site peut s’installer sur l’écran d’accueil comme une application, avec des alertes pour les nouveaux messages. Plus de 500 vérifications automatiques parcourent ses vrais parcours, de l’inscription à la modération depuis le panneau.',
    sector: 'Petites annonces',
    tagline: 'Des annonces pour tout le pays, pensées pour un Android simple en 3G : photos compressées sur le téléphone et messagerie sans donner son numéro.',
    status: 'En développement',
    challenges: [
      'Des utilisateurs sur des téléphones d’entrée de gamme, avec une 3G lente et chère : chaque photo et chaque aller-retour vers le serveur comptent',
      'Mettre en relation acheteurs et vendeurs sans exposer leur numéro de téléphone',
      'Faire payer une formule dans un marché où presque personne n’utilise de carte',
      'Garder le site propre, sans arnaques, annonces interdites ni spam, sans une grande équipe de modération',
    ],
    solutions: [
      'Photos converties en WebP et réduites sur le téléphone lui-même, sans données de localisation ; pages générées sur le serveur avec leurs données demandées en parallèle',
      'Une messagerie interne en temps réel avec photos et notifications push ; le bouton WhatsApp n’est visible qu’aux utilisateurs connectés et seulement si le vendeur l’active',
      'Paiement au bureau ou par agence de transfert et activation depuis le panneau, avec les limites de chaque formule dans une configuration modifiable et non dans le code',
      'Signalements avec masquage automatique au troisième, termes interdits détectés en mots entiers, blocages et permissions vérifiées dans la base de données elle-même (Row Level Security)',
    ],
  },
  pasa: {
    title: 'Billets pour Crazy December',
    description: 'Vente et contrôle de billets avec QR code pour Crazy December, les deux soirées organisées par +240 Dream Team Party à Accra (Ghana) en décembre 2026 : chaque vendeur enregistrait le paiement, l’acheteur recevait son billet par WhatsApp et les portiers le scannaient avec leur téléphone.',
    longDescription:
      '+240 Dream Team Party, un groupe d’étudiants équato-guinéens à Accra (Ghana), a organisé Crazy December : deux soirées d’affilée, les 25 et 26 décembre 2026. Les billets se vendaient en direct et se payaient par MoMo, le paiement mobile du Ghana, ou en espèces. Il fallait savoir combien chaque vendeur avait encaissé, faire parvenir les billets aux acheteurs et contrôler l’entrée les deux soirs sans listes papier.\n\nNous leur avons créé une application web aux couleurs de l’événement, qui s’ouvrait dans le navigateur du téléphone, sans rien installer. Le vendeur saisissait le nom et le WhatsApp de l’acheteur, le type de billet (VIP, Local ou Guest), le montant et le mode de paiement. L’application créait un QR code unique et rédigeait le message WhatsApp avec le lien vers le billet, que l’acheteur recevait dans sa conversation.\n\nÀ l’entrée, chaque portier scannait avec son téléphone. Tout l’écran devenait vert ou rouge et affichait le type de billet en grand, pour orienter chaque personne vers sa zone. Le même billet valait pour les deux soirées, une fois à chacune, et personne ne pouvait entrer deux fois le même soir, même si deux portiers scannaient le même QR code en même temps. L’organisateur choisissait la soirée en cours, car la nuit dépassait minuit et la date du téléphone ne suffisait pas.\n\nChaque membre de l’équipe se connectait avec son code PIN et ne voyait que ce qui le concernait. L’organisateur suivait en direct les recettes, la caisse de chaque vendeur, avec les espèces et le MoMo séparés, et le nombre d’entrées de chaque soirée.\n\nL’application a servi à tout : vendre les billets, les envoyer et contrôler l’entrée les deux soirs. Au total, plus de 100 billets. De ce projet est né Pasa, notre système de billetterie pour tout organisateur. Les captures viennent d’une copie avec des données inventées : les données des vrais invités ne sortent jamais de l’application.',
    sector: 'Événements',
    tagline: 'Deux fêtes d’affilée, un seul billet QR envoyé par WhatsApp et l’entrée contrôlée depuis le téléphone de chaque portier.',
    challenges: [
      'Des ventes en direct, par MoMo ou en espèces, réparties entre plusieurs vendeurs : il fallait savoir à tout moment combien chacun avait encaissé',
      'Deux soirées avec le même billet : chaque QR code devait valoir une fois par soirée, et jamais deux fois la même soirée',
      'Des portiers pressés, la nuit et avec la musique forte : le résultat du scan devait se comprendre sans lire',
      'Envoyer chaque billet par WhatsApp sans l’API payante de WhatsApp et sans enregistrer le numéro de l’acheteur dans les contacts',
    ],
    solutions: [
      'Chaque billet enregistre qui l’a vendu, le montant encaissé et le mode de paiement ; le résumé additionne la caisse de chaque vendeur en direct',
      'Une entrée par billet et par soirée, garantie dans la base de données : même si deux portiers scannent le même QR code en même temps, un seul passe',
      'Un résultat plein écran en vert ou en rouge, avec vibration et son, et le type de billet en grand dans sa couleur',
      'Un lien WhatsApp qui ouvre la conversation de l’acheteur avec le message et le lien vers son billet déjà rédigés',
    ],
  },
  brookai: {
    description: 'Un assistant d’intelligence artificielle qui répond déjà aux clients d’un magasin de vêtements. Il répond sur le site et sur WhatsApp à toute heure, avec les informations de chaque organisation, et quand il ne sait pas, il passe la conversation à une personne.',
    longDescription:
      'BrookAI est un assistant d’intelligence artificielle qui répond aux clients quand personne n’est disponible : la nuit, le week-end ou quand l’équipe est occupée. Il répond sur le site de l’organisation et sur WhatsApp. Un magasin de vêtements l’utilise aujourd’hui pour répondre à ses clients.\n\nIl répond avec ce que l’organisation lui fournit : catalogues, prix, horaires, règles ou questions fréquentes. Il cherche la réponse dans ces documents et, s’il ne la trouve pas, il le dit et passe la conversation à une personne de l’équipe au lieu d’inventer.\n\nDepuis un tableau de bord, l’organisation ajoute ses documents, choisit le nom et le ton de l’assistant, lit les conversations et voit les questions auxquelles il n’a pas su répondre, ce qui est le meilleur indice des informations qui manquent. Pour l’ajouter à un site, une seule ligne suffit, sans rien changer d’autre.\n\nChaque organisation a son propre espace, avec ses documents, ses conversations et sa configuration, et aucune ne voit les données des autres. C’est aussi pour cela que des agences et des consultants peuvent le proposer à leurs propres clients, chacun sous sa marque.',
    sector: 'Service client',
    tagline: 'Il répond déjà aux clients d’un magasin de vêtements, sur le site et sur WhatsApp, à toute heure et avec vos propres documents. S’il ne sait pas, il le dit et prévient une personne de l’équipe.',
    challenges: [
      'Faire en sorte que l’assistant ne réponde qu’avec les informations réelles de chaque client, sans inventer ni les mélanger avec celles d’autres clients',
      'Une séparation totale entre clients : documents, recherches et conversations invisibles pour les autres',
      'Un widget intégrable dans n’importe quel site sans casser ses styles ni son code',
      'L’intégration avec l’API WhatsApp Business : vérifier que chaque message vient de Meta et suivre la conversation de chaque numéro',
    ],
    solutions: [
      'Recherche sémantique (RAG avec pgvector et LangChain) toujours filtrée par client : chaque requête ne voit que les passages de ses propres documents',
      'Row Level Security dans Supabase et clés d’API stockées sous forme de hash par client : même en manipulant une requête, on n’atteint pas les données d’un autre',
      'Le widget tourne dans un Shadow DOM : ses styles et ses scripts restent isolés du site qui l’héberge',
      'Un webhook qui vérifie la signature X-Hub-Signature-256 de Meta et enregistre chaque conversation par numéro de téléphone',
    ],
  },
  gestescolar: {
    description: 'Un système complet de gestion scolaire pour les établissements de Guinée équatoriale — élèves, inscriptions, notes, paiements et documents imprimables. Fonctionne sans internet et s’installe en moins de cinq minutes.',
    longDescription:
      'La plupart des écoles de Guinée équatoriale gèrent leurs élèves dans Excel, leurs paiements dans des cahiers et leurs bulletins à la main. GestEscolar numérise tout ce processus dans un système que n’importe quelle secrétaire peut apprendre à utiliser en une journée.\n\nDès le premier jour, l’école peut inscrire les élèves avec un dossier complet (informations médicales, responsable légal, documents), gérer les inscriptions avec le suivi des paiements, saisir les notes par trimestre et générer des bulletins prêts à imprimer. Les cartes d’élève sont produites automatiquement. Les listes de classe aussi. Le tout depuis le navigateur, sans rien installer sur chaque poste.\n\nLe système fonctionne entièrement sans internet — il tourne sur le réseau local de l’établissement. Si le serveur s’éteint, personne ne perd de données : tout est dans la base de données locale. Pour l’utiliser depuis un autre poste de l’école, il suffit d’ouvrir le navigateur et de saisir l’adresse IP du serveur.\n\nL’installation complète prend moins de 5 minutes : un fichier .bat configure l’environnement Python, crée la base de données et démarre le serveur. Aucune connaissance en informatique n’est nécessaire pour l’installer ou l’entretenir.',
    sector: 'Éducation',
    challenges: [
      'Des écoles sans internet ni serveur cloud — tout doit fonctionner hors ligne sur le réseau local',
      'Un personnel non technique : l’installation ne peut exiger aucune connaissance en informatique',
      'Une hiérarchie scolaire complexe : Cycle → Niveau → Classe → Matière → Élève, avec l’historique conservé',
      'Des bulletins, des listes et des cartes imprimables directement depuis le navigateur',
    ],
    solutions: [
      'SQLite en local avec accès via le réseau — sans dépendances externes, sans abonnement, sans cloud',
      'Un script .bat qui installe Python et les dépendances et démarre le serveur d’un double clic',
      'Un modèle de données de 14 tables avec suppression logique — les enregistrements supprimés restent dans l’historique',
      'CSS @media print avec des classes .no-print pour produire des documents propres depuis n’importe quelle vue',
    ],
  },
  'sistema-pos-android-comercios': {
    title: 'Caisse des chariots de l’aéroport',
    description: 'La caisse avec laquelle WallBlue encaisse le service de chariots de l’aéroport : terminaux de paiement Android en espèces et par carte, reçus imprimés, tableau de bord du propriétaire et clôtures de caisse validées sur le serveur.',
    longDescription:
      'WallBlue gère le service de chariots de l’aéroport. Pour l’encaisser, nous avons développé une caisse pour terminaux de paiement Android et un tableau de bord mobile d’administration qui partagent le même backend : produits, opérateurs, terminaux, ventes et recettes au même endroit. Elle traite aujourd’hui des milliers d’encaissements.\n\nSur le terminal, l’opérateur se connecte avec un code PIN validé par le serveur, encaisse en espèces ou par carte et remet un reçu imprimé. Si la connexion coupe ou devient lente, la vente est enregistrée sur le terminal et envoyée dès que le réseau revient. Le propriétaire suit les ventes, les recettes et les terminaux depuis le tableau de bord sur son téléphone, sans interrompre le travail des opérateurs.\n\nL’intégration matérielle couvre l’imprimante de reçus et le lecteur de cartes sans contact, via le SDK du fabricant. Chaque clôture de caisse est validée par le serveur : l’appareil ne suppose jamais qu’une clôture a été appliquée.\n\nPar contrat, le code, les maquettes et l’interface appartiennent à WallBlue. Les écrans de cette page sont une reconstitution avec des données de démonstration.\n\nStack : Kotlin · Jetpack Compose · Hilt · Room · Retrofit · WorkManager · Supabase · PostgreSQL.',
    sector: 'WallBlue · Aéroport',
    tagline: 'Elle traite des milliers d’encaissements à l’aéroport : les opérateurs encaissent chaque chariot en espèces ou par carte et remettent un reçu imprimé. Le propriétaire suit les ventes depuis son tableau de bord, et chaque clôture de caisse est validée sur le serveur. Si internet coupe ou devient lent, la vente est enregistrée sur le terminal et envoyée plus tard.',
    challenges: [
      'Garder le processus de vente disponible quand la connexion est intermittente',
      'Éviter que deux comptoirs réclament le même terminal ou dupliquent une vente si la connexion se coupe en pleine opération',
      'Une clôture de caisse toujours juste, même si l’appareil perd le réseau au moment de fermer la journée',
      'Une deuxième application de gestion qui reflète l’activité en temps réel sans ralentir le terminal de paiement au comptoir',
    ],
    solutions: [
      'Intégration avec le SDK du terminal pour l’impression et la lecture sans contact, avec un retour clair en cas d’erreur ou de délai dépassé',
      'Une file d’attente locale avec WorkManager qui se synchronise en arrière-plan, l’attribution des terminaux étant résolue de façon atomique côté backend',
      'Une clôture de caisse validée par le serveur — l’état distant fait toujours foi, l’appareil ne « suppose » jamais qu’une clôture a été appliquée',
      'Un tableau de bord sur le même backend avec son propre cycle de synchronisation — le gérant voit l’activité en temps réel sans toucher au travail du comptoir',
    ],
  },
  'gestion-despacho-abogados': {
    title: 'Gestion d’un cabinet d’avocats',
    description: 'Un système interne pour gérer un cabinet d’avocats de bout en bout, avec le site web du cabinet. Utilisé depuis juillet 2026.',
    longDescription:
      'Pour un cabinet d’avocats, nous avons développé son site web et un système interne de gestion (Legal Practice Management System) pour gérer le cabinet de bout en bout, du premier contact avec le client jusqu’à la facture. Il est utilisé depuis juillet 2026.\n\nLe système réunit les clients, les dossiers et les procédures judiciaires, les documents, les délais, l’agenda et les tâches, les honoraires et la facturation, ainsi que le suivi de chaque dossier. Les documents sont conservés dans un stockage privé, les actes sont générés en PDF à partir de modèles et les alertes partent par e-mail et par WhatsApp.\n\nNous ne nommons pas le cabinet et ne montrons pas de captures du système.\n\nStack : Next.js · TypeScript · Tailwind CSS · NestJS · PostgreSQL · Supabase (Auth et Storage privé) · Vercel · Resend · WhatsApp Business API.',
    sector: 'Cabinets d’avocats',
    tagline: 'Un système interne pour gérer tout le cabinet : dossiers et procédures judiciaires, délais et agenda, documents, honoraires et facturation, avec des alertes par e-mail et WhatsApp et des documents PDF générés à partir de modèles. Avec le site web du cabinet.',
    challenges: [],
    solutions: [],
  },
  'plataforma-delivery-multivertical': {
    title: 'Plateforme de livraison multicatégorie',
    description: 'Un écosystème web et mobile pour les commandes, les commerces et les livreurs, avec attribution, tarifs et suivi en temps réel.',
    longDescription:
      'Nous avons conçu une plateforme de logistique à la demande avec des applications distinctes pour les clients et les livreurs, ainsi que des tableaux de bord pour l’exploitation. Le système couvre la restauration, les courses, la pharmacie et les colis à partir d’une architecture commune.\n\nLe parcours principal couvre le catalogue, le panier, le paiement, la création de commandes, les offres temporaires aux livreurs, les statuts de livraison, les gains et le suivi en temps réel. La logique sensible s’exécute dans des fonctions côté serveur et les applications partagent les types, les règles et les composants métier.\n\nLe projet a été construit avec une attention particulière au contexte local : montants entiers en FCFA, connectivité variable, règles d’annulation explicites et permissions renforcées dans la base de données.',
    sector: 'Logistique et livraison',
    status: 'En développement',
    challenges: ['Coordonner clients, commerces et livreurs avec des statuts valides et cohérents', 'Attribuer les commandes avec des offres limitées dans le temps sans dépendre d’interrogations continues', 'Calculer les tarifs et protéger les opérations critiques côté serveur', 'Partager les contrats de données entre les applications Flutter et les tableaux de bord web'],
    solutions: ['Des Edge Functions pour créer les commandes, calculer les tarifs et attribuer les livreurs', 'Supabase Realtime pour le suivi et les offres, avec RLS et triggers pour renforcer les permissions', 'Des paquets partagés pour les énumérations, les constantes, le thème et les règles métier', 'Les parcours principaux vérifiés de bout en bout sur un appareil physique'],
  },
  'suite-herramientas-web-privadas': {
    title: 'Suite d’outils web privés',
    description: 'Une plateforme d’utilitaires en ligne pour la productivité, les documents, le développement et le traitement local des données.',
    longDescription:
      'Nous avons posé les bases d’une plateforme d’outils numériques rapides et accessibles, conçue pour résoudre des tâches précises sans obliger l’utilisateur à créer un compte. La priorité technique est que chaque outil se charge vite et traite les données dans le navigateur dès que possible, ce qui réduit l’infrastructure et l’exposition des informations sensibles.',
    sector: 'Outils numériques',
    challenges: ['Concevoir de nombreux utilitaires indépendants sans perdre une expérience cohérente', 'Traiter fichiers et textes en respectant la confidentialité et les performances', 'Créer des pages utiles pour les moteurs de recherche sans sacrifier l’accessibilité', 'Élargir le catalogue uniquement quand chaque outil apporte une vraie valeur'],
    solutions: ['Des composants et des modèles partagés pour accélérer les nouveaux outils', 'Un traitement local côté client quand l’opération n’a pas besoin de backend', 'Une structure pensée pour le SEO avec des routes claires, des métadonnées et un contenu spécialisé', 'Linting, vérification des types et tests intégrés dès le départ'],
  },
}
