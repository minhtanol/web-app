package com.school.evaluation.service;

import com.school.evaluation.dto.EvaluationRequest;
import com.school.evaluation.dto.EvaluationResponse;
import com.school.evaluation.entity.Evaluation;
import com.school.evaluation.repository.EvaluationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EvaluationService {

    private final EvaluationRepository evaluationRepository;

    public EvaluationResponse createEvaluation(EvaluationRequest request) {
        // Kiểm tra xem đã có đánh giá cho cặp student-video chưa
        Evaluation existing = evaluationRepository.findByStudentAndVideo(request.getStudentId(), request.getVideoId());
        if (existing != null) {
            throw new RuntimeException("Evaluation already exists for this student and video");
        }

        Evaluation evaluation = Evaluation.builder()
                .videoId(request.getVideoId())
                .studentId(request.getStudentId())
                .teacherId(request.getTeacherId())
                .score(request.getScore())
                .comment(request.getComment())
                .completionLevel(request.getCompletionLevel())
                .build();

        evaluation = evaluationRepository.save(evaluation);
        return mapToResponse(evaluation);
    }

    public EvaluationResponse updateEvaluation(Long id, EvaluationRequest request) {
        Evaluation evaluation = evaluationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Evaluation not found"));
        evaluation.setScore(request.getScore());
        evaluation.setComment(request.getComment());
        evaluation.setCompletionLevel(request.getCompletionLevel());
        // Không cho đổi videoId, studentId, teacherId (chỉ cập nhật nội dung)
        evaluation = evaluationRepository.save(evaluation);
        return mapToResponse(evaluation);
    }

    public void deleteEvaluation(Long id) {
        evaluationRepository.deleteById(id);
    }

    public EvaluationResponse getEvaluation(Long id) {
        Evaluation evaluation = evaluationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Evaluation not found"));
        return mapToResponse(evaluation);
    }

    public List<EvaluationResponse> getEvaluationsByStudent(Long studentId) {
        return evaluationRepository.findByStudentId(studentId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<EvaluationResponse> getEvaluationsByVideo(Long videoId) {
        return evaluationRepository.findByVideoId(videoId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private EvaluationResponse mapToResponse(Evaluation e) {
        return EvaluationResponse.builder()
                .id(e.getId())
                .videoId(e.getVideoId())
                .studentId(e.getStudentId())
                .teacherId(e.getTeacherId())
                .score(e.getScore())
                .comment(e.getComment())
                .completionLevel(e.getCompletionLevel())
                .createdAt(e.getCreatedAt())
                .build();
    }

    public List<EvaluationResponse> getEvaluationsByTeacher(Long teacherId) {
        return evaluationRepository.findByTeacherId(teacherId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
}