package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class JenkinsJob {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String jobId;
  private String status;
  private String lastRun;
  private String owner;

  public Long getId() { return id; }
  public String getJobId() { return jobId; }
  public void setJobId(String jobId) { this.jobId = jobId; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getLastRun() { return lastRun; }
  public void setLastRun(String lastRun) { this.lastRun = lastRun; }
  public String getOwner() { return owner; }
  public void setOwner(String owner) { this.owner = owner; }
}
