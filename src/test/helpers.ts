import { storageRefreshName, storageTokenName } from "$/constants/storage";
import { useLikeStore } from "$/modules/like/store";
import { useScoreStore } from "$/modules/score/store";
import { saveUserToStorage } from "$/mocks/helpers/auth";

export function resetStores() {
  useLikeStore.setState({ likes: {} });
  useScoreStore.setState({ scores: {} });
}

export function setAuthenticatedUser(
  login = "testuser",
  password = "password123",
) {
  saveUserToStorage(login, password, "Иванов Иван Иванович");
  localStorage.setItem(
    storageTokenName,
    JSON.stringify(`${login}-fake-jwt-access-token`),
  );
  localStorage.setItem(
    storageRefreshName,
    JSON.stringify(`${login}-fake-jwt-refresh-token`),
  );
}

export function isSvgFilled(container: HTMLElement) {
  const svg = container.querySelector("svg");
  return svg?.getAttribute("fill") !== "none" && !!svg?.getAttribute("fill");
}

export function getLikeButton(container: HTMLElement) {
  const svg = container.querySelector("svg.lucide-heart");
  if (!svg?.parentElement) {
    throw new Error("Like button not found");
  }
  return svg.parentElement;
}
