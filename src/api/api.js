import axios from "axios";
import { getAuth } from "../auth/auth";

export const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config) => {
  const auth = getAuth();
  if (auth?.token) config.headers.Authorization = `Bearer ${auth.token}`;
  return config;
});
