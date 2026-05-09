import axiosClient from "../api/axiosClient";

export const authService = {
  register: (payload) => axiosClient.post("/auth/register", payload),
  login: (payload) => axiosClient.post("/auth/login", payload),
  me: () => axiosClient.get("/auth/me")
};
