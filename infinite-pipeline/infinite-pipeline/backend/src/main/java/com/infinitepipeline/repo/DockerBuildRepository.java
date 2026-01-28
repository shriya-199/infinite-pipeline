package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.DockerBuild;

public interface DockerBuildRepository extends JpaRepository<DockerBuild, Long> {}
