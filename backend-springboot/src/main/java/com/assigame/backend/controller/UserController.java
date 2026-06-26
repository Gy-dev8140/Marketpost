package com.assigame.backend.controller;

import com.assigame.backend.model.User;
import com.assigame.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    public static class UpdateUserRequest {
        public String shopName;
        public String bio;
        public String avatar;
    }

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable String id, @RequestBody UpdateUserRequest request) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Utilisateur introuvable.");
            return ResponseEntity.status(404).body(response);
        }

        User user = userOpt.get();
        if (request.shopName != null) {
            user.setShopName(request.shopName);
        }
        if (request.bio != null) {
            user.setBio(request.bio);
        }
        if (request.avatar != null) {
            user.setAvatar(request.avatar);
        }

        userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", user);
        return ResponseEntity.ok(response);
    }
}
