package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.GitCommit;

public interface GitCommitRepository extends JpaRepository<GitCommit, Long> {}
