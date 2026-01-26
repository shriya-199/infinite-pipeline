export type PipelineStatus = 'PENDING' | 'RUNNING' | 'SUCCESS' | 'FAILED';

export interface EnvironmentVariable {
  key: string;
  value: string;
}

export interface PipelineConfig {
  repositoryUrl: string;
  branch: string;
  command: string;
  envVars: EnvironmentVariable[];
}

export interface Pipeline {
  id: string;
  repositoryUrl: string;
  branch: string;
  command: string;
  envVars: EnvironmentVariable[];
  status: PipelineStatus;
  startTime: string;
  endTime?: string;
  duration?: number;
}

export interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  message: string;
  lineNumber: number;
}

export interface CreatePipelineRequest {
  repositoryUrl: string;
  branch: string;
  command: string;
  envVars: Record<string, string>;
}

export interface CreatePipelineResponse {
  id: string;
  status: PipelineStatus;
}

export interface PipelineStatusResponse {
  id: string;
  repositoryUrl: string;
  branch: string;
  command: string;
  status: PipelineStatus;
  startTime: string;
  endTime?: string;
  duration?: number;
}
