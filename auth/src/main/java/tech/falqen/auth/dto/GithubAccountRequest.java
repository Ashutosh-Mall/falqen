package tech.falqen.auth.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GithubAccountRequest {

    @NotBlank(message = "GitHub username is required")
    @Size(max = 100, message = "GitHub username cannot exceed 100 characters")
    private String githubUsername;
}