const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

async function handleRes(res) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP error ${res.status}`);
  }
  return res.json();
}

export const fetchTasks = async () => {
  const res = await fetch(`${API_BASE_URL}/tasks?_sort=createdAt&_order=desc`);
  return handleRes(res);
};

export const createTask = async (task) => {
  const payload = { ...task, createdAt: new Date().toISOString() };
  const res = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleRes(res);
};

export const updateTask = async (id, updates) => {
  const res = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleRes(res);
};

export const deleteTask = async (id) => {
  const res = await fetch(`${API_BASE_URL}/tasks/${id}`, { method: 'DELETE' });
  if (!res.ok && res.status !== 200 && res.status !== 204) throw new Error(`Delete failed: ${res.status}`);
  return true;
};
