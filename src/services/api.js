import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// =========================
// Response Interceptor
// =========================

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      throw new Error(
        error.response.data?.detail || "Request failed."
      );
    }

    if (error.request) {
      throw new Error(
        "Unable to connect to the server."
      );
    }

    throw new Error(error.message);
  }
);

// =========================
// API Calls
// =========================

export const compareProfiles = async ({
  username1,
  username2,
  mode,
}) => {
  const response = await api.post("/compare", {
    username1,
    username2,
    mode,
  });

  return response.data;
};

export const getProfile = async (username) => {
  const response = await api.get(`/profile/${username}`);

  return response.data;
};

export default api;