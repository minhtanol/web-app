package com.school.video.service;

import com.school.video.dto.VideoResponse;
import com.school.video.dto.VideoUploadRequest;
import com.school.video.entity.Video;
import com.school.video.entity.VideoStatus;
import com.school.video.repository.VideoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;

import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class VideoService {

    private final VideoRepository videoRepository;
    private final S3Client s3Client;

    @Value("${cloudflare.r2.bucket-name}")
    private String bucketName;

    @Value("${cloudflare.r2.endpoint}")
    private String endpoint;

    public VideoResponse uploadVideo(MultipartFile file, VideoUploadRequest request) {
        // Tạo object key duy nhất
        String objectKey = "videos/" + UUID.randomUUID() + "-" + file.getOriginalFilename();

        // Upload lên R2
        try {
            s3Client.putObject(
                    PutObjectRequest.builder()
                            .bucket(bucketName)
                            .key(objectKey)
                            .contentType(file.getContentType())
                            .build(),
                    RequestBody.fromInputStream(file.getInputStream(), file.getSize())
            );
        } catch (IOException e) {
            throw new RuntimeException("Could not upload file", e);
        }

        // Tạo public URL (giả sử bucket public hoặc dùng Cloudflare custom domain)
        String url = endpoint + "/" + bucketName + "/" + objectKey;

        Video video = Video.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .objectKey(objectKey)
                .url(url)
                .teacherId(request.getTeacherId())
                .studentId(request.getStudentId())
                .status(VideoStatus.PENDING)
                .build();

        video = videoRepository.save(video);
        return mapToResponse(video);
    }

    public List<VideoResponse> getAllVideos() {
        return videoRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public VideoResponse getVideo(Long id) {
        Video video = videoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Video not found"));
        return mapToResponse(video);
    }

    public void deleteVideo(Long id) {
        Video video = videoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Video not found"));
        // Xóa trên R2
        s3Client.deleteObject(DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(video.getObjectKey())
                .build());
        videoRepository.delete(video);
    }

    public VideoResponse updateVideo(Long id, VideoUploadRequest request) {
        Video video = videoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Video not found"));
        video.setTitle(request.getTitle());
        video.setDescription(request.getDescription());
        // Không upload lại file, chỉ cập nhật metadata
        video = videoRepository.save(video);
        return mapToResponse(video);
    }

    public VideoResponse assignStudent(Long videoId, Long studentId) {
        Video video = videoRepository.findById(videoId)
                .orElseThrow(() -> new RuntimeException("Video not found"));
        video.setStudentId(studentId);
        video = videoRepository.save(video);
        return mapToResponse(video);
    }

    public VideoResponse approveVideo(Long videoId) {
        Video video = videoRepository.findById(videoId)
                .orElseThrow(() -> new RuntimeException("Video not found"));
        video.setStatus(VideoStatus.APPROVED);
        video = videoRepository.save(video);
        return mapToResponse(video);
    }

    public List<VideoResponse> getVideosByTeacher(Long teacherId) {
        return videoRepository.findByTeacherId(teacherId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<VideoResponse> getVideosByStudent(Long studentId) {
        List<Video> videos = videoRepository.findByStudentIdOrderByCreatedAtDesc(studentId);
        if (videos.isEmpty()) {
            return Collections.emptyList();
        }
        Video latest = videos.get(0); // video mới nhất
        return List.of(mapToResponse(latest));
    }

    public Resource streamVideo(Long videoId) {
        Video video = videoRepository.findById(videoId)
                .orElseThrow(() -> new RuntimeException("Video not found"));

        GetObjectRequest getObjectRequest = GetObjectRequest.builder()
                .bucket(bucketName)
                .key(video.getObjectKey())
                .build();

        InputStream inputStream = s3Client.getObject(getObjectRequest);
        return new InputStreamResource(inputStream);
    }

    private VideoResponse mapToResponse(Video video) {
        return VideoResponse.builder()
                .id(video.getId())
                .title(video.getTitle())
                .description(video.getDescription())
                .url(video.getUrl())
                .teacherId(video.getTeacherId())
                .studentId(video.getStudentId())
                .status(video.getStatus())
                .createdAt(video.getCreatedAt())
                .build();
    }
}