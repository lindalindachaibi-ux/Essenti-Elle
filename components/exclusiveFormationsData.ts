export type ExclusiveFormation = {
  slug: string;
  name: string;
  price: string;
  duration: string;
  opportunities: string;
  sessions: ExclusiveFormationSession[];
  image: string;
  imageAlt: string;
};

export type ExclusiveFormationSession = {
  id: string;
  label: string;
  start?: string;
  end?: string;
};

export const exclusiveFormations: ExclusiveFormation[] = [
  {
    slug: "aide-a-la-personne-agee",
    name: "Perfectionnement Auxiliaire de vie",
    price: "2 900 DT",
    duration: "3 mois",
    opportunities: "Accompagnement vers l’emploi sous conditions.",
    sessions: [
      {
        id: "janvier-2027",
        label: "Session janvier",
        start: "2027-01-01",
        end: "2027-01-03",
      },
    ],
    image: "/auxiliaire-vie-exclusive.png",
    imageAlt: "Auxiliaire de vie accompagnant une personne âgée",
  },
  {
    slug: "soins-pour-professionnels",
    name: "Perfectionnement Soins infirmiers",
    price: "3 500 DT",
    duration: "3 mois",
    opportunities:
      "Opportunités d’emploi en Tunisie, au Maghreb et à Paris sous conditions.",
    sessions: [
      {
        id: "janvier-2027",
        label: "Session janvier",
        start: "2027-01-01",
        end: "2027-01-03",
      },
    ],
    image: "/soins infirmiers.jpeg",
    imageAlt: "Formation en soins infirmiers",
  },
  {
    slug: "assistante-de-vie-aux-familles-advf",
    name: "Assistante de vie aux familles (ADVF)",
    price: "2 300 DT",
    duration: "À confirmer",
    opportunities:
      "Possibilité de contrat de travail en Tunisie et à Paris sous conditions.",
    sessions: [
      {
        id: "janvier-2027",
        label: "Session janvier",
        start: "2027-01-01",
        end: "2027-01-03",
      },
    ],
    image: "/Assistante de vie familiale polyvalente.png",
    imageAlt: "Assistante de vie aux familles",
  },
];
