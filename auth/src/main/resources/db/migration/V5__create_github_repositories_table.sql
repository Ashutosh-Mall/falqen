CREATE TABLE github_repositories (
                                     id BIGINT PRIMARY KEY AUTO_INCREMENT,

                                     github_account_id BIGINT NOT NULL,

                                     github_repo_id BIGINT NOT NULL,
                                     repository_name VARCHAR(255) NOT NULL,
                                     full_name VARCHAR(255) NOT NULL,
                                     description TEXT,
                                     repository_url VARCHAR(500) NOT NULL,

                                     is_private BOOLEAN NOT NULL DEFAULT FALSE,

                                     created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

                                     CONSTRAINT uk_github_repo_id UNIQUE (github_repo_id),

                                     CONSTRAINT fk_github_repository_account
                                         FOREIGN KEY (github_account_id)
                                             REFERENCES github_accounts(id)
                                             ON DELETE CASCADE
);