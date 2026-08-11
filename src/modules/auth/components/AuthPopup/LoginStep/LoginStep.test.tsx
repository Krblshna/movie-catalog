import { storageTokenName } from "$/constants/storage";
import { saveUserToStorage } from "$/mocks/helpers/auth";
import { AUTH_TEST_IDS, AuthSteps } from "$/modules/auth/constants";
import { renderWithProviders } from "$/test/renderWithProviders";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LoginStep } from "./LoginStep";

describe("LoginStep", () => {
  const setStep = vi.fn();
  const closePopup = vi.fn();

  const defaultProps = {
    setStep,
    closePopup,
    open: true,
  };

  it("shows validation errors on empty submit", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginStep {...defaultProps} />);

    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Требуется логин")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль")).toBeInTheDocument();
  });

  it("logs in successfully and stores token", async () => {
    saveUserToStorage("john", "secret123", "Иванов Иван Иванович");
    const user = userEvent.setup();
    const onClose = vi.fn();

    renderWithProviders(<LoginStep {...defaultProps} closePopup={onClose} />);

    await user.type(screen.getByTestId(AUTH_TEST_IDS.login.login), "john");
    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.login.password),
      "secret123",
    );
    await user.click(screen.getByRole("button", { name: "Войти" }));

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });

    expect(localStorage.getItem(storageTokenName)).toContain(
      "john-fake-jwt-access-token",
    );
  });

  it("shows server error on invalid credentials", async () => {
    saveUserToStorage("john", "secret123", "Иванов Иван Иванович");
    const user = userEvent.setup();

    renderWithProviders(<LoginStep {...defaultProps} />);

    await user.type(screen.getByTestId(AUTH_TEST_IDS.login.login), "john");
    await user.type(
      screen.getByTestId(AUTH_TEST_IDS.login.password),
      "wrongpassword",
    );
    await user.click(screen.getByRole("button", { name: "Войти" }));

    await waitFor(() => {
      expect(screen.getAllByText("Неверное имя или пароль")).toHaveLength(2);
    });
  });

  it("switches to registration step", async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginStep {...defaultProps} />);

    await user.click(
      screen.getByRole("button", { name: "Зарегистрироваться" }),
    );

    expect(setStep).toHaveBeenCalledWith(AuthSteps.Registration);
  });
});
