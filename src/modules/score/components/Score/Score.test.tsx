import { renderWithProviders } from "$/test/renderWithProviders";
import { setAuthenticatedUser } from "$/test/helpers";
import userEvent from "@testing-library/user-event";
import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useScoreStore } from "../../store";
import { Score } from "./Score";

describe("Score", () => {
  it("sets score in store for guest user", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Score id={1} showLabel serverState={0} />);

    expect(screen.getByText("Оцените фильм")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Поставить оценку 3 из 5" }),
    );

    expect(screen.getByText("Ваша оценка: 3")).toBeInTheDocument();
    expect(useScoreStore.getState().scores[1]).toBe(3);
  });

  it("shows server state for authenticated user", () => {
    setAuthenticatedUser();
    renderWithProviders(<Score id={1} showLabel serverState={4} />);

    expect(screen.getByText("Ваша оценка: 4")).toBeInTheDocument();
  });

  it("optimistically updates score for authenticated user", async () => {
    setAuthenticatedUser();
    const user = userEvent.setup();
    renderWithProviders(<Score id={10} showLabel serverState={0} />);

    await user.click(
      screen.getByRole("button", { name: "Поставить оценку 5 из 5" }),
    );

    await waitFor(() => {
      expect(screen.getByText("Ваша оценка: 5")).toBeInTheDocument();
    });
  });
});
