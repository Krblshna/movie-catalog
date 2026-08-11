import {
  AUTH_SESSION_EXPIRED_EVENT,
  TOKENS_REFRESHED_EVENT,
} from "$/constants/api";
import { storageRefreshName, storageTokenName } from "$/constants/storage";
import type { RefreshedTokens } from "$/interfaces/api.interfaces";
import { invalidateAuthQueries } from "$/modules/auth/helpers/invalidateAuthQueries";
import { useLayoutEffect } from "react";
import { useLocalStorage } from "usehooks-ts";

export function useAuthSessionSync() {
  const [, setAccessToken] = useLocalStorage<string | null>(
    storageTokenName,
    "",
  );

  const [, setRefreshToken] = useLocalStorage<string | null>(
    storageRefreshName,
    "",
  );

  useLayoutEffect(() => {
    const onTokensRefreshed = (event: Event) => {
      const { detail } = event as CustomEvent<RefreshedTokens>;
      setAccessToken(detail.access);
      setRefreshToken(detail.refresh);
    };

    const onSessionExpired = () => {
      setAccessToken("");
      setRefreshToken("");
      invalidateAuthQueries();
    };

    window.addEventListener(TOKENS_REFRESHED_EVENT, onTokensRefreshed);
    window.addEventListener(AUTH_SESSION_EXPIRED_EVENT, onSessionExpired);

    return () => {
      window.removeEventListener(TOKENS_REFRESHED_EVENT, onTokensRefreshed);
      window.removeEventListener(AUTH_SESSION_EXPIRED_EVENT, onSessionExpired);
    };
  }, [setAccessToken, setRefreshToken]);
}
