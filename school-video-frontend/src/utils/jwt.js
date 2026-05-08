import { jwtDecode } from 'jwt-decode';

export const getUserFromToken = () => {
  const token = localStorage.getItem('accessToken');
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    return {
      id: decoded.userId,
      username: decoded.sub,
      role: decoded.role,
    };
  } catch {
    return null;
  }
};