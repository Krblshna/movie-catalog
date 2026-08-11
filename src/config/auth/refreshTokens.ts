import { authApi } from "$/modules/auth/api";
import storage from "../storage";

export const refreshTokens = async () => {
  const refreshToken = storage.getRefresh();
  return authApi.refresh({ refresh: refreshToken });
};
