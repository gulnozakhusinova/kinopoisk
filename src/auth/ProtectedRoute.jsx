import { useAuth } from "./AuthContext";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <h3>Нет доступа</h3>;
  }

  return children;
}

export default ProtectedRoute;