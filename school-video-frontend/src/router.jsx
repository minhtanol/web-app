import { createBrowserRouter, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import TeacherLayout from './layouts/TeacherLayout';
import StudentLayout from './layouts/StudentLayout';
import LoginPage from './pages/auth/LoginPage';
import UnauthorizedPage from './pages/common/UnauthorizedPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import AdminVideoListPage from './pages/admin/AdminVideoListPage';
import TeacherVideoListPage from './pages/teacher/TeacherVideoListPage';
import UploadVideoPage from './pages/teacher/UploadVideoPage';
import EvaluationFormPage from './pages/teacher/EvaluationFormPage';
import StudentVideoListPage from './pages/student/StudentVideoListPage';
import StudentEvaluationsPage from './pages/student/StudentEvaluationsPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/unauthorized',
    element: <UnauthorizedPage />,
  },
  // Teacher routes
  {
    path: '/teacher',
    element: (
      <ProtectedRoute allowedRoles={['TEACHER']}>
        <TeacherLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="videos" replace /> },
      { path: 'videos', element: <TeacherVideoListPage /> },
      { path: 'upload', element: <UploadVideoPage /> },
      { path: 'evaluation/:videoId', element: <EvaluationFormPage /> },
    ],
  },
  // Admin routes
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['ADMIN']}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="users" replace /> },
      { path: 'users', element: <UserManagementPage /> },
      { path: 'videos', element: <AdminVideoListPage /> },
    ],
  },
  // Student routes
  {
    path: '/student',
    element: (
      <ProtectedRoute allowedRoles={['STUDENT']}>
        <StudentLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="videos" replace /> },
      { path: 'videos', element: <StudentVideoListPage /> },
      { path: 'evaluations', element: <StudentEvaluationsPage /> },
    ],
  },
  {
    path: '/',
    element: <Navigate to="/login" />,
  },
]);