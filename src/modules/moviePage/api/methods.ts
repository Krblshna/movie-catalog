import { axios } from "$/config/axios";
import { moviePageEndpoints } from "./endpoints";
import type { IMoviePage } from "./interfaces";

const getMovie = async (id: number, bypassMsw = false): Promise<IMoviePage> => {
  const { data } = await axios.request<IMoviePage>({
    method: "GET",
    url: moviePageEndpoints.getMovie(id),
    headers: { "x-bypass-msw": String(bypassMsw) },
  });
  return data;
};

export const moviePageApi = {
  getMovie,
};
