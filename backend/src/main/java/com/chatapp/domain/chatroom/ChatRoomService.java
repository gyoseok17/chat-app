package com.chatapp.domain.chatroom;

import com.chatapp.domain.user.User;
import com.chatapp.domain.user.UserRepository;
import com.chatapp.dto.request.CreateRoomRequest;
import com.chatapp.dto.response.ChatRoomResponse;
import com.chatapp.dto.response.UserResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChatRoomService {

    private final ChatRoomRepository chatRoomRepository;
    private final ChatRoomMemberRepository chatRoomMemberRepository;
    private final UserRepository userRepository;

    public List<ChatRoomResponse> getMyRooms(Long userId) {
        List<ChatRoom> rooms = chatRoomRepository.findRoomsByUserId(userId);
        return rooms.stream()
                .map(room -> {
                    List<UserResponse> members = chatRoomMemberRepository
                            .findByRoomIdWithUser(room.getId())
                            .stream()
                            .map(m -> new UserResponse(m.getUser()))
                            .toList();
                    return new ChatRoomResponse(room, members);
                })
                .toList();
    }

    @Transactional
    public ChatRoomResponse createRoom(CreateRoomRequest request, User creator) {
        if (request.getType() == RoomType.DIRECT) {
            return createDirectRoom(request, creator);
        }
        return createGroupRoom(request, creator);
    }

    private ChatRoomResponse createDirectRoom(CreateRoomRequest request, User creator) {
        if (request.getMemberIds().size() != 1) {
            throw new IllegalArgumentException("Direct room requires exactly one other member");
        }
        Long otherId = request.getMemberIds().get(0);

        // 기존 DM 방이 있으면 반환
        return chatRoomRepository.findDirectRoom(creator.getId(), otherId)
                .map(existing -> {
                    List<UserResponse> members = chatRoomMemberRepository
                            .findByRoomIdWithUser(existing.getId())
                            .stream().map(m -> new UserResponse(m.getUser())).toList();
                    return new ChatRoomResponse(existing, members);
                })
                .orElseGet(() -> {
                    User other = userRepository.findById(otherId)
                            .orElseThrow(() -> new IllegalArgumentException("User not found: " + otherId));

                    ChatRoom room = chatRoomRepository.save(
                            ChatRoom.builder().type(RoomType.DIRECT).createdBy(creator).build()
                    );
                    chatRoomMemberRepository.save(ChatRoomMember.builder().room(room).user(creator).build());
                    chatRoomMemberRepository.save(ChatRoomMember.builder().room(room).user(other).build());

                    return new ChatRoomResponse(room, List.of(new UserResponse(creator), new UserResponse(other)));
                });
    }

    private ChatRoomResponse createGroupRoom(CreateRoomRequest request, User creator) {
        if (request.getName() == null || request.getName().isBlank()) {
            throw new IllegalArgumentException("Group room requires a name");
        }

        ChatRoom room = chatRoomRepository.save(
                ChatRoom.builder()
                        .name(request.getName())
                        .type(RoomType.GROUP)
                        .createdBy(creator)
                        .build()
        );
        chatRoomMemberRepository.save(ChatRoomMember.builder().room(room).user(creator).build());

        List<UserResponse> members = new java.util.ArrayList<>();
        members.add(new UserResponse(creator));

        for (Long memberId : request.getMemberIds()) {
            if (!memberId.equals(creator.getId())) {
                User member = userRepository.findById(memberId)
                        .orElseThrow(() -> new IllegalArgumentException("User not found: " + memberId));
                chatRoomMemberRepository.save(ChatRoomMember.builder().room(room).user(member).build());
                members.add(new UserResponse(member));
            }
        }

        return new ChatRoomResponse(room, members);
    }

    @Transactional
    public void addMember(Long roomId, Long userId, Long requesterId) {
        if (!chatRoomMemberRepository.existsByRoomIdAndUserId(roomId, requesterId)) {
            throw new IllegalArgumentException("Not a member of the room");
        }
        if (chatRoomMemberRepository.existsByRoomIdAndUserId(roomId, userId)) {
            throw new IllegalArgumentException("User is already a member");
        }

        ChatRoom room = chatRoomRepository.findById(roomId)
                .orElseThrow(() -> new IllegalArgumentException("Room not found: " + roomId));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userId));

        chatRoomMemberRepository.save(ChatRoomMember.builder().room(room).user(user).build());
    }

    public void validateMember(Long roomId, Long userId) {
        if (!chatRoomMemberRepository.existsByRoomIdAndUserId(roomId, userId)) {
            throw new IllegalArgumentException("Not a member of the room");
        }
    }

    public ChatRoom findById(Long roomId) {
        return chatRoomRepository.findById(roomId)
                .orElseThrow(() -> new IllegalArgumentException("Room not found: " + roomId));
    }
}
