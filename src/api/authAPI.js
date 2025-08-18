const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// Keys lưu token và user trong localStorage
export const TOKEN_KEY = 'tm_token';
export const USER_KEY = 'tm_user';

// Helpers
export const saveAuth = (user, token) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

export const clearAuth = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// Fake JWT generator (demo)
const createFakeToken = (user) => {
  const payload = btoa(JSON.stringify({ id: user.id, username: user.username, iat: Date.now() }));
  return `fake.${payload}.token`;
};

// Login với db.json (JSON Server)
export const login = async ({ username, password }) => {
  if (!username || username.trim().length < 3) {
    throw new Error('USERNAME_INVALID');
  }
  if (!password || password.length < 6) {
    throw new Error('PASSWORD_INVALID');
  }

  const url = `${API_BASE_URL}/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`;
  let resp;
  try {
    resp = await fetch(url);
  } catch (e) {
    const err = new TypeError('NETWORK');
    err.cause = e;
    throw err;
  }

  if (!resp.ok) {
    throw new Error(`HTTP_${resp.status}`);
  }

  const users = await resp.json();
  if (!Array.isArray(users) || users.length === 0) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const user = users[0];
  const token = createFakeToken(user);
  saveAuth(user, token);
  return { user, token };
};

// Logout
export const logout = () => {
  clearAuth();
};

export const isAuthenticated = () => Boolean(getToken());
