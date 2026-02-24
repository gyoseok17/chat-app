package com.chatapp.domain.chatroom;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ChatRoomMemberRepository extends JpaRepository<ChatRoomMember, Long> {

    boolean existsByRoomIdAndUserId(Long roomId, Long userId);

    @Query("SELECT m FROM ChatRoomMember m JOIN FETCH m.user WHERE m.room.id = :roomId")
    List<ChatRoomMember> findByRoomIdWithUser(@Param("roomId") Long roomId);

    Optional<ChatRoomMember> findByRoomIdAndUserId(Long roomId, Long userId);
}
