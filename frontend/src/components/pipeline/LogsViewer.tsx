import { useEffect, useRef, useState } from "react";
import { Download, Maximize2, Minimize2, Search, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { LogEntry, PipelineStatus } from "@/types/pipeline";

interface LogsViewerProps {
  logs: LogEntry[];
  isConnected: boolean;
  pipelineStatus?: PipelineStatus;
  className?: string;
}

export function LogsViewer({
  logs,
  isConnected,
  pipelineStatus,
  className,
}: LogsViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const isRunning = pipelineStatus === "RUNNING" || pipelineStatus === "PENDING";

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (autoScroll && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  // Detect manual scroll
  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
    setAutoScroll(isAtBottom);
  };

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
      setAutoScroll(true);
    }
  };

  const scrollToFirstError = () => {
    const firstError = logs.find((log) => log.level === "ERROR");
    if (firstError && containerRef.current) {
      const element = containerRef.current.querySelector(
        `[data-line="${firstError.lineNumber}"]`
      );
      element?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const downloadLogs = () => {
    const content = logs
      .map((log) => `[${log.timestamp}] [${log.level}] ${log.message}`)
      .join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pipeline-logs-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLogs = searchQuery
    ? logs.filter((log) =>
        log.message.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : logs;

  const hasErrors = logs.some((log) => log.level === "ERROR");

  return (
    <div
      className={cn(
        "flex flex-col rounded-lg border border-terminal-border bg-terminal overflow-hidden",
        isFullscreen && "fixed inset-4 z-50",
        className
      )}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-terminal-border px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-status-failed opacity-60" />
            <span className="h-3 w-3 rounded-full bg-status-running opacity-60" />
            <span className="h-3 w-3 rounded-full bg-status-success opacity-60" />
          </div>
          <span className="ml-2 text-sm text-terminal-foreground/60">
            Pipeline Logs
          </span>
          {isConnected && isRunning && (
            <span className="flex items-center gap-1 text-xs text-terminal-success">
              <span className="h-1.5 w-1.5 rounded-full bg-terminal-success animate-pulse" />
              Live
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {showSearch && (
            <Input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-7 w-48 bg-terminal-border text-terminal-foreground text-sm border-none"
            />
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-terminal-foreground/60 hover:text-terminal-foreground hover:bg-terminal-border"
            onClick={() => setShowSearch(!showSearch)}
          >
            <Search className="h-4 w-4" />
          </Button>
          {hasErrors && pipelineStatus === "FAILED" && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-terminal-error hover:text-terminal-error hover:bg-terminal-border"
              onClick={scrollToFirstError}
            >
              Jump to Error
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-terminal-foreground/60 hover:text-terminal-foreground hover:bg-terminal-border"
            onClick={downloadLogs}
          >
            <Download className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-terminal-foreground/60 hover:text-terminal-foreground hover:bg-terminal-border"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Logs Container */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-auto p-4 terminal-scrollbar min-h-[400px] max-h-[600px]"
      >
        {filteredLogs.length === 0 ? (
          <div className="flex h-full items-center justify-center text-terminal-foreground/40">
            {isRunning ? "Waiting for logs..." : "No logs available"}
          </div>
        ) : (
          <div className="space-y-0.5">
            {filteredLogs.map((log) => (
              <LogLine key={log.lineNumber} log={log} />
            ))}
          </div>
        )}
      </div>

      {/* Jump to Bottom Button */}
      {!autoScroll && (
        <div className="absolute bottom-16 right-4">
          <Button
            size="sm"
            onClick={scrollToBottom}
            className="bg-terminal-border text-terminal-foreground hover:bg-terminal-line-number"
          >
            <ArrowDown className="h-4 w-4 mr-1" />
            Jump to Bottom
          </Button>
        </div>
      )}
    </div>
  );
}

function LogLine({ log }: { log: LogEntry }) {
  const levelColors: Record<string, string> = {
    ERROR: "text-terminal-error bg-terminal-error/10",
    WARN: "text-terminal-warn",
    INFO: "text-terminal-foreground",
    DEBUG: "text-terminal-foreground/60",
  };

  const isError = log.level === "ERROR";

  return (
    <div
      data-line={log.lineNumber}
      className={cn(
        "flex font-mono text-sm leading-6",
        isError && "rounded bg-terminal-error/10 px-2 -mx-2"
      )}
    >
      <span className="w-12 shrink-0 select-none text-right text-terminal-line-number pr-4">
        {log.lineNumber}
      </span>
      <span className="w-20 shrink-0 text-terminal-foreground/50">
        {new Date(log.timestamp).toLocaleTimeString()}
      </span>
      <span
        className={cn(
          "w-14 shrink-0 font-medium",
          levelColors[log.level] || levelColors.INFO
        )}
      >
        [{log.level}]
      </span>
      <span className={cn("flex-1 break-all", levelColors[log.level])}>
        {log.message}
      </span>
    </div>
  );
}
