import type { NoParamEndpointConstructor } from "$/interfaces/api.interfaces";

interface Endpoints {
  getCatalog: NoParamEndpointConstructor;
}

export const catalogEndpoints: Endpoints = {
  getCatalog: () => `/films`,
};
