package com.school.evaluation.controller;

import com.school.evaluation.dto.ChartData;
import com.school.evaluation.dto.ProgressReport;
import com.school.evaluation.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/progress/{studentId}")
    public ResponseEntity<ProgressReport> getStudentProgress(@PathVariable Long studentId) {
        return ResponseEntity.ok(reportService.getStudentProgress(studentId));
    }

    @GetMapping("/chart/scores")
    public ResponseEntity<ChartData> getScoreChart() {
        return ResponseEntity.ok(reportService.getScoreDistribution());
    }
}