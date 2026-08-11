import { axios } from "$/config/axios";
import { scoreEndpoints } from "./endpoints";

const evaluate = async (movieId: number, score: number) => {
  return await axios.request({
    method: "POST",
    url: scoreEndpoints.evaluate(movieId),
    data: { score },
  });
};

export const scoreApi = {
  evaluate,
};
