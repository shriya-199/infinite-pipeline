package com.shriya.pipeline.dto;

import java.util.Map;

public class CreatePipelineRequest {
    public String repositoryUrl;
    public String branch;
    public String command;
    public Map<String, String> envVars;
}
