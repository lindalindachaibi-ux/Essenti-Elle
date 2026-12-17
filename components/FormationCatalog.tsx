"use client";

import { useState } from "react";
import { formations, getFormationAudiences, type FormationAudience } from "@/app/formations/data";
import FeaturedStrip from "@/components/FeaturedStrip";
import FormationCard from "@/components/FormationCard";
import FilterBar from "@/components/FilterBar";

export default function FormationCatalog() {
  const [activeFilter, setActiveFilter] = useState<FormationAudience | "all">("all");
  const visibleFormations = formations.filter(
    (formation) =>
      activeFilter === "all" || getFormationAudiences(formation).includes(activeFilter),
  );
  const shortTermFormations = visibleFormations.filter(
    (formation) => formation.duration.trim() === "1 jour",
  );
  const longTermFormations = visibleFormations.filter(
    (formation) => formation.duration.trim() !== "1 jour",
  );
  const termGroups = [
    {
      title: "Formations express",
      description: "1 journée en présentiel à Djerba Midoun · thème au choix selon la formation",
      formations: shortTermFormations,
    },
    {
      title: "Formations 3 mois",
      description: "Parcours de 3 mois et formations à durée spécifique",
      formations: longTermFormations,
    },
  ];
  const featuredFormation = formations.find(
    (formation) => formation.slug === "changement-de-perspective",
  );

  return (
    <>
      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        count={visibleFormations.length}
      />

      {visibleFormations.length > 0 ? (
        <div className="formation-term-list">
          {termGroups.map((term) => {
            if (term.formations.length === 0) {
              return null;
            }

            return (
              <section className="formation-term" key={term.title}>
                <header className="formation-term-heading">
                  <h2>{term.title}</h2>
                  <p>{term.description}</p>
                </header>
                <div className="formations-grid">
                  {term.formations.map((formation) => (
                    <FormationCard formation={formation} key={formation.slug} />
                  ))}
                </div>
                {term.title === "Formations express" && featuredFormation ? (
                  <FeaturedStrip formation={featuredFormation} />
                ) : null}
              </section>
            );
          })}
        </div>
      ) : (
        <p className="formation-empty">Aucune formation ne correspond à ce public.</p>
      )}
    </>
  );
}