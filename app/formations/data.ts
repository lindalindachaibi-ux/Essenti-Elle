export type FormationSession = {
  slug: string;
  label: string;
  dates: string;      // texte affiché, ex: "17 - 20 Octobre 2026"
  startDate: string;  // ISO, ex: "2026-10-17"
  endDate: string;    // ISO, ex: "2026-10-20"
};

export type Formation = {
  slug: string;
  category: string;
  title: string;
  label: string;
  duration: string;
  price: string;
  onlineAvailable?: boolean;
  themeChoice?: boolean;
  topics?: string[];
  image: string;
  description: string;
  summary: string;
  goals: string[];
  format: string[];
  sessions: FormationSession[];
};

export type FormationAudience = "professionnelles" | "reconversion" | "accessible";

const parcoursFormat = [
    "Formation accessible à votre rythme 24h/24",
    "Quiz et évaluations tout au long du parcours, avec évaluation finale",
    "Certificat de réussite Essenti’Elle délivré après validation du parcours",
];

const formationsData: Formation[] = [
    {
    slug: "changement-de-perspective",
    category: "Développement personnel",
      title: "Communication, confiance en soi et gestion du stress",
      label: "Public : adultes, entrepreneures, professionnelles de l'accompagnement",
      duration: "1 jour",
      price: "350 DT",
      image: "/changement  de perspective.jpg",
      description: "Techniques d'accompagnement et développement personnel",
      summary: "Connaissance de soi, communication, confiance en soi, gestion du stress, fixation d'objectifs, organisation, communication professionnelle et plan d'action personnel.",
      goals: [
          "Développer sa connaissance de soi",
          "Améliorer sa communication et sa confiance en soi",
          "Mieux gérer le stress au quotidien",
          "Fixer des objectifs réalistes et structurés",
          "Organiser son travail et son plan d'action personnel",
          "Renforcer sa communication professionnelle",
      ],
      format: [
          "Ateliers pratiques et échanges guidés",
          "Outils de développement personnel et plan d'action",
          "Certificat : Techniques de développement personnel et gestion du stress",
      ],
      sessions: []
  },
  
  {
    slug: "nutrition",
    category: "Formations Nutrition & Détox",
      title: "Nutrition & Détox",
      label: "Public : professionnelles du bien-être, auxiliaires de vie et personnes souhaitant développer des connaissances en alimentation",
      duration: "1 jour",
      price: "350 DT",
      onlineAvailable: false,
      themeChoice: true,
      topics: [
        "Choisissez un thème parmi ces trois :",
        "Foie, reins et poumons : repères alimentaires",
        "Équilibre nutritionnel de la peau",
        "Confort digestif",
        
        
      ],
      image: "/Affiche-Nutrition-_-Détox-Bien-Être.webp",
      description: "Formation d'une journée en présentiel à Djerba Midoun. Elle aborde des repères d'équilibre alimentaire autour du foie, des reins et des poumons, de la peau ou du confort digestif. Elle ne prétend pas détoxifier les organes, traiter une affection ou remplacer un avis médical.",
      summary: "Choisissez un thème : équilibre alimentaire et bien-être général autour du foie, des reins et des poumons ; alimentation et équilibre de la peau ; ou confort digestif. La journée comprend des exemples de programmes alimentaires de 3, 7 et 21 jours, ainsi que des recettes, jus, infusions et conseils adaptés au thème. Aucun effet de détoxification ou de traitement n'est revendiqué.",
      goals: [
          "Découvrir les repères d'équilibre alimentaire associés au thème choisi",
          "Composer des exemples de programmes alimentaires de 3, 7 et 21 jours",
          "Découvrir des recettes, jus et infusions adaptés au thème",
          "Appliquer les règles d'hygiène et de sécurité alimentaire",
          "Connaître les limites de l'information nutritionnelle et orienter vers un professionnel de santé si nécessaire",
      ],
      format: [
          "Une journée en présentiel à Djerba Midoun, consacrée au thème choisi",
          "Exemples de programmes alimentaires de 3, 7 et 21 jours",
          "Recettes, jus, infusions et conseils alimentaires adaptés",
          "Contenu éducatif : ne remplace ni un suivi médical ni un traitement",
          "Certificat : Nutrition, équilibre alimentaire et hygiène de vie",
      ],
      sessions: []
  },
 
  {
    slug: "hijama",
    category: "Massage, Hijama",
      title: "Hijama",
      label: "Initiation aux bases de la Hijama",
      duration: "1 jour",
      price: "350 DT",
      image: "/hijama2.jpg",
      description: "Formation d'initiation d'une journée pour découvrir les bases de la Hijama, ses principes généraux, son cadre de pratique et les précautions essentielles. Cette formation ne remplace pas une formation médicale ni un avis de professionnel de santé.",
      summary: "Une journée pour comprendre les notions fondamentales de la Hijama, découvrir les pratiques et le matériel à un niveau général, et connaître les règles d'hygiène, les risques, les contre-indications et les limites professionnelles.",
      goals: [
          "Comprendre les notions de base et le vocabulaire associé à la Hijama",
          "Découvrir les principes généraux et les différents cadres de pratique",
          "Identifier les règles d'hygiène, les risques et les contre-indications",
          "Connaître les limites de pratique et savoir orienter vers un professionnel de santé",
      ],
      format: [
          "Apports théoriques et pratiques sur les bases de la Hijama",
          "Présentation générale du matériel et du cadre de pratique",
          "Hygiène, sécurité, risques et contre-indications",
          "Certificat de formation : Initiation aux bases de la Hijama",
      ],
      sessions: []
  },
  {
    slug: "changement-de-pansement",
    category: "Soins infirmiers et accompagnement formations exclusives",
    title: "Maîtriser le changement de pansement",
    label: "Public : professionnelles de santé et personnes en formation aux soins, selon leur cadre d’exercice",
    duration: "1 jour",
    price: "350 DT",
    onlineAvailable: false,
    image: "/changement-de-pansement.png",
    description: "Formation d'une journée consacrée aux principes d'hygiène, aux étapes générales du changement de pansement et aux précautions à respecter. Les exercices pratiques sont réalisés sous supervision et dans le respect des protocoles et du champ de compétence de chaque participante.",
    summary: "Une journée de formation théorique et pratique pour étudier les principes du changement de pansement, les règles d'hygiène et les précautions essentielles, puis s'exercer sous supervision. La formation ne remplace pas une qualification professionnelle ni les protocoles de l'établissement.",
    goals: [
      "Connaître les principes d'hygiène et de prévention des infections liés aux soins de plaie",
      "Identifier le matériel et les précautions à prévoir selon les protocoles applicables",
      "Comprendre les étapes générales d'un changement de pansement",
      "S'exercer à la préparation et aux gestes sur support pédagogique, sous supervision",
      "Reconnaître les situations nécessitant l'avis ou l'intervention d'un professionnel de santé",
    ],
    format: [
      "Apports théoriques sur l'hygiène, le matériel et les précautions",
      "Démonstration et exercices pratiques supervisés sur support pédagogique",
      "Évaluation des connaissances théoriques et des compétences pratiques",
      "Attestation de formation théorique et pratique délivrée après évaluation",
    ],
    sessions: [],
  },
  {
    slug: "techniques-injection",
    category: "Soins infirmiers et accompagnement formations exclusives",
    title: "Formation aux techniques d'injection",
    label: "Public : professionnelles de santé et personnes en formation aux soins, selon leur cadre d’exercice",
    duration: "1 jour",
    price: "350 DT",
    onlineAvailable: false,
    image: "/injection.png",
    description: "Formation en présentiel consacrée aux règles d'hygiène et d'asepsie, à la préparation du matériel et aux précautions de sécurité. Les thèmes incluent les injections vaccinales et d'anticoagulants, dans le respect des prescriptions, des protocoles et du champ de compétence des participantes.",
    summary: "Une journée d'apports théoriques et de pratique supervisée sur support pédagogique autour des injections vaccinales et d'anticoagulants. La formation ne remplace ni une qualification professionnelle ni les protocoles applicables.",
    goals: [
      "Connaître les règles d'hygiène et d'asepsie ainsi que les précautions de sécurité",
      "Identifier le matériel nécessaire et les vérifications préalables selon les protocoles applicables",
      "Étudier les principes de sécurité propres aux injections vaccinales et d'anticoagulants",
      "S'exercer sous supervision sur du matériel pédagogique",
      "Reconnaître les situations nécessitant l'avis ou l'intervention d'un professionnel de santé",
    ],
    format: [
      "Apports théoriques sur l'hygiène, l'asepsie et la préparation du matériel",
      "Démonstration et exercices pratiques supervisés sur support pédagogique",
      "Évaluation des connaissances théoriques et des compétences pratiques",
      "Attestation de formation théorique et pratique délivrée après évaluation",
    ],
    sessions: [],
  },
    {
    slug: "reflexologie",
        category: "Réflexologie",
      title: "Réflexologie",
      label: "Public déstiné : professionnelles du bien-être, esthétique et personnes en reconversion",
      duration: "1 jour",
      price: "350 DT",
      image: "/Affiche-de-formation-en-réflexologie-spa.webp",
      description: "Initiation d'une journée consacrée à une seule zone au choix : pieds, mains ou oreilles. La formation présente les bases de la réflexologie de la zone sélectionnée, avec une pratique guidée dans un cadre de bien-être. Les trois zones ne sont pas étudiées au cours de la même journée.",
      summary: "Choisissez une seule zone pour votre journée de formation : pieds, mains ou oreilles. Vous découvrirez les repères de base et pratiquerez un protocole d'initiation adapté à la zone choisie, dans le respect des règles d'hygiène, des précautions et des limites professionnelles.",
       topics: [
        "choisissez un thème parmi ces trois zones:",
        "Pieds" ,
        "Mains",
        "Oreilles",
        
      ],
      goals: [
          "Choisir une seule zone d'étude : pieds, mains ou oreilles",
          "Découvrir les repères de base de la réflexologie appliquée à la zone choisie",
          "S'initier à des gestes et à un protocole de bien-être adaptés à cette zone",
          "Préparer l'accueil et recueillir les informations utiles auprès de la personne",
          "Appliquer les règles d'hygiène, les précautions et les limites professionnelles",
      ],
      format: [
          "Une journée consacrée à une seule zone : pieds, mains ou oreilles",
          "Démonstration et pratique supervisée sur la zone sélectionnée",
          "Évaluation des acquis et certificat de formation",
      ],
      sessions: []
  },
  {
    slug: "kobido",
    category: "Formations Kobido & soins du visage",
      title: "Kobido & soins du visage",
      label: "Public : esthéticiennes et professionnelles du bien-être",
      duration: "1 jour",
      price: "350 DT",
      onlineAvailable: false,
      themeChoice: true,
      topics: [
        "choisissez un thème parmi ces trois :",
        "Peaux à imperfections : acné, taches et irrégularités",
        "Kobido éclat et prévention : moins de 40 ans",
        "Kobido esthétique anti-âge : 40 ans et plus",
        
      ],
      image: "/Formations-Kobido-_-Soins-du-Visage.webp",
      description: "Formation d'une journée en présentiel à Djerba Midoun consacrée au Kobido et aux soins esthétiques du visage. Les thèmes au choix sont l'accompagnement esthétique des peaux à imperfections, le Kobido préventif et éclat pour les moins de 40 ans, ou le Kobido liftant et anti-âge à partir de 40 ans. Cette formation n'est pas un soin médical et ne prétend pas traiter l'acné ou une affection cutanée.",
      summary: "Une journée de pratique autour du Kobido et des soins du visage, avec un thème choisi : peau à imperfections (acné, taches et irrégularités, selon les contre-indications), prévention et éclat du visage avant 40 ans, ou soin esthétique liftant et anti-âge à partir de 40 ans. Le programme comprend l'analyse du type de peau, des techniques manuelles adaptées, un protocole de massage, des conseils de routine beauté et une mise en pratique.",
      goals: [
          "Choisir un axe esthétique adapté : peau à imperfections, éclat préventif ou soin anti-âge",
          "Analyser le type de peau et repérer les contre-indications",
          "Découvrir des techniques manuelles de Kobido adaptées au thème",
          "Construire un protocole de massage et des conseils de routine beauté",
          "Mettre en pratique les gestes dans un cadre esthétique non médical",
      ],
      format: [
          "Une journée en présentiel à Djerba Midoun",
          "Analyse du type de peau et choix d'un thème au programme",
          "Techniques manuelles, protocole personnalisé et routine beauté",
          "Démonstration et mise en pratique",
          "Respect des contre-indications ; aucun traitement médical n'est proposé",
          "Certificat : Initiation aux techniques de base du Kobido",
      ],
      sessions: []
  },
  {
    slug: "anti-cellulite",
    category: "Formations Massage anti-cellulite",
      title: "Massage anti-cellulite",
      label: "Sculptage · remodelage · tonification",
      duration: "1 jour ",
      price: "350 DT",
      onlineAvailable: false,
      themeChoice: true,
      topics: [
        "choisissez un thème parmi ces trois zones :",
        "Jambes",
        "Cuisses",
        "Ventre",
        
      ],
      image: "/Formation au massage anti-cellulite.png",
      description: "Formation d'une journée en présentiel à Djerba Midoun consacrée au massage anti-cellulite à visée esthétique et de bien-être. Choisissez une seule zone : jambes, cuisses ou ventre. La formation ne garantit pas de réduction de la cellulite ni de résultat médical.",
      summary: "Une journée centrée sur une zone au choix — jambes, cuisses ou ventre — avec compréhension des différents aspects de la cellulite, techniques manuelles ciblées, protocole de massage, conseils généraux de nutrition et d'hygiène de vie, et mise en pratique.",
      goals: [
          "Choisir une zone d'étude : jambes, cuisses ou ventre",
          "Comprendre les différents aspects de la cellulite et les repères anatomiques utiles",
          "Découvrir des techniques manuelles esthétiques adaptées à la zone choisie",
          "Appliquer les règles d'hygiène et connaître les précautions et contre-indications",
          "Réaliser une mise en pratique sur le protocole étudié",
      ],
      format: [
          "Une journée en présentiel à Djerba Midoun, sur une zone au choix : jambes, cuisses ou ventre",
          "Anatomie et compréhension des différents aspects de la cellulite",
          "Techniques manuelles ciblées et protocole de massage spécifique",
          "Conseils généraux de nutrition et d'hygiène de vie",
          "Démonstration et mise en pratique ; aucun résultat n'est garanti",
          "Certificat : Techniques manuelles esthétiques et remodelage corporel",
      ],
      sessions: []
  },
 
  {
   slug: "sport-et-nutrition",
category: "Formations Sport & Nutrition",
title: "Sport & Nutrition",
label: "Public : femmes souhaitant développer leurs connaissances en sport et nutrition",
duration: "1 jour",
price: "350 DT",
onlineAvailable: false,
themeChoice: true,
topics: [
    "choisissez un thème parmi ces trois :",
    "Cardio et gestion du poids",
    "Renforcement musculaire et tonification",
    "Remise en forme générale",
   
],
image: "/Formations-Sport-et-Nutrition.webp",
description: "Formation d'une journée en présentiel à Djerba Midoun avec un axe au choix : cardio et gestion du poids, renforcement musculaire et tonification, ou remise en forme générale. Le contenu associe des repères nutritionnels, des exercices adaptés au niveau et aux objectifs, et un accompagnement des résultats.",
summary: "Une journée pour découvrir les principes du sport et de la nutrition selon l'objectif choisi : cardio et gestion du poids, renforcement musculaire et tonification, ou remise en forme générale. Chaque parcours comprend trois programmes nutritionnels adaptés, trois programmes d'exercices, une adaptation au niveau et aux objectifs, ainsi qu'un suivi des résultats.",
goals: [
    "Choisir un objectif : cardio et gestion du poids, tonification ou remise en forme",
    "Découvrir trois programmes nutritionnels et trois programmes d'exercices adaptés",
    "Adapter les propositions au niveau et aux objectifs personnels",
    "Comprendre les repères généraux d'effort, de récupération et d'hydratation",
    "Suivre les progrès sans promesse de résultat garanti",
],
format: [
    "Une journée en présentiel à Djerba Midoun",
    "Cardio et gestion du poids, renforcement musculaire et tonification, ou remise en forme générale",
    "Trois programmes nutritionnels et trois programmes d'exercices physiques",
    "Adaptation selon le niveau et les objectifs",
    "Accompagnement et suivi des résultats",
    "Certificat de perfectionnement : Nutrition appliquée à la performance sportive et à la récupération",
],
      sessions: []
  },
   {
    slug: "aide-a-la-personne-agee",
    category: "Soins infirmiers et accompagnement formations exclusives",
      title: "Auxilaire de vie",
      label: "Public déstiné :professionnelles de l'accompagnement et personnes souhaitant développer des compétences en soins aux personnes âgées",
      duration: "3 mois",
      price:" 2900 DT",
      image: "/Auxiliaire-de-vie.png",
      description: "Programme de sensibilisation à l'accompagnement quotidien de la personne âgée, avec une approche pratique sur l'autonomie, le confort, la sécurité et le respect de la dignité.",
      summary: "Sensibilisation à l'accompagnement quotidien de la personne âgée",
      goals: [
          "Comprendre le vieillissement et les besoins de la personne âgée",
          "Accompagner l'autonomie et la dépendance de manière respectueuse",
          "Appliquer les gestes d'hygiène, de confort et de sécurité",
          "Savoir soutenir la mobilité, les transferts et la prévention des chutes",
          "Assurer un accompagnement alimentaire, communicationnel et sécuritaire",
          "Respecter l'éthique, la confidentialité et les règles de premiers secours",
      ],
      format: [
          "Cours théoriques et cas pratiques",
          "Approche pédagogique sur l'accompagnement quotidien",
          "Certificat de formation : Technique d'aide à la personne âgée",
      ],
      sessions: []
  },
 
    {
        slug: "soins-pour-professionnels",
        category: "Soins infirmiers et accompagnement formations exclusives",
        title: "Soins infirmiers ",
        label: "Perfectionnement professionnel aux techniques de soins",
        duration: "3 mois",
        price: "3 500 DT",
        image: "/Soins-infirmiers.png",
        description: "Perfectionnement professionnel aux techniques de soins.",
        summary: "Un parcours de perfectionnement destiné aux professionnelles qui souhaitent renforcer leurs pratiques, leur organisation et leur sécurité dans l'environnement de soins.",
        goals: [
            "Perfectionner les techniques de soins dans un cadre professionnel",
            "Renforcer les pratiques d'hygiène et de prévention des risques",
            "Améliorer l'organisation et la qualité de l'accompagnement",
            "Respecter les limites professionnelles et les protocoles de sécurité",
        ],
        format: [
            "Apports théoriques spécialisés",
            "Démonstrations et pratique supervisée",
            "Certificat de perfectionnement professionnel",
        ],
        sessions: [],
    },
    {
        slug: "assistante-de-vie-aux-familles-advf",
        category: "Soins infirmiers et accompagnement formations exclusives",
        title: "Assistante de vie aux familles (ADVF)",
        label: "Perfectionnement technique assistante de vie de famille",
        duration: "À confirmer",
        price: "2 300 DT",
        image: "/ADVF.png",
        description:
            "Formation théorique et pratique avec stage professionnel pour se préparer à l’accompagnement des familles.",
        summary:
            "Parcours de formation présentielle en assistance de vie aux familles. La possibilité de contrat de travail en Tunisie et à Paris est soumise à conditions.",
        goals: [
            "Développer les compétences nécessaires à l’accompagnement des familles",
            "Appliquer les bonnes pratiques de sécurité et de respect de la personne",
            "Mettre en pratique les apprentissages lors d’un stage professionnel",
        ],
        format: [
            "Formation théorique et pratique en présentiel",
            "Stage professionnel",
            "Certificat de formation",
            "Certification à portée internationale sous conditions",
            "Possibilité de contrat de travail en Tunisie et à Paris sous conditions",
        ],
        sessions: [],
    },
    {slug: "massage",
            category: "Formations Drainage lymphatique",
      title: "Drainage lymphatique",
      label: "Jambes · Cuisses · Ventre · Bien-être",
      duration: "1 jour",
      price: "350 DT",
      onlineAvailable: false,
      themeChoice: true,
      topics: [
        "choisir un thème parmi les trois zones:",
        "Jambes",
        "Cuisses",
        "Ventre",
       
      ],
      image: "/Formation-au-drainage-lymphatique.webp",
      description: "Formation d'une journée en présentiel à Djerba Midoun consacrée aux techniques manuelles de drainage lymphatique dans un cadre de bien-être. Choisissez une seule zone : jambes, cuisses ou ventre. Elle ne remplace pas une prise en charge médicale.",
      summary: "Une journée d'initiation sur une zone au choix — jambes, cuisses ou ventre — comprenant l'anatomie utile, les techniques manuelles spécifiques, un protocole complet de massage, les indications et contre-indications, et une mise en pratique encadrée.",
      goals: [
          "Choisir une zone d'étude : jambes, cuisses ou ventre",
          "Connaître les repères anatomiques utiles à la zone sélectionnée",
          "Découvrir les techniques manuelles et le protocole de massage adaptés",
          "Identifier les indications, précautions et contre-indications",
          "Mettre en pratique les gestes dans un cadre de bien-être supervisé",
      ],
      format: [
          "Une journée en présentiel à Djerba Midoun, sur une zone au choix : jambes, cuisses ou ventre",
          "Anatomie de la zone et techniques manuelles spécifiques",
          "Protocole complet de massage, indications et contre-indications",
          "Démonstration et mise en pratique encadrée",
          "Certificat de formation",
      ],
      sessions: []
  },
    
{
  slug: "langues-etrangeres",
  category: "Langues étrangères",
  title: "Formation en langues étrangères – 3 niveaux",
  label: "Toute les langues  : (français, anglais, arabe, allemand ou espagnol ....)",
  duration: "40 h par niveau",
  price: "350 DT / 40 h",
  image: "/Voyage-linguistique-autour-du-monde.png",
  description: "Formation en communication en français, anglais, arabe, allemand ou espagnol, organisée en trois niveaux progressifs de 40 heures chacun, adaptés aux besoins et aux acquis de chaque apprenant.",
  summary: "Choisissez une langue parmi le français, l’anglais, l’arabe, l’allemand et l’espagnol. La formation permet de développer progressivement le vocabulaire, la prononciation, la compréhension orale et écrite ainsi que l’expression orale, à travers des dialogues pratiques et des situations de communication quotidiennes et professionnelles. Chaque niveau comprend 40 heures de formation au tarif de 350 DT.",
  goals: [
    "Choisir une langue parmi le français, l’anglais, l’arabe, l’allemand et l’espagnol",
    "Acquérir les bases essentielles de la communication",
    "Développer le vocabulaire et améliorer la prononciation",
    "Améliorer la compréhension orale et écrite",
    "Communiquer avec plus d’aisance dans des situations quotidiennes et professionnelles",
    "Progresser à travers trois niveaux adaptés aux acquis de chaque apprenant",
    "Développer progressivement son autonomie en communication"
  ],
  format: [
    "Niveau 1 : Initiation et bases de la communication – 40 h (350 DT)",
    "Niveau 2 : Développement du vocabulaire et de l’expression – 40 h (350 DT)",
    "Niveau 3 : Perfectionnement et autonomie en communication – 40 h (350 DT)",
    "Durée totale du parcours : 120 h",
    "Tarif total des trois niveaux : 1 050 DT",
    "Langue au choix : français, anglais, arabe, allemand ou espagnol",
    "Exercices pratiques, dialogues et mises en situation",
    "Certificat de formation"
  ],
  sessions: []
}

];

