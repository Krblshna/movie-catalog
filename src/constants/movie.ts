import { FilmType } from "$/interfaces/api.interfaces";

export const FilmLabels = {
  [FilmType.FILM]: "Фильм",
  [FilmType.TV_SHOW]: "Шоу",
  [FilmType.TV_SERIES]: "Сериал",
  [FilmType.MINI_SERIES]: "Мини-сериал",
  [FilmType.ALL]: "Другое",
};
