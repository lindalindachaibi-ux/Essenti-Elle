import Image from "next/image";
import Link from "next/link";
import type { Formation } from "@/app/formations/data";

type FormationCardProps = {
  formation: Formation;
};

export default function FormationCard({ formation }: FormationCardProps) {
  return (
    <article className="formation-card">
      <div className="formation-card-media">
        <Image
          src={formation.image}
          alt={formation.title}
          width={900}
          height={675}
          sizes="(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 33vw"
          loading={formation.slug === "nutrition" ? "eager" : "lazy"}
        />
      </div>
      <div className="formation-card-body">
        {formation.themeChoice && (
          <p className="formation-card-theme">Présentiel · 1 jour · thème au choix</p>
        )}
        <div className="formation-card-price-row">
          <strong className="formation-card-price">{formation.price}</strong>
          <span>{formation.duration}</span>
        </div>
        <p className="formation-card-category">{formation.category}</p>
        <h3>{formation.title}</h3>
        <p className="formation-card-label">{formation.label}</p>
        {formation.topics && (
          <ul className="formation-card-topics">
            {formation.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        )}
        <p className="formation-card-description">{formation.description}</p>
        <div className="formation-card-footer">
          <Link
            href={`/reservation?formation=${formation.slug}`}
            className="formation-program-link"
          >
            Programme
          </Link>
          <Link href={`/formations/${formation.slug}`} className="formation-discover-link">
            Découvrir la formation <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}