import { useAuthentication } from "$/modules/auth/handlers";
import { useLikeStore } from "../store";

export const useIsFavoriteMovie = (
  movieId: number,
  serverState?: boolean | null,
) => {
  const { authenticated } = useAuthentication();
  const liked = useLikeStore((state) => !!state.likes[movieId]);
  if (authenticated) return serverState;
  return liked;
};
