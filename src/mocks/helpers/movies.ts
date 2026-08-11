import type { ICatalog } from "$/modules/catalog/api";
import type { IMoviePage } from "$/modules/moviePage/api";
import { getUserFavorites } from "./favorites";
import { getUserScores } from "./score";

export const enrichCatalogData = (data: ICatalog, login: string) => {
  const userFavorites = getUserFavorites(login);
  const userScores = getUserScores(login);
  data.items = data.items.map((moviePreview) => ({
    ...moviePreview,
    userLiked: userFavorites.has(moviePreview.kinopoiskId),
    userScore: userScores[moviePreview.kinopoiskId] || 0,
  }));
  return data;
};

export const enrichMoviePageData = (data: IMoviePage, login: string) => {
  const userFavorites = getUserFavorites(login);
  const userScores = getUserScores(login);
  return {
    ...data,
    userLiked: userFavorites.has(data.kinopoiskId),
    userScore: userScores[data.kinopoiskId] || 0,
  };
};
