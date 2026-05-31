import API from "./api";
import toast from "react-hot-toast";

export const bookService = {
  getAllBooks: async (page = 1, limit = 10) => {
    try {
      const response = await API.get(`/api/books?page=${page}&limit=${limit}`);
      return response.data.data;
    } catch (error) {
      toast.error("Failed to fetch books");
      throw error;
    }
  },

  getBookById: async (id) => {
    try {
      const response = await API.get(`/api/books/${id}`);
      return response.data.data;
    } catch (error) {
      toast.error("Failed to fetch book");
      throw error;
    }
  },

  createBook: async (bookData) => {
    try {
      const response = await API.post("/api/books", bookData);
      toast.success("Book created successfully");
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to create book");
      throw error;
    }
  },

  updateBook: async (id, bookData) => {
    try {
      const response = await API.put(`/api/books/${id}`, bookData);
      toast.success("Book updated successfully");
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to update book");
      throw error;
    }
  },

  deleteBook: async (id) => {
    try {
      await API.delete(`/api/books/${id}`);
      toast.success("Book deleted successfully");
    } catch (error) {
      toast.error("Failed to delete book");
      throw error;
    }
  },

  searchBooks: async (query, page = 1, limit = 10) => {
    try {
      const response = await API.get(`/api/books?search=${query}&page=${page}&limit=${limit}`);
      return response.data.data;
    } catch (error) {
      toast.error("Failed to search books");
      throw error;
    }
  },
};

export default bookService;
