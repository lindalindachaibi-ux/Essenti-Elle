"use client";

import { useState } from "react";
import {
  exclusiveFormations,
  type ExclusiveFormation,
} from "./exclusiveFormationsData";

function getFormationBySlug(slug?: string) {
  return exclusiveFormations.find((formation) => formation.slug === slug);
}

function formatSessionDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("fr-FR");
}

export default function ExclusiveRegistrationForm({
  initialFormationSlug,
}: {
  initialFormationSlug?: string;
}) {
  const [initialFormation] = useState<ExclusiveFormation>(
    () => getFormationBySlug(initialFormationSlug) ?? exclusiveFormations[0],
  );
  const [selectedFormation, setSelectedFormation] = useState(initialFormation);
  const selectedSession = selectedFormation.sessions[0];
  const sessionRange =
    selectedSession?.start && selectedSession.end
      ? `${formatSessionDate(selectedSession.start)} au ${formatSessionDate(selectedSession.end)}`
      : selectedSession?.label ?? "";
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  const handleFormationChange = (slug: string) => {
    const formation = getFormationBySlug(slug);
    if (!formation) {
      return;
    }

    setSelectedFormation(formation);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch(
        "https://automation123tn-n8n.hf.space/webhook/inscription-formations-exclusives",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            date: new Date().toLocaleDateString("fr-FR"),
            nom: formData.nom,
            prenom: formData.prenom,
            email: formData.email,
            telephone: formData.telephone,
            formation: selectedFormation.name,
            prix: selectedFormation.price,
            duree: selectedFormation.duration,
            modalite: "Présentiel",
            session: selectedSession?.label ?? "",
            dateFormation: selectedSession?.start ?? "",
            dateSession: sessionRange,
            dateDebut: selectedSession?.start ?? "",
            dateFin: selectedSession?.end ?? "",
            participants: "1",
            message: "Inscription à une formation présentielle exclusive.",
          }),
        },
      );

      if (!response.ok) {
        throw new Error(
          `Échec de l'envoi (${response.status} ${response.statusText})`,
        );
      }

      setStatus("success");
      setFormData({ nom: "", prenom: "", email: "", telephone: "" });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="exclusive-form-panel">
      {status === "success" ? (
        <div className="form-success" role="status">
          <h2>Demande envoyée ✔</h2>
          <p>
            Votre demande d’inscription à « {selectedFormation.name} » pour la
            session « {sessionRange} » a bien été envoyée. Nous vous
            recontacterons rapidement.
          </p>
          <button
            className="btn-outline"
            type="button"
            onClick={() => setStatus("idle")}
          >
            Faire une nouvelle demande
          </button>
        </div>
      ) : (
        <>
          <div className="exclusive-form-heading">
            <span className="label">Inscription présentielle exclusive</span>
            <h2>Réserver votre place</h2>
          </div>
          {status === "error" && (
            <p className="form-error" role="alert">
              Une erreur est survenue. Merci de réessayer.
            </p>
          )}
          <form className="exclusive-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="exclusive-formation">Formation</label>
              <select
                id="exclusive-formation"
                value={selectedFormation.slug}
                onChange={(event) => handleFormationChange(event.target.value)}
              >
                {exclusiveFormations.map((formation) => (
                  <option key={formation.slug} value={formation.slug}>
                    {formation.name} — {formation.price}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="exclusive-session">Session</label>
              <input
                id="exclusive-session"
                type="text"
                value={`${selectedSession?.label ?? ""} — ${sessionRange}`}
                readOnly
                aria-readonly="true"
              />
            </div>
            <div className="field-grid">
              <div className="field">
                <label htmlFor="exclusive-nom">Nom</label>
                <input
                  id="exclusive-nom"
                  autoComplete="family-name"
                  value={formData.nom}
                  onChange={(event) =>
                    setFormData((previous) => ({
                      ...previous,
                      nom: event.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="exclusive-prenom">Prénom</label>
                <input
                  id="exclusive-prenom"
                  autoComplete="given-name"
                  value={formData.prenom}
                  onChange={(event) =>
                    setFormData((previous) => ({
                      ...previous,
                      prenom: event.target.value,
                    }))
                  }
                  required
                />
              </div>
            </div>
            <div className="field-grid">
              <div className="field">
                <label htmlFor="exclusive-email">Email</label>
                <input
                  id="exclusive-email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData((previous) => ({
                      ...previous,
                      email: event.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="exclusive-telephone">Téléphone</label>
                <input
                  id="exclusive-telephone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.telephone}
                  onChange={(event) =>
                    setFormData((previous) => ({
                      ...previous,
                      telephone: event.target.value,
                    }))
                  }
                  placeholder="+216 ..."
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="btn-primary"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Envoi en cours..." : "Envoyer ma demande"}
            </button>
            <p className="exclusive-form-note">
              La certification et les opportunités d’emploi sont soumises aux
              conditions applicables à chaque formation.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
