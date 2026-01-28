package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class DockerBuild {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String buildId;
  private String image;
  private String status;
  private String started;
  private String duration;
  private String logs;

  public Long getId() { return id; }
  public String getBuildId() { return buildId; }
  public void setBuildId(String buildId) { this.buildId = buildId; }
  public String getImage() { return image; }
  public void setImage(String image) { this.image = image; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getStarted() { return started; }
  public void setStarted(String started) { this.started = started; }
  public String getDuration() { return duration; }
  public void setDuration(String duration) { this.duration = duration; }
  public String getLogs() { return logs; }
  public void setLogs(String logs) { this.logs = logs; }
}
