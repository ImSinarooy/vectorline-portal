"use client";

import { useMemo, useState } from "react";
import { PageTitle } from "@/components/layout/PageTitle";
import { ValidationCard } from "@/components/validations/ValidationCard";
import { cn } from "@/lib/cn";
import { validationStatusLabel } from "@/lib/labels";
import type { Validation, ValidationStatus } from "@/lib/types";

const filters: Array<ValidationStatus | "toutes"> = [
  "toutes",
  "en_attente",
  "approuve",
  "modification",
];

export function ValidationsView({ validations }: { validations: Validation[] }) {
  const [states, setStates] = useState<Record<string, ValidationStatus>>(
    Object.fromEntries(validations.map((item) => [item.id, item.status])),
  );
  const [filter, setFilter] = useState<ValidationStatus | "toutes">("toutes");

  const visible = useMemo(
    () =>
      validations.filter(
        (validation) => filter === "toutes" || states[validation.id] === filter,
      ),
    [validations, states, filter],
  );

  const pendingCount = validations.filter(
    (validation) => states[validation.id] === "en_attente",
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Validations"
        subtitle={`${pendingCount} livrable${pendingCount > 1 ? "s" : ""} en attente de votre approbation.`}
      />

      <div className="flex items-center gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "h-9 rounded-full border px-4 text-[13px] transition-colors",
              filter === item
                ? "border-navy-900 bg-navy-900 font-medium text-white"
                : "border-line bg-white text-ink-700 hover:border-line-strong hover:bg-surface-muted",
            )}
          >
            {item === "toutes" ? "Toutes" : validationStatusLabel[item]}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-card border border-dashed border-line-strong bg-white px-6 py-16 text-center">
          <p className="text-[14px] font-medium text-ink-900">
            Aucune validation dans cette catégorie
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6">
          {visible.map((validation) => (
            <ValidationCard
              key={validation.id}
              validation={validation}
              status={states[validation.id]}
              onDecision={(status) =>
                setStates((previous) => ({ ...previous, [validation.id]: status }))
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
