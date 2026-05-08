package com.school.evaluation.controller;

import com.school.evaluation.dto.EvaluationRequest;
import com.school.evaluation.dto.EvaluationResponse;
import com.school.evaluation.service.EvaluationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/evaluations")
@RequiredArgsConstructor
public class EvaluationController {

    private final EvaluationService evaluationService;

    @PostMapping
    public ResponseEntity<EvaluationResponse> createEvaluation(@Valid @RequestBody EvaluationRequest request) {
        return ResponseEntity.ok(evaluationService.createEvaluation(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EvaluationResponse> updateEvaluation(@PathVariable Long id,
                                                               @Valid @RequestBody EvaluationRequest request) {
        return ResponseEntity.ok(evaluationService.updateEvaluation(id, request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EvaluationResponse> getEvaluation(@PathVariable Long id) {
        return ResponseEntity.ok(evaluationService.getEvaluation(id));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<EvaluationResponse>> getStudentEvaluations(@PathVariable Long studentId) {
        return ResponseEntity.ok(evaluationService.getEvaluationsByStudent(studentId));
    }

    @GetMapping("/video/{videoId}")
    public ResponseEntity<List<EvaluationResponse>> getVideoEvaluations(@PathVariable Long videoId) {
        return ResponseEntity.ok(evaluationService.getEvaluationsByVideo(videoId));
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<EvaluationResponse>> getTeacherEvaluations(@PathVariable Long teacherId) {
        return ResponseEntity.ok(evaluationService.getEvaluationsByTeacher(teacherId));
    }
}