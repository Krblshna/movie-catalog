import { axios } from "$/config/axios";
import type { GetOneResponse } from "$/interfaces/api.interfaces";
import { authEndpoints } from "./endpoints";
import type {
  LoginData,
  RefreshData,
  RegistrationData,
  TokenResponse,
} from "./interfaces";

const login = async (loginData: LoginData): GetOneResponse<TokenResponse> => {
  const { data } = await axios.request<TokenResponse>({
    method: "POST",
    url: authEndpoints.login(),
    data: loginData,
  });
  return data;
};

const refresh = async (
  refreshData: RefreshData,
): GetOneResponse<TokenResponse> => {
  const { data } = await axios.request<TokenResponse>({
    method: "POST",
    url: authEndpoints.refresh(),
    data: refreshData,
  });
  return data;
};

const register = async (
  registrationData: RegistrationData,
): GetOneResponse<TokenResponse> => {
  const { data } = await axios.request<TokenResponse>({
    method: "POST",
    url: authEndpoints.register(),
    data: registrationData,
  });
  return data;
};

export const authApi = {
  login,
  refresh,
  register,
};
