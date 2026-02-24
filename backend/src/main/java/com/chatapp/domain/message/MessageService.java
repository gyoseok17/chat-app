package com.chatapp.domain.message;

import com.chatapp.domain.chatroom.ChatRoom;
import com.chatapp.domain.chatroom.ChatRoomService;
import com.chatapp.domain.user.User;
import com.chatapp.domain.user.UserService;
import com.chatapp.dto.response.MessageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MessageService {

    private final MessageRepository messageRepository;
    private final ChatRoomService chatRoomService;
    private final UserService userService;

    public List<MessageResponse> getMessages(Long roomId, Long userId, int page, int size) {
        chatRoomService.validateMember(roomId, userId);
        Page<Message> messages = messageRepository.findByRoomIdWithSender(
                roomId, PageRequest.of(page, size)
        );
        return messages.getContent().stream()
                .map(MessageResponse::new)
                .toList();
    }

    @Transactional
    public MessageResponse save(Long roomId, String username, String content) {
        User sender = userService.findByUsername(username);
        chatRoomService.validateMember(roomId, sender.getId());

        ChatRoom room = chatRoomService.findById(roomId);
        Message message = messageRepository.save(
                Message.builder().room(room).sender(sender).content(content).build()
        );
        return new MessageResponse(message);
    }
}
