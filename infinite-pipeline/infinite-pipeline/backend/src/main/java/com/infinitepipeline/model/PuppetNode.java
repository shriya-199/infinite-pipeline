package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class PuppetNode {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String nodeId;
  private String status;
  private String lastRun;
  private String drift;

  public Long getId() { return id; }
  public String getNodeId() { return nodeId; }
  public void setNodeId(String nodeId) { this.nodeId = nodeId; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getLastRun() { return lastRun; }
  public void setLastRun(String lastRun) { this.lastRun = lastRun; }
  public String getDrift() { return drift; }
  public void setDrift(String drift) { this.drift = drift; }
}
