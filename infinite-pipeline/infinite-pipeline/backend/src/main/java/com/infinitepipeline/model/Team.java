package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Team {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String name;
  private String focus;
  private String devopsEngineer;

  public Long getId() { return id; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getFocus() { return focus; }
  public void setFocus(String focus) { this.focus = focus; }
  public String getDevopsEngineer() { return devopsEngineer; }
  public void setDevopsEngineer(String devopsEngineer) { this.devopsEngineer = devopsEngineer; }
}
