import { Button, Text, TextField } from "$/ui";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";

import classes from "../AuthPopup.module.scss";
import { ButtonVariant } from "$/interfaces/components.interfaces";
import { loginSchema } from "$/modules/auth/helpers/validation";
import { useLogin } from "$/modules/auth/queries";
import type { LoginData } from "$/modules/auth/api";
import { AuthSteps, AUTH_TEST_IDS } from "$/modules/auth/constants";

interface IProps {
  setStep: Dispatch<SetStateAction<AuthSteps>>;
  closePopup: () => void;
  open: boolean;
}

export function LoginStep({ setStep, closePopup, open }: IProps) {
  const methods = useForm({
    mode: "onTouched",
    resolver: yupResolver(loginSchema),
    defaultValues: { login: "", password: "" },
  });

  const { login, error: serverError } = useLogin(closePopup);

  const {
    handleSubmit,
    formState: { errors },
    setError,
    control,
    clearErrors,
  } = methods;

  const onSubmit: SubmitHandler<LoginData> = (data) => {
    login({ data: data as LoginData });
  };

  useEffect(() => {
    if (!open) {
      return clearErrors;
    }
  }, [open]);

  useEffect(() => {
    if (serverError) {
      Object.entries(serverError).forEach(([key, message]) => {
        setError(key as keyof LoginData, {
          type: "server",
          message: message,
        });
      });
    }
  }, [serverError]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={classes.inputsWrap}>
        <label>
          <Text>Логин</Text>
          <Controller
            control={control}
            name="login"
            render={({ field }) => (
              <TextField
                dataTestid={AUTH_TEST_IDS.login.login}
                onChange={field.onChange}
                value={field.value}
                autoFocus
                errorText={errors.login?.message}
              />
            )}
          />
        </label>
        <label>
          <Text>Пароль</Text>
          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <TextField
                dataTestid={AUTH_TEST_IDS.login.password}
                onChange={field.onChange}
                type="password"
                value={field.value}
                errorText={errors.password?.message}
              />
            )}
          />
        </label>
      </div>

      <div className={classes.registrationWrap}>
        <Text>Еще нет аккаунта?</Text>
        <Button
          variant={ButtonVariant.Gray}
          onClick={() => setStep(AuthSteps.Registration)}
        >
          Зарегистрироваться
        </Button>
      </div>

      <div className={classes.buttonsWrap}>
        <Button type="submit">Войти</Button>
      </div>
    </form>
  );
}
