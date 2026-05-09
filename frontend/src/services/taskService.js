import axiosClient from "../api/axiosClient";

export const taskService = {
  getTasks: (params) => axiosClient.get("/tasks", { params }),
  createTask: (payload) => axiosClient.post("/tasks", payload),
  updateTask: (id, payload) => axiosClient.put(`/tasks/${id}`, payload),
  deleteTask: (id) => axiosClient.delete(`/tasks/${id}`),
  updateStatus: (id, status) => axiosClient.patch(`/tasks/${id}/status`, { status })
};
