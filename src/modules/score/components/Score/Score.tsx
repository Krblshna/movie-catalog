import { useAuthentication } from "$/modules/auth/handlers";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { SCORE_IDS } from "../../constants";
import { useGetMovieScore } from "../../handlers/useGetMovieScore";
import { useScore } from "../../queries/useScore";
import { useScoreStore } from "../../store";
import { Star } from "../Star";
import classes from "./Score.module.scss";

interface IProps {
  className?: string;
  id: number;
  showLabel?: boolean;
  serverState?: number | null;
}

export function Score({ className, id, showLabel, serverState }: IProps) {
  const score = useGetMovieScore(id, serverState);
  const { authenticated } = useAuthentication();
  const setScore = useScoreStore((state) => state.setScore);
  const { evaluate } = useScore(id);
  const [localScore, setLocalScore] = useState(score);

  useEffect(() => {
    setLocalScore(score);
  }, [score]);

  const onClickScore = async (scoreId: number) => {
    if (authenticated) {
      const prevScore = localScore;
      setLocalScore(scoreId);
      try {
        await evaluate(scoreId);
      } catch (e) {
        console.log("Score set error", e);
        setLocalScore(prevScore);
      }
    } else {
      setScore(id, scoreId);
    }
  };

  return (
    <div
      className={clsx(classes.score, className)}
      role="group"
      aria-label="Оценка фильма"
    >
      {SCORE_IDS.map((scoreId) => (
        <Star
          key={scoreId}
          active={scoreId <= localScore}
          id={scoreId}
          onClick={() => onClickScore(scoreId)}
        ></Star>
      ))}
      {showLabel &&
        (localScore > 0 ? (
          <p>Ваша оценка: {localScore}</p>
        ) : (
          <p>Оцените фильм</p>
        ))}
    </div>
  );
}
