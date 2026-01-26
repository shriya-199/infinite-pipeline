import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2, Loader2, GitBranch, Terminal, Key } from "lucide-react";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { pipelineApi, ApiError } from "@/services/api";
import type { EnvironmentVariable } from "@/types/pipeline";

const urlRegex = /^https?:\/\/.+/;

const formSchema = z.object({
  repositoryUrl: z
    .string()
    .min(1, "Repository URL is required")
    .regex(urlRegex, "Please enter a valid URL (must start with http:// or https://)"),
  branch: z.string().min(1, "Branch name is required"),
  command: z.string().min(1, "Pipeline command is required"),
});

type FormData = z.infer<typeof formSchema>;

export default function NewPipeline() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [envVars, setEnvVars] = useState<EnvironmentVariable[]>([]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      repositoryUrl: "",
      branch: "main",
      command: "",
    },
  });

  const addEnvVar = () => {
    setEnvVars([...envVars, { key: "", value: "" }]);
  };

  const removeEnvVar = (index: number) => {
    setEnvVars(envVars.filter((_, i) => i !== index));
  };

  const updateEnvVar = (index: number, field: "key" | "value", value: string) => {
    const updated = [...envVars];
    updated[index][field] = value;
    setEnvVars(updated);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    // Convert envVars array to object
    const envVarsObject: Record<string, string> = {};
    envVars.forEach((ev) => {
      if (ev.key.trim()) {
        envVarsObject[ev.key.trim()] = ev.value;
      }
    });

    try {
      const response = await pipelineApi.create({
        repositoryUrl: data.repositoryUrl,
        branch: data.branch,
        command: data.command,
        envVars: envVarsObject,
      });

      toast({
        title: "Pipeline created",
        description: "Redirecting to execution page...",
      });

      navigate(`/pipeline/${response.id}`);
    } catch (error) {
      if (error instanceof ApiError) {
        toast({
          title: "Failed to create pipeline",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Connection error",
          description: "Unable to reach the server. Please check your connection.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">New Pipeline</h1>
          <p className="mt-2 text-muted-foreground">
            Configure and run a new pipeline for your repository
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Repository Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <GitBranch className="h-5 w-5" />
                  Repository
                </CardTitle>
                <CardDescription>
                  Enter your repository URL and branch to build
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="repositoryUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Repository URL</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://github.com/username/repo"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        The Git repository URL to clone and build
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="branch"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Branch</FormLabel>
                      <FormControl>
                        <Input placeholder="main" {...field} />
                      </FormControl>
                      <FormDescription>
                        The branch to checkout (default: main)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Build Command */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Terminal className="h-5 w-5" />
                  Build Command
                </CardTitle>
                <CardDescription>
                  The command to execute in your pipeline
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="command"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Command</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="npm run build"
                          className="font-mono"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Examples: <code className="text-xs bg-muted px-1 py-0.5 rounded">npm run build</code>,{" "}
                        <code className="text-xs bg-muted px-1 py-0.5 rounded">mvn clean install</code>,{" "}
                        <code className="text-xs bg-muted px-1 py-0.5 rounded">./gradlew build</code>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Environment Variables */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Key className="h-5 w-5" />
                  Environment Variables
                </CardTitle>
                <CardDescription>
                  Optional key-value pairs available during pipeline execution
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {envVars.map((envVar, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Input
                      placeholder="KEY"
                      value={envVar.key}
                      onChange={(e) => updateEnvVar(index, "key", e.target.value)}
                      className="flex-1 font-mono uppercase"
                    />
                    <span className="text-muted-foreground">=</span>
                    <Input
                      placeholder="value"
                      value={envVar.value}
                      onChange={(e) => updateEnvVar(index, "value", e.target.value)}
                      className="flex-1 font-mono"
                      type="password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeEnvVar(index)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addEnvVar}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Variable
                </Button>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating Pipeline...
                </>
              ) : (
                "Run Pipeline"
              )}
            </Button>
          </form>
        </Form>
      </div>
    </MainLayout>
  );
}
