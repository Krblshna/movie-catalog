import {
  AUTH_SESSION_EXPIRED_EVENT,
  TOKENS_REFRESHED_EVENT,
} from "$/constants/api";
import type { RefreshedTokens } from "$/interfaces/api.interfaces";

export function dispatchTokensRefreshed(tokens: RefreshedTokens) {
  window.dispatchEvent(
    new CustomEvent<RefreshedTokens>(TOKENS_REFRESHED_EVENT, {
      detail: tokens,
    }),
  );
}

export function expireAuthSession() {
  window.dispatchEvent(new Event(AUTH_SESSION_EXPIRED_EVENT));
}
