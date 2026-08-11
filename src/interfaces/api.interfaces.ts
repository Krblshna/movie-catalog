export type EndpointParam = string | number | undefined;
export type NoParamEndpointConstructor = () => string;
export type OneParamEndpointConstructor = (param1: EndpointParam) => string;

export type GetOneResponse<T> = Promise<T>;

export interface ValidationError<T> {
  errors: Partial<T>;
}

export enum FilmType {
  FILM = "FILM",
  TV_SHOW = "TV_SHOW",
  TV_SERIES = "TV_SERIES",
  MINI_SERIES = "MINI_SERIES",
  ALL = "ALL",
}

export interface RefreshedTokens {
  access: string;
  refresh: string;
}
