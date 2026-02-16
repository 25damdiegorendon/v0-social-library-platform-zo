package com.letrasvivas.model;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class Comment {
    private String id;
    private String excerptId;
    private String userId;
    private String userName;
    private String userAvatar;
    private String content;
    private int likes;
    private LocalDateTime createdAt;
    private List<Comment> replies = new ArrayList<>();

    public Comment() {}

    public Comment(String id, String excerptId, String userId, String userName,
                   String userAvatar, String content, int likes, LocalDateTime createdAt) {
        this.id = id;
        this.excerptId = excerptId;
        this.userId = userId;
        this.userName = userName;
        this.userAvatar = userAvatar;
        this.content = content;
        this.likes = likes;
        this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getExcerptId() { return excerptId; }
    public void setExcerptId(String excerptId) { this.excerptId = excerptId; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
    public String getUserAvatar() { return userAvatar; }
    public void setUserAvatar(String userAvatar) { this.userAvatar = userAvatar; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public int getLikes() { return likes; }
    public void setLikes(int likes) { this.likes = likes; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public List<Comment> getReplies() { return replies; }
    public void setReplies(List<Comment> replies) { this.replies = replies; }
}
