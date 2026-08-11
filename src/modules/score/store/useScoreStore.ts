import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface UseScore {
  scores: Record<number, number>;
  setScore: (id: number, score: number) => void;
}

export const useScoreStore = create<UseScore>()(
  devtools(
    persist(
      (set) => ({
        scores: {},
        setScore: (id, score) =>
          set((state) => ({
            scores: { ...state.scores, [id]: score },
          })),
      }),
      { name: "movieScore" },
    ),
    {
      store: "useScore",
    },
  ),
);
