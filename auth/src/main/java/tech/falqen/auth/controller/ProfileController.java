package tech.falqen.auth.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tech.falqen.auth.dto.ProfileRequest;
import tech.falqen.auth.dto.ProfileResponse;
import tech.falqen.auth.service.ProfileService;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;


    @PostMapping("/profile")
    public ResponseEntity<ProfileResponse> createProfile(
            @Valid @RequestBody ProfileRequest profile) {

        ProfileResponse response = profileService.create(profile);
        return ResponseEntity.ok(response);

    }

    @PutMapping("/profile")
    public ResponseEntity<ProfileResponse> updateProfile(
            @Valid @RequestBody ProfileRequest profile) {
        ProfileResponse response = profileService.update(profile);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/profile")
    public ResponseEntity<ProfileResponse> getProfile() {
        ProfileResponse response = profileService.getProfile();
        return ResponseEntity.ok(response);
    }
}
