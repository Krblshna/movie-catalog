import { renderWithProviders } from "$/test/renderWithProviders";
import { saveUserToStorage } from "$/mocks/helpers/auth";
import { storageTokenName } from "$/constants/storage";
import { AuthSteps, AUTH_TEST_IDS } from "$/modules/auth/constants";
import userEvent from "@testing-library/user-event";
import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RegistrationStep } from "./RegistrationStep";

describe("RegistrationStep", () => {
  const setStep = vi.fn();
  const closePopup = vi.fn();

  const defaultProps = {
    setStep,
    closePopup,
    open: true,
  };

  it("shows validation errors on empty submit", async () => {
    const user = userEvent.setup();
    renderWithProviders(<RegistrationStep {...defaultProps} />);

    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(await screen.findByText("Необходимо ввести ФИО")).toBeInTheDocument();
    expect(screen.getByText("Требуется логин")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();
  });

  it("registers successfully and stores token", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    renderWithProviders(
      <RegistrationStep {...defaultProps} closePopup={onClose} />,
    );

    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.registration.fio),
      "Иванов Иван Иванович",
    );
    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.registration.login),
      "newuser",
    );
    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.registration.password),
      "secret123",
    );
    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });

    expect(localStorage.getItem(storageTokenName)).toContain(
      "newuser-fake-jwt-access-token",
    );
  });

  it("shows server error when user already exists", async () => {
    saveUserToStorage("newuser", "secret123", "Иванов Иван Иванович");
    const user = userEvent.setup();

    renderWithProviders(<RegistrationStep {...defaultProps} />);

    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.registration.fio),
      "Петров Петр Петрович",
    );
    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.registration.login),
      "newuser",
    );
    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.registration.password),
      "secret123",
    );
    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(
      await screen.findByText("Пользователь с таким именем уже зарегистрирован"),
    ).toBeInTheDocument();
  });

  it("switches to login step", async () => {
    const user = userEvent.setup();
    renderWithProviders(<RegistrationStep {...defaultProps} />);

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(setStep).toHaveBeenCalledWith(AuthSteps.Login);
  });
});
