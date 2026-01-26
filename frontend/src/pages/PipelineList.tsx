import { Link } from "react-router-dom";
import { Clock, GitBranch, ArrowRight } from "lucide-react";
import { MainLayout } from "@/components/layout";
import { StatusBadge } from "@/components/pipeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PipelineStatus } from "@/types/pipeline";

// Mock data for demo purposes - in production, this would come from an API
const mockPipelines = [
  {
    id: "demo-pipeline-001",
    repositoryUrl: "https://github.com/acme/web-app",
    branch: "main",
    command: "npm run build",
    status: "SUCCESS" as PipelineStatus,
    startTime: new Date(Date.now() - 3600000).toISOString(),
    duration: 245,
  },
  {
    id: "demo-pipeline-002",
    repositoryUrl: "https://github.com/acme/api-service",
    branch: "develop",
    command: "mvn clean install",
    status: "RUNNING" as PipelineStatus,
    startTime: new Date(Date.now() - 120000).toISOString(),
    duration: undefined,
  },
  {
    id: "demo-pipeline-003",
    repositoryUrl: "https://github.com/acme/mobile-app",
    branch: "feature/auth",
    command: "./gradlew build",
    status: "FAILED" as PipelineStatus,
    startTime: new Date(Date.now() - 7200000).toISOString(),
    duration: 89,
  },
];

export default function PipelineList() {
  const formatDuration = (seconds?: number) => {
    if (!seconds) return "In progress...";
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return minutes > 0 ? `${minutes}m ${secs}s` : `${secs}s`;
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <MainLayout>
      <div className="px-6 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pipeline Runs</h1>
            <p className="mt-2 text-muted-foreground">
              View and monitor all your pipeline executions
            </p>
          </div>
          <Button asChild>
            <Link to="/new">
              Run New Pipeline
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="space-y-4">
          {mockPipelines.map((pipeline) => (
            <Link key={pipeline.id} to={`/pipeline/${pipeline.id}`}>
              <Card className="transition-colors hover:bg-accent/50">
                <CardContent className="flex items-center gap-6 p-4">
                  <StatusBadge status={pipeline.status} size="sm" />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium truncate">
                        {pipeline.id}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1 truncate">
                        <GitBranch className="h-3.5 w-3.5 shrink-0" />
                        {pipeline.branch}
                      </span>
                      <span className="truncate">{pipeline.repositoryUrl}</span>
                    </div>
                  </div>

                  <div className="text-right text-sm shrink-0">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {formatDuration(pipeline.duration)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {formatTime(pipeline.startTime)}
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {mockPipelines.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No pipelines found</p>
            <Button asChild className="mt-4">
              <Link to="/new">Run your first pipeline</Link>
            </Button>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
