package com.shriya.pipeline.dto;

import com.shriya.pipeline.PipelineStatus;

public class PipelineStatusResponse {
    public String id;
    public PipelineStatus status;

    public PipelineStatusResponse(String id, PipelineStatus status) {
        this.id = id;
        this.status = status;
    }
}
