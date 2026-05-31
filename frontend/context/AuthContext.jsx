"use client";

import { createContext, useContext, useEffect, useState } from "react";
import API from "@/services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is authenticated on mount by calling /api/auth/profile
  // If successful, user has a valid HTTP-only cookie
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await API.get("/api/auth/profile");
        setUser(response.data.data);
        setIsAuthenticated(true);
      } catch (error) {
        // No valid cookie or session
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      await API.post("/api/auth/login", { email, password });
      // Backend sets HTTP-only cookie, now fetch user profile
      const response = await API.get("/api/auth/profile");
      setUser(response.data.data);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      setIsAuthenticated(false);
      throw error;
    }
  };

  const register = async (name, email, password, role = "user") => {
    try {
      await API.post("/api/auth/register", { name, email, password, role });
      return true;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await API.post("/api/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Clear local state regardless of logout API result
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  
  // Extract role from user object, default to "user" if not present
  const role = context.user?.role || "user";
  
  return {
    ...context,
    role,
    isAdmin: role === "admin",
  };
}
