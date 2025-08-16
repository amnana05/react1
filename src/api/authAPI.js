const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const login = async ({ username, password }) => {
  // JSON Server supports query params to filter
  const url = `${API_BASE_URL}/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Không thể kết nối tới server');
  const users = await res.json();
  if (!users || users.length === 0) {
    throw new Error('Username hoặc password không đúng');
  }
  const user = users[0];
  const token = btoa(`${user.username}:${Date.now()}`); // fake token
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify({ id: user.id, username: user.username, role: user.role }));
  return { user, token };
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const isAuthenticated = () => !!localStorage.getItem('token');
