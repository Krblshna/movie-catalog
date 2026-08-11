import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface UseLike {
  likes: Record<number, boolean>;
  toggleLike: (id: number) => void;
  isLiked: (id: number) => boolean;
}

export const useLikeStore = create<UseLike>()(
  devtools(
    persist(
      (set, get) => ({
        likes: {},
        toggleLike: (id) =>
          set((state) => ({
            likes: { ...state.likes, [id]: !state.likes[id] },
          })),
        isLiked: (id) => !!get().likes[id],
      }),
      { name: "likes" },
    ),
    {
      store: "likesStore",
    },
  ),
);
