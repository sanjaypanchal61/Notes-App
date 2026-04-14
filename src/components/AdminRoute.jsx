import { Navigate } from "react-router-dom";
import { auth } from "../firebase/firebaseConfig";
import { ADMIN_EMAIL } from "../utils/adminConfig";

const AdminRoute = ({ children }) => {
  const user = auth.currentUser;

  if (!user) {
    return <Navigate to="/" />;
  }

  if (user.email !== ADMIN_EMAIL) {
    return <Navigate to="/notes" />;
  }

  return children;
};

export default AdminRoute;