package com.assigame.backend.controller;

import com.assigame.backend.model.Message;
import com.assigame.backend.model.Order;
import com.assigame.backend.model.Product;
import com.assigame.backend.model.User;
import com.assigame.backend.repository.MessageRepository;
import com.assigame.backend.repository.OrderRepository;
import com.assigame.backend.repository.ProductRepository;
import com.assigame.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MessageRepository messageRepository;

    public static class OrderCreateRequest {
        public String productId;
        public String buyerId;
        public Integer quantity;
        public String paymentMethod;
    }

    public static class StatusUpdateRequest {
        public String status;
    }

    @GetMapping
    public ResponseEntity<List<Order>> getOrders(
            @RequestParam(required = false) String buyerId,
            @RequestParam(required = false) String merchantId) {

        List<Order> orders;
        if (buyerId != null && !buyerId.trim().isEmpty()) {
            orders = orderRepository.findByBuyerId(buyerId);
        } else if (merchantId != null && !merchantId.trim().isEmpty()) {
            orders = orderRepository.findByMerchantId(merchantId);
        } else {
            orders = orderRepository.findAll();
        }

        // Sort descending by date
        orders.sort((a, b) -> {
            if (a.getCreatedAt() == null || b.getCreatedAt() == null) return 0;
            return b.getCreatedAt().compareTo(a.getCreatedAt());
        });

        return ResponseEntity.ok(orders);
    }

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody OrderCreateRequest request) {
        if (request.productId == null || request.buyerId == null) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Les identifiants produit et acheteur sont obligatoires.");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<Product> productOpt = productRepository.findById(request.productId);
        if (productOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Produit non trouvé.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        Product product = productOpt.get();
        int quantity = request.quantity != null ? request.quantity : 1;

        if (product.getStock() < quantity) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Stock insuffisant. Seulement " + product.getStock() + " articles disponibles.");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<User> buyerOpt = userRepository.findById(request.buyerId);
        if (buyerOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Acheteur introuvable.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        User buyer = buyerOpt.get();

        // Decrement stock
        product.setStock(product.getStock() - quantity);
        productRepository.save(product);

        String id = "ord_" + UUID.randomUUID().toString().substring(0, 8);
        String createdAt = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        double totalAmount = product.getPrice() * quantity;

        Order order = new Order(
                id,
                product.getId(),
                product.getTitle(),
                product.getPrice(),
                product.getImageUrl(),
                buyer.getId(),
                buyer.getEmail(),
                product.getMerchantId(),
                product.getMerchantName(),
                quantity,
                totalAmount,
                "pending",
                request.paymentMethod != null ? request.paymentMethod : "Carte Bancaire",
                createdAt
        );

        orderRepository.save(order);

        // Send an automated greeting chat message from the merchant to the buyer
        String msgId = "msg_" + UUID.randomUUID().toString().substring(0, 8);
        String autoContent = "Merci pour votre achat de \"" + product.getTitle() + "\" ! Votre commande numéro " + order.getId() + " a bien été enregistrée et est en cours de préparation.";
        
        Message autoMsg = new Message(
                msgId,
                product.getMerchantId(),
                product.getMerchantName(),
                "merchant",
                buyer.getId(),
                buyer.getEmail(),
                buyer.getRole(),
                product.getId(),
                product.getTitle(),
                autoContent,
                LocalDateTime.now().plusSeconds(1).format(DateTimeFormatter.ISO_LOCAL_DATE_TIME)
        );

        messageRepository.save(autoMsg);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("order", order);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable String id, @RequestBody StatusUpdateRequest request) {
        Optional<Order> orderOpt = orderRepository.findById(id);
        if (orderOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Commande non trouvée.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        Order order = orderOpt.get();
        if (request.status != null) {
            order.setStatus(request.status);
        }

        orderRepository.save(order);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("order", order);
        return ResponseEntity.ok(response);
    }
}
