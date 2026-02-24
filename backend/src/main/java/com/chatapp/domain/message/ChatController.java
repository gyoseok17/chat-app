package com.chatapp.domain.message;

import com.chatapp.dto.request.SendMessageRequest;
import com.chatapp.dto.response.MessageResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Slf4j
@Controller
@RequiredArgsConstructor
public class ChatController {

    private final MessageService messageService;
    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/chat/{roomId}")
    public void handleMessage(@DestinationVariable Long roomId,
                              @Payload SendMessageRequest request,
                              Principal principal) {
        log.debug("Message from {} to room {}: {}", principal.getName(), roomId, request.getContent());
        MessageResponse saved = messageService.save(roomId, principal.getName(), request.getContent());
        messagingTemplate.convertAndSend("/topic/chat/" + roomId, saved);
    }
}
