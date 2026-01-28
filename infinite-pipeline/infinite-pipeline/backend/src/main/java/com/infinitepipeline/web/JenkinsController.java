package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.JenkinsJob;
import com.infinitepipeline.repo.JenkinsJobRepository;

@RestController
@RequestMapping("/api/jenkins")
public class JenkinsController {
  private final JenkinsJobRepository jobRepository;

  public JenkinsController(JenkinsJobRepository jobRepository) {
    this.jobRepository = jobRepository;
  }

  @GetMapping("/jobs")
  public List<JenkinsJob> jobs() {
    return jobRepository.findAll();
  }

  @PostMapping("/jobs/{id}/trigger")
  public JenkinsJob trigger(@PathVariable Long id) {
    JenkinsJob job = jobRepository.findById(id).orElseThrow();
    job.setStatus("Running");
    return jobRepository.save(job);
  }
}
