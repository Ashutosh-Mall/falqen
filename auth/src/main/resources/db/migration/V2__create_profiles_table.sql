CREATE TABLE profiles (
                          id BIGINT PRIMARY KEY AUTO_INCREMENT,
                          user_id BIGINT NOT NULL,
                          full_name VARCHAR(100),
                          bio VARCHAR(500),
                          avatar_url VARCHAR(500),

                          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

                          CONSTRAINT uk_profiles_user_id UNIQUE (user_id),
                          CONSTRAINT fk_profiles_user
                              FOREIGN KEY (user_id) REFERENCES users(id)
);