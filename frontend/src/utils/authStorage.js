export const authStorage = {
  setAuth({ token, user }) {
    localStorage.setItem("auth_token", token);
    localStorage.setItem("auth_user", JSON.stringify(user));
  },
  clearAuth() {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
  },
  getToken() {
    return localStorage.getItem("auth_token");
  },
  getUser() {
    const raw = localStorage.getItem("auth_user");
    return raw ? JSON.parse(raw) : null;
  }
};
