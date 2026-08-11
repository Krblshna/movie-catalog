import { useMutation } from "@tanstack/react-query";
import { scoreApi } from "../api";

export const useScore = (movieId: number) => {
  const { mutateAsync, error, isPending } = useMutation({
    mutationFn: (score: number) => scoreApi.evaluate(movieId, score),
  });

  return {
    evaluate: mutateAsync,
    error,
    isPending,
  };
};
