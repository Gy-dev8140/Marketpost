package com.assigame.backend.controller;

import com.assigame.backend.model.Message;
import com.assigame.backend.model.User;
import com.assigame.backend.repository.MessageRepository;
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
@RequestMapping("/api/messages")
public class MessageController {

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    public static class MessageSendRequest {
        public String senderId;
        public String receiverId;
        public String content;
        public String productId;
        public String productTitle;
    }

    @GetMapping
    public ResponseEntity<List<Message>> getMessages(@RequestParam String userId) {
        if (userId == null || userId.trim().isEmpty()) {
            return ResponseEntity.ok(new ArrayList<>());
        }

        List<Message> messages = messageRepository.findBySenderIdOrReceiverId(userId, userId);

        // Sort messages chronologically by creation date
        messages.sort((a, b) -> {
            if (a.getCreatedAt() == null || b.getCreatedAt() == null) return 0;
            return a.getCreatedAt().compareTo(b.getCreatedAt());
        });

        return ResponseEntity.ok(messages);
    }

    @PostMapping
    public ResponseEntity<?> sendMessage(@RequestBody MessageSendRequest request) {
        if (request.senderId == null || request.receiverId == null || request.content == null) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Les identifiants d'expéditeur, de destinataire et le message sont obligatoires.");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<User> senderOpt = userRepository.findById(request.senderId);
        Optional<User> receiverOpt = userRepository.findById(request.receiverId);

        if (senderOpt.isEmpty() || receiverOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Expéditeur ou destinataire introuvable.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        User sender = senderOpt.get();
        User receiver = receiverOpt.get();

        String id = "msg_" + UUID.randomUUID().toString().substring(0, 8);
        String createdAt = LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);

        Message message = new Message(
                id,
                sender.getId(),
                sender.getEmail(),
                sender.getRole(),
                receiver.getId(),
                receiver.getEmail(),
                receiver.getRole(),
                request.productId,
                request.productTitle,
                request.content,
                createdAt
        );

        messageRepository.save(message);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", message);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
