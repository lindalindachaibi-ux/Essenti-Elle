import Link from "next/link";
import { exclusiveFormations } from "./exclusiveFormationsData";

export default function ExclusiveFormations() {
  return (
    <section className="exclusive-section" aria-labelledby="exclusive-title">
      <div className="wrap">
        <div className="section-head">
          <span className="label">Formations présentielles exclusives</span>
          <h2 id="exclusive-title">Développez vos compétences professionnelles</h2>
          <p>
            Des parcours avec formation théorique et pratique, stage professionnel
            et accompagnement selon les conditions de chaque programme.
          </p>
        </div>

        <div className="exclusive-grid">
          {exclusiveFormations.map((formation) => (
            <article className="exclusive-card" key={formation.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="exclusive-card-image"
                src={formation.image}
                alt={formation.imageAlt}
              />
              <span className="exclusive-card-label">Présentiel exclusif</span>
              <h3>{formation.name}</h3>
              <p className="exclusive-card-price">{formation.price}</p>
              <p className="exclusive-card-duration">
                Durée : {formation.duration}
              </p>
              <ul>
                <li>Formation théorique et pratique</li>
                <li>Stage professionnel</li>
                <li>Certificat de formation</li>
                <li>
                  Certification à portée internationale sous conditions
                </li>
                <li>{formation.opportunities}</li>
              </ul>
              <div className="exclusive-card-actions">
                <Link
                  className="btn-outline"
                  href={`/formations/${formation.slug}`}
                >
                  Découvrir le programme
                </Link>
                <Link
                  className="btn-primary"
                  href={`/formulaire-formation-exclusive?formation=${formation.slug}`}
                >
                  S’inscrire
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
