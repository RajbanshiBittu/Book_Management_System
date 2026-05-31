import API from "./api";
import toast from "react-hot-toast";

export const authService = {

  register: async (name, email, password, role="user") => {
    try {
      const response = await API.post("/api/auth/register", { name, email, password, role });
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.detail || "Registration failed");
      throw error;
    }
  },

  login: async (email, password) => {
    try {
      const response = await API.post("/api/auth/login", { email, password });
      // Token is automatically set as HTTP-only cookie by backend
      // No need to store in localStorage
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.detail || "Login failed");
      throw error;
    }
  },

  logout: async () => {
    try {
      await API.post("/api/auth/logout");
      return { success: true };
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  getProfile: async () => {
    try {
      const response = await API.get("/api/auth/profile");
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
};

export default authService;
