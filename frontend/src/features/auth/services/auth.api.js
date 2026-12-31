import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/",
  withCredentials: true,
});


export const signup = async ({userName,email,password}) => {
  try {
    const res = await api.post("/api/auth/signup", {username:userName,email,password});
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};


export const login = async ({email,password}) => {
  try {
    const res = await api.post("/api/auth/login", {email,password});
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};


export const logout = async () => {
  try {
    const res = await api.get("/api/auth/logout");
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};


export const getMe = async () => {
  try {
    const res = await api.get("/api/auth/getMe");
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
