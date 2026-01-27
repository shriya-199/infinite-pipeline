package com.shriya.pipeline;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class PipelineRun {
    public final String id;

    public volatile PipelineStatus status;

    public final String repositoryUrl;
    public final String branch;
    public final String command;
    public final Map<String, String> envVars;

    public final Instant createdAt;
    public volatile Instant startedAt;
    public volatile Instant finishedAt;

    private final List<String> logs = new ArrayList<>();

    public PipelineRun(String id, String repositoryUrl, String branch, String command, Map<String, String> envVars) {
        this.id = id;
        this.repositoryUrl = repositoryUrl;
        this.branch = branch;
        this.command = command;
        this.envVars = envVars;
        this.createdAt = Instant.now();
        this.status = PipelineStatus.QUEUED;
    }

    public synchronized void addLog(String line) {
        logs.add(line);
    }

    public synchronized List<String> getLogsSnapshot() {
        return new ArrayList<>(logs);
    }
}
