package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.GitBranch;

public interface GitBranchRepository extends JpaRepository<GitBranch, Long> {}
