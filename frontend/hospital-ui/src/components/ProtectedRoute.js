import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const credentials = localStorage.getItem('credentials');
  return credentials ? children : <Navigate to="/login" replace />;
}
