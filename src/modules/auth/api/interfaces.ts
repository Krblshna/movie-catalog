import type { ValidationError } from "$/interfaces/api.interfaces";
import { AxiosError } from "axios";

export interface LoginData {
  login: string;
  password: string;
}

export interface RefreshData {
  refresh: string;
}

export interface LoginParams {
  data: LoginData;
}

export interface TokenResponse {
  access: string;
  refresh: string;
}

export type LoginAxiosError = AxiosError<ValidationError<LoginData>>;

export interface RegistrationData {
  login: string;
  password: string;
  fio: string;
}

export interface RegistrationParams {
  data: RegistrationData;
}

export type RegistrationAxiosError = AxiosError<
  ValidationError<RegistrationData>
>;
