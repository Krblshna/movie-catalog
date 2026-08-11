import { authEndpoints } from "$/modules/auth/api/endpoints";
import {
  dispatchTokensRefreshed,
  expireAuthSession,
} from "$/config/auth/authEvents";
import type { AxiosError, AxiosRequestConfig } from "axios";
import { axios } from "../axios";
import { refreshTokens } from "./refreshTokens";
import type { RefreshedTokens } from "$/interfaces/api.interfaces";

interface AxiosExtendedRequestConfig extends AxiosRequestConfig {
  isRetry?: boolean;
}

let refreshPromise: Promise<RefreshedTokens> | null = null;

const getRefreshPromise = () => {
  if (!refreshPromise) {
    refreshPromise = refreshTokens()
      .then((tokens) => {
        dispatchTokensRefreshed(tokens);
        return tokens;
      })
      .catch((error) => {
        expireAuthSession();
        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

export const unauthenticatedRequestInterceptor = async (
  axiosError: AxiosError,
) => {
  const originalRequest = axiosError.config as AxiosExtendedRequestConfig;

  if (
    axiosError.response?.status !== 401 ||
    !axiosError.config ||
    originalRequest.isRetry ||
    originalRequest.url === authEndpoints.refresh() ||
    originalRequest.url === authEndpoints.login() ||
    originalRequest.url === authEndpoints.register()
  ) {
    return Promise.reject(axiosError);
  }

  if (!originalRequest.headers) {
    originalRequest.headers = {};
  }

  if (
    originalRequest.headers?.["Content-Type"] === "application/json" &&
    typeof originalRequest.data === "string"
  ) {
    originalRequest.data = JSON.parse(originalRequest.data);
  }

  const tokens = await getRefreshPromise();

  originalRequest.isRetry = true;
  originalRequest.headers.Authorization = `Bearer ${tokens.access}`;

  return await axios.request(originalRequest);
};
