import { useAuthentication } from "$/modules/auth/handlers";
import { useScoreStore } from "../store";

export const useGetMovieScore = (
  movieId: number,
  serverState?: number | null,
) => {
  const { authenticated } = useAuthentication();
  const score = useScoreStore((state) => state.scores[movieId] || 0);
  if (authenticated) return serverState || 0;
  return score;
};