export const formations: Formation[] = formationsData.map((formation) => ({
    ...formation,
    format: formation.onlineAvailable === false
      ? [...formation.format]
      : [...formation.format, ...parcoursFormat],
}));

export const formationSlugAliases: Record<string, string> = {
    "nutrition-&-sport": "sport-et-nutrition",
    "sportet-nutrition": "sport-et-nutrition",
};

const audienceBySlug: Record<string, FormationAudience[]> = {
    "changement-de-perspective": ["accessible", "reconversion",],
   
    nutrition: ["accessible", "reconversion"],
  
    hijama: ["professionnelles", "reconversion"],
    "changement-de-pansement": ["professionnelles"],
    "techniques-injection": ["professionnelles"],
    "auto-injection-insuline": ["accessible"],
    reflexologie: ["professionnelles", "reconversion"],
    kobido: ["professionnelles", "reconversion"],
    "anti-cellulite": ["professionnelles", "reconversion"],
    "aide-a-la-personne-agee": ["professionnelles", "reconversion"],
   
    "environnement-de-soins": ["accessible", "reconversion"],
    "soins-pour-professionnels": ["professionnelles"],
    "assistante-de-vie-aux-familles-advf": ["professionnelles", "reconversion"],
    massage: ["professionnelles", "reconversion"],
    Herboristerie: ["accessible", "reconversion"],
 "langues-etrangeres":["accessible","professionnelles","reconversion"]
};

export function getFormationAudiences(formation: Formation) {
    return audienceBySlug[formation.slug] ?? ["accessible"];
}

export function getFormationBySlug(slug: string) {
  const canonicalSlug = formationSlugAliases[slug] ?? slug;
  return formations.find((formation) => formation.slug === canonicalSlug);
}