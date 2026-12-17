import Link from "next/link";
import FormationCatalog from "@/components/FormationCatalog";

export default function FormationsPage() {
  return (
    <main className="formations-shell">
      <section className="formation-list-hero">
        <div className="wrap">
          <Link href="/" className="formation-home-link">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M19 12H5m7 7-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Retour à l’accueil
          </Link>
          <span className="formation-list-kicker">
            Nos formations <span style={{ fontSize: "1.5em", marginLeft: "0.25em" }}>en présentiel</span>
          </span>
          <h1>Le savoir-faire au cœur du bien-être</h1>
          <p>
            Des parcours professionnels et accessibles pour développer vos compétences,
            accompagner les autres et construire une pratique qui vous ressemble.
          </p>
        </div>
      </section>
<section className="formation-list-section">
  <div className="wrap">
    <FormationCatalog />
  </div>
</section>
      
    </main>
  );
}
