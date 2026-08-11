import type { OneParamEndpointConstructor } from "$/interfaces/api.interfaces";

interface Endpoints {
  evaluate: OneParamEndpointConstructor;
}

export const scoreEndpoints: Endpoints = {
  evaluate: (movieId) => `/score/${movieId}`,
};
