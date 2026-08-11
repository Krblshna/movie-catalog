import type { FilmType } from "$/interfaces/api.interfaces";
import type { ICountry, IGenre } from "$/modules/catalog/api";

export interface IMoviePageData {
  id: number;
  image: string;
  name: string;
  rating: number;
  type: FilmType;
  countries: ICountry[];
  genres: IGenre[];
  description: string;
  userLiked?: boolean | null;
  userScore?: number | null;
  ratingKinopoiskVoteCount: number;
}
