package com.chatapp.dto.response;

import com.chatapp.domain.message.Message;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class MessageResponse {
    private final Long id;
    private final Long roomId;
    private final UserResponse sender;
    private final String content;
    private final LocalDateTime sentAt;

    public MessageResponse(Message message) {
        this.id = message.getId();
        this.roomId = message.getRoom().getId();
        this.sender = new UserResponse(message.getSender());
        this.content = message.getContent();
        this.sentAt = message.getSentAt();
    }
}
