import axiosClient from './axiosClient';

export const getUsers = () => axiosClient.get('/api/users');
export const getStudents = () => axiosClient.get('/api/users/students');
export const lockUser = (id) => axiosClient.put(`/api/users/${id}/lock`);
export const unlockUser = (id) => axiosClient.put(`/api/users/${id}/unlock`);
export const changeUserRole = (id, role) =>
  axiosClient.put(`/api/users/${id}/role?role=${role}`);
export const createUser = (data) => axiosClient.post('/api/auth/register', data);
export const updateUser = (id, data) => axiosClient.put(`/api/users/${id}`, data);