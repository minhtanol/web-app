package com.school.evaluation.dto;

import com.school.evaluation.entity.CompletionLevel;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EvaluationRequest {
    @NotNull
    private Long videoId;
    @NotNull
    private Long studentId;
    @NotNull
    private Long teacherId;
    private Double score;
    private String comment;
    @NotNull
    private CompletionLevel completionLevel;
}