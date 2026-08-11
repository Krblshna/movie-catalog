import type { IMoviePreview } from "../api";
import type { IPreviewCard } from "./types";

export const catalogAdapter = ({
  kinopoiskId,
  nameRu,
  nameEn,
  nameOriginal,
  countries,
  ratingKinopoisk,
  type,
  posterUrlPreview,
  userLiked,
  userScore,
}: IMoviePreview): IPreviewCard => ({
  id: kinopoiskId,
  image: posterUrlPreview,
  name: (nameRu || nameEn || nameOriginal)!,
  rating: ratingKinopoisk,
  type: type,
  countries,
  userLiked,
  userScore,
});
