package com.shriya.pipeline.dto;

import com.shriya.pipeline.PipelineStatus;

import java.time.Instant;

public class PipelineStatusResponse {
    public String id;
    public PipelineStatus status;
    public String repositoryUrl;
    public String branch;
    public String command;
    public Instant createdAt;
    public Instant startedAt;
    public Instant finishedAt;

    public PipelineStatusResponse(String id, PipelineStatus status, String repositoryUrl, String branch, String command,
                                  Instant createdAt, Instant startedAt, Instant finishedAt) {
        this.id = id;
        this.status = status;
        this.repositoryUrl = repositoryUrl;
        this.branch = branch;
        this.command = command;
        this.createdAt = createdAt;
        this.startedAt = startedAt;
        this.finishedAt = finishedAt;
    }
}
