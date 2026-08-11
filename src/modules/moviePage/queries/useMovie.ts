import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { moviePageApi } from "../api/methods";
import { MoviePageQueries } from "./types";

export const useMovie = (id: number) => {
  const { data, error, isLoading } = useQuery({
    queryKey: [MoviePageQueries.MoviePage, id],
    queryFn: () => moviePageApi.getMovie(id),
    placeholderData: keepPreviousData,
    enabled: !Number.isNaN(id),
  });

  return {
    movie: data,
    error,
    isLoading,
  };
};
