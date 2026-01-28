package com.infinitepipeline.web;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import com.infinitepipeline.model.Ticket;
import com.infinitepipeline.repo.TicketRepository;

@RestController
@RequestMapping("/api/tickets")
public class TicketsController {
  private final TicketRepository ticketRepository;

  public TicketsController(TicketRepository ticketRepository) {
    this.ticketRepository = ticketRepository;
  }

  @GetMapping
  public List<Ticket> listTickets() {
    return ticketRepository.findAll();
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {
    ticketRepository.deleteById(id);
    return ResponseEntity.noContent().build();
  }

  @PostMapping
  public Ticket createTicket(@Valid @RequestBody TicketRequest request) {
    Ticket ticket = new Ticket();
    ticket.setProjectId(request.getProjectId());
    ticket.setType(request.getType());
    ticket.setPriority(request.getPriority());
    ticket.setDetails(request.getDetails() == null ? "Details pending." : request.getDetails());
    ticket.setStatus("Open");
    String nextId = String.format("%s-CR-%02d", request.getProjectId(), ticketRepository.count() + 1);
    ticket.setTicketId(nextId);
    ticketRepository.save(ticket);
    return ticket;
  }
}
