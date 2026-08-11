import type { IMoviePage } from "../api";
import type { IMoviePageData } from "./types";

export const movieAdapter = ({
  kinopoiskId,
  nameRu,
  nameEn,
  nameOriginal,
  countries,
  ratingKinopoisk,
  type,
  posterUrlPreview,
  genres,
  description,
  userLiked,
  userScore,
  ratingKinopoiskVoteCount,
}: IMoviePage): IMoviePageData => ({
  id: kinopoiskId,
  image: posterUrlPreview,
  name: (nameRu || nameEn || nameOriginal)!,
  rating: ratingKinopoisk,
  type: type,
  countries,
  genres,
  description,
  userLiked,
  userScore,
  ratingKinopoiskVoteCount,
});
