import type { OneParamEndpointConstructor } from "$/interfaces/api.interfaces";

interface Endpoints {
  getMovie: OneParamEndpointConstructor;
}

export const moviePageEndpoints: Endpoints = {
  getMovie: (id) => `/films/${id}`,
};
