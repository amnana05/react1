const API_URL = "http://localhost:3001/users";

export const login = async (username, password) => {
  const res = await fetch(`${API_URL}?username=${username}&password=${password}`);
  const data = await res.json();
  if (data.length > 0) {
    return { success: true, user: data[0] };
  }
  return { success: false, message: "Sai tài khoản hoặc mật khẩu" };
};
