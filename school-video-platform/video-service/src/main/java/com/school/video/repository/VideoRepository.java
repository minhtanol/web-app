package com.school.video.repository;

import com.school.video.entity.Video;
import com.school.video.entity.VideoStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VideoRepository extends JpaRepository<Video, Long> {
    List<Video> findByTeacherId(Long teacherId);
    List<Video> findByStudentId(Long studentId);
    List<Video> findByStudentIdOrderByCreatedAtDesc(Long studentId); // thêm dòng này
    List<Video> findByStatus(VideoStatus status);
}