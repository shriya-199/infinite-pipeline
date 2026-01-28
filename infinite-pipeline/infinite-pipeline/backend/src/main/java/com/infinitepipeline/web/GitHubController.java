package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.GitHubPR;
import com.infinitepipeline.repo.GitHubPRRepository;

@RestController
@RequestMapping("/api/github")
public class GitHubController {
  private final GitHubPRRepository prRepository;

  public GitHubController(GitHubPRRepository prRepository) {
    this.prRepository = prRepository;
  }

  @GetMapping("/prs")
  public List<GitHubPR> prs() {
    return prRepository.findAll();
  }

  @PostMapping("/prs/{id}/merge")
  public GitHubPR merge(@PathVariable Long id) {
    GitHubPR pr = prRepository.findById(id).orElseThrow();
    pr.setStatus("Merged");
    return prRepository.save(pr);
  }
}
