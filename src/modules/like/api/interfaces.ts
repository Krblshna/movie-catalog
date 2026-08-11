import type { LikeOperation } from "../constants";

export interface ILikeResult {
  action: LikeOperation;
}

export interface ILikeParams {
  movieId: number;
  userLiked: boolean;
}
