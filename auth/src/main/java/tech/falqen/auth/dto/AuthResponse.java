package tech.falqen.auth.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AuthResponse<T> {

    private T response;
    private String accessToken;
    private String refreshToken;
    private String tokenType;
    private Long expiresIn;
}