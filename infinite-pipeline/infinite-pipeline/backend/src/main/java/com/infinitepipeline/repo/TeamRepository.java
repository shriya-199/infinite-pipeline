package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.Team;

public interface TeamRepository extends JpaRepository<Team, Long> {}
