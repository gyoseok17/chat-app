package com.chatapp.domain.chatroom;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ChatRoomRepository extends JpaRepository<ChatRoom, Long> {

    @Query("""
        SELECT r FROM ChatRoom r
        JOIN ChatRoomMember m ON m.room = r
        WHERE m.user.id = :userId
        ORDER BY r.createdAt DESC
        """)
    List<ChatRoom> findRoomsByUserId(@Param("userId") Long userId);

    @Query("""
        SELECT r FROM ChatRoom r
        JOIN ChatRoomMember m1 ON m1.room = r AND m1.user.id = :userId1
        JOIN ChatRoomMember m2 ON m2.room = r AND m2.user.id = :userId2
        WHERE r.type = 'DIRECT'
        """)
    Optional<ChatRoom> findDirectRoom(@Param("userId1") Long userId1, @Param("userId2") Long userId2);
}
