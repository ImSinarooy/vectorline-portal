import { AlertTriangle, Check } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ProjectStep, StepState } from "@/lib/types";

const stateLabel: Record<StepState, string> = {
  completed: "Complétée",
  current: "En cours",
  upcoming: "À venir",
  blocked: "Bloquée",
};

const circleStyles: Record<StepState, string> = {
  completed: "bg-petrol-700 border-petrol-700 text-white",
  current: "bg-navy-900 border-navy-900 text-white",
  upcoming: "bg-white border-line-strong text-ink-400",
  blocked: "bg-state-dangerBg border-state-danger/40 text-state-danger",
};

const labelStyles: Record<StepState, string> = {
  completed: "text-ink-900",
  current: "text-ink-900",
  upcoming: "text-ink-500",
  blocked: "text-state-danger",
};

function connectorColor(state: StepState): string {
  return state === "completed" || state === "current"
    ? "bg-petrol-700"
    : "bg-line-strong";
}

interface TimelineStepProps {
  step: ProjectStep;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  previousState: StepState | null;
  numbered: boolean;
}

export function TimelineStep({
  step,
  index,
  isFirst,
  isLast,
  previousState,
  numbered,
}: TimelineStepProps) {
  return (
    <li className="relative flex flex-1 flex-col items-center text-center">
      {!isFirst && previousState ? (
        <span
          aria-hidden
          className={cn(
            "absolute left-0 top-[19px] h-[2px] w-1/2",
            connectorColor(previousState),
          )}
        />
      ) : null}
      {!isLast ? (
        <span
          aria-hidden
          className={cn(
            "absolute right-0 top-[19px] h-[2px] w-1/2",
            connectorColor(step.state),
          )}
        />
      ) : null}

      <span
        className={cn(
          "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-[13px] font-semibold",
          circleStyles[step.state],
        )}
      >
        {step.state === "completed" ? (
          <Check className="h-[18px] w-[18px]" strokeWidth={2.5} />
        ) : step.state === "blocked" ? (
          <AlertTriangle className="h-[16px] w-[16px]" strokeWidth={2} />
        ) : (
          index + 1
        )}
      </span>

      <p
        className={cn(
          "mt-4 px-2 text-[13px] font-semibold tracking-[-0.01em]",
          labelStyles[step.state],
        )}
      >
        {numbered ? `${index + 1}. ` : ""}
        {step.label}
      </p>
      <p className="mt-1 text-[12px] text-ink-500">{stateLabel[step.state]}</p>
      {step.date ? (
        <p className="mt-0.5 text-[12px] text-ink-400">{step.date}</p>
      ) : null}
    </li>
  );
}

interface TimelineProps {
  steps: ProjectStep[];
  numbered?: boolean;
  className?: string;
}

export function Timeline({ steps, numbered = false, className }: TimelineProps) {
  return (
    <ol className={cn("flex w-full items-start", className)}>
      {steps.map((step, index) => (
        <TimelineStep
          key={step.id}
          step={step}
          index={index}
          isFirst={index === 0}
          isLast={index === steps.length - 1}
          previousState={index === 0 ? null : steps[index - 1].state}
          numbered={numbered}
        />
      ))}
    </ol>
  );
}
