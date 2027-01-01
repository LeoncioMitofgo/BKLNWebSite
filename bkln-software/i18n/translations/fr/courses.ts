import type { CourseText } from '../../content'

// Uniquement les cours publiés. Les livres eux-mêmes sont en espagnol ; ce texte les décrit.
export const courses: Record<string, CourseText> = {
  'ciberseguridad-desde-cero': {
    title: 'Cybersécurité depuis zéro',
    description: 'Un livre gratuit, en espagnol, pour protéger vos comptes, votre entreprise et votre site web sans savoir programmer : douze modules avec des exercices, un plan de sécurité à imprimer et un examen final.',
    longDescription:
      'Une cliente appelle un magasin de meubles : le site web lui a demandé d’appuyer sur des touches pour prouver qu’elle est une personne. À l’intérieur, quelqu’un a glissé un plugin qui se présente comme un vigile. C’est ainsi que commence ce livre. Le magasin, à Malabo, est fictif. Les deux pièges sont réels : en 2026, ils sont apparus sur des centaines de sites dont les propriétaires ne se doutaient de rien.\n\nIl est écrit pour toute personne qui utilise un téléphone ou qui gère une entreprise, sans savoir programmer. Il compte douze modules en trois parties. « Vous » traite des mots de passe, de la vérification en deux étapes, des arnaques qui arrivent par WhatsApp, e-mail ou téléphone et de ce que révèlent vos photos. « Votre entreprise » traite du wifi, du chiffrement, des sauvegardes et de qui a accès à quoi. « Votre site web » montre comment lire son code sans l’ouvrir, par où entrent les intrus et que faire pendant les premières 24 heures.\n\nChaque module propose un exercice à faire dans le livre, sans rien installer : décider à qui vous donnez un code, trouver les huit erreurs d’un bureau ou nettoyer un site infecté sans que l’intrus revienne. Il vous confie aussi une vraie tâche, « À faire aujourd’hui », pour votre téléphone ou votre entreprise, qui prend entre dix et quarante-cinq minutes. Les douze ensemble forment un plan de sécurité que vous pouvez imprimer.\n\nSi vous programmez, chaque module a un encadré avec le détail technique. Les données sont accompagnées de leur source et, quand le livre parle de lois, il cite celles de la Guinée équatoriale. Ce que vous écrivez dans les exercices ne quitte pas votre navigateur, il n’y a pas d’inscription, et vous pouvez aussi télécharger le livre entier en PDF pour le lire hors ligne.',
    duration: '12 modules · environ 8 heures',
    instructor: {
      name: 'Leoncio Felipe Mitogo',
      bio: 'Fondateur de BKLN Software & Systems à Malabo, où nous créons et maintenons des sites web, des applications et des systèmes de gestion. Auteur de ce livre, écrit pour celles et ceux qui ne sont pas informaticiens.',
      avatar: '',
    },
    modules: [
      {
        id: 'p0',
        title: 'Avant de commencer',
        duration: '10 min',
        lessons: [
          { id: 'p0-m0', title: 'Le voleur était habillé en vigile', duration: '10 min', isFree: true },
        ],
      },
      {
        id: 'p1',
        title: 'Partie 1 · Vous',
        duration: '2 h 15 min',
        lessons: [
          { id: 'p1-m1', title: '1. Des mots de passe qui tiennent', duration: '30 min', isFree: true },
          { id: 'p1-m2', title: '2. La deuxième clé : la vérification en deux étapes', duration: '35 min', isFree: true },
          { id: 'p1-m3', title: '3. Ne vous faites pas avoir : arnaques par WhatsApp, e-mail et téléphone', duration: '40 min', isFree: true },
          { id: 'p1-m4', title: '4. Ce que vous racontez sans le vouloir : photos, autorisations et pistage', duration: '30 min', isFree: true },
        ],
      },
      {
        id: 'p2',
        title: 'Partie 2 · Votre entreprise',
        duration: '2 h 20 min',
        lessons: [
          { id: 'p2-m5', title: '5. Appareils et wifi', duration: '35 min', isFree: true },
          { id: 'p2-m6', title: '6. Comment se garde un secret : chiffrement et empreintes', duration: '35 min', isFree: true },
          { id: 'p2-m7', title: '7. Des sauvegardes qui vous sauvent', duration: '35 min', isFree: true },
          { id: 'p2-m8', title: '8. Personnes et autorisations', duration: '35 min', isFree: true },
        ],
      },
      {
        id: 'p3',
        title: 'Partie 3 · Votre site web',
        duration: '2 h 35 min',
        lessons: [
          { id: 'p3-m9', title: '9. Lire un site sans l’ouvrir', duration: '35 min', isFree: true },
          { id: 'p3-m10', title: '10. Comment ils entrent : les quatre portes', duration: '40 min', isFree: true },
          { id: 'p3-m11', title: '11. L’intrus, pièce par pièce', duration: '35 min', isFree: true },
          { id: 'p3-m12', title: '12. Les premières 24 heures', duration: '45 min', isFree: true },
        ],
      },
      {
        id: 'fin',
        title: 'Pour finir',
        duration: '40 min',
        lessons: [
          { id: 'fin-plan', title: 'Votre plan de sécurité', duration: '10 min', isFree: true },
          { id: 'fin-examen', title: 'Examen final de 30 questions', duration: '30 min', isFree: true },
          { id: 'fin-recursos', title: 'Glossaire et ressources gratuites', duration: 'Référence', isFree: true },
        ],
      },
    ],
    includes: [
      '12 modules en trois parties : vous, votre entreprise et votre site web',
      '12 exercices dans le livre, sans rien installer',
      '12 tâches « À faire aujourd’hui » et un plan de sécurité à imprimer',
      '75 questions de révision et un examen final de 30 questions, avec chaque réponse expliquée',
      'Encadrés « Sous le capot » pour celles et ceux qui programment',
      'Glossaire et ressources gratuites pour continuer à apprendre',
      'Version PDF pour lire hors ligne',
      'Gratuit et sans inscription : la progression est enregistrée dans votre navigateur',
    ],
  },
  'python-desde-cero': {
    title: 'Python depuis zéro · Série complète',
    description: 'Apprenez Python de zéro jusqu’à de vrais projets : web, bases de données, API, analyse de données, tests et Python professionnel. Une série complète en trois livres interactifs.',
    longDescription:
      'Un cours complet de Python conçu pour celles et ceux qui n’ont jamais programmé. Pas d’exemples gadgets — chaque notion est expliquée à partir de situations réelles et mise en pratique avec des exercices exécutables directement dans le navigateur.\n\nLa série se divise en trois livres : le livre 1 couvre les fondamentaux (variables, fonctions, listes, chaînes de caractères et un projet final) ; le livre 2 approfondit la structure et l’organisation (POO, gestion des erreurs, fichiers, modules, compréhensions et un projet réel) ; le livre 3 emmène votre code dans le monde réel (web et scraping, SQLite, API REST, analyse de données avec Pandas, automatisation, tests avec unittest et Python professionnel avec dataclasses, ABC et logging).\n\nLes 24 modules sont disponibles dès maintenant, sans inscription. Chaque module comprend des explications, des exemples de code commentés, des quiz de compréhension et des exercices avec un interpréteur Python intégré au navigateur.',
    duration: '3 livres · série complète',
    instructor: {
      name: 'BKLN Software',
      bio: 'Des développeurs avec une vraie expérience de projets commerciaux : applications Android, marketplaces, API, automatisation et IA. Nous enseignons ce que nous utilisons.',
      avatar: '',
    },
    modules: [
      {
        id: 'l1-parte1',
        title: 'Livre 1 · Premiers pas',
        duration: '≈ 4 h de lecture',
        lessons: [
          { id: 'l1-m1', title: 'Qu’est-ce que programmer ?', duration: '≈ 35min', isFree: true },
          { id: 'l1-m2', title: 'Variables et types de données', duration: '≈ 40min', isFree: true },
          { id: 'l1-m3', title: 'Opérateurs et expressions', duration: '≈ 35min', isFree: true },
        ],
      },
      {
        id: 'l1-parte2',
        title: 'Livre 1 · Logique et contrôle',
        duration: '≈ 3 h de lecture',
        lessons: [
          { id: 'l1-m4', title: 'Structures de contrôle', duration: '≈ 45min', isFree: true },
          { id: 'l1-m5', title: 'Fonctions', duration: '≈ 50min', isFree: true },
        ],
      },
      {
        id: 'l1-parte3',
        title: 'Livre 1 · Structures de données',
        duration: '≈ 3 h de lecture',
        lessons: [
          { id: 'l1-m6', title: 'Listes et tuples', duration: '≈ 45min', isFree: true },
          { id: 'l1-m7', title: 'Chaînes de caractères', duration: '≈ 40min', isFree: true },
          { id: 'l1-m8', title: 'Projet final de base', duration: '≈ 50min', isFree: true },
        ],
      },
      {
        id: 'l2',
        title: 'Livre 2 · Python intermédiaire',
        duration: '≈ 6 h de lecture',
        lessons: [
          { id: 'l2-m1', title: 'Dictionnaires et ensembles', duration: '≈ 40min', isFree: true },
          { id: 'l2-m2', title: 'Fonctions avancées', duration: '≈ 45min', isFree: true },
          { id: 'l2-m3', title: 'Programmation orientée objet', duration: '≈ 50min', isFree: true },
          { id: 'l2-m4', title: 'Gestion des erreurs', duration: '≈ 40min', isFree: true },
          { id: 'l2-m5', title: 'Fichiers et données', duration: '≈ 45min', isFree: true },
          { id: 'l2-m6', title: 'Modules et paquets', duration: '≈ 40min', isFree: true },
          { id: 'l2-m7', title: 'Compréhensions et itérateurs', duration: '≈ 40min', isFree: true },
          { id: 'l2-m8', title: 'Projet final intermédiaire', duration: '≈ 60min', isFree: true },
        ],
      },
      {
        id: 'l3',
        title: 'Livre 3 · Python avancé',
        duration: '≈ 7 h de lecture',
        lessons: [
          { id: 'l3-m1', title: 'Python et le web', duration: '≈ 45min', isFree: true },
          { id: 'l3-m2', title: 'Bases de données', duration: '≈ 45min', isFree: true },
          { id: 'l3-m3', title: 'API et services externes', duration: '≈ 50min', isFree: true },
          { id: 'l3-m4', title: 'Analyse de données', duration: '≈ 50min', isFree: true },
          { id: 'l3-m5', title: 'Automatisation', duration: '≈ 45min', isFree: true },
          { id: 'l3-m6', title: 'Tests et qualité', duration: '≈ 45min', isFree: true },
          { id: 'l3-m7', title: 'Python professionnel', duration: '≈ 50min', isFree: true },
          { id: 'l3-m8', title: 'Projet final avancé', duration: '≈ 60min', isFree: true },
        ],
      },
    ],
    includes: [
      '3 livres complets · 24 modules disponibles dès maintenant',
      'Interpréteur Python intégré au navigateur',
      'Quiz de compréhension à chaque chapitre',
      'Mode sombre, taille de police et densité réglables',
      'Version PDF à lire hors ligne',
      'Sans inscription — accès à vie',
    ],
  },
  'ia-machine-learning-python': {
    title: 'IA et Machine Learning avec Python',
    description: 'NumPy, Pandas, Matplotlib, scikit-learn et vos premiers modèles prédictifs — exécutables dans le navigateur.',
    longDescription:
      'Un cours pratique en deux livres : les fondamentaux de l’écosystème scientifique de Python et les algorithmes classiques de ML. Tout le code s’exécute dans le navigateur — rien à installer. Le livre III, consacré au deep learning, est en préparation.',
    duration: '2 livres · 16 modules',
    instructor: {
      name: 'Leoncio Felipe Mitogo',
      bio: 'Ingénieur logiciel. Développe des applications et des systèmes de données depuis 2020. Fondateur de BKLN Software & Systems à Malabo.',
      avatar: '',
    },
    modules: [
      {
        id: 'l1',
        title: 'Livre I — Fondamentaux',
        duration: '8 modules',
        lessons: [
          { id: 'l1-m1', title: 'Qu’est-ce que l’IA ?', duration: '20 min', isFree: true },
          { id: 'l1-m2', title: 'NumPy — vecteurs et matrices', duration: '30 min', isFree: true },
          { id: 'l1-m3', title: 'Pandas — des données en tableaux', duration: '35 min', isFree: true },
          { id: 'l1-m4', title: 'Matplotlib — voir pour comprendre', duration: '30 min', isFree: true },
          { id: 'l1-m5', title: 'Régression linéaire', duration: '40 min', isFree: true },
          { id: 'l1-m6', title: 'Classification — KNN', duration: '35 min', isFree: true },
          { id: 'l1-m7', title: 'Arbres de décision et Random Forest', duration: '40 min', isFree: true },
          { id: 'l1-m8', title: 'Évaluation des modèles', duration: '35 min', isFree: true },
        ],
      },
      {
        id: 'l2',
        title: 'Livre II — Intermédiaire',
        duration: '8 modules',
        lessons: [
          { id: 'l2-m1', title: 'Prétraitement des données', duration: '40 min', isFree: true },
          { id: 'l2-m2', title: 'Régression avec régularisation', duration: '35 min', isFree: true },
          { id: 'l2-m3', title: 'Machines à vecteurs de support', duration: '40 min', isFree: true },
          { id: 'l2-m4', title: 'Clustering sans étiquettes', duration: '35 min', isFree: true },
          { id: 'l2-m5', title: 'ACP et réduction de dimension', duration: '35 min', isFree: true },
          { id: 'l2-m6', title: 'Sélection de caractéristiques', duration: '30 min', isFree: true },
          { id: 'l2-m7', title: 'Pipelines et automatisation', duration: '40 min', isFree: true },
          { id: 'l2-m8', title: 'Projet : système de recommandation', duration: '60 min', isFree: true },
        ],
      },
    ],
    includes: [
      'Code Python exécutable directement dans le navigateur',
      'NumPy, Pandas, Matplotlib et scikit-learn intégrés',
      'Graphiques Matplotlib rendus en temps réel',
      '16 modules avec quiz et exercices pratiques',
      'Suivi de la progression sans inscription',
      'Version PDF à lire hors ligne',
      'Accès immédiat · sans créer de compte',
    ],
  },
  'az-900-azure-fundamentals': {
    title: 'AZ-900 : Microsoft Azure Fundamentals',
    description: 'Préparez la certification AZ-900 avec un livre interactif : concepts du cloud, architecture et services Azure, gestion et gouvernance — avec des quiz et un examen blanc complet.',
    longDescription:
      'L’AZ-900 (Microsoft Certified: Azure Fundamentals) est la certification d’entrée dans l’écosystème Azure. Elle ne demande ni expérience préalable ni connaissances techniques poussées : elle vérifie que vous comprenez les concepts du cloud, les principaux services d’Azure et la façon dont la plateforme est gérée et gouvernée.\n\nLe livre s’organise en trois parties : la partie I couvre les concepts fondamentaux du cloud (ce qu’est le cloud, les modèles de service IaaS/PaaS/SaaS, les modèles de déploiement, les avantages et le modèle de responsabilité partagée) ; la partie II aborde l’architecture et les services essentiels d’Azure (régions et zones, hiérarchie des ressources, calcul, réseau, stockage et identité avec Entra ID) ; la partie III se concentre sur la gestion et la gouvernance (coûts, conformité, outils de gestion et supervision).\n\nLes 15 modules sont disponibles dès maintenant, sans inscription. Chacun comprend des quiz interactifs qui révèlent la bonne réponse avec son explication, et votre progression est enregistrée automatiquement dans le navigateur. Le livre se termine par un examen blanc complet, un glossaire et des conseils pour le jour de l’examen.',
    duration: '15 modules + examen blanc',
    instructor: {
      name: 'BKLN Software',
      bio: 'Des développeurs avec une vraie expérience de projets commerciaux : applications Android, marketplaces, API, automatisation et IA. Nous enseignons ce que nous utilisons.',
      avatar: '',
    },
    modules: [
      {
        id: 'p1',
        title: 'Partie I · Concepts du cloud',
        duration: '≈ 1 h 42 min de lecture',
        lessons: [
          { id: 'p1-m1', title: 'Qu’est-ce que le cloud ?', duration: '18 min', isFree: true },
          { id: 'p1-m2', title: 'IaaS, PaaS et SaaS', duration: '22 min', isFree: true },
          { id: 'p1-m3', title: 'Modèles de déploiement', duration: '20 min', isFree: true },
          { id: 'p1-m4', title: 'Avantages du cloud', duration: '22 min', isFree: true },
          { id: 'p1-m5', title: 'CapEx, OpEx et responsabilité', duration: '20 min', isFree: true },
        ],
      },
      {
        id: 'p2',
        title: 'Partie II · Architecture et services',
        duration: '≈ 2 h 20 min de lecture',
        lessons: [
          { id: 'p2-m1', title: 'Régions et zones', duration: '22 min', isFree: true },
          { id: 'p2-m2', title: 'Hiérarchie des ressources', duration: '20 min', isFree: true },
          { id: 'p2-m3', title: 'Services de calcul', duration: '26 min', isFree: true },
          { id: 'p2-m4', title: 'Réseau', duration: '24 min', isFree: true },
          { id: 'p2-m5', title: 'Stockage', duration: '24 min', isFree: true },
          { id: 'p2-m6', title: 'Identité (Entra ID)', duration: '24 min', isFree: true },
        ],
      },
      {
        id: 'p3',
        title: 'Partie III · Gestion et gouvernance',
        duration: '≈ 1 h 24 min de lecture',
        lessons: [
          { id: 'p3-m1', title: 'Gestion des coûts', duration: '22 min', isFree: true },
          { id: 'p3-m2', title: 'Gouvernance et conformité', duration: '22 min', isFree: true },
          { id: 'p3-m3', title: 'Outils de gestion', duration: '20 min', isFree: true },
          { id: 'p3-m4', title: 'Supervision', duration: '20 min', isFree: true },
        ],
      },
      {
        id: 'extra',
        title: 'Évaluation et ressources',
        duration: '≈ 38min',
        lessons: [
          { id: 'extra-m1', title: 'Examen blanc', duration: '30 min', isFree: true },
          { id: 'extra-m2', title: 'Glossaire', duration: '—', isFree: true },
          { id: 'extra-m3', title: 'Conseils pour le jour de l’examen', duration: '8 min', isFree: true },
        ],
      },
    ],
    includes: [
      '15 modules répartis en 3 parties + un examen blanc final',
      'Quiz interactifs avec l’explication de chaque réponse',
      'Glossaire et conseils pour le jour de l’examen',
      'Progression enregistrée automatiquement dans le navigateur',
      'Version PDF à lire hors ligne',
      'Sans inscription — accès à vie',
    ],
  },
  'odoo-19-certificacion-funcional': {
    title: 'Odoo 19 : certification fonctionnelle',
    description: 'Préparez l’examen Odoo 19 Functional Certification avec un livre gratuit : ce qui tombe à l’examen, la notation, les chemins de menu en espagnol et en anglais, 146 questions d’entraînement et un examen blanc chronométré.',
    longDescription:
      'L’Odoo 19 Functional Certification est l’examen officiel d’Odoo pour ceux qui configurent et utilisent le système : 120 questions en une heure et demie, sans programmation, et il faut 70 % pour réussir. Chaque erreur coûte un demi-point : savoir quand laisser une question sans réponse compte aussi.\n\nIl existe maintenant un examen pour la version 20, avec un programme un peu différent. Ici, vous préparez celui de la version 19 : vérifiez sur le site d’Odoo lequel vous convient avant de payer.\n\nCe livre organise la documentation officielle pour l’examen. Il couvre les applications au programme, des Ventes, Achats, Inventaire et Comptabilité à la Fabrication, au CRM, au Projet, aux RH, au site web, au marketing, à Studio et à l’IA d’Odoo 19, avec les chemins de menu tels qu’ils apparaissent à l’écran en espagnol et leur nom en anglais. Les exemples utilisent une entreprise fictive, un atelier de meubles à Malabo, pour voir chaque notion appliquée.\n\nChaque chapitre se termine par des questions d’entraînement notées comme à l’examen (+1, −½, 0). Il y a un examen blanc chronométré de 120 questions en 90 minutes, une révision des erreurs et un plan d’étude de 21 jours. La progression est enregistrée dans votre navigateur, sans inscription, et vous pouvez aussi télécharger le livre en PDF pour le lire hors ligne.\n\nLe livre est en espagnol. C’est un guide indépendant : ce n’est pas un support officiel d’Odoo et il n’a aucun lien avec Odoo S.A. Les questions sont originales, elles ne viennent pas du véritable examen.',
    duration: '18 chapitres · plan de 21 jours',
    instructor: {
      name: 'Leoncio Felipe Mitogo',
      bio: 'Fondateur de BKLN Software & Systems à Malabo, où nous déployons Odoo avec la localisation de la Guinée équatoriale. Il a écrit ce livre pour préparer sa propre certification.',
      avatar: '',
    },
    modules: [
      {
        id: 'p0',
        title: 'Avant de commencer',
        duration: 'Jour 1',
        lessons: [
          { id: 'p0-c0', title: 'Comment utiliser ce livre', duration: 'Jour 1', isFree: true },
          { id: 'p0-c1', title: 'L’examen de l’intérieur', duration: 'Jour 1', isFree: true },
          { id: 'p0-c2', title: 'Le plan de 21 jours', duration: 'Jours 1 à 21', isFree: true },
        ],
      },
      {
        id: 'p1',
        title: 'Bases et applications du quotidien',
        duration: 'Jours 1 à 5',
        lessons: [
          { id: 'p1-c3', title: 'Les bases de la plateforme', duration: 'Jour 1', isFree: true },
          { id: 'p1-c4', title: 'Ventes', duration: 'Jour 2', isFree: true },
          { id: 'p1-c5', title: 'Achats', duration: 'Jour 2', isFree: true },
          { id: 'p1-c6', title: 'Inventaire', duration: 'Jours 3 et 4', isFree: true },
          { id: 'p1-c7', title: 'Point de vente', duration: 'Jour 4', isFree: true },
        ],
      },
      {
        id: 'p2',
        title: 'Les autres applications de l’examen',
        duration: 'Jours 6 à 18',
        lessons: [
          { id: 'p2-c8', title: 'Comptabilité', duration: 'Jours 6, 7 et 8', isFree: true },
          { id: 'p2-c9', title: 'Fabrication', duration: 'Jours 9 et 10', isFree: true },
          { id: 'p2-c10', title: 'CRM', duration: 'Jours 10 et 11', isFree: true },
          { id: 'p2-c11', title: 'Projet et feuilles de temps', duration: 'Jours 11 et 12', isFree: true },
          { id: 'p2-c12', title: 'Ressources humaines', duration: 'Jours 12 et 13', isFree: true },
          { id: 'p2-c13', title: 'Site web et e-commerce', duration: 'Jours 15 et 16', isFree: true },
          { id: 'p2-c14', title: 'Marketing et sondages', duration: 'Jours 16 et 17', isFree: true },
          { id: 'p2-c15', title: 'Studio, Tableur, Connaissances et IA', duration: 'Jours 17 et 18', isFree: true },
        ],
      },
      {
        id: 'p3',
        title: 'Pour le jour de l’examen',
        duration: 'Jours 18 à 21',
        lessons: [
          { id: 'p3-c16', title: 'Aide-mémoire final et pièges fréquents', duration: 'Jours 18 et 21', isFree: true },
          { id: 'p3-c17', title: 'Glossaire espagnol–anglais', duration: 'Consultation', isFree: true },
          { id: 'p3-c18', title: 'Examen blanc de 120 questions', duration: '90 min', isFree: true },
        ],
      },
    ],
    includes: [
      '18 chapitres avec les chemins de menu en espagnol et en anglais',
      '146 questions d’entraînement notées comme à l’examen (+1, −½, 0)',
      'Examen blanc chronométré de 120 questions en 90 minutes et révision des erreurs',
      'Plan d’étude de 21 jours et glossaire espagnol–anglais',
      'Version PDF à lire hors ligne',
      'Gratuit et sans inscription : la progression est enregistrée dans votre navigateur',
    ],
  },
}
