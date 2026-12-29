import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Essenti'Elle",
  description:
    "Politique de confidentialité d'Essenti'Elle Formation & Bien-être.",
};

const sections = [
  {
    title: "Données collectées",
    paragraphs: [
      "Lorsque vous nous écrivez sur WhatsApp, nous recevons votre numéro, votre nom de profil et le contenu de vos messages.",
    ],
  },
  {
    title: "Utilisation",
    paragraphs: [
      "Ces données sont utilisées pour répondre à vos demandes, y compris par des réponses automatiques, ainsi que pour gérer vos inscriptions et vos rendez-vous.",
    ],
  },
  {
    title: "Partage",
    paragraphs: [
      "Vos messages passent par WhatsApp (Meta) et par nos prestataires techniques.",
      "Nous ne vendons pas vos données.",
    ],
  },
  {
    title: "Conservation",
    paragraphs: [
      "Vos données sont conservées pendant le temps nécessaire au traitement de votre demande et au respect de nos obligations légales.",
    ],
  },
  {
    title: "Vos droits",
    paragraphs: [
      "Vous pouvez demander l'accès, la correction ou la suppression de vos données.",
    ],
  },
];

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="cgv-page">
      <section className="cgv-hero">
        <div className="wrap cgv-hero-inner">
          <span className="label">Informations légales</span>
          <h1>Politique de confidentialité</h1>
          <p>Essenti&apos;Elle Formation &amp; Bien-être</p>
          <div className="cgv-date">Protection de vos données personnelles</div>
        </div>
      </section>
      <section className="cgv-content">
        <div className="wrap cgv-layout">
          <aside className="cgv-summary">
            <span className="label">Vos données</span>
            <p>
              Cette page explique comment Essenti&apos;Elle utilise les
              informations transmises lorsque vous nous contactez.
            </p>
            <a href="mailto:essentielleformationbienetre@gmail.com">
              Nous contacter
            </a>
          </aside>
          <div className="cgv-articles">
            {sections.map((section, index) => (
              <article className="cgv-article" key={section.title}>
                <div className="cgv-article-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.title === "Vos droits" && (
                    <p>
                      Contact :{" "}
                      <a href="mailto:essentielleformationbienetre@gmail.com">
                        essentielleformationbienetre@gmail.com
                      </a>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
