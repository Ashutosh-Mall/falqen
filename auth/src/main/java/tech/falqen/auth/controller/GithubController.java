package tech.falqen.auth.controller;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tech.falqen.auth.dto.GithubAccountRequest;
import tech.falqen.auth.dto.GithubAccountResponse;
import tech.falqen.auth.service.GithubService;

@RestController
@RequestMapping("/api/user")
@AllArgsConstructor
public class GithubController {

    private final GithubService githubService;

    @PostMapping("/github/account")
    public ResponseEntity<GithubAccountResponse> createGithubAccount(
            @Valid @RequestBody GithubAccountRequest githubAccountRequest) {

        GithubAccountResponse response =
                githubService.createAccount(githubAccountRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/github/account")
    public ResponseEntity<GithubAccountResponse> getGithubAccount() {

        GithubAccountResponse response = githubService.getAccount();

        return ResponseEntity.ok(response);
    }
}
