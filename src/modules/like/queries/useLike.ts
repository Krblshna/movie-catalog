import { useMutation } from "@tanstack/react-query";
import { likesApi } from "../api";

export const useLike = () => {
  const { mutateAsync, error, isPending } = useMutation({
    mutationFn: likesApi.like,
  });

  return {
    like: mutateAsync,
    error,
    isPending,
  };
};
