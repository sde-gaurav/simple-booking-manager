import axios from "axios";
import { Booking, CreateBookingData, ApiResponse } from "../types/booking";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(
      `Making ${config.method?.toUpperCase()} request to ${config.url}`
    );
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("Response error:", error);

    // Handle network errors
    if (!error.response) {
      throw new Error("Network error - please check your connection");
    }

    // Handle API errors
    const message = error.response.data?.message || "An error occurred";
    throw new Error(message);
  }
);

// API functions
export const bookingApi = {
  // Create a new booking
  createBooking: async (bookingData: CreateBookingData): Promise<Booking> => {
    try {
      const response = await api.post<ApiResponse<Booking>>(
        "/bookings",
        bookingData
      );

      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.message || "Failed to create booking");
      }

      return response.data.data;
    } catch (error: any) {
      console.error("Error creating booking:", error);
      throw error;
    }
  },

  // Get all bookings
  getAllBookings: async (): Promise<Booking[]> => {
    try {
      const response = await api.get<ApiResponse<Booking[]>>("/bookings");

      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.message || "Failed to fetch bookings");
      }

      return response.data.data;
    } catch (error: any) {
      console.error("Error fetching bookings:", error);
      throw error;
    }
  },
};

export default api;
