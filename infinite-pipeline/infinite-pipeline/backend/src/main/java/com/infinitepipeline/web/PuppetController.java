package com.infinitepipeline.web;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.infinitepipeline.model.PuppetNode;
import com.infinitepipeline.repo.PuppetNodeRepository;

@RestController
@RequestMapping("/api/puppet")
public class PuppetController {
  private final PuppetNodeRepository nodeRepository;

  public PuppetController(PuppetNodeRepository nodeRepository) {
    this.nodeRepository = nodeRepository;
  }

  @GetMapping("/nodes")
  public List<PuppetNode> nodes() {
    return nodeRepository.findAll();
  }

  @PostMapping("/remediate")
  public List<PuppetNode> remediate() {
    List<PuppetNode> nodes = nodeRepository.findAll();
    for (PuppetNode node : nodes) {
      if ("Drift".equals(node.getStatus())) {
        node.setStatus("Compliant");
        node.setDrift("0");
      }
    }
    return nodeRepository.saveAll(nodes);
  }
}
