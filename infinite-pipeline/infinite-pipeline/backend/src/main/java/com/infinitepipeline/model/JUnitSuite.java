package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class JUnitSuite {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String suiteId;
  private int tests;
  private int failures;
  private String duration;

  public Long getId() { return id; }
  public String getSuiteId() { return suiteId; }
  public void setSuiteId(String suiteId) { this.suiteId = suiteId; }
  public int getTests() { return tests; }
  public void setTests(int tests) { this.tests = tests; }
  public int getFailures() { return failures; }
  public void setFailures(int failures) { this.failures = failures; }
  public String getDuration() { return duration; }
  public void setDuration(String duration) { this.duration = duration; }
}
