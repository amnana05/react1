import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // Kiểm tra đã đăng nhập chưa
  return token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
