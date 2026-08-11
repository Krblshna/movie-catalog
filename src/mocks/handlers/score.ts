import { http, HttpResponse, delay } from "msw";
import { API_URL } from "$/constants/env";
import { checkAuthorization } from "../helpers/auth";
import { setScoresInStorage } from "../helpers/score";
import type { ScoreRequestBody, ScoreRequestParams } from "../types";

export const scoreHandlers = [
  http.post<ScoreRequestParams, ScoreRequestBody>(
    `${API_URL}score/:movieId`,
    async ({ request, params }) => {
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

      const body = await request.json();
      const score = Number(body?.score);

      if (Number.isNaN(score)) {
        return HttpResponse.json(
          { errors: { message: "Некорректная оценка фильма" } },
          { status: 400 },
        );
      }

      setScoresInStorage(login, movieId, score);

      return HttpResponse.json(
        { result: "success", movieId, score },
        { status: 200 },
      );
    },
  ),
];
