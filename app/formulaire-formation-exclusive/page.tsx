import Link from "next/link";
import ExclusiveRegistrationForm from "@/components/ExclusiveRegistrationForm";
import { exclusiveFormations } from "@/components/exclusiveFormationsData";

export default async function ExclusiveRegistrationPage({
  searchParams,
}: {
  searchParams: Promise<{ formation?: string | string[] }>;
}) {
  const params = await searchParams;
  const formationSlug = Array.isArray(params.formation)
    ? params.formation[0]
    : params.formation;
  const selectedFormation = exclusiveFormations.find(
    (formation) => formation.slug === formationSlug,
  );

  return (
    <main className="reservation-page">
      <section className="reservation-hero">
        <div className="wrap reservation-header">
          <span className="label">Formations présentielles exclusives</span>
          <h1>Formulaire d’inscription</h1>
          <p>
            Choisissez votre formation et votre session, puis renseignez vos
            coordonnées pour envoyer votre demande.
          </p>
        </div>
      </section>
      <section className="wrap exclusive-registration-layout">
        <div className="exclusive-registration-summary">
          <span className="label">Votre formation</span>
          <h2>{selectedFormation?.name ?? "Choisir une formation exclusive"}</h2>
          {selectedFormation && (
            <div className="panel-meta">
              <span>{selectedFormation.duration}</span>
              <span>{selectedFormation.price}</span>
              <span>Présentiel</span>
            </div>
          )}
          <Link className="btn-outline" href="/#formations">
            Retour aux formations
          </Link>
        </div>
        <ExclusiveRegistrationForm initialFormationSlug={formationSlug} />
      </section>
    </main>
  );
}
