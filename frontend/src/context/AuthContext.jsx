import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing admin session
  const checkAuth = async () => {
    try {
      const response = await api.get("/auth/me");
      setAdmin(response.data.admin);
    } catch (error) {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };
useEffect(() => {
  checkAuth();

  const handleSessionExpired = () => {
    setAdmin(null);
    setLoading(false);
  };

  window.addEventListener(
    "admin-session-expired",
    handleSessionExpired
  );

  return () => {
    window.removeEventListener(
      "admin-session-expired",
      handleSessionExpired
    );
  };
}, []);
  // Login
  const login = async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    setAdmin(response.data.admin);

    return response.data;
  };

  // Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setAdmin(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}