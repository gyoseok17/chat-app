package com.chatapp.domain.message;

import com.chatapp.domain.user.User;
import com.chatapp.domain.user.UserService;
import com.chatapp.dto.response.MessageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms/{roomId}/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<MessageResponse>> getMessages(
            @PathVariable Long roomId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            Authentication auth) {
        User user = userService.findByUsername(auth.getName());
        return ResponseEntity.ok(messageService.getMessages(roomId, user.getId(), page, size));
    }
}
