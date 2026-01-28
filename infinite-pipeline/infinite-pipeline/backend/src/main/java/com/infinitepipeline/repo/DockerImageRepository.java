package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.DockerImage;

public interface DockerImageRepository extends JpaRepository<DockerImage, Long> {}
