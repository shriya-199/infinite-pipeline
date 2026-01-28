package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class GitBranch {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String name;
  private String status;
  private String lastCommit;
  private String owner;

  public Long getId() { return id; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getLastCommit() { return lastCommit; }
  public void setLastCommit(String lastCommit) { this.lastCommit = lastCommit; }
  public String getOwner() { return owner; }
  public void setOwner(String owner) { this.owner = owner; }
}
