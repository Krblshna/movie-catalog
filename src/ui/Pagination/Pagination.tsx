import { useEffect, useState } from "react";
import { Button } from "../Button";
import clsx from "clsx";

import classes from "./Pagination.module.scss";
import { clamp } from "$/utils/math";

interface IProps {
  className?: string;
  outerPageState: number;
  maxPages: number;
  onNextCallback?: (page: number) => void;
  onPrevCallback?: (page: number) => void;
  nextLabel?: string;
  backLabel?: string;
}

export function Pagination({
  className,
  outerPageState,
  maxPages,
  onNextCallback,
  onPrevCallback,
  nextLabel = "Далее",
  backLabel = "Назад",
}: IProps) {
  const [currentPage, setCurrentPage] = useState(outerPageState);

  const onClick = (delta: number, callback?: (page: number) => void) => {
    const nextPage = clamp(currentPage + delta, 1, maxPages);
    setCurrentPage(nextPage);
    callback?.(nextPage);
  };

  useEffect(() => {
    if (outerPageState !== currentPage) {
      setCurrentPage(outerPageState);
    }
  }, [outerPageState]);

  return (
    <div className={className}>
      <Button
        className={clsx({ [classes.hidden]: currentPage === 1 })}
        onClick={() => onClick(-1, onPrevCallback)}
      >
        {backLabel}
      </Button>
      <span className={classes.currentPage}>{currentPage}</span>
      <Button
        className={clsx({ [classes.hidden]: currentPage === maxPages })}
        onClick={() => onClick(1, onNextCallback)}
      >
        {nextLabel}
      </Button>
    </div>
  );
}
