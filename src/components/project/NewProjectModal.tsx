"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Select, TextArea, TextInput } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";

interface NewProjectModalProps {
  open: boolean;
  onClose: () => void;
}

export function NewProjectModal({ open, onClose }: NewProjectModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const close = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Nouvelle demande d'étude"
      description="Décrivez votre besoin, le bureau d'études Vectorline revient vers vous sous 48 h."
      footer={
        <>
          <Button variant="ghost" onClick={close}>
            Annuler
          </Button>
          <Button variant="primary" onClick={() => setSubmitted(true)}>
            Envoyer la demande
          </Button>
        </>
      }
    >
      {submitted ? (
        <p className="rounded-control border border-state-success/20 bg-state-successBg px-4 py-3 text-[13px] text-state-success">
          Demande enregistrée dans le prototype. Aucune donnée n&apos;est
          persistée à ce stade.
        </p>
      ) : (
        <div className="grid gap-4">
          <Field label="Intitulé du projet">
            <TextInput placeholder="Ex. Support d'enceinte HOPS / APS" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Type d'étude">
              <Select defaultValue="mecanique">
                <option value="mecanique">Mécanique</option>
                <option value="electrique">Électrique</option>
                <option value="mixte">Mécanique & électrique</option>
              </Select>
            </Field>
            <Field label="Échéance souhaitée">
              <TextInput type="date" />
            </Field>
          </div>
          <Field
            label="Description du besoin"
            hint="Charges, encombrement, matériaux, normes applicables…"
          >
            <TextArea rows={5} placeholder="Décrivez le contexte technique…" />
          </Field>
        </div>
      )}
    </Modal>
  );
}
