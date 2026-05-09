import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authService } from "../services/authService";
import { authStorage } from "../utils/authStorage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(authStorage.getUser());
  const [token, setToken] = useState(authStorage.getToken());
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setIsBootstrapping(false);
        return;
      }
      try {
        const response = await authService.me();
        setUser(response.data.data.user);
      } catch {
        authStorage.clearAuth();
        setUser(null);
        setToken(null);
      } finally {
        setIsBootstrapping(false);
      }
    };
    bootstrap();
  }, [token]);

  const login = ({ token: newToken, user: newUser }) => {
    authStorage.setAuth({ token: newToken, user: newUser });
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    authStorage.clearAuth();
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isBootstrapping,
      login,
      logout
    }),
    [user, token, isBootstrapping]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
