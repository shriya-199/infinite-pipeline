package com.shriya.pipeline;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.*;

@Service
public class PipelineService {

    private final ConcurrentHashMap<String, PipelineRun> store = new ConcurrentHashMap<>();
    private final ScheduledExecutorService executor = Executors.newScheduledThreadPool(2);

    public PipelineRun createAndStart(String repoUrl, String branch, String command, Map<String, String> envVars) {
        String id = UUID.randomUUID().toString().replace("-", "").substring(0, 12);

        PipelineRun run = new PipelineRun(id, repoUrl, branch, command, envVars);
        store.put(id, run);

        run.addLog(ts() + "Queued pipeline...");

        executor.schedule(() -> {
            run.status = PipelineStatus.RUNNING;
            run.startedAt = Instant.now(); // ✅ ADD
            run.addLog(ts() + "Starting pipeline runner");
            run.addLog(ts() + "Repo: " + safe(repoUrl));
            run.addLog(ts() + "Branch: " + safe(branch));
            run.addLog(ts() + "Command: " + safe(command));
            run.addLog(ts() + "Env vars: " + (envVars == null ? "{}" : envVars.keySet().toString()));
        }, 1, TimeUnit.SECONDS);

        executor.schedule(() -> run.addLog(ts() + "Step 1/3: Cloning repository..."), 2, TimeUnit.SECONDS);
        executor.schedule(() -> run.addLog(ts() + "Step 2/3: Running build command..."), 4, TimeUnit.SECONDS);
        executor.schedule(() -> run.addLog(ts() + "Step 3/3: Collecting artifacts..."), 6, TimeUnit.SECONDS);

        executor.schedule(() -> {
            run.addLog(ts() + "BUILD SUCCESS ✅");
            run.status = PipelineStatus.SUCCESS;
            run.finishedAt = Instant.now(); // ✅ ADD
        }, 8, TimeUnit.SECONDS);

        return run;
    }

    public PipelineRun get(String id) {
        return store.get(id);
    }

    private String ts() {
        return "[" + LocalDateTime.now() + "] ";
    }

    private String safe(String s) {
        if (s == null) return "";
        return s.replaceAll("[\\r\\n\\t]", " ").trim();
    }
}
