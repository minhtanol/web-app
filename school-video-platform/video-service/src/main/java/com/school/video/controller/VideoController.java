package com.school.video.controller;

import com.school.video.dto.VideoResponse;
import com.school.video.dto.VideoUploadRequest;
import com.school.video.service.VideoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/videos")
@RequiredArgsConstructor
public class VideoController {

    private final VideoService videoService;

    // Teacher upload video
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<VideoResponse> uploadVideo(
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam("teacherId") Long teacherId,
            @RequestParam(value = "studentId", required = false) Long studentId) {  // thêm dòng này

        VideoUploadRequest request = new VideoUploadRequest();
        request.setTitle(title);
        request.setDescription(description);
        request.setTeacherId(teacherId);
        request.setStudentId(studentId);  // thêm dòng này

        return ResponseEntity.ok(videoService.uploadVideo(file, request));
    }
    @GetMapping
    public ResponseEntity<List<VideoResponse>> getAllVideos() {
        return ResponseEntity.ok(videoService.getAllVideos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<VideoResponse> getVideo(@PathVariable Long id) {
        return ResponseEntity.ok(videoService.getVideo(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<VideoResponse> updateVideo(
            @PathVariable Long id,
            @RequestBody @Valid VideoUploadRequest request) {
        return ResponseEntity.ok(videoService.updateVideo(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVideo(@PathVariable Long id) {
        videoService.deleteVideo(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/assign/{studentId}")
    public ResponseEntity<VideoResponse> assignStudent(
            @PathVariable Long id,
            @PathVariable Long studentId) {
        return ResponseEntity.ok(videoService.assignStudent(id, studentId));
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<VideoResponse> approveVideo(@PathVariable Long id) {
        return ResponseEntity.ok(videoService.approveVideo(id));
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<VideoResponse>> getVideosByTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(videoService.getVideosByTeacher(teacherId));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<VideoResponse>> getVideosByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(videoService.getVideosByStudent(studentId));
    }
    @GetMapping("/{id}/stream")
    public ResponseEntity<Resource> streamVideo(@PathVariable Long id) {
        Resource resource = videoService.streamVideo(id);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM) // hoặc video/mp4 nếu biết chính xác
                .body(resource);
    }
}