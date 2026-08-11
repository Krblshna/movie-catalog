import { object, ObjectSchema, string } from "yup";
import type { LoginData, RegistrationData } from "../api";
import { fullNameRegex } from "../constants";

export const loginSchema: ObjectSchema<LoginData> = object().shape({
  login: string()
    .required("Требуется логин")
    .min(3, "Минимум 3 символа")
    .max(20, "Максимум 20 символов"),
  password: string()
    .trim()
    .required("Введите пароль")
    .min(3, "Минимум 3 символа")
    .max(20, "Максимум 20 символов"),
});

export const registrationSchema: ObjectSchema<RegistrationData> =
  object().shape({
    login: string()
      .required("Требуется логин")
      .min(3, "Минимум 3 символа")
      .max(20, "Максимум 20 символов"),
    password: string()
      .trim()
      .required("Введите пароль")
      .min(3, "Минимум 3 символа")
      .max(20, "Максимум 20 символов"),
    fio: string()
      .trim()
      .required("Необходимо ввести ФИО")
      .max(50, "ФИО не должно превышать 50 символов")
      .test(
        "is-three-words",
        "Введите полное ФИО (Фамилия Имя Отчество)",
        (value) => {
          if (!value) return false;
          return fullNameRegex.test(value);
        },
      ),
  });
