package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class GitHubPR {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String prId;
  private String title;
  private String repo;
  private String status;
  private String reviewer;

  public Long getId() { return id; }
  public String getPrId() { return prId; }
  public void setPrId(String prId) { this.prId = prId; }
  public String getTitle() { return title; }
  public void setTitle(String title) { this.title = title; }
  public String getRepo() { return repo; }
  public void setRepo(String repo) { this.repo = repo; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getReviewer() { return reviewer; }
  public void setReviewer(String reviewer) { this.reviewer = reviewer; }
}
