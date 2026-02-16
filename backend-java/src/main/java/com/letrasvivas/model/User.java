package com.letrasvivas.model;

import java.time.LocalDate;

public class User {
    private String id;
    private String name;
    private String email;
    private String avatar;
    private String role;
    private int excerptCount;
    private int commentCount;
    private LocalDate joinedAt;

    public User() {}

    public User(String id, String name, String email, String avatar, String role,
                int excerptCount, int commentCount, LocalDate joinedAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.avatar = avatar;
        this.role = role;
        this.excerptCount = excerptCount;
        this.commentCount = commentCount;
        this.joinedAt = joinedAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public int getExcerptCount() { return excerptCount; }
    public void setExcerptCount(int excerptCount) { this.excerptCount = excerptCount; }
    public int getCommentCount() { return commentCount; }
    public void setCommentCount(int commentCount) { this.commentCount = commentCount; }
    public LocalDate getJoinedAt() { return joinedAt; }
    public void setJoinedAt(LocalDate joinedAt) { this.joinedAt = joinedAt; }
}
