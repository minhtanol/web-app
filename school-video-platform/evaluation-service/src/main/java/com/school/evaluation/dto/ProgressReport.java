package com.school.evaluation.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProgressReport {
    private Long studentId;
    private long totalVideosAssigned;
    private long completedVideos;
    private double averageScore;
    private double completionPercentage;
}