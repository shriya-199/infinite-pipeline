package com.infinitepipeline.web;

import jakarta.validation.constraints.NotBlank;

public class ProjectRequest {
  @NotBlank
  private String name;
  private String projectId;
  private String owner;
  private String eta;
  private String summary;

  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getProjectId() { return projectId; }
  public void setProjectId(String projectId) { this.projectId = projectId; }
  public String getOwner() { return owner; }
  public void setOwner(String owner) { this.owner = owner; }
  public String getEta() { return eta; }
  public void setEta(String eta) { this.eta = eta; }
  public String getSummary() { return summary; }
  public void setSummary(String summary) { this.summary = summary; }
}
