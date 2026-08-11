import { Button, Text, TextField } from "$/ui";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";

import classes from "../AuthPopup.module.scss";
import { ButtonVariant } from "$/interfaces/components.interfaces";
import { registrationSchema } from "$/modules/auth/helpers/validation";
import { useRegister } from "$/modules/auth/queries";
import type { RegistrationData } from "$/modules/auth/api";
import { AuthSteps, AUTH_TEST_IDS } from "$/modules/auth/constants";

interface IProps {
  setStep: Dispatch<SetStateAction<AuthSteps>>;
  closePopup: () => void;
  open: boolean;
}

export function RegistrationStep({ setStep, closePopup, open }: IProps) {
  const methods = useForm({
    mode: "onTouched",
    resolver: yupResolver(registrationSchema),
    defaultValues: { login: "", password: "", fio: "" },
  });

  const { register, error: serverError } = useRegister(closePopup);

  const {
    handleSubmit,
    formState: { errors },
    setError,
    control,
    clearErrors,
  } = methods;

  const onSubmit: SubmitHandler<RegistrationData> = (data) => {
    register({ data: data as RegistrationData });
  };

  useEffect(() => {
    if (!open) {
      return clearErrors;
    }
  }, [open]);

  useEffect(() => {
    if (serverError) {
      Object.entries(serverError).forEach(([key, message]) => {
        setError(key as keyof RegistrationData, {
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
          <Text>ФИО</Text>
          <Controller
            control={control}
            name="fio"
            render={({ field }) => (
              <TextField
                dataTestid={AUTH_TEST_IDS.registration.fio}
                autoFocus
                onChange={field.onChange}
                value={field.value}
                errorText={errors.fio?.message}
              />
            )}
          />
        </label>
        <label>
          <Text>Логин</Text>
          <Controller
            control={control}
            name="login"
            render={({ field }) => (
              <TextField
                dataTestid={AUTH_TEST_IDS.registration.login}
                onChange={field.onChange}
                value={field.value}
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
                dataTestid={AUTH_TEST_IDS.registration.password}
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
        <Text>Уже есть аккаунт?</Text>
        <Button
          variant={ButtonVariant.Gray}
          onClick={() => setStep(AuthSteps.Login)}
        >
          Войти
        </Button>
      </div>

      <div className={classes.buttonsWrap}>
        <Button type="submit">Зарегистрироваться</Button>
      </div>
    </form>
  );
}
