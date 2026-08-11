import { LikeOperation } from "$/modules/like/constants";

export const getFavoritesFromStorage = (): Record<string, number[]> => {
  const favorites = localStorage.getItem("mock_favorites");
  return favorites ? JSON.parse(favorites) : {};
};

export const getUserFavorites = (login: string): Set<number> => {
  const parsedFavorites = getFavoritesFromStorage();

  if (!parsedFavorites[login]) {
    parsedFavorites[login] = [];
  }

  return new Set(parsedFavorites[login]);
};

export const toggleFavoriteInStorage = (
  login: string,
  movieId: number,
): LikeOperation => {
  const allFavorites = getFavoritesFromStorage();

  if (!allFavorites[login]) {
    allFavorites[login] = [];
  }

  const movieIndex = allFavorites[login].indexOf(movieId);
  let action: LikeOperation;

  if (movieIndex !== -1) {
    allFavorites[login] = allFavorites[login].filter((id) => id !== movieId);
    action = LikeOperation.Removed;
  } else {
    allFavorites[login].push(movieId);
    action = LikeOperation.Added;
  }

  localStorage.setItem("mock_favorites", JSON.stringify(allFavorites));

  return action;
};
