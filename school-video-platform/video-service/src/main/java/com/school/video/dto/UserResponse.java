package com.school.video.dto;

import lombok.Data;

@Data
public class UserResponse {
    private Long id;
    private String username;
    private String email;
    private String role;   // ADMIN, TEACHER, STUDENT
    private boolean locked;
}