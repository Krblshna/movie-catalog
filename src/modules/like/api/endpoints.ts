import type { OneParamEndpointConstructor } from "$/interfaces/api.interfaces";

interface Endpoints {
  like: OneParamEndpointConstructor;
}

export const likeEndpoints: Endpoints = {
  like: (movieId) => `/favorites/${movieId}`,
};
