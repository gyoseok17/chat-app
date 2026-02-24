package com.chatapp.dto.request;

import com.chatapp.domain.chatroom.RoomType;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

import java.util.List;

@Getter
public class CreateRoomRequest {

    private String name;

    @NotNull
    private RoomType type;

    @NotNull
    private List<Long> memberIds;
}
