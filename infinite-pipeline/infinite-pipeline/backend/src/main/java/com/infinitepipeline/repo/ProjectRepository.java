package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.Project;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
  List<Project> findByStatus(String status);
  Optional<Project> findByProjectId(String projectId);
  void deleteByProjectId(String projectId);
}
