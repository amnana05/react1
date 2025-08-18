import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // Xoá token khi logout
    navigate("/login"); // Điều hướng về Login
  };

  return (
    <div className="header">
      <span>Welcome, admin</span>
      <button onClick={handleLogout} className="logout-btn">
        Đăng xuất
      </button>
    </div>
  );
}

export default Header;
