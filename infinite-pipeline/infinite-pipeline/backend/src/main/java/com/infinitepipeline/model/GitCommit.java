package com.infinitepipeline.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class GitCommit {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String hash;
  private String message;
  private String author;
  private String time;

  public Long getId() { return id; }
  public String getHash() { return hash; }
  public void setHash(String hash) { this.hash = hash; }
  public String getMessage() { return message; }
  public void setMessage(String message) { this.message = message; }
  public String getAuthor() { return author; }
  public void setAuthor(String author) { this.author = author; }
  public String getTime() { return time; }
  public void setTime(String time) { this.time = time; }
}
