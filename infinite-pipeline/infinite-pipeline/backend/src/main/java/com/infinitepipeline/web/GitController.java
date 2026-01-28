package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.GitBranch;
import com.infinitepipeline.model.GitCommit;
import com.infinitepipeline.repo.GitBranchRepository;
import com.infinitepipeline.repo.GitCommitRepository;

@RestController
@RequestMapping("/api/git")
public class GitController {
  private final GitBranchRepository branchRepository;
  private final GitCommitRepository commitRepository;

  public GitController(GitBranchRepository branchRepository, GitCommitRepository commitRepository) {
    this.branchRepository = branchRepository;
    this.commitRepository = commitRepository;
  }

  @GetMapping("/branches")
  public List<GitBranch> branches() {
    return branchRepository.findAll();
  }

  @GetMapping("/commits")
  public List<GitCommit> commits() {
    return commitRepository.findAll();
  }

  @PostMapping("/commits")
  public GitCommit addCommit() {
    GitCommit commit = new GitCommit();
    commit.setHash(Long.toHexString(System.currentTimeMillis()));
    commit.setMessage("Chore: lint + format");
    commit.setAuthor("DevOps Bot");
    commit.setTime("Now");
    return commitRepository.save(commit);
  }
}
