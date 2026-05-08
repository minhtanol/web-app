package com.school.video.dto;

import com.school.video.entity.VideoStatus;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class VideoResponse {
    private Long id;
    private String title;
    private String description;
    private String url;
    private Long teacherId;
    private Long studentId;
    private VideoStatus status;
    private LocalDateTime createdAt;
}