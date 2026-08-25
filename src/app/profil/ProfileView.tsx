"use client";

import Image from "next/image";
import { useState } from "react";
import { PageTitle } from "@/components/layout/PageTitle";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Field, Select, TextInput } from "@/components/ui/Field";
import { cn } from "@/lib/cn";
import type { CurrentUser } from "@/lib/types";

const preferences = [
  {
    id: "documents",
    label: "Nouveaux documents",
    description: "Recevoir un e-mail à chaque dépôt de plan ou de modèle 3D.",
  },
  {
    id: "validations",
    label: "Demandes de validation",
    description: "Être alerté dès qu'une approbation est attendue de votre part.",
  },
  {
    id: "activity",
    label: "Résumé hebdomadaire",
    description: "Synthèse de l'avancement de vos projets chaque lundi matin.",
  },
];

export function ProfileView({ user }: { user: CurrentUser }) {
  const [saved, setSaved] = useState(false);
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    documents: true,
    validations: true,
    activity: false,
  });

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Profil & paramètres"
        subtitle="Vos informations de contact et vos préférences de notification."
      />

      <div className="grid grid-cols-3 items-start gap-6">
        <Card className="col-span-2">
          <CardHeader title="Informations personnelles" />
          <CardBody>
            <div className="flex items-center gap-4 border-b border-line pb-6">
              <Image
                src="/brand/avatar-thomas.png"
                alt=""
                width={96}
                height={96}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="text-[15px] font-semibold text-ink-900">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[13px] text-ink-500">
                  {user.role} · {user.company}
                </p>
              </div>
              <Button size="sm" className="ml-auto">
                Changer la photo
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <Field label="Prénom">
                <TextInput defaultValue={user.firstName} />
              </Field>
              <Field label="Nom">
                <TextInput defaultValue={user.lastName} />
              </Field>
              <Field label="E-mail">
                <TextInput defaultValue={user.email} type="email" />
              </Field>
              <Field label="Téléphone">
                <TextInput defaultValue={user.phone} />
              </Field>
              <Field label="Société">
                <TextInput defaultValue={user.company} disabled />
              </Field>
              <Field label="Langue de l'interface">
                <Select defaultValue="fr">
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </Select>
              </Field>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-line pt-5">
              {saved ? (
                <span className="text-[13px] text-state-success">
                  Modifications enregistrées localement.
                </span>
              ) : null}
              <Button variant="primary" onClick={() => setSaved(true)}>
                Enregistrer
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Notifications" />
          <CardBody className="space-y-5">
            {preferences.map((preference) => (
              <div key={preference.id} className="flex items-start gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={toggles[preference.id]}
                  aria-label={preference.label}
                  onClick={() =>
                    setToggles((previous) => ({
                      ...previous,
                      [preference.id]: !previous[preference.id],
                    }))
                  }
                  className={cn(
                    "mt-0.5 h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors",
                    toggles[preference.id] ? "bg-petrol-600" : "bg-line-strong",
                  )}
                >
                  <span
                    className={cn(
                      "block h-4 w-4 rounded-full bg-white transition-transform",
                      toggles[preference.id] && "translate-x-4",
                    )}
                  />
                </button>
                <div>
                  <p className="text-[13px] font-medium text-ink-900">
                    {preference.label}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-[1.5] text-ink-500">
                    {preference.description}
                  </p>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
