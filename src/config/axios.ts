import storage from "$/config/storage";
import { API_URL } from "$/constants/env";
import { headersJson } from "$/constants/headers";
import axiosInstance, { type AxiosRequestConfig } from "axios";
import { unauthenticatedRequestInterceptor } from "./auth/unauthenticatedRequestInterceptor";

export const axios = axiosInstance.create({
  baseURL: API_URL,
  headers: headersJson,
} as unknown as AxiosRequestConfig);

axios.interceptors.request.use((config) => {
  const token = storage.getToken();

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axios.interceptors.response.use(
  (response) => response,
  unauthenticatedRequestInterceptor,
);
