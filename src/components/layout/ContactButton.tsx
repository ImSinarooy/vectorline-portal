"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useContactModal } from "@/components/layout/ContactModalProvider";

export function ContactButton({
  variant = "secondary",
  label = "Nous contacter",
}: {
  variant?: "primary" | "secondary";
  label?: string;
}) {
  const { open } = useContactModal();

  return (
    <Button
      variant={variant}
      onClick={open}
      icon={<MessageCircle className="h-4 w-4" strokeWidth={1.75} />}
    >
      {label}
    </Button>
  );
}
