package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Assignment {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String project;
  private String ticket;
  private String owner;
  private String repo;
  private String status;

  public Long getId() { return id; }
  public String getProject() { return project; }
  public void setProject(String project) { this.project = project; }
  public String getTicket() { return ticket; }
  public void setTicket(String ticket) { this.ticket = ticket; }
  public String getOwner() { return owner; }
  public void setOwner(String owner) { this.owner = owner; }
  public String getRepo() { return repo; }
  public void setRepo(String repo) { this.repo = repo; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
}
