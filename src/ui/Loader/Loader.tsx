import classes from "./Loader.module.scss";

export function Loader() {
  return (
    <div
      className={classes.wrap}
      role="status"
      aria-live="polite"
      aria-label="Загрузка"
    >
      <svg className={classes.spinner} viewBox="0 0 50 50" aria-hidden>
        <circle
          className={classes.path}
          cx="25"
          cy="25"
          r="20"
          fill="none"
          strokeWidth="5"
        />
      </svg>
    </div>
  );
}
