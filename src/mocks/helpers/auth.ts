import { HttpResponse, type DefaultBodyType, type StrictRequest } from "msw";
import type { AuthResult } from "../types";

export const getUsersFromStorage = (): Record<
  string,
  { password: string; fio: string }
> => {
  const users = localStorage.getItem("mock_users");
  return users ? JSON.parse(users) : {};
};

export const saveUserToStorage = (
  login: string,
  password: string,
  fio: string,
) => {
  const users = getUsersFromStorage();
  users[login] = { password, fio };
  localStorage.setItem("mock_users", JSON.stringify(users));
};

export const checkAuthorization = (
  request: StrictRequest<DefaultBodyType>,
): AuthResult => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) {
    return {
      error: HttpResponse.json(
        { message: "Пользователь не авторизован" },
        { status: 401 },
      ),
    };
  }

  const token = authHeader.replace("Bearer ", "");
  const login = token.split("-fake-jwt")[0];

  const users = localStorage.getItem("mock_users")
    ? JSON.parse(localStorage.getItem("mock_users")!)
    : {};
  if (!users[login]) {
    return {
      error: HttpResponse.json(
        { message: "Пользователь не найден в системе" },
        { status: 401 },
      ),
    };
  }
  return { login };
};
