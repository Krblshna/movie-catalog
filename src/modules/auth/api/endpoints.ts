import type { NoParamEndpointConstructor } from "$/interfaces/api.interfaces";

interface Endpoints {
  login: NoParamEndpointConstructor;
  refresh: NoParamEndpointConstructor;
  register: NoParamEndpointConstructor;
}

export const authEndpoints: Endpoints = {
  login: () => `/login`,
  refresh: () => `/refresh`,
  register: () => `/register`,
};
