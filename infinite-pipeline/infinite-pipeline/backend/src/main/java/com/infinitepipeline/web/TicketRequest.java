package com.infinitepipeline.web;

import jakarta.validation.constraints.NotBlank;

public class TicketRequest {
  @NotBlank
  private String projectId;
  @NotBlank
  private String type;
  @NotBlank
  private String priority;
  private String details;

  public String getProjectId() { return projectId; }
  public void setProjectId(String projectId) { this.projectId = projectId; }
  public String getType() { return type; }
  public void setType(String type) { this.type = type; }
  public String getPriority() { return priority; }
  public void setPriority(String priority) { this.priority = priority; }
  public String getDetails() { return details; }
  public void setDetails(String details) { this.details = details; }
}
