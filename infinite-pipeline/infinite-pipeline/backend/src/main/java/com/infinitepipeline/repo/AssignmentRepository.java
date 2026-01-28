package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.Assignment;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {}
