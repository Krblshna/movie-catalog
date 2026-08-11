import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";
import { renderWithProviders } from "$/test/renderWithProviders";

describe("Pagination", () => {
  it("renders current page number", () => {
    renderWithProviders(<Pagination outerPageState={3} maxPages={10} />);

    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("calls onNextCallback with the next page", async () => {
    const onNext = vi.fn();
    const user = userEvent.setup();

    renderWithProviders(
      <Pagination outerPageState={1} maxPages={5} onNextCallback={onNext} />,
    );

    await user.click(screen.getByRole("button", { name: "Далее" }));

    expect(onNext).toHaveBeenCalledWith(2);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("calls onPrevCallback with the previous page", async () => {
    const onPrev = vi.fn();
    const user = userEvent.setup();

    renderWithProviders(
      <Pagination outerPageState={3} maxPages={5} onPrevCallback={onPrev} />,
    );

    await user.click(screen.getByRole("button", { name: "Назад" }));

    expect(onPrev).toHaveBeenCalledWith(2);
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("hides back button on the first page", () => {
    renderWithProviders(<Pagination outerPageState={1} maxPages={5} />);

    expect(
      screen.queryByRole("button", { name: "Назад" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Далее" })).toBeInTheDocument();
  });

  it("hides next button on the last page", () => {
    renderWithProviders(<Pagination outerPageState={5} maxPages={5} />);

    expect(screen.getByRole("button", { name: "Назад" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Далее" }),
    ).not.toBeInTheDocument();
  });

  it("syncs internal state when outerPageState changes", () => {
    const { rerender } = renderWithProviders(
      <Pagination outerPageState={1} maxPages={10} />,
    );

    expect(screen.getByText("1")).toBeInTheDocument();

    rerender(<Pagination outerPageState={7} maxPages={10} />);

    expect(screen.getByText("7")).toBeInTheDocument();
  });
});
