import type { IMoviePreview } from "$/modules/catalog/api";

export interface IMoviePage extends IMoviePreview {
  ratingKinopoiskVoteCount: number;
  description: string;
  editorAnnotation: string;
  posterUrl: string;
}
