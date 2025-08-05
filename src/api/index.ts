import axios from "axios";

export const api_crud = axios.create({
  baseURL: import.meta.env.VITE_URL,
});
