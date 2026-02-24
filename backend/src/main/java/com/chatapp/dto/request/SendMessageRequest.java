package com.chatapp.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;

@Getter
public class SendMessageRequest {

    @NotBlank
    private String content;
}
