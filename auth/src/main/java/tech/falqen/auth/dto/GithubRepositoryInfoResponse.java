package tech.falqen.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GithubRepositoryInfoResponse {

    private Long githubRepoId;
    private String name;
    private String fullName;
    private String description;
    private String repositoryUrl;
    private Boolean isPrivate;
}