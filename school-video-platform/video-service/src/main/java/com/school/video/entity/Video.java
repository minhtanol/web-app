package com.school.video.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "videos", schema = "video")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Video {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, unique = true, length = 255)
    private String objectKey;   // key lưu trên R2

    @Column(length = 500)
    private String url;         // public URL sau khi upload

    @Column(nullable = false, length = 50)
    private Long teacherId;     // ID của teacher (từ auth-service)

    @Column(length = 50)
    private Long studentId;     // ID của học sinh được gán (null nếu chưa gán)

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private VideoStatus status = VideoStatus.PENDING;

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