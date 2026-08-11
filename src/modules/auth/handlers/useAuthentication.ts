import { storageRefreshName, storageTokenName } from "$/constants/storage";
import { useLocalStorage } from "usehooks-ts";

export const useAuthentication = () => {
  const [accessToken, setAccessToken] = useLocalStorage<string | null>(
    storageTokenName,
    "",
  );

  const [refreshToken, setRefreshToken] = useLocalStorage<string | null>(
    storageRefreshName,
    "",
  );

  const login = (accessToken: string, refreshToken: string) => {
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
  };
  const logout = () => {
    setAccessToken("");
    setRefreshToken("");
  };

  return {
    authenticated: !!accessToken,
    login,
    logout,
    accessToken,
    refreshToken,
  };
};
