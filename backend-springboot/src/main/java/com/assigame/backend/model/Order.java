package com.assigame.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Lob;
import jakarta.persistence.Column;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    private String id;
    private String productId;
    private String productTitle;
    private double productPrice;
    
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String productImageUrl;
    
    private String buyerId;
    private String buyerEmail;
    private String merchantId;
    private String merchantName;
    private int quantity;
    private double totalAmount;
    private String status; // "pending" | "shipped" | "completed" | "cancelled"
    private String paymentMethod;
    private String createdAt;

    public Order() {
    }

    public Order(String id, String productId, String productTitle, double productPrice, String productImageUrl, String buyerId, String buyerEmail, String merchantId, String merchantName, int quantity, double totalAmount, String status, String paymentMethod, String createdAt) {
        this.id = id;
        this.productId = productId;
        this.productTitle = productTitle;
        this.productPrice = productPrice;
        this.productImageUrl = productImageUrl;
        this.buyerId = buyerId;
        this.buyerEmail = buyerEmail;
        this.merchantId = merchantId;
        this.merchantName = merchantName;
        this.quantity = quantity;
        this.totalAmount = totalAmount;
        this.status = status;
        this.paymentMethod = paymentMethod;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getProductId() { return productId; }
    public void setProductId(String productId) { this.productId = productId; }

    public String getProductTitle() { return productTitle; }
    public void setProductTitle(String productTitle) { this.productTitle = productTitle; }

    public double getProductPrice() { return productPrice; }
    public void setProductPrice(double productPrice) { this.productPrice = productPrice; }

    public String getProductImageUrl() { return productImageUrl; }
    public void setProductImageUrl(String productImageUrl) { this.productImageUrl = productImageUrl; }

    public String getBuyerId() { return buyerId; }
    public void setBuyerId(String buyerId) { this.buyerId = buyerId; }

    public String getBuyerEmail() { return buyerEmail; }
    public void setBuyerEmail(String buyerEmail) { this.buyerEmail = buyerEmail; }

    public String getMerchantId() { return merchantId; }
    public void setMerchantId(String merchantId) { this.merchantId = merchantId; }

    public String getMerchantName() { return merchantName; }
    public void setMerchantName(String merchantName) { this.merchantName = merchantName; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }

    public double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(double totalAmount) { this.totalAmount = totalAmount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}
