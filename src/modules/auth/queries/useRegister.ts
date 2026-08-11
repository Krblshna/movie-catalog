import { useMutation } from "@tanstack/react-query";
import {
  authApi,
  type RegistrationAxiosError,
  type RegistrationParams,
  type TokenResponse,
} from "../api";
import { useAuthentication } from "../handlers";
import { invalidateAuthQueries } from "../helpers/invalidateAuthQueries";

export const useRegister = (onSuccess?: () => void) => {
  const { login: onLogin } = useAuthentication();
  const {
    mutate: register,
    isPending,
    error,
    reset,
  } = useMutation<TokenResponse, RegistrationAxiosError, RegistrationParams>({
    mutationFn: (params) => authApi.register(params.data),
    onSuccess: (data) => {
      onLogin(data.access, data.refresh);
      onSuccess?.();
      invalidateAuthQueries();
    },
  });

  return {
    register,
    isPending,
    error: error?.response?.data?.errors,
    reset,
  };
};
