package com.school.evaluation.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "evaluations", schema = "evaluation")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Evaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long videoId;       // ID của video (từ video-service)

    @Column(nullable = false)
    private Long studentId;     // ID học sinh được đánh giá

    @Column(nullable = false)
    private Long teacherId;     // ID giáo viên tạo đánh giá

    @Column(precision = 5)
    private Double score;       // Điểm số (tối đa 10)

    @Column(length = 1000)
    private String comment;     // Nhận xét

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private CompletionLevel completionLevel = CompletionLevel.NOT_STARTED;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}