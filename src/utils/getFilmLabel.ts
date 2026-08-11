import { FilmLabels } from "$/constants/movie";
import { FilmType } from "$/interfaces/api.interfaces";

export const getFilmLabel = (filmType: FilmType) => {
  const label = FilmLabels[filmType];
  if (label) return label;
  return "Другое";
};
