package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.PuppetNode;

public interface PuppetNodeRepository extends JpaRepository<PuppetNode, Long> {}
