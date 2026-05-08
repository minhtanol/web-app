CREATE TABLE users (
                       id BIGSERIAL PRIMARY KEY,

                       username VARCHAR(50) NOT NULL UNIQUE,
                       email VARCHAR(100) NOT NULL UNIQUE,

                       password VARCHAR(255) NOT NULL,

                       role VARCHAR(20) NOT NULL,

                       locked BOOLEAN NOT NULL DEFAULT FALSE,

                       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                       updated_at TIMESTAMP
);

INSERT INTO users (
    username,
    email,
    password,
    role,
    locked
)
VALUES
    (
        'admin',
        'admin@school.com',
        '$2a$12$mPJ4ytZ66sKj8i5yB1VUoeD0h.yPYfCDRPDGdJH7KrqVFYn5gjYEO',
        'ADMIN',
        false
    ),
    (
        'teacher1',
        'teacher1@school.com',
        '$2a$12$mPJ4ytZ66sKj8i5yB1VUoeD0h.yPYfCDRPDGdJH7KrqVFYn5gjYEO',
        'TEACHER',
        false
    ),
    (
        'student1',
        'student1@school.com',
        '$2a$12$mPJ4ytZ66sKj8i5yB1VUoeD0h.yPYfCDRPDGdJH7KrqVFYn5gjYEO',
        'STUDENT',
        false
    );