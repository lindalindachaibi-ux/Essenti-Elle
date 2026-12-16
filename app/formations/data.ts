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
      price: "550 DT",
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
    category: "Nutrition Détox et sport",
      title: "Nutrition Détox",
      label: "Public : professionnelles du bien-être, auxiliaires de vie et personnes souhaitant développer des connaissances en alimentation",
      duration: "1 jour",
      price: "590 DT",
      image: "/jus%20detox.png",
      description:"Atelier d'une journée consacré à un seul thème choisi : alimentation et santé du foie, équilibre alimentaire et peau, ou confort digestif. La formation comprend des repères nutritionnels et des recettes adaptées au thème retenu. Elle ne prétend pas détoxifier un organe et ne remplace pas un avis médical.",
      summary: "Une journée centrée sur un seul thème au choix — foie, peau ou confort digestif — avec des repères nutritionnels, la composition de menus et des recettes adaptées. Le thème est choisi avant la formation ; aucun effet de détoxification ou de traitement n'est revendiqué.",
      goals: [
          "Choisir un seul thème de travail pour la journée : foie, peau ou confort digestif",
          "Comprendre les repères nutritionnels généraux liés au thème choisi",
          "Composer des menus équilibrés et réaliser des recettes adaptées",
          "Appliquer les règles d'hygiène et de sécurité alimentaire",
          "Connaître les limites de l'accompagnement nutritionnel et orienter vers un professionnel de santé si nécessaire",
      ],
      format: [
          "Une journée dédiée à un seul thème choisi : foie, peau ou confort digestif",
          "Repères nutritionnels et échanges autour du thème retenu",
          "Démonstration et préparation de recettes adaptées au thème choisi",
          "Les recettes soutiennent une alimentation équilibrée et ne remplacent pas un traitement médical",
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
      price: "690 DT",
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
    slug: "auto-injection-insuline",
    category: "Soins infirmiers et accompagnement formations exclusives",
    title: "Auto-injection d'insuline : formation dédiée aux personnes diabétiques",
    label: "Public : personnes diabétiques souhaitant apprendre l’auto-injection selon les consignes de leur équipe soignante",
    duration: "1 jour",
    price: "350 DT",
    onlineAvailable: false,
    image: "/injection-insuline.jpg",
    description: "Formation en présentiel destinée aux personnes diabétiques souhaitant se familiariser avec l'auto-injection d'insuline prescrite. L'apprentissage théorique et pratique est encadré et suit les consignes personnalisées de l'équipe soignante.",
    summary: "Une journée d'accompagnement théorique et pratique sur support pédagogique pour mieux comprendre l'auto-injection d'insuline prescrite, les règles d'hygiène et les précautions de sécurité. La formation ne remplace pas le suivi médical et ne modifie pas le traitement prescrit.",
    goals: [
      "Comprendre les consignes de traitement prescrites par l'équipe soignante",
      "Connaître les règles d'hygiène et les précautions liées à l'auto-injection",
      "Se familiariser avec le matériel utilisé à l'aide d'exercices encadrés sur support pédagogique",
      "Savoir quand contacter l'équipe soignante en cas de question ou de difficulté",
    ],
    format: [
      "Apports théoriques sur l'insuline prescrite, le matériel et la sécurité",
      "Démonstration et exercices pratiques encadrés sur support pédagogique",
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
      price: "590 DT",
      image: "/reflexologie.jpg",
      description: "Initiation d'une journée consacrée à une seule zone au choix : pieds, mains ou oreilles. La formation présente les bases de la réflexologie de la zone sélectionnée, avec une pratique guidée dans un cadre de bien-être. Les trois zones ne sont pas étudiées au cours de la même journée.",
      summary: "Choisissez une seule zone pour votre journée de formation : pieds, mains ou oreilles. Vous découvrirez les repères de base et pratiquerez un protocole d'initiation adapté à la zone choisie, dans le respect des règles d'hygiène, des précautions et des limites professionnelles.",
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
    category: "Bien-être et esthétique",
      title: "Kobido",
      label: "Public : esthéticiennes et professionnelles du bien-être",
      duration: "1 jour",
      price: "590 DT",
      image: "/Kobido.png",
      description: "Initiation d'une journée aux techniques de base du Kobido, massage facial japonais à visée esthétique et de bien-être. La formation aborde la préparation, les gestes fondamentaux et les précautions adaptées à une pratique non médicale.",
      summary: "Une journée pour découvrir les bases du Kobido : préparation de la personne, gestes fondamentaux du massage du visage et du cou, rythme et pression, hygiène, précautions et contre-indications, avec démonstration et pratique guidée.",
      goals: [
          "Découvrir les principes et les techniques de base du Kobido",
          "Préparer la personne et appliquer les règles d'hygiène",
          "S'initier aux gestes fondamentaux du visage et du cou, au rythme et à la pression",
          "Identifier les précautions et les contre-indications",
          "Réaliser une pratique guidée dans un cadre esthétique et de bien-être",
      ],
      format: [
          "Une journée d'initiation aux techniques de base du Kobido",
          "Démonstration et pratique guidée sur le visage et le cou",
          "Hygiène, précautions et contre-indications",
          "Certificat : Initiation aux techniques de base du Kobido",
      ],
      sessions: []
  },
  {
    slug: "anti-cellulite",
    category: "Bien-être et esthétique",
      title: "Massage anti-cellulite",
      label: "Sculptage · remodelage · tonification",
      duration: "1 jour ",
      price: "590 DT",
      image: "/massage cellulite.png",
      description: "Formation d'une journée consacrée à une seule zone au choix : jambes, ventre, bras ou dos. Elle permet de découvrir des techniques manuelles esthétiques de bien-être et un protocole adapté à la zone sélectionnée.",
      summary: "Choisissez une seule zone pour votre journée de formation : jambes, ventre, bras ou dos. Vous étudierez les repères anatomiques utiles, les techniques esthétiques manuelles et les précautions adaptées à la zone retenue. La formation ne promet pas de résultat médical ou de réduction garantie de la cellulite.",
      goals: [
          "Choisir une seule zone d'étude : jambes, ventre, bras ou dos",
          "Comprendre les repères anatomiques et cutanés utiles pour la zone retenue",
          "S'initier aux techniques manuelles esthétiques adaptées à cette zone",
          "Appliquer les bonnes pratiques d'hygiène et identifier les précautions et contre-indications",
          "Réaliser une pratique guidée et être évaluée sur le protocole étudié",
      ],
      format: [
          "Une journée consacrée à une seule zone : jambes, ventre, bras ou dos",
          "Démonstration et pratique supervisée sur la zone sélectionnée",
          "Protocole esthétique et précautions adaptées à la zone étudiée",
          "Certificat : Techniques manuelles esthétiques et remodelage corporel",
      ],
      sessions: []
  },
 
  {
   slug: "sport-et-nutrition",
category: "Nutrition Détox et sport",
title: " Nutrition & Sport ",
label: "Public destiné à restreindre selon le niveau",
duration: "1 jour",
price: "690 DT",
image: "/Nutrition-sport.webp",
description: "Nutrition appliquée à la performance sportive, à la récupération et à l’équilibre nutritionnel",
summary: "Physiologie de la nutrition sportive, besoins énergétiques, macronutriments et micronutriments, hydratation, nutrition avant et après l’effort, récupération musculaire, gestion du poids, adaptation nutritionnelle selon les disciplines sportives, études de cas, limites professionnelles et orientation médicale.",
goals: [
    "Comprendre les bases de la nutrition sportive et les besoins énergétiques",
    "Identifier les rôles des macronutriments et des micronutriments dans la performance",
    "Adapter les principes nutritionnels aux différentes activités sportives",
    "Comprendre l’importance de l’hydratation et de la récupération musculaire",
    "Étudier des cas concrets liés à la nutrition et à la pratique sportive",
    "Respecter les limites professionnelles et orienter vers un professionnel de santé si nécessaire",
],
format: [
    "Apports théoriques spécialisés en nutrition et sport",
    "Études de cas et analyse de situations liées à la pratique sportive",
    "Certificat de perfectionnement : Nutrition appliquée à la performance sportive et à la récupération",
],
      sessions: []
  },
   {
    slug: "aide-a-la-personne-agee",
    category: "Soins infirmiers et accompagnement formations exclusives",
      title: "Sensibilisation à l'accompagnement quotidien de la personne âgée.",
      label: "Public déstiné :professionnelles de l'accompagnement et personnes souhaitant développer des compétences en soins aux personnes âgées",
      duration: "3 mois",
      price:" 2900 DT",
      image: "/Auxiliaire de vie.png",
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
        title: "Hygiène, prévention et environnement sanitaire : connaissances générales (Soins pour professionnels)",
        label: "Perfectionnement professionnel aux techniques de soins",
        duration: "3 mois",
        price: "3 500 DT",
        image: "/si.png",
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
        image: "/Assistante de vie familiale polyvalente.png",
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
            category: "Massage, Hijama",
      title: "Drainage Lymphatique",
      label: "Initiation · Une zone au choix · Bien-être",
      duration: "1 jour",
      price: "590 DT",
      image: "/massage lymphatique.png",
      description: "Initiation d'une journée aux notions de base du drainage lymphatique manuel, consacrée à une seule zone au choix : jambes, pieds ou mains. La formation est proposée dans un cadre de bien-être et ne remplace pas une prise en charge médicale.",
      summary: "Une journée pour découvrir les notions de base et s'initier à des gestes doux sur une seule zone choisie : jambes, pieds ou mains. Le contenu comprend les précautions, les contre-indications et les limites d'une pratique de bien-être.",
      goals: [
          "Découvrir les principes de base du drainage lymphatique manuel",
          "Choisir une seule zone d'étude : jambes, pieds ou mains",
          "S'initier à des gestes doux adaptés à la zone choisie",
          "Connaître les précautions, contre-indications et limites de la pratique",
      ],
      format: [
          "Une journée d'initiation consacrée à une seule zone : jambes, pieds ou mains",
          "Présentation des notions de base et démonstration des gestes",
          "Pratique guidée dans un cadre de bien-être",
          "Précautions et contre-indications",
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