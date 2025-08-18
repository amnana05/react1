const BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const headers = () => ({
  'Content-Type': 'application/json',
});

export async function fetchTasks(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const url = `${BASE}/tasks${qs ? `?${qs}` : ''}`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    return await res.json();
  } catch (e) {
    if (e instanceof TypeError) throw new TypeError('NETWORK');
    throw e;
  }
}

export async function fetchCategories() {
  try {
    const res = await fetch(`${BASE}/categories`);
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    return await res.json();
  } catch (e) {
    if (e instanceof TypeError) throw new TypeError('NETWORK');
    throw e;
  }
}

export async function createTask(task) {
  try {
    const res = await fetch(`${BASE}/tasks`, { method: 'POST', headers: headers(), body: JSON.stringify(task) });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    return await res.json();
  } catch (e) {
    if (e instanceof TypeError) throw new TypeError('NETWORK');
    throw e;
  }
}

export async function updateTask(id, patch) {
  try {
    const res = await fetch(`${BASE}/tasks/${id}`, { method: 'PATCH', headers: headers(), body: JSON.stringify(patch) });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    return await res.json();
  } catch (e) {
    if (e instanceof TypeError) throw new TypeError('NETWORK');
    throw e;
  }
}

export async function deleteTask(id) {
  try {
    const res = await fetch(`${BASE}/tasks/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    return true;
  } catch (e) {
    if (e instanceof TypeError) throw new TypeError('NETWORK');
    throw e;
  }
}