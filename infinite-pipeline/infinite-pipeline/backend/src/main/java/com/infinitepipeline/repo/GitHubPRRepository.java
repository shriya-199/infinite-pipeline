package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.GitHubPR;

public interface GitHubPRRepository extends JpaRepository<GitHubPR, Long> {}
