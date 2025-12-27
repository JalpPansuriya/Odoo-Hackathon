import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const hasToken = typeof window !== 'undefined' && Boolean(localStorage.getItem('authToken'));
  if (!hasToken) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
