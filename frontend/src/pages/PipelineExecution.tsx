import { useParams, Link } from "react-router-dom";
import { Copy, ExternalLink, GitBranch, RefreshCw, ArrowLeft, AlertCircle } from "lucide-react";
import { MainLayout } from "@/components/layout";
import { StatusBadge, LogsViewer, PipelineTimer } from "@/components/pipeline";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { usePipelineStatus } from "@/hooks/usePipelineStatus";
import { useLogsPolling } from "@/hooks/useLogsPolling";

export default function PipelineExecution() {
  const { pipelineId } = useParams<{ pipelineId: string }>();
  const { toast } = useToast();
  const { pipeline, isLoading, error, refetch } = usePipelineStatus(pipelineId);
const { logs, isConnected, error: logError } =
  useLogsPolling(pipelineId, pipeline?.status);

  const copyPipelineId = () => {
    if (pipelineId) {
      navigator.clipboard.writeText(pipelineId);
      toast({
        title: "Copied!",
        description: "Pipeline ID copied to clipboard",
      });
    }
  };

  const copyShareUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Copied!",
      description: "Share URL copied to clipboard",
    });
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="px-6 py-10">
          <LoadingSkeleton />
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-6">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            {error === "Pipeline not found" ? "Pipeline Not Found" : "Error Loading Pipeline"}
          </h1>
          <p className="mt-2 max-w-md text-muted-foreground">{error}</p>
          <div className="mt-8 flex gap-4">
            <Button variant="outline" onClick={refetch}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!pipeline) {
    return null;
  }

  return (
    <MainLayout>
      <div className="px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/pipelines" className="hover:text-foreground transition-colors">
              Pipelines
            </Link>
            <span>/</span>
            <span className="text-foreground font-mono">{pipelineId?.slice(0, 8)}...</span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-foreground">Pipeline Execution</h1>
              <StatusBadge status={pipeline.status} size="lg" />
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={copyShareUrl}>
                <ExternalLink className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" onClick={refetch}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Pipeline Info Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          {/* Pipeline ID */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pipeline ID
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <code className="flex-1 truncate font-mono text-sm">
                  {pipelineId}
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0"
                  onClick={copyPipelineId}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Repository */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <GitBranch className="h-4 w-4" />
                Repository
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href={pipeline.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline truncate block"
              >
                {pipeline.repositoryUrl}
              </a>
              <p className="text-xs text-muted-foreground mt-1">
                Branch: <span className="font-mono">{pipeline.branch}</span>
              </p>
            </CardContent>
          </Card>

          {/* Command */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Command
              </CardTitle>
            </CardHeader>
            <CardContent>
              <code className="text-sm font-mono bg-muted px-2 py-1 rounded block truncate">
                {pipeline.command}
              </code>
            </CardContent>
          </Card>
        </div>

        {/* Timer */}
        <div className="mb-6">
          <PipelineTimer
            startTime={pipeline.startTime}
            endTime={pipeline.endTime}
            status={pipeline.status}
          />
        </div>

        {/* Logs Viewer */}
        <div className="relative">
          <LogsViewer
            logs={logs}
            isConnected={isConnected}
            pipelineStatus={pipeline.status}
          />
          {logError && (
            <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-destructive/90 text-destructive-foreground px-4 py-2 rounded-md text-sm">
              {logError}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      <div>
        <Skeleton className="h-4 w-48 mb-4" />
        <div className="flex items-center gap-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>

      <Skeleton className="h-6 w-64" />
      <Skeleton className="h-[400px]" />
    </div>
  );
}
