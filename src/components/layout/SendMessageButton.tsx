"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useContactModal } from "@/components/layout/ContactModalProvider";

export function SendMessageButton() {
  const { open } = useContactModal();

  return (
    <Button
      variant="primary"
      onClick={open}
      icon={<Send className="h-4 w-4" strokeWidth={1.75} />}
    >
      Envoyer un message
    </Button>
  );
}
