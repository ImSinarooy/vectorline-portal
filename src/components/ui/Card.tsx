import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-card border border-line bg-white shadow-card",
        className,
      )}
    >
      {children}
    </section>
  );
}

interface CardHeaderProps {
  title: string;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({ title, action, className }: CardHeaderProps) {
  return (
    <header
      className={cn(
        "flex items-center justify-between px-6 pb-4 pt-5",
        className,
      )}
    >
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
        {title}
      </h2>
      {action}
    </header>
  );
}

export function CardBody({ children, className }: CardProps) {
  return <div className={cn("px-6 pb-5", className)}>{children}</div>;
}

interface CardFooterLinkProps {
  href: string;
  label: string;
}

export function CardFooterLink({ href, label }: CardFooterLinkProps) {
  return (
    <Link
      href={href}
      className="mt-auto flex items-center justify-between border-t border-line px-6 py-4 text-[13px] font-medium text-ink-700 transition-colors hover:text-petrol-500"
    >
      {label}
      <ChevronRight className="h-4 w-4 text-ink-400" strokeWidth={1.75} />
    </Link>
  );
}
