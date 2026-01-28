package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import com.infinitepipeline.model.Team;
import com.infinitepipeline.repo.TeamRepository;

@RestController
@RequestMapping("/api/teams")
public class TeamController {
  private final TeamRepository teamRepository;

  public TeamController(TeamRepository teamRepository) {
    this.teamRepository = teamRepository;
  }

  @GetMapping
  public List<Team> listTeams() {
    return teamRepository.findAll();
  }

  @PostMapping
  public Team createTeam(@Valid @RequestBody TeamRequest request) {
    Team team = new Team();
    team.setName(request.getName());
    team.setFocus(request.getFocus());
    team.setDevopsEngineer(request.getDevopsEngineer());
    return teamRepository.save(team);
  }
}
