import { API_URL } from "$/constants/env";
import type { LoginData, RefreshData, RegistrationData } from "$/modules/auth/api";
import { delay, http, HttpResponse } from "msw";
import { getUsersFromStorage, saveUserToStorage } from "../helpers/auth";

export const authHandlers = [
  http.post(`${API_URL}register`, async ({ request }) => {
    await delay(300);

    const { login, password, fio } = (await request.json()) as RegistrationData;

    const errors: Record<string, string> = {};

    if (!login || login.trim() === "") {
      errors.login = "Необходимо ввести имя";
    } else if (login.length < 3) {
      errors.login = "Имя должен быть не менее 3 символов";
    } else if (login.length > 20) {
      errors.login = "Имя должен быть не более 20 символов";
    }

    if (!password || password.trim() === "") {
      errors.password = "Необходимо ввести пароль";
    } else if (password.length < 3) {
      errors.password = "Пароль должен быть не менее 3 символов";
    } else if (password.length > 20) {
      errors.password = "Пароль должен быть не более 20 символов";
    }

    if (!fio || fio.trim() === "") {
      errors.fio = "Необходимо ввести ФИО";
    } else if (fio.length < 3) {
      errors.fio = "ФИО должно быть не менее 3 символов";
    } else if (fio.length > 50) {
      errors.fio = "ФИО должно быть не более 50 символов";
    }

    if (Object.keys(errors).length > 0) {
      return HttpResponse.json({ errors }, { status: 400 });
    }

    const users = getUsersFromStorage();
    if (users[login]) {
      return HttpResponse.json(
        {
          errors: {
            login: "Пользователь с таким именем уже зарегистрирован",
          },
        },
        { status: 409 },
      );
    }

    saveUserToStorage(login, password, fio);
    return HttpResponse.json(
      {
        success: true,
        message: "Регистрация успешна!",
        access: `${login}-fake-jwt-access-token`,
        refresh: `${login}-fake-jwt-refresh-token`,
        user: { login, fio },
      },
      { status: 201 },
    );
  }),

  http.post(`${API_URL}login`, async ({ request }) => {
    await delay(300);

    try {
      const { login, password } = (await request.json()) as LoginData;
      const errors: Record<string, string> = {};

      if (!login || login.trim() === "") {
        errors.login = "Необходимо ввести имя";
      }

      if (!password || password.trim() === "") {
        errors.password = "Необходимо ввести пароль";
      }

      if (Object.keys(errors).length > 0) {
        return HttpResponse.json({ errors }, { status: 400 });
      }

      const users = getUsersFromStorage();

      if (!users[login] || users[login].password !== password) {
        return HttpResponse.json(
          {
            errors: {
              login: "Неверное имя или пароль",
              password: "Неверное имя или пароль",
            },
          },
          { status: 401 },
        );
      }

      return HttpResponse.json(
        {
          success: true,
          access: `${login}-fake-jwt-access-token`,
          refresh: `${login}-fake-jwt-refresh-token`,
          user: { login, fio: users[login].fio },
        },
        { status: 200 },
      );
    } catch (error) {
      console.error("Ошибка в хэндлере профиля:", error);
      return HttpResponse.json(
        { message: "Внутренняя ошибка мок-сервера при разборе токена." },
        { status: 500 },
      );
    }
  }),

  http.post(`${API_URL}refresh`, async ({ request }) => {
    await delay(300);

    const { refresh } = (await request.json()) as RefreshData;

    if (!refresh || !refresh.includes("-fake-jwt-refresh-token")) {
      return HttpResponse.json(
        { message: "Refresh token недействителен или истёк." },
        { status: 401 },
      );
    }

    const login = refresh.replace("-fake-jwt-refresh-token", "");
    const users = getUsersFromStorage();

    if (!users[login]) {
      return HttpResponse.json(
        { message: "Пользователь не найден в базе данных мока." },
        { status: 401 },
      );
    }

    return HttpResponse.json(
      {
        access: `${login}-fake-jwt-access-token`,
        refresh: `${login}-fake-jwt-refresh-token`,
      },
      { status: 200 },
    );
  }),

  http.get(`${API_URL}user/profile`, async ({ request }) => {
    await delay(300);
    const authHeader = request.headers.get("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return HttpResponse.json(
        { message: "Не авторизован. Токен отсутствует или невалиден." },
        { status: 401 },
      );
    }

    const token = authHeader.split(" ")[1];

    const login = token.split("-")[0];

    const users = getUsersFromStorage();
    const userLogins = Object.keys(users);

    if (userLogins.length === 0) {
      return HttpResponse.json(
        { message: "Пользователь не найден в базе данных мока." },
        { status: 404 },
      );
    }

    const activeUser = users[login];

    if (!activeUser) {
      return HttpResponse.json(
        { message: "Пользователь не найден в базе данных мока." },
        { status: 404 },
      );
    }

    return HttpResponse.json(
      {
        success: true,
        user: {
          login,
          fio: activeUser.fio,
        },
      },
      { status: 200 },
    );
  }),
];
