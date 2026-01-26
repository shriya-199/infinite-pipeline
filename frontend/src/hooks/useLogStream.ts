import { useState, useEffect, useRef, useCallback } from 'react';
import { pipelineApi } from '@/services/api';
import type { LogEntry, PipelineStatus } from '@/types/pipeline';

interface UseLogStreamResult {
  logs: LogEntry[];
  isConnected: boolean;
  error: string | null;
  reconnect: () => void;
}

export function useLogStream(
  pipelineId: string | undefined,
  pipelineStatus: PipelineStatus | undefined
): UseLogStreamResult {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);
  const lineCounterRef = useRef(0);

  const connect = useCallback(() => {
    if (!pipelineId) return;

    // Close existing connection
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const url = pipelineApi.getLogsStreamUrl(pipelineId);
    const eventSource = new EventSource(url);
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      setIsConnected(true);
      setError(null);
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        lineCounterRef.current += 1;
        
        const logEntry: LogEntry = {
          timestamp: data.timestamp || new Date().toISOString(),
          level: data.level || 'INFO',
          message: data.message || data,
          lineNumber: lineCounterRef.current,
        };

        setLogs((prev) => [...prev, logEntry]);
      } catch {
        // Handle plain text messages
        lineCounterRef.current += 1;
        const logEntry: LogEntry = {
          timestamp: new Date().toISOString(),
          level: 'INFO',
          message: event.data,
          lineNumber: lineCounterRef.current,
        };
        setLogs((prev) => [...prev, logEntry]);
      }
    };

    eventSource.onerror = () => {
      setIsConnected(false);
      
      // Only show error if pipeline is still running
      if (pipelineStatus === 'RUNNING' || pipelineStatus === 'PENDING') {
        setError('Connection lost. Attempting to reconnect...');
        
        // Attempt to reconnect after a delay
        setTimeout(() => {
          if (eventSourceRef.current === eventSource) {
            connect();
          }
        }, 3000);
      }
    };

    return () => {
      eventSource.close();
    };
  }, [pipelineId, pipelineStatus]);

  useEffect(() => {
    const cleanup = connect();
    
    return () => {
      cleanup?.();
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
    };
  }, [connect]);

  // Close connection when pipeline is complete
  useEffect(() => {
    if (pipelineStatus === 'SUCCESS' || pipelineStatus === 'FAILED') {
      // Keep connection open briefly to receive final logs
      const timeout = setTimeout(() => {
        if (eventSourceRef.current) {
          eventSourceRef.current.close();
          eventSourceRef.current = null;
          setIsConnected(false);
        }
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [pipelineStatus]);

  return {
    logs,
    isConnected,
    error,
    reconnect: connect,
  };
}
