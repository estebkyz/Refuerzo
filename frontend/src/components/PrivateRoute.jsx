import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../features/auth/authService';

function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;
