import type { NoParamEndpointConstructor } from "$/interfaces/api.interfaces";

interface Endpoints {
  profile: NoParamEndpointConstructor;
}

export const profileEndpoints: Endpoints = {
  profile: () => `/user/profile`,
};
