package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.DockerBuild;
import com.infinitepipeline.model.DockerImage;
import com.infinitepipeline.repo.DockerBuildRepository;
import com.infinitepipeline.repo.DockerImageRepository;

@RestController
@RequestMapping("/api/docker")
public class DockerController {
  private final DockerImageRepository imageRepository;
  private final DockerBuildRepository buildRepository;

  public DockerController(DockerImageRepository imageRepository, DockerBuildRepository buildRepository) {
    this.imageRepository = imageRepository;
    this.buildRepository = buildRepository;
  }

  @GetMapping("/images")
  public List<DockerImage> images() {
    return imageRepository.findAll();
  }

  @GetMapping("/builds")
  public List<DockerBuild> builds() {
    return buildRepository.findAll();
  }

  @PostMapping("/builds")
  public DockerBuild triggerBuild() {
    DockerBuild build = new DockerBuild();
    build.setBuildId("build-" + (9000 + buildRepository.count() + 1));
    build.setImage("infinite/support:hotfix");
    build.setStatus("Queued");
    build.setStarted("Now");
    build.setDuration("--");
    build.setLogs("Build queued. Waiting for available runner.");
    return buildRepository.save(build);
  }
}
