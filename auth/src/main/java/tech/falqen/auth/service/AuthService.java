package tech.falqen.auth.service;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tech.falqen.auth.dto.*;
import tech.falqen.auth.entity.RefreshToken;
import tech.falqen.auth.entity.Role;
import tech.falqen.auth.entity.User;
import tech.falqen.auth.exception.ApiException;
import tech.falqen.auth.repository.RefreshTokenRepository;
import tech.falqen.auth.repository.UserRepository;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtEncoder jwtEncoder;

    @Value("${jwt.access-token-expiration}")
    private Long accessTokenExpiration;

    @Value("${jwt.refresh-token-expiration}")
    private Long refreshTokenExpiration;

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ApiException(HttpStatus.CONFLICT, "Email already exists");
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new ApiException(HttpStatus.CONFLICT, "Username already exists");
        }

        User user = new User();

        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setRole(Role.USER);
        User savedUser = userRepository.save(user);

        String accessToken = generateAccessToken(savedUser);
        String refreshToken = generateRefreshToken(savedUser);

        UserResponse userResponse = buildUserResponse(savedUser);

        return AuthResponse.builder()
                .response(userResponse)
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(accessTokenExpiration)
                .build();

    }

    @Transactional
    public AuthResponse login(LoginRequest request) {

        User savedUser = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"
                ));

        if (!passwordEncoder.matches(request.getPassword(), savedUser.getPassword())) {
            throw new ApiException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        if (!savedUser.getEnabled()) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    "Account is disabled"
            );
        }

        String accessToken = generateAccessToken(savedUser);
        String refreshToken = generateRefreshToken(savedUser);

        UserResponse userResponse = buildUserResponse(savedUser);

        return AuthResponse.builder()
                .response(userResponse)
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(accessTokenExpiration)
                .build();
    }

    @Transactional
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        RefreshToken oldToken = refreshTokenRepository.findByToken(request.getRefreshToken())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid refresh token"
                ));

        if (oldToken.getRevoked()) {
            throw new ApiException(
                    HttpStatus.UNAUTHORIZED,
                    "Refresh token already used"
            );
        }

        if (oldToken.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new ApiException(
                    HttpStatus.UNAUTHORIZED,
                    "Refresh token expired"
            );
        }

        User user = oldToken.getUser();

        oldToken.setRevoked(true);
        refreshTokenRepository.save(oldToken);

        String accessToken = generateAccessToken(user);
        String refreshToken = generateRefreshToken(user);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(accessTokenExpiration)
                .build();

    }

    private String generateAccessToken(User user) {
        Instant now = Instant.now();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("falqen-auth")
                .issuedAt(now)
                .expiresAt(now.plusMillis(accessTokenExpiration))
                .subject(user.getEmail())
                .claim("role", user.getRole().name())
                .claim("id", user.getId())
                .build();

        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();

        return jwtEncoder.encode(
                JwtEncoderParameters.from(header,claims)
        ).getTokenValue();

    }

    private String generateRefreshToken(User user) {

        String token = UUID.randomUUID().toString();
        LocalDateTime now = LocalDateTime.now();

        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setToken(token);
        refreshToken.setUser(user);
        refreshToken.setExpiresAt(now.plus(refreshTokenExpiration, ChronoUnit.MILLIS));
        refreshToken.setRevoked(false);
        refreshTokenRepository.save(refreshToken);

        return token;
    }

    private UserResponse buildUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .build();
    }
}
