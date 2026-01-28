package com.infinitepipeline.web;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.User;
import com.infinitepipeline.model.UserRole;
import com.infinitepipeline.repo.UserRepository;

@RestController
@RequestMapping("/api/devops")
public class DevOpsController {
  private final UserRepository userRepository;

  public DevOpsController(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  @GetMapping("/engineers")
  public List<DevOpsProfile> listDevOpsEngineers() {
    return userRepository.findAll().stream()
      .filter(user -> user.getRole() == UserRole.DEVOPS)
      .map(user -> new DevOpsProfile(user.getId(), user.getName(), user.getQualification()))
      .collect(Collectors.toList());
  }

  public record DevOpsProfile(Long id, String name, String qualification) {}
}
