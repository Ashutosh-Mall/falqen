package tech.falqen.auth.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import tech.falqen.auth.dto.ProfileRequest;
import tech.falqen.auth.dto.ProfileResponse;
import tech.falqen.auth.entity.Profile;
import tech.falqen.auth.entity.User;
import tech.falqen.auth.exception.ApiException;
import tech.falqen.auth.repository.ProfileRepository;
import tech.falqen.auth.repository.UserRepository;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final SecurityContext securityContext;
    private final UserRepository userRepository;

    public ProfileResponse create(ProfileRequest profile) {

        Long id = securityContext.getId();

        User savedUser = userRepository
                .findById(id)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));

        if (profileRepository.existsByUser_Id(id)) {
            throw new ApiException(
                    HttpStatus.CONFLICT, "Profile already exists"
            );
        }

        Profile userProfile = new Profile();

        userProfile.setAvatarUrl(profile.getAvatarUrl());
        userProfile.setBio(profile.getBio());
        userProfile.setFullName(profile.getFullName());
        userProfile.setUser(savedUser);

        Profile savedProfile = profileRepository.save(userProfile);

        return ProfileResponse.builder()
                .id(savedProfile.getId())
                .userId(savedUser.getId())
                .fullName(savedProfile.getFullName())
                .bio(savedProfile.getBio())
                .avatarUrl(savedProfile.getAvatarUrl())
                .createdAt(savedProfile.getCreatedAt())
                .updatedAt(savedProfile.getUpdatedAt())
                .build();
    }

    public ProfileResponse update(ProfileRequest profile) {

        Long userId = securityContext.getId();

        Profile userProfile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Profile not found"
                ));

        userProfile.setFullName(profile.getFullName());
        userProfile.setBio(profile.getBio());
        userProfile.setAvatarUrl(profile.getAvatarUrl());

        Profile updatedProfile = profileRepository.save(userProfile);

        return ProfileResponse.builder()
                .id(updatedProfile.getId())
                .userId(userId)
                .fullName(updatedProfile.getFullName())
                .bio(updatedProfile.getBio())
                .avatarUrl(updatedProfile.getAvatarUrl())
                .createdAt(updatedProfile.getCreatedAt())
                .updatedAt(updatedProfile.getUpdatedAt())
                .build();
    }

    public ProfileResponse getProfile() {

        Long userId = securityContext.getId();

        Profile userProfile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "Profile not found"
                ));

        return ProfileResponse.builder()
                .id(userProfile.getId())
                .userId(userId)
                .fullName(userProfile.getFullName())
                .bio(userProfile.getBio())
                .avatarUrl(userProfile.getAvatarUrl())
                .createdAt(userProfile.getCreatedAt())
                .updatedAt(userProfile.getUpdatedAt())
                .build();
    }
}