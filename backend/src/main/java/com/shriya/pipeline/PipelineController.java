package com.shriya.pipeline;

import com.shriya.pipeline.dto.CreatePipelineRequest;
import com.shriya.pipeline.dto.CreatePipelineResponse;
import com.shriya.pipeline.dto.PipelineStatusResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class PipelineController {

    private final PipelineService pipelineService;

    public PipelineController(PipelineService pipelineService) {
        this.pipelineService = pipelineService;
    }

    @PostMapping("/pipelines")
    public CreatePipelineResponse create(@RequestBody CreatePipelineRequest req) {
        PipelineRun run = pipelineService.createAndStart(
                req.repositoryUrl,
                req.branch,
                req.command,
                req.envVars
        );
        return new CreatePipelineResponse(run.id);
    }

    @GetMapping("/pipelines/{id}")
    public PipelineStatusResponse status(@PathVariable String id) {
        PipelineRun run = pipelineService.get(id);
        if (run == null) {
            throw new RuntimeException("Pipeline not found: " + id);
        }
        return new PipelineStatusResponse(
        run.id, run.status, run.repositoryUrl, run.branch, run.command,
        run.createdAt, run.startedAt, run.finishedAt
        );
    }

    @GetMapping("/pipelines/{id}/logs")
public List<String> getLogs(@PathVariable String id) {
    PipelineRun run = pipelineService.get(id);
    if (run == null) {
        throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pipeline not found");
    }
    return run.logs;   // 🔥 MUST be List<String>
}
}
