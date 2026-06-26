package com.assigame.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Lob;
import jakarta.persistence.Column;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    private String id;
    private String email;
    private String role; // "visitor" | "merchant" | "admin"
    private String shopName;
    
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String avatar;
    
    @Column(length = 1000)
    private String bio;
    
    private String createdAt;

    public User() {
    }

    public User(String id, String email, String role, String shopName, String avatar, String bio, String createdAt) {
        this.id = id;
        this.email = email;
        this.role = role;
        this.shopName = shopName;
        this.avatar = avatar;
        this.bio = bio;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getShopName() { return shopName; }
    public void setShopName(String shopName) { this.shopName = shopName; }

    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
