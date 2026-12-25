package tech.falqen.auth.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class GithubAccountResponse {

    private Long githubUserId;
    private String githubUsername;
    private List<GithubRepositoryInfoResponse> repositories;
}