import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

// API login: kiểm tra username & password trong db.json
export const login = async (username, password) => {
  try {
    const res = await axios.get(`${API_URL}/users`, {
      params: { username, password }
    });
    if (res.data.length > 0) {
      return res.data[0]; // trả về user đầu tiên
    } else {
      return null; // không đúng username/password
    }
  } catch (error) {
    throw new Error("Không thể kết nối đến server");
  }
};

// API lấy tất cả tasks
export const getTasks = async () => {
  const res = await axios.get(`${API_URL}/tasks`);
  return res.data;
};

// API thêm task
export const addTask = async (task) => {
  const res = await axios.post(`${API_URL}/tasks`, task);
  return res.data;
};

// API cập nhật task
export const updateTask = async (id, updatedTask) => {
  const res = await axios.put(`${API_URL}/tasks/${id}`, updatedTask);
  return res.data;
};

// API xóa task
export const deleteTask = async (id) => {
  await axios.delete(`${API_URL}/tasks/${id}`);
};
