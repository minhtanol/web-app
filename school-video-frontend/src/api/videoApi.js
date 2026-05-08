import axiosClient from './axiosClient';

export const uploadVideo = (formData) =>
  axiosClient.post('/api/videos', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const getTeacherVideos = (teacherId) =>
  axiosClient.get(`/api/videos/teacher/${teacherId}`);

export const getAllVideos = () => axiosClient.get('/api/videos');

export const assignVideoToStudent = (videoId, studentId) =>
  axiosClient.put(`/api/videos/${videoId}/assign/${studentId}`);

export const deleteVideo = (videoId) =>
  axiosClient.delete(`/api/videos/${videoId}`);

export const approveVideo = (videoId) =>
  axiosClient.put(`/api/videos/${videoId}/approve`);

export const getStudentVideos = (studentId) =>
  axiosClient.get(`/api/videos/student/${studentId}`);