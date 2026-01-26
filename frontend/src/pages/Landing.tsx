import { Link } from "react-router-dom";
import { ArrowRight, GitBranch, Terminal, CheckCircle2, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MainLayout } from "@/components/layout";
import HealthCheck from "@/components/HealthCheck";
export default function Landing() {
  return (
    <MainLayout>
      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary mb-6">
            <Workflow className="h-8 w-8 text-primary-foreground" />
          </div>
          
          <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            Infinite Pipeline
          </h1>
          
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">
            Run pipelines, track execution status, and view logs in real time.
            A modern CI/CD platform built for speed and simplicity.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <Link to="/new">
                Run a Pipeline
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/pipelines">View Demo Pipeline</Link>
            </Button>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="border-t bg-muted/30 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-3xl font-semibold text-foreground">
              How It Works
            </h2>
            <p className="mt-4 text-center text-muted-foreground">
              Get your pipeline running in three simple steps
            </p>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {/* Step 1 */}
              <StepCard
                number={1}
                icon={GitBranch}
                title="Submit Config"
                description="Configure your repository URL, branch, and build command. Add environment variables as needed."
              />

              {/* Connector */}
              <div className="hidden md:flex items-center justify-center -mx-4">
                <div className="h-px w-full bg-border" />
                <ArrowRight className="h-6 w-6 shrink-0 text-muted-foreground" />
              </div>

              {/* Step 2 */}
              <StepCard
                number={2}
                icon={Terminal}
                title="Pipeline Runs"
                description="Watch your pipeline execute in real-time with live status updates and streaming logs."
              />

              {/* Connector */}
              <div className="hidden md:flex items-center justify-center -mx-4">
                <div className="h-px w-full bg-border" />
                <ArrowRight className="h-6 w-6 shrink-0 text-muted-foreground" />
              </div>

              {/* Step 3 */}
              <StepCard
                number={3}
                icon={CheckCircle2}
                title="View Logs"
                description="Terminal-style logs with auto-scroll, search, and error highlighting. Download logs anytime."
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-3xl font-semibold text-foreground">
              Built for Developers
            </h2>
            <p className="mt-4 text-center text-muted-foreground">
              Everything you need to run and monitor your CI/CD pipelines
            </p>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                title="Real-time Logs"
                description="Stream logs as they happen with SSE. Auto-scroll keeps you at the latest output."
              />
              <FeatureCard
                title="Status Tracking"
                description="Visual status badges that update in real-time. Know exactly where your pipeline stands."
              />
              <FeatureCard
                title="Shareable URLs"
                description="Every pipeline execution has a unique URL. Share with your team instantly."
              />
              <FeatureCard
                title="Error Highlighting"
                description="Errors are automatically detected and highlighted. Jump to the first error with one click."
              />
              <FeatureCard
                title="Environment Variables"
                description="Configure secrets and environment variables securely for each pipeline run."
              />
              <FeatureCard
                title="Download Logs"
                description="Export complete logs as a text file for offline analysis and debugging."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t bg-muted/30 px-6 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-semibold text-foreground">
              Ready to run your first pipeline?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Start building and deploying with confidence.
            </p>
            <Button asChild size="lg" className="mt-8 gap-2">
              <Link to="/new">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t px-6 py-8">
          <div className="mx-auto flex max-w-5xl items-center justify-between">
            <div className="flex items-center gap-2">
              <Workflow className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">Infinite Pipeline</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Infinite Pipeline. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </MainLayout>
  );
}

function StepCard({
  number,
  icon: Icon,
  title,
  description,
}: {
  number: number;
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-7 w-7" />
      </div>
      <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
        {number}
      </span>
      <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-6 transition-colors hover:bg-accent/50">
      <h3 className="font-semibold text-card-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <HealthCheck />
    </div>
  );
}
