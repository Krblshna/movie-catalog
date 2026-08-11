import clsx from "clsx";
import { Star as StarIcon } from "lucide-react";
import { MAX_STARS } from "../../constants";
import classes from "./Star.module.scss";

interface IProps {
  id: number;
  onClick: (id: number) => void;
  active: boolean;
  className?: string;
}

export function Star({ className, id, active, onClick }: IProps) {
  return (
    <button
      type="button"
      className={clsx(classes.star, className)}
      onClick={() => onClick(id)}
      aria-label={`Поставить оценку ${id} из ${MAX_STARS}`}
      aria-pressed={active}
    >
      {active ? (
        <StarIcon
          aria-hidden
          color="#ffb700f7"
          fill="#ffb700f7"
          strokeWidth={2}
        />
      ) : (
        <StarIcon aria-hidden color="#ffb700f7" strokeWidth={2} />
      )}
    </button>
  );
}
