package com.assigame.backend.repository;

import com.assigame.backend.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MessageRepository extends JpaRepository<Message, String> {
    List<Message> findBySenderIdOrReceiverId(String senderId, String receiverId);
}
