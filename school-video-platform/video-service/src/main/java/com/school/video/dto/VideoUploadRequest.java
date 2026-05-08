package com.school.video.dto;

import lombok.Data;

@Data
public class VideoUploadRequest {
    private String title;
    private String description;
    private Long teacherId;
    private Long studentId;   // thêm dòng này
}