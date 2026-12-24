CREATE TABLE github_accounts (
                                 id BIGINT PRIMARY KEY AUTO_INCREMENT,
                                 user_id BIGINT NOT NULL,
                                 github_user_id BIGINT NOT NULL,
                                 github_username VARCHAR(100) NOT NULL,
                                 access_token VARCHAR(500) NOT NULL,

                                 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

                                 CONSTRAINT uk_github_user_id UNIQUE (github_user_id),
                                 CONSTRAINT uk_github_username UNIQUE (github_username),
                                 CONSTRAINT uk_github_account_user UNIQUE (user_id),

                                 CONSTRAINT fk_github_account_user
                                     FOREIGN KEY (user_id) REFERENCES users(id)
);