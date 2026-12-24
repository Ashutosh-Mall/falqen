package tech.falqen.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tech.falqen.auth.entity.GithubAccount;

import java.util.Optional;
@Repository
public interface GithubAccountRepository extends JpaRepository<GithubAccount, Long> {

    Optional<GithubAccount> findByUser_Id(Long userId);

    Optional<GithubAccount> findByGithubUsername(String githubUsername);

    Optional<GithubAccount> findByGithubUserId(Long githubUserId);

    boolean existsByUser_Id(Long userId);
}