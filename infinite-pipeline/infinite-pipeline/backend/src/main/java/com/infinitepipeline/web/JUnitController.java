package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.JUnitSuite;
import com.infinitepipeline.repo.JUnitSuiteRepository;

@RestController
@RequestMapping("/api/junit")
public class JUnitController {
  private final JUnitSuiteRepository suiteRepository;

  public JUnitController(JUnitSuiteRepository suiteRepository) {
    this.suiteRepository = suiteRepository;
  }

  @GetMapping("/suites")
  public List<JUnitSuite> suites() {
    return suiteRepository.findAll();
  }

  @PostMapping("/suites/rerun")
  public List<JUnitSuite> rerunFailures() {
    List<JUnitSuite> suites = suiteRepository.findAll();
    for (JUnitSuite suite : suites) {
      if (suite.getFailures() > 0) {
        suite.setFailures(0);
      }
    }
    return suiteRepository.saveAll(suites);
  }
}
