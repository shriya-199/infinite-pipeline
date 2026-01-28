package com.infinitepipeline.web;

import jakarta.validation.constraints.NotBlank;

public class TeamRequest {
  @NotBlank
  private String name;
  private String focus;
  private String devopsEngineer;

  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getFocus() { return focus; }
  public void setFocus(String focus) { this.focus = focus; }
  public String getDevopsEngineer() { return devopsEngineer; }
  public void setDevopsEngineer(String devopsEngineer) { this.devopsEngineer = devopsEngineer; }
}
