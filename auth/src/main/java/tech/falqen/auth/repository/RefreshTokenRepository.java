package tech.falqen.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tech.falqen.auth.entity.RefreshToken;

import java.util.List;
import java.util.Optional;
@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {

    Optional<RefreshToken> findByToken(String token);

    List<RefreshToken> findByUser_Id(Long userId);

    List<RefreshToken> findByUser_IdAndRevokedFalse(Long userId);
}