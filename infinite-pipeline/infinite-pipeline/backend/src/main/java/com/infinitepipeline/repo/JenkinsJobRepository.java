package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.JenkinsJob;

public interface JenkinsJobRepository extends JpaRepository<JenkinsJob, Long> {}
