import { cn } from "@/lib/utils";
import type { PipelineStatus } from "@/types/pipeline";

interface StatusBadgeProps {
  status: PipelineStatus;
  size?: "sm" | "md" | "lg";
  showDot?: boolean;
}

const statusConfig: Record<
  PipelineStatus,
  { label: string; className: string; dotClassName: string }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-status-pending text-status-pending-foreground",
    dotClassName: "bg-status-pending-foreground",
  },
  RUNNING: {
    label: "Running",
    className: "bg-status-running text-status-running-foreground animate-status-pulse",
    dotClassName: "bg-status-running-foreground animate-pulse",
  },
  SUCCESS: {
    label: "Success",
    className: "bg-status-success text-status-success-foreground",
    dotClassName: "bg-status-success-foreground",
  },
  FAILED: {
    label: "Failed",
    className: "bg-status-failed text-status-failed-foreground",
    dotClassName: "bg-status-failed-foreground",
  },
};

const sizeConfig = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-sm",
  lg: "px-3 py-1.5 text-base",
};

export function StatusBadge({
  status,
  size = "md",
  showDot = true,
}: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        config.className,
        sizeConfig[size]
      )}
    >
      {showDot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", config.dotClassName)}
        />
      )}
      {config.label}
    </span>
  );
}
