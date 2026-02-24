package com.chatapp.dto.response;

import com.chatapp.domain.user.User;
import lombok.Getter;

@Getter
public class AuthResponse {
    private final String token;
    private final UserResponse user;

    public AuthResponse(String token, User user) {
        this.token = token;
        this.user = new UserResponse(user);
    }
}
