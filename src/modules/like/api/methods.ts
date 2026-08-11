import { axios } from "$/config/axios";
import { likeEndpoints } from "./endpoints";
import type { ILikeParams, ILikeResult } from "./interfaces";

const like = async ({ movieId }: ILikeParams) => {
  return await axios.request<ILikeResult>({
    method: "POST",
    url: likeEndpoints.like(movieId),
  });
};

export const likesApi = {
  like,
};
