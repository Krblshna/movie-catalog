import { useMutation } from "@tanstack/react-query";
import {
  authApi,
  type LoginAxiosError,
  type LoginParams,
  type TokenResponse,
} from "../api";
import { useAuthentication } from "../handlers";
import { invalidateAuthQueries } from "../helpers/invalidateAuthQueries";

export const useLogin = (onSuccess?: () => void) => {
  const { login: onLogin } = useAuthentication();
  const {
    mutate: login,
    isPending,
    error,
    reset,
  } = useMutation<TokenResponse, LoginAxiosError, LoginParams>({
    mutationFn: (params) => authApi.login(params.data),
    onSuccess: (data) => {
      onLogin(data.access, data.refresh);
      onSuccess?.();
      invalidateAuthQueries();
    },
  });

  return {
    login,
    isPending,
    error: error?.response?.data?.errors,
    reset,
  };
};
