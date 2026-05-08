CREATE TABLE video.videos (
                              id BIGSERIAL PRIMARY KEY,
                              title VARCHAR(200) NOT NULL,
                              description TEXT,
                              object_key VARCHAR(255) NOT NULL UNIQUE,
                              url VARCHAR(500),
                              teacher_id BIGINT NOT NULL,
                              student_id BIGINT,
                              status VARCHAR(20) DEFAULT 'PENDING',
                              created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                              updated_at TIMESTAMP
);