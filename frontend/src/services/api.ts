import { config } from "@/config/env";
import type {
  CreatePipelineRequest,
  CreatePipelineResponse,
  PipelineStatusResponse,
} from "@/types/pipeline";

/**
 * Custom API Error Class
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Handle fetch response
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text().catch(() => "Unknown error");
    throw new ApiError(response.status, message);
  }
  return response.json();
}

/**
 * Fetch with retry + exponential backoff
 */
async function fetchWithRetry<T>(
  url: string,
  options: RequestInit,
  retries = config.maxRetryAttempts
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const response = await fetch(url, options);
      return await handleResponse<T>(response);
    } catch (error) {
      lastError = error as Error;

      // ❌ Don't retry on client errors
      if (error instanceof ApiError && error.statusCode >= 400 && error.statusCode < 500) {
        throw error;
      }

      // ⏳ Exponential backoff
      if (attempt < retries - 1) {
        await new Promise((resolve) =>
          setTimeout(resolve, config.retryDelayBase * Math.pow(2, attempt))
        );
      }
    }
  }

  throw lastError || new Error("Request failed after retries");
}

/**
 * Pipeline API (FRONTEND ↔ BACKEND CONTRACT)
 */
export const pipelineApi = {
  /**
   * Create / Run a new pipeline
   * BACKEND MUST IMPLEMENT: POST /pipelines
   */
  async create(data: CreatePipelineRequest): Promise<CreatePipelineResponse> {
    return fetchWithRetry<CreatePipelineResponse>(
      `${config.apiBaseUrl}/pipelines`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );
  },

  /**
   * Get pipeline status
   * BACKEND MUST IMPLEMENT: GET /pipelines/{id}
   */
  async getStatus(pipelineId: string): Promise<PipelineStatusResponse> {
    return fetchWithRetry<PipelineStatusResponse>(
      `${config.apiBaseUrl}/pipelines/${pipelineId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  },

  /**
   * Logs stream URL
   * BACKEND MUST IMPLEMENT: GET /pipelines/{id}/logs
   */
  getLogsStreamUrl(pipelineId: string): string {
    return `${config.apiBaseUrl}/pipelines/${pipelineId}/logs`;
  },

  /**
   * Health Check (ALREADY EXISTS IN BACKEND)
   * GET /health
   */
  async health(): Promise<string> {
    const res = await fetch(`${config.apiBaseUrl}/health`);
    if (!res.ok) {
      throw new ApiError(res.status, "Health check failed");
    }
    return res.text();
  },
};
