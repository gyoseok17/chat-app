package com.chatapp.domain.chatroom;

import com.chatapp.domain.user.User;
import com.chatapp.domain.user.UserService;
import com.chatapp.dto.request.CreateRoomRequest;
import com.chatapp.dto.response.ChatRoomResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
public class ChatRoomController {

    private final ChatRoomService chatRoomService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<ChatRoomResponse>> getMyRooms(Authentication auth) {
        User user = userService.findByUsername(auth.getName());
        return ResponseEntity.ok(chatRoomService.getMyRooms(user.getId()));
    }

    @PostMapping
    public ResponseEntity<ChatRoomResponse> createRoom(@Valid @RequestBody CreateRoomRequest request,
                                                        Authentication auth) {
        User user = userService.findByUsername(auth.getName());
        return ResponseEntity.ok(chatRoomService.createRoom(request, user));
    }

    @PostMapping("/{roomId}/members")
    public ResponseEntity<Void> addMember(@PathVariable Long roomId,
                                           @RequestBody Map<String, Long> body,
                                           Authentication auth) {
        User requester = userService.findByUsername(auth.getName());
        chatRoomService.addMember(roomId, body.get("userId"), requester.getId());
        return ResponseEntity.ok().build();
    }
}
