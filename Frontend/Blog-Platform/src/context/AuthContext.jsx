import { createContext, useContext, useState, useEffect } from "react";
import api from "../utils/api";

// ─────────────────────────────────────────────
// Auth Context
// ─────────────────────────────────────────────
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // initial hydration check

  // ── Hydrate from localStorage on first load ──
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        // Corrupted data — clear it
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  // ── Save to state + localStorage ──
  const saveAuth = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem("token", tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // ── Update user data in state + localStorage (e.g. after profile edit) ──
  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // ─────────────────────────────────────────────
  // Register a new user
  // ─────────────────────────────────────────────
  const register = async (name, email, password) => {
    const response = await api.post("/api/auth/register", {
      name,
      email,
      password,
    });
    const { user: userData, token: tokenData } = response.data;
    saveAuth(userData, tokenData);
    return response.data;
  };

  // ─────────────────────────────────────────────
  // Login an existing user
  // ─────────────────────────────────────────────
  const login = async (email, password) => {
    const response = await api.post("/api/auth/login", { email, password });
    const { user: userData, token: tokenData } = response.data;
    saveAuth(userData, tokenData);
    return response.data;
  };

  // ─────────────────────────────────────────────
  // Logout
  // ─────────────────────────────────────────────
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user,
    register,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// ─────────────────────────────────────────────
// Custom hook for easy consumption
// ─────────────────────────────────────────────
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an <AuthProvider>");
  }
  return context;
};

export default AuthContext;
