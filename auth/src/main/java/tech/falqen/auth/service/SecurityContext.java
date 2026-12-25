package tech.falqen.auth.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Service;
import tech.falqen.auth.exception.ApiException;

@Service
public class SecurityContext {

    public Long getId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (!(authentication instanceof JwtAuthenticationToken)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Invalid token");
        }

        JwtAuthenticationToken jwtAuth = (JwtAuthenticationToken) authentication;

        return jwtAuth.getToken().getClaim("id");

    }

    public String getEmail() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (!(authentication instanceof JwtAuthenticationToken)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Invalid token");
        }

        JwtAuthenticationToken jwtAuth = (JwtAuthenticationToken) authentication;

        return jwtAuth.getToken().getSubject();
    }
}
