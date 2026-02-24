package com.chatapp.dto.response;

import com.chatapp.domain.chatroom.ChatRoom;
import com.chatapp.domain.chatroom.RoomType;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
public class ChatRoomResponse {
    private final Long id;
    private final String name;
    private final RoomType type;
    private final List<UserResponse> members;
    private final LocalDateTime createdAt;

    public ChatRoomResponse(ChatRoom room, List<UserResponse> members) {
        this.id = room.getId();
        this.name = room.getName();
        this.type = room.getType();
        this.members = members;
        this.createdAt = room.getCreatedAt();
    }
}
