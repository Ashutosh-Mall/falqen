package tech.falqen.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tech.falqen.auth.entity.GithubRepository;

import java.util.List;
import java.util.Optional;
@Repository
public interface GithubRepositoryRepository extends JpaRepository<GithubRepository, Long> {

    Optional<GithubRepository> findByGithubRepoId(Long githubRepoId);

    List<GithubRepository> findByGithubAccount_Id(Long githubAccountId);

    boolean existsByGithubRepoId(Long githubRepoId);
}