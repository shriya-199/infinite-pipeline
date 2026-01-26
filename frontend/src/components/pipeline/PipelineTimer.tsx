import { useState, useEffect } from "react";
import { Clock, Play } from "lucide-react";
import type { PipelineStatus } from "@/types/pipeline";

interface PipelineTimerProps {
  startTime: string;
  endTime?: string;
  status: PipelineStatus;
}

export function PipelineTimer({ startTime, endTime, status }: PipelineTimerProps) {
  const [elapsed, setElapsed] = useState(0);

  const isRunning = status === "RUNNING" || status === "PENDING";

  useEffect(() => {
    const start = new Date(startTime).getTime();

    const calculateElapsed = () => {
      const end = endTime ? new Date(endTime).getTime() : Date.now();
      return Math.floor((end - start) / 1000);
    };

    setElapsed(calculateElapsed());

    if (isRunning) {
      const interval = setInterval(() => {
        setElapsed(calculateElapsed());
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [startTime, endTime, isRunning]);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    }
    return `${secs}s`;
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="flex items-center gap-6 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <Play className="h-4 w-4" />
        <span>Started: {formatTime(startTime)}</span>
      </div>
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4" />
        <span>
          Duration:{" "}
          <span className={isRunning ? "text-status-running font-medium" : ""}>
            {formatDuration(elapsed)}
          </span>
        </span>
      </div>
    </div>
  );
}
