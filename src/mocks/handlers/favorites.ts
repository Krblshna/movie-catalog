import { http, HttpResponse, delay } from "msw";
import { API_URL } from "$/constants/env";
import {
  getFavoritesFromStorage,
  toggleFavoriteInStorage,
} from "../helpers/favorites";
import { checkAuthorization } from "../helpers/auth";

export const favoriteHandlers = [
  http.post(`${API_URL}favorites/:movieId`, async ({ request, params }) => {
    await delay(300);
    const movieId = Number(params.movieId);

    if (isNaN(movieId)) {
      return HttpResponse.json(
        { errors: { message: "Некорректный ID фильма" } },
        { status: 400 },
      );
    }

    const { login, error } = checkAuthorization(request);
    if (error) return error;

    const action = toggleFavoriteInStorage(login, movieId);

    return HttpResponse.json(
      {
        action,
      },
      { status: 200 },
    );
  }),

  http.get(`${API_URL}favorites`, async ({ request }) => {
    await delay(300);

    const { login, error } = checkAuthorization(request);
    if (error) return error;

    const allFavorites = getFavoritesFromStorage();
    const userFavorites = allFavorites[login] || [];

    return HttpResponse.json(
      {
        likes: userFavorites,
      },
      { status: 200 },
    );
  }),
];
