import { Link } from "react-router";

import classes from "./NotFound.module.scss";

interface IProps {
  error?: string;
  hideLink?: boolean;
}

export default function NotFound({
  hideLink,
  error = "404 - Страница не найдена",
}: IProps) {
  return (
    <div className={classes.wrap}>
      <h1>{error}</h1>
      {!hideLink && <Link to="/">Вернуться на главную</Link>}
    </div>
  );
}
