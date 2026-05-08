package com.school.evaluation.dto;

import com.school.evaluation.entity.CompletionLevel;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class EvaluationResponse {
    private Long id;
    private Long videoId;
    private Long studentId;
    private Long teacherId;
    private Double score;
    private String comment;
    private CompletionLevel completionLevel;
    private LocalDateTime createdAt;
}