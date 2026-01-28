package com.infinitepipeline.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.infinitepipeline.model.Ticket;

public interface TicketRepository extends JpaRepository<Ticket, Long> {}
