import { renderWithProviders } from "$/test/renderWithProviders";
import userEvent from "@testing-library/user-event";
import { waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useLikeStore } from "../../store";
import { Like } from "./Like";
import {
  getLikeButton,
  isSvgFilled,
  setAuthenticatedUser,
} from "$/test/helpers";

describe("Like", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("uses local store for guest and toggles on click", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(
      <Like id={1} serverState={true} />,
    );
    const likeButton = getLikeButton(container);

    expect(isSvgFilled(likeButton)).toBe(false);
    expect(useLikeStore.getState().isLiked(1)).toBe(false);

    await user.click(likeButton);

    expect(useLikeStore.getState().isLiked(1)).toBe(true);
    expect(isSvgFilled(likeButton)).toBe(true);

    await user.click(likeButton);

    expect(useLikeStore.getState().isLiked(1)).toBe(false);
    expect(isSvgFilled(likeButton)).toBe(false);
  });

  it("shows server state for authenticated user", () => {
    setAuthenticatedUser();
    const { container } = renderWithProviders(
      <Like id={1} serverState={true} />,
    );
    const likeButton = getLikeButton(container);

    expect(isSvgFilled(likeButton)).toBe(true);
  });

  it("optimistically toggles like for authenticated user", async () => {
    setAuthenticatedUser();
    const user = userEvent.setup();
    const { container } = renderWithProviders(
      <Like id={42} serverState={false} />,
    );
    const likeButton = getLikeButton(container);

    expect(isSvgFilled(likeButton)).toBe(false);

    await user.click(likeButton);

    await waitFor(() => {
      expect(isSvgFilled(likeButton)).toBe(true);
    });
  });
});
