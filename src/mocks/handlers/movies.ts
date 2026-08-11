import { API_URL } from "$/constants/env";
import { delay, http, HttpResponse, passthrough } from "msw";
import { catalogApi } from "$/modules/catalog/api";
import { moviePageApi } from "$/modules/moviePage/api";
import { get, set } from "idb-keyval";
import { checkAuthorization } from "../helpers/auth";
import { enrichCatalogData, enrichMoviePageData } from "../helpers/movies";
import { DEFAULT_INIT_PAGE, DEFAULT_SORT } from "$/modules/catalog/constants";

export const moviesHandlers = [
  http.get(`${API_URL}films`, async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);

    const page = url.searchParams.get("page") || DEFAULT_INIT_PAGE;
    const sort = url.searchParams.get("order") || DEFAULT_SORT;
    const cacheKey = request.url;

    if (request.headers.get("x-bypass-msw") === "true") {
      try {
        const cachedData = await get(cacheKey);

        if (cachedData) {
          console.log(`[MSW Cache Hit]`);
          return HttpResponse.json(cachedData);
        }
      } catch (error) {
        console.error("Ошибка чтения из IndexedDB:", error);
      }

      console.log(`[MSW Cache Miss] Запрос ушел в сеть: ${cacheKey}`);
      return passthrough();
    }

    if (isNaN(Number(page))) {
      return HttpResponse.json(
        { errors: { message: "Некорректная страница" } },
        { status: 400 },
      );
    }

    let data = await catalogApi.getCatalog(Number(page), sort, true);
    await set(cacheKey, data);

    const { login, error } = checkAuthorization(request);
    if (!error) {
      data = enrichCatalogData(data, login);
    }

    return HttpResponse.json(data, { status: 200 });
  }),

  http.get(`${API_URL}films/:movieId`, async ({ request, params }) => {
    await delay(300);
    const movieId = Number(params.movieId);

    if (isNaN(movieId)) {
      return HttpResponse.json(
        { errors: { message: "Некорректный ID фильма" } },
        { status: 400 },
      );
    }

    const cacheKey = request.url;

    if (request.headers.get("x-bypass-msw") === "true") {
      try {
        const cachedData = await get(cacheKey);

        if (cachedData) {
          console.log(`[MSW Cache Hit]`);
          return HttpResponse.json(cachedData);
        }
      } catch (error) {
        console.error("Ошибка чтения из IndexedDB:", error);
      }

      console.log(`[MSW Cache Miss] Запрос ушел в сеть: ${cacheKey}`);
      return passthrough();
    }

    let data = await moviePageApi.getMovie(movieId, true);
    await set(cacheKey, data);

    const { login, error } = checkAuthorization(request);
    if (!error) {
      data = enrichMoviePageData(data, login);
    }

    return HttpResponse.json(data, { status: 200 });
  }),
];
