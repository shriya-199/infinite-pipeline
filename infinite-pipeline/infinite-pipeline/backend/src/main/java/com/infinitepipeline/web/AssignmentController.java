package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.Assignment;
import com.infinitepipeline.repo.AssignmentRepository;

@RestController
@RequestMapping("/api/assignments")
public class AssignmentController {
  private final AssignmentRepository assignmentRepository;

  public AssignmentController(AssignmentRepository assignmentRepository) {
    this.assignmentRepository = assignmentRepository;
  }

  @GetMapping
  public List<Assignment> assignments() {
    return assignmentRepository.findAll();
  }
}
