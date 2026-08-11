export enum AuthSteps {
  Login = "Login",
  Registration = "Registration",
}

export const authData = {
  [AuthSteps.Login]: {
    title: "Вход",
    description: "Введите свои данные",
  },
  [AuthSteps.Registration]: {
    title: "Регистрация",
    description: "Заполните все поля",
  },
};

export const fullNameRegex = /^[A-Za-zА-Яа-яЁё-]+(?:\s+[A-Za-zА-Яа-яЁё-]+){2}$/;

export { AUTH_TEST_IDS } from "./testIds";
