package com.chatapp.domain.message;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MessageRepository extends JpaRepository<Message, Long> {

    @Query("""
        SELECT m FROM Message m
        JOIN FETCH m.sender
        WHERE m.room.id = :roomId
        ORDER BY m.sentAt DESC
        """)
    Page<Message> findByRoomIdWithSender(@Param("roomId") Long roomId, Pageable pageable);
}
