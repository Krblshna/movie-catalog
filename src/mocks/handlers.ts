import { authHandlers } from "./handlers/auth";
import { favoriteHandlers } from "./handlers/favorites";
import { moviesHandlers } from "./handlers/movies";
import { scoreHandlers } from "./handlers/score";

export const handlers = [
  ...favoriteHandlers,
  ...authHandlers,
  ...moviesHandlers,
  ...scoreHandlers,
];
