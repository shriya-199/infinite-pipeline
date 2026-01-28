package com.infinitepipeline.web;

import java.util.List;
import java.util.Optional;
import org.springframework.security.core.Authentication;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.Assignment;
import com.infinitepipeline.model.Project;
import com.infinitepipeline.model.Team;
import com.infinitepipeline.repo.AssignmentRepository;
import com.infinitepipeline.repo.ProjectRepository;
import com.infinitepipeline.repo.TeamRepository;

@RestController
@RequestMapping("/api/projects")
public class ProjectsController {
  private final ProjectRepository projectRepository;
  private final TeamRepository teamRepository;
  private final AssignmentRepository assignmentRepository;

  public ProjectsController(ProjectRepository projectRepository,
                            TeamRepository teamRepository,
                            AssignmentRepository assignmentRepository) {
    this.projectRepository = projectRepository;
    this.teamRepository = teamRepository;
    this.assignmentRepository = assignmentRepository;
  }

  @GetMapping
  public List<Project> listProjects(@RequestParam Optional<String> status) {
    if (status.isPresent()) {
      return projectRepository.findByStatus(status.get());
    }
    return projectRepository.findAll();
  }

  @PostMapping
  public Project createProject(@RequestBody ProjectRequest request, Authentication authentication) {
    Object principal = authentication != null ? authentication.getPrincipal() : null;
    String ownerName = null;
    if (principal instanceof com.infinitepipeline.model.User user) {
      ownerName = user.getName();
    }
    Project project = new Project();
    project.setName(request.getName());
    project.setProjectId("IP-" + (2000 + projectRepository.count() + 1));
    project.setOwner(ownerName);
    project.setEta(request.getEta());
    project.setSummary(request.getSummary());
    project.setStatus("New");
    return projectRepository.save(project);
  }


  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
    projectRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  @PostMapping("/{id}/assign")
  public Project assignTeam(@PathVariable Long id, @RequestParam Long teamId) {
    Project project = projectRepository.findById(id).orElseThrow();
    Team team = teamRepository.findById(teamId).orElseThrow();
    project.setStatus("Assigned");
    projectRepository.save(project);

    Assignment assignment = new Assignment();
    assignment.setProject(project.getName());
    assignment.setTicket(project.getProjectId());
    assignment.setOwner(team.getDevopsEngineer());
    assignment.setRepo("TBD");
    assignment.setStatus("Assigned to " + team.getName());
    assignmentRepository.save(assignment);

    return project;
  }
}
