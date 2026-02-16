package com.letrasvivas.model;

import java.time.LocalDate;
import java.util.List;

public class Excerpt {
    private String id;
    private String title;
    private String author;
    private String text;
    private String genre;
    private List<String> tags;
    private String submittedBy;
    private LocalDate createdAt;
    private String status;
    private double communityScore;
    private double curatorScore;
    private int commentCount;
    private int viewCount;
    private boolean featured;
    private Interpretation interpretation;

    public Excerpt() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public List<String> getTags() { return tags; }
    public void setTags(List<String> tags) { this.tags = tags; }
    public String getSubmittedBy() { return submittedBy; }
    public void setSubmittedBy(String submittedBy) { this.submittedBy = submittedBy; }
    public LocalDate getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDate createdAt) { this.createdAt = createdAt; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public double getCommunityScore() { return communityScore; }
    public void setCommunityScore(double communityScore) { this.communityScore = communityScore; }
    public double getCuratorScore() { return curatorScore; }
    public void setCuratorScore(double curatorScore) { this.curatorScore = curatorScore; }
    public int getCommentCount() { return commentCount; }
    public void setCommentCount(int commentCount) { this.commentCount = commentCount; }
    public int getViewCount() { return viewCount; }
    public void setViewCount(int viewCount) { this.viewCount = viewCount; }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public Interpretation getInterpretation() { return interpretation; }
    public void setInterpretation(Interpretation interpretation) { this.interpretation = interpretation; }
}
