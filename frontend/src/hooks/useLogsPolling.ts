import { useEffect, useRef, useState } from "react";
import { pipelineApi } from "@/services/api";

export function useLogsPolling(pipelineId?: string, status?: string) {
  const [logs, setLogs] = useState<string[]>([]);
  const [isConnected, setIsConnected] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!pipelineId) return;

    let cancelled = false;

    async function fetchLogs() {
      try {
        const res = await fetch(
          pipelineApi.getLogsStreamUrl(pipelineId),
          { method: "GET" }
        );

        if (!res.ok) {
          throw new Error(`Logs fetch failed: ${res.status}`);
        }

        const data = (await res.json()) as string[];

        if (!cancelled) {
          setLogs(data);
          setIsConnected(true);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) {
          setIsConnected(false);
          setError("Lost connection to logs. Retrying...");
        }
      }
    }

    // Initial fetch
    fetchLogs();

    // Poll every 1.5s while running
    timerRef.current = window.setInterval(() => {
      if (status === "RUNNING" || status === "QUEUED") {
        fetchLogs();
        }

    }, 1500);

    return () => {
      cancelled = true;
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [pipelineId, status]);

  return { logs, isConnected, error };
}
