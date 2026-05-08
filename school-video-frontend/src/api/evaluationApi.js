import axiosClient from './axiosClient';

export const createEvaluation = (data) => axiosClient.post('/api/evaluations', data);
export const getStudentEvaluations = (studentId) => axiosClient.get(`/api/evaluations/student/${studentId}`);
export const getEvaluationById = (id) => axiosClient.get(`/api/evaluations/${id}`);
export const updateEvaluation = (id, data) => axiosClient.put(`/api/evaluations/${id}`, data);
export const getTeacherEvaluations = (teacherId) => axiosClient.get(`/api/evaluations/teacher/${teacherId}`);
export const getEvaluationsByVideo = (videoId) => axiosClient.get(`/api/evaluations/video/${videoId}`);