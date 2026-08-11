import type { FilmType } from "$/interfaces/api.interfaces";

export interface ICountry {
  country: string;
}

export interface IGenre {
  genre: string;
}

export interface IMoviePreview {
  kinopoiskId: number;
  imdbId?: string | null;
  nameRu?: string | null;
  nameEn?: string | null;
  nameOriginal?: string | null;
  countries: ICountry[];
  genres: IGenre[];
  ratingKinopoisk: number;
  ratingImdb?: number | null;
  year: number;
  type: FilmType;
  posterUrl: string;
  posterUrlPreview: string;
  userLiked: boolean | null;
  userScore: number | null;
}

export interface ICatalog {
  total: number;
  totalPages: number;
  items: IMoviePreview[];
}
