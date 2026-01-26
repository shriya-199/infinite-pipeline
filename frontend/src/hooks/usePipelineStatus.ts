import { useState, useEffect, useCallback } from 'react';
import { pipelineApi, ApiError } from '@/services/api';
import { config } from '@/config/env';
import type { PipelineStatusResponse, PipelineStatus } from '@/types/pipeline';

interface UsePipelineStatusResult {
  pipeline: PipelineStatusResponse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function usePipelineStatus(pipelineId: string | undefined): UsePipelineStatusResult {
  const [pipeline, setPipeline] = useState<PipelineStatusResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    if (!pipelineId) {
      setIsLoading(false);
      setError('Pipeline ID is required');
      return;
    }

    try {
      const data = await pipelineApi.getStatus(pipelineId);
      setPipeline(data);
      setError(null);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.statusCode === 404) {
          setError('Pipeline not found');
        } else {
          setError(`Failed to fetch pipeline: ${err.message}`);
        }
      } else {
        setError('Unable to connect to the server. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [pipelineId]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  // Poll for updates while pipeline is running
  useEffect(() => {
    if (!pipeline || !isTerminalStatus(pipeline.status)) {
      const intervalId = setInterval(fetchStatus, config.statusPollingInterval);
      return () => clearInterval(intervalId);
    }
  }, [pipeline, fetchStatus]);

  return {
    pipeline,
    isLoading,
    error,
    refetch: fetchStatus,
  };
}

function isTerminalStatus(status: PipelineStatus): boolean {
  return status === 'SUCCESS' || status === 'FAILED';
}
