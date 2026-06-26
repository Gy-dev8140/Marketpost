package com.assigame.backend.controller;

import com.assigame.backend.model.Product;
import com.assigame.backend.model.User;
import com.assigame.backend.repository.ProductRepository;
import com.assigame.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    public static class ProductCreateRequest {
        public String merchantId;
        public String title;
        public String description;
        public double price;
        public String category;
        public Integer stock;
        public String imageUrl;
    }

    @GetMapping
    public ResponseEntity<List<Product>> getProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String merchantId) {

        List<Product> products = productRepository.findAll();

        if (merchantId != null && !merchantId.trim().isEmpty()) {
            products = products.stream()
                    .filter(p -> merchantId.equals(p.getMerchantId()))
                    .collect(Collectors.toList());
        }

        if (category != null && !category.trim().isEmpty() && !"all".equalsIgnoreCase(category)) {
            products = products.stream()
                    .filter(p -> category.equalsIgnoreCase(p.getCategory()))
                    .collect(Collectors.toList());
        }

        if (search != null && !search.trim().isEmpty()) {
            String searchLower = search.toLowerCase();
            products = products.stream()
                    .filter(p -> p.getTitle().toLowerCase().contains(searchLower) ||
                            (p.getDescription() != null && p.getDescription().toLowerCase().contains(searchLower)))
                    .collect(Collectors.toList());
        }

        // Sort descending by date
        products.sort((a, b) -> {
            if (a.getCreatedAt() == null || b.getCreatedAt() == null) return 0;
            return b.getCreatedAt().compareTo(a.getCreatedAt());
        });

        return ResponseEntity.ok(products);
    }

    @PostMapping
    public ResponseEntity<?> createProduct(@RequestBody ProductCreateRequest request) {
        if (request.merchantId == null) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "L'identifiant commerçant est obligatoire.");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<User> merchantOpt = userRepository.findById(request.merchantId);
        if (merchantOpt.isEmpty() || !"merchant".equals(merchantOpt.get().getRole())) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Seul un commerçant enregistré peut publier un produit.");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
        }

        User merchant = merchantOpt.get();
        String merchantName = merchant.getShopName() != null ? merchant.getShopName() : merchant.getEmail();

        String id = "prod_" + UUID.randomUUID().toString().substring(0, 8);
        String createdAt = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);

        String imageUrl = request.imageUrl != null && !request.imageUrl.trim().isEmpty() 
                ? request.imageUrl 
                : "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600";

        Product product = new Product(
                id,
                request.merchantId,
                merchantName,
                request.title != null ? request.title : "Produit sans titre",
                request.description != null ? request.description : "",
                request.price,
                request.category != null ? request.category : "Autre",
                request.stock != null ? request.stock : 1,
                imageUrl,
                createdAt
        );

        productRepository.save(product);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("product", product);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProduct(@PathVariable String id, @RequestBody ProductCreateRequest request) {
        Optional<Product> productOpt = productRepository.findById(id);
        if (productOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Produit non trouvé.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        Product product = productOpt.get();
        if (request.title != null) product.setTitle(request.title);
        if (request.description != null) product.setDescription(request.description);
        if (request.price != 0) product.setPrice(request.price);
        if (request.category != null) product.setCategory(request.category);
        if (request.stock != null) product.setStock(request.stock);
        if (request.imageUrl != null) product.setImageUrl(request.imageUrl);

        productRepository.save(product);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("product", product);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable String id) {
        Optional<Product> productOpt = productRepository.findById(id);
        if (productOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Produit non trouvé.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        productRepository.deleteById(id);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Produit supprimé avec succès.");
        return ResponseEntity.ok(response);
    }
}
