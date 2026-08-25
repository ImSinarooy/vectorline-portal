"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Select, TextArea, TextInput } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { projects } from "@/lib/mock/projects";

interface ContactModalContextValue {
  open: () => void;
  close: () => void;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function useContactModal(): ContactModalContextValue {
  const context = useContext(ContactModalContext);
  if (!context) {
    throw new Error("useContactModal must be used inside ContactModalProvider");
  }
  return context;
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const open = useCallback(() => {
    setSent(false);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <Modal
        open={isOpen}
        onClose={close}
        title="Envoyer un message à l'équipe Vectorline"
        description="Votre chargé d'affaires vous répond sous 24 h ouvrées."
        footer={
          <>
            <Button variant="ghost" onClick={close}>
              Annuler
            </Button>
            <Button
              variant="primary"
              icon={<Send className="h-4 w-4" strokeWidth={1.75} />}
              onClick={() => setSent(true)}
            >
              Envoyer le message
            </Button>
          </>
        }
      >
        {sent ? (
          <p className="rounded-control border border-state-success/20 bg-state-successBg px-4 py-3 text-[13px] text-state-success">
            Message enregistré dans le prototype. Aucun envoi réel n&apos;est
            effectué à ce stade.
          </p>
        ) : (
          <div className="grid gap-4">
            <Field label="Projet concerné">
              <Select defaultValue={projects[0].id}>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.reference} — {project.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Objet">
              <TextInput placeholder="Ex. Question sur la mise en plan REV-B" />
            </Field>
            <Field label="Message">
              <TextArea rows={5} placeholder="Détaillez votre demande…" />
            </Field>
          </div>
        )}
      </Modal>
    </ContactModalContext.Provider>
  );
}
