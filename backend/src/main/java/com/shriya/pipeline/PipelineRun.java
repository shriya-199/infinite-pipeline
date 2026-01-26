package com.shriya.pipeline;

import java.util.ArrayList;
import java.util.List;

public class PipelineRun {
    public final String id;
    public volatile PipelineStatus status;
    private final List<String> logs = new ArrayList<>();

    public PipelineRun(String id) {
        this.id = id;
        this.status = PipelineStatus.QUEUED;
    }

    public synchronized void addLog(String line) {
        logs.add(line);
    }

    public synchronized List<String> getLogsSnapshot() {
        return new ArrayList<>(logs);
    }
}
