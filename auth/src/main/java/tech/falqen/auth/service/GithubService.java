package tech.falqen.auth.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

import org.springframework.web.client.RestClientException;
import tech.falqen.auth.dto.GithubAccountRequest;
import tech.falqen.auth.dto.GithubAccountResponse;
import tech.falqen.auth.dto.GithubRepositoryInfoResponse;
import tech.falqen.auth.dto.GithubUserResponse;
import tech.falqen.auth.dto.client.GithubRepositoryResponse;
import tech.falqen.auth.entity.GithubAccount;
import tech.falqen.auth.entity.GithubRepository;
import tech.falqen.auth.entity.User;
import tech.falqen.auth.exception.ApiException;
import tech.falqen.auth.repository.GithubAccountRepository;
import tech.falqen.auth.repository.UserRepository;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class GithubService {

    private final GithubAccountRepository githubAccountRepository;
    private final SecurityContext securityContext;
    private final UserRepository userRepository;
    private final RestClient restClient;

    @Transactional
    public GithubAccountResponse createAccount(GithubAccountRequest githubAccountRequest) {

        Long userId = securityContext.getId();

        User savedUser = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));

        if (githubAccountRepository.existsByUser_Id(userId)) {
            throw new ApiException(
                    HttpStatus.CONFLICT, "GitHub account already linked"
            );
        }

        String username = githubAccountRequest.getGithubUsername();

        GithubUserResponse response;

        try {
            response = restClient.get()
                    .uri("/users/{username}", username)
                    .retrieve()
                    .onStatus(
                            status -> status.value() == 404,
                            (request, apiResponse) -> {
                                throw new ApiException(
                                        HttpStatus.NOT_FOUND,
                                        "GitHub username does not exist"
                                );
                            }
                    )
                    .body(GithubUserResponse.class);

        } catch (ApiException e) {
            throw e;
        } catch (Exception e) {
            throw new ApiException(
                    HttpStatus.BAD_GATEWAY,
                    "Unable to verify GitHub account"
            );
        }

        if (response == null || response.getId() == null) {
            throw new ApiException(
                    HttpStatus.BAD_GATEWAY,
                    "Invalid GitHub API response"
            );
        }

        GithubAccount account = new GithubAccount();

        account.setUser(savedUser);
        account.setGithubUserId(response.getId());
        account.setGithubUsername(username);

        List<GithubRepositoryResponse> repositories =
                fetchUserRepositories(username);

        saveUserRepositories(account, repositories);

        GithubAccountResponse accountResponse = new GithubAccountResponse();

        accountResponse.setGithubUserId(account.getGithubUserId());
        accountResponse.setGithubUsername(account.getGithubUsername());

        List<GithubRepositoryInfoResponse> repositoryResponses =
                repositories.stream().map(repo -> {

                    GithubRepositoryInfoResponse repoResponse =
                            new GithubRepositoryInfoResponse();

                    repoResponse.setGithubRepoId(repo.getId());
                    repoResponse.setName(repo.getName());
                    repoResponse.setFullName(repo.getFullName());
                    repoResponse.setDescription(repo.getDescription());
                    repoResponse.setRepositoryUrl(repo.getRepositoryUrl());
                    repoResponse.setIsPrivate(repo.getIsPrivate());

                    return repoResponse;

                }).toList();

        accountResponse.setRepositories(repositoryResponses);

        return accountResponse;
    }


    @Transactional(readOnly = true)
    public GithubAccountResponse getAccount() {

        Long userId = securityContext.getId();

        GithubAccount account = githubAccountRepository
                .findByUser_Id(userId)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        "GitHub account not linked"
                ));

        GithubAccountResponse response = new GithubAccountResponse();

        response.setGithubUserId(account.getGithubUserId());
        response.setGithubUsername(account.getGithubUsername());

        List<GithubRepositoryInfoResponse> repositories =
                account.getRepositories().stream().map(repo -> {

                    GithubRepositoryInfoResponse repoResponse =
                            new GithubRepositoryInfoResponse();

                    repoResponse.setGithubRepoId(repo.getGithubRepoId());
                    repoResponse.setName(repo.getRepositoryName());
                    repoResponse.setFullName(repo.getFullName());
                    repoResponse.setDescription(repo.getDescription());
                    repoResponse.setRepositoryUrl(repo.getRepositoryUrl());
                    repoResponse.setIsPrivate(repo.getIsPrivate());

                    return repoResponse;

                }).toList();

        response.setRepositories(repositories);

        return response;
    }

    private List<GithubRepositoryResponse> fetchUserRepositories(String username) {

        try {
            GithubRepositoryResponse[] response = restClient.get()
                    .uri("/users/{username}/repos", username)
                    .retrieve()
                    .body(GithubRepositoryResponse[].class);

            return Arrays.asList(response);

        } catch (HttpClientErrorException.NotFound e) {
            throw new ApiException(HttpStatus.NOT_FOUND, "GitHub user not found");

        } catch (RestClientException e) {
            throw new ApiException(HttpStatus.BAD_GATEWAY, "Unable to fetch GitHub repositories");

        } finally {
            System.out.println("GitHub repository fetch operation completed.");
        }
    }

    private void saveUserRepositories(
            GithubAccount githubAccount,
            List<GithubRepositoryResponse> response) {

        for (GithubRepositoryResponse repoResponse : response) {

            GithubRepository repository = new GithubRepository();

            repository.setGithubAccount(githubAccount);
            repository.setGithubRepoId(repoResponse.getId());
            repository.setRepositoryName(repoResponse.getName());
            repository.setFullName(repoResponse.getFullName());
            repository.setDescription(repoResponse.getDescription());
            repository.setRepositoryUrl(repoResponse.getRepositoryUrl());
            repository.setIsPrivate(repoResponse.getIsPrivate());

            githubAccount.getRepositories().add(repository);
        }

        githubAccountRepository.save(githubAccount);
    }
}