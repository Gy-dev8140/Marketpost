package com.assigame.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Column;

@Entity
@Table(name = "messages")
public class Message {

    @Id
    private String id;
    private String senderId;
    private String senderEmail;
    private String senderRole;
    private String receiverId;
    private String receiverEmail;
    private String receiverRole;
    private String productId;
    private String productTitle;
    
    @Column(length = 2000)
    private String content;
    
    private String createdAt;

    public Message() {
    }

    public Message(String id, String senderId, String senderEmail, String senderRole, String receiverId, String receiverEmail, String receiverRole, String productId, String productTitle, String content, String createdAt) {
        this.id = id;
        this.senderId = senderId;
        this.senderEmail = senderEmail;
        this.senderRole = senderRole;
        this.receiverId = receiverId;
        this.receiverEmail = receiverEmail;
        this.receiverRole = receiverRole;
        this.productId = productId;
        this.productTitle = productTitle;
        this.content = content;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getSenderId() { return senderId; }
    public void setSenderId(String senderId) { this.senderId = senderId; }

    public String getSenderEmail() { return senderEmail; }
    public void setSenderEmail(String senderEmail) { this.senderEmail = senderEmail; }

    public String getSenderRole() { return senderRole; }
    public void setSenderRole(String senderRole) { this.senderRole = senderRole; }

    public String getReceiverId() { return receiverId; }
    public void setReceiverId(String receiverId) { this.receiverId = receiverId; }

    public String getReceiverEmail() { return receiverEmail; }
    public void setReceiverEmail(String receiverEmail) { this.receiverEmail = receiverEmail; }

    public String getReceiverRole() { return receiverRole; }
    public void setReceiverRole(String receiverRole) { this.receiverRole = receiverRole; }

    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }

    public String getProductTitle() { return productTitle; }
    public void setProductTitle(String productTitle) { this.productTitle = productTitle; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
