import type { FilmType } from "$/interfaces/api.interfaces";
import type { ICountry } from "../api";

export interface IPreviewCard {
  id: number;
  image: string;
  name: string;
  rating: number;
  type: FilmType;
  countries: ICountry[];
  userLiked?: boolean | null;
  userScore?: number | null;
}
