"use client";

import { Check, FileText, MessageSquareWarning } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProject } from "@/lib/mock/projects";
import { validationStatusLabel, validationStatusTone } from "@/lib/labels";
import type { Validation, ValidationStatus } from "@/lib/types";

interface ValidationCardProps {
  validation: Validation;
  status: ValidationStatus;
  onDecision: (status: ValidationStatus) => void;
}

export function ValidationCard({
  validation,
  status,
  onDecision,
}: ValidationCardProps) {
  const project = getProject(validation.projectId);

  return (
    <Card>
      <CardHeader
        title={validation.title}
        action={
          <StatusBadge
            label={validationStatusLabel[status]}
            tone={validationStatusTone[status]}
          />
        }
      />
      <CardBody className="flex flex-1 flex-col">
        <p className="text-[13px] leading-[1.55] text-ink-700">
          {validation.description}
        </p>

        <div className="mt-4 flex items-center gap-3 rounded-control border border-line bg-surface-muted px-4 py-3">
          <FileText className="h-4 w-4 shrink-0 text-state-danger" strokeWidth={1.75} />
          <span className="truncate text-[13px] font-medium text-ink-900">
            {validation.documentName}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-4 text-[12px]">
          <div>
            <dt className="uppercase tracking-[0.06em] text-ink-500">Projet</dt>
            <dd className="mt-1 font-medium text-ink-900">
              {project?.reference ?? validation.projectId}
            </dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.06em] text-ink-500">Demandé par</dt>
            <dd className="mt-1 font-medium text-ink-900">
              {validation.requestedBy}
            </dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.06em] text-ink-500">Échéance</dt>
            <dd className="mt-1 font-medium text-ink-900">{validation.dueAt}</dd>
          </div>
        </dl>

        {status === "en_attente" ? (
          <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
            <Button
              variant="primary"
              size="sm"
              icon={<Check className="h-4 w-4" strokeWidth={2} />}
              onClick={() => onDecision("approuve")}
            >
              Approuver
            </Button>
            <Button
              variant="danger"
              size="sm"
              icon={<MessageSquareWarning className="h-4 w-4" strokeWidth={1.75} />}
              onClick={() => onDecision("modification")}
            >
              Demander une modification
            </Button>
          </div>
        ) : (
          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            <p className="text-[13px] text-ink-500">
              {status === "approuve"
                ? "Vous avez approuvé ce livrable."
                : "Une modification a été demandée à l'équipe."}
            </p>
            <button
              type="button"
              onClick={() => onDecision("en_attente")}
              className="text-[12px] font-medium text-ink-500 transition-colors hover:text-petrol-600"
            >
              Annuler ma décision
            </button>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
