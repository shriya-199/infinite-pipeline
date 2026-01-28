package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class DockerImage {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String name;
  private String tag;
  private String size;
  private String status;
  private String lastBuild;
  private String digest;

  public Long getId() { return id; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getTag() { return tag; }
  public void setTag(String tag) { this.tag = tag; }
  public String getSize() { return size; }
  public void setSize(String size) { this.size = size; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getLastBuild() { return lastBuild; }
  public void setLastBuild(String lastBuild) { this.lastBuild = lastBuild; }
  public String getDigest() { return digest; }
  public void setDigest(String digest) { this.digest = digest; }
}
