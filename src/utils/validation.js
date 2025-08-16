export const validateLogin = (data) => {
  const errors = {};
  if (!data.username || data.username.trim().length < 3) {
    errors.username = 'Username phải có ít nhất 3 ký tự';
  }
  if (!data.password || data.password.length < 6) {
    errors.password = 'Password phải có ít nhất 6 ký tự';
  }
  return errors;
};

export const validateTask = (data) => {
  const errors = {};
  if (!data.title || data.title.trim().length < 5) {
    errors.title = 'Title phải từ 5-100 ký tự';
  } else if (data.title.trim().length > 100) {
    errors.title = 'Title tối đa 100 ký tự';
  }
  if (data.description && data.description.length > 500) {
    errors.description = 'Description tối đa 500 ký tự';
  }
  if (!['todo', 'in-progress', 'completed'].includes(data.status)) {
    errors.status = 'Chọn trạng thái hợp lệ';
  }
  if (!['low', 'medium', 'high'].includes(data.priority)) {
    errors.priority = 'Chọn priority hợp lệ';
  }
  if (!data.dueDate) {
    errors.dueDate = 'Chọn due date';
  } else {
    const due = new Date(data.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (due < today) errors.dueDate = 'Due date không được trong quá khứ';
  }
  return errors;
};
