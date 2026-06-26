package com.assigame.backend.controller;

import com.assigame.backend.model.User;
import com.assigame.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    public static class LoginRequest {
        public String email;
        public String password;
    }

    public static class RegisterRequest {
        public String email;
        public String role;
        public String shopName;
        public String bio;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request.email == null) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "L'adresse email est requise.");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<User> userOpt = userRepository.findByEmailIgnoreCase(request.email);
        if (userOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Utilisateur non trouvé avec cet email.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }

        User user = userOpt.get();
        if ("admin".equals(user.getRole())) {
            if (!"admin2026".equals(request.password)) {
                Map<String, String> response = new HashMap<>();
                response.put("error", "Mot de passe administrateur incorrect.");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", user);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/admin-login")
    public ResponseEntity<?> adminLogin(@RequestBody LoginRequest request) {
        if (request.email == null || !"admin@assigame.com".equalsIgnoreCase(request.email)) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Identifiant administrateur incorrect.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }

        if (!"admin2026".equals(request.password)) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Mot de passe administrateur incorrect. Utilisez 'admin2026'.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }

        Optional<User> adminOpt = userRepository.findById("usr_admin");
        if (adminOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Compte administrateur introuvable dans la base.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", adminOpt.get());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (request.email == null) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "L'email est requis.");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<User> existing = userRepository.findByEmailIgnoreCase(request.email);
        if (existing.isPresent()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Cet email est déjà enregistré.");
            return ResponseEntity.badRequest().body(response);
        }

        String role = request.role != null ? request.role : "visitor";
        String shopName = "merchant".equals(role) ? (request.shopName != null ? request.shopName : "Ma Boutique") : null;
        String bio = request.bio != null ? request.bio : "";
        String avatar = "merchant".equals(role) 
                ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" 
                : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150";

        String id = "usr_" + UUID.randomUUID().toString().substring(0, 8);
        String createdAt = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);

        User newUser = new User(id, request.email, role, shopName, avatar, bio, createdAt);
        userRepository.save(newUser);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", newUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
