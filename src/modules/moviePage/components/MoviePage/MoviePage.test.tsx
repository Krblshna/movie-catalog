import { renderWithProviders } from "$/test/renderWithProviders";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Route, Routes } from "react-router";
import MoviePage from "./MoviePage";

describe("MoviePage", () => {
  it("shows not found for invalid movie id", () => {
    renderWithProviders(
      <Routes>
        <Route path="movie/:pid" element={<MoviePage />} />
      </Routes>,
      { route: "/movie/abc" },
    );

    expect(screen.getByText("404 - Страница не найдена")).toBeInTheDocument();
  });
});
