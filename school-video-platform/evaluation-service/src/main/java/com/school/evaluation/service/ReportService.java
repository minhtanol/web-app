package com.school.evaluation.service;

import com.school.evaluation.dto.ChartData;
import com.school.evaluation.dto.ProgressReport;
import com.school.evaluation.repository.EvaluationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final EvaluationRepository evaluationRepository;

    public ProgressReport getStudentProgress(Long studentId) {
        long totalVideos = evaluationRepository.countByStudentId(studentId);
        long completed = evaluationRepository.countCompletedByStudent(studentId);
        double avg = evaluationRepository.averageScoreByStudent(studentId) != null ?
                evaluationRepository.averageScoreByStudent(studentId) : 0.0;
        double percentage = totalVideos > 0 ? (completed * 100.0 / totalVideos) : 0.0;

        return ProgressReport.builder()
                .studentId(studentId)
                .totalVideosAssigned(totalVideos)
                .completedVideos(completed)
                .averageScore(Math.round(avg * 100.0) / 100.0)
                .completionPercentage(Math.round(percentage * 100.0) / 100.0)
                .build();
    }

    public List<ProgressReport> getAllStudentsProgress() {
        // Giả sử có danh sách tất cả sinh viên ID từ một dịch vụ khác.
        // Tạm thời lấy tất cả đánh giá để suy luận sinh viên duy nhất.
        // Sẽ hoàn thiện hơn ở Day 6 khi tích hợp auth-service.
        return new ArrayList<>();  // placeholder
    }

    public ChartData getScoreDistribution() {
        // Dữ liệu biểu đồ mẫu: có thể thay thế bằng truy vấn thực tế
        List<String> labels = List.of("0-2", "2-4", "4-6", "6-8", "8-10");
        List<Double> data = List.of(2.0, 5.0, 10.0, 8.0, 3.0);
        return ChartData.builder()
                .labels(labels)
                .data(data)
                .build();
    }
}