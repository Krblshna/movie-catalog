import type { DefaultBodyType, HttpResponse } from "msw";

type AuthSuccess = {
  login: string;
  error?: never;
};

type AuthError = {
  login?: never;
  error: HttpResponse<DefaultBodyType>;
};

export type AuthResult = AuthSuccess | AuthError;

export enum LikeOperation {
  Added = "added",
  Removed = "removed",
}

export interface UserPageData {
  kinopoiskId: number;
  userLiked: boolean;
}

export interface ScoreRequestParams {
  movieId: string;
}
export interface ScoreRequestBody {
  score?: number;
}
