CREATE TABLE evaluation.evaluations (
                                        id BIGSERIAL PRIMARY KEY,
                                        video_id BIGINT NOT NULL,
                                        student_id BIGINT NOT NULL,
                                        teacher_id BIGINT NOT NULL,
                                        score DOUBLE PRECISION,
                                        comment VARCHAR(1000),
                                        completion_level VARCHAR(20) NOT NULL DEFAULT 'NOT_STARTED',
                                        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                                        updated_at TIMESTAMP
);