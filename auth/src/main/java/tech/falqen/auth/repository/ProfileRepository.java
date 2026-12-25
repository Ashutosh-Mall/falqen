package tech.falqen.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tech.falqen.auth.entity.Profile;

import java.util.Optional;
@Repository
public interface ProfileRepository extends JpaRepository<Profile, Long> {

    Optional<Profile> findByUser_Id(Long userId);

    boolean existsByUser_Id(Long userId);

}