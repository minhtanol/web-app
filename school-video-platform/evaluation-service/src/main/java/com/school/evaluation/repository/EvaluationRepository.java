package com.school.evaluation.repository;

import com.school.evaluation.entity.Evaluation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface EvaluationRepository extends JpaRepository<Evaluation, Long> {

    List<Evaluation> findByStudentId(Long studentId);
    List<Evaluation> findByVideoId(Long videoId);
    List<Evaluation> findByTeacherId(Long teacherId);

    @Query("SELECT e FROM Evaluation e WHERE e.studentId = :studentId AND e.videoId = :videoId")
    Evaluation findByStudentAndVideo(@Param("studentId") Long studentId, @Param("videoId") Long videoId);

    long countByStudentId(Long studentId);

    @Query("SELECT AVG(e.score) FROM Evaluation e WHERE e.studentId = :studentId")
    Double averageScoreByStudent(@Param("studentId") Long studentId);

    @Query("SELECT COUNT(e) FROM Evaluation e WHERE e.studentId = :studentId AND e.completionLevel = 'COMPLETED'")
    long countCompletedByStudent(@Param("studentId") Long studentId);
}