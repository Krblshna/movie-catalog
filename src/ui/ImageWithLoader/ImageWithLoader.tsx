import { useState } from "react";
import { Loader } from "../Loader";

interface IProps {
  className?: string;
  wrapClassName?: string;
  src: string;
  fallbackSrc?: string;
  alt?: string;
}

export function ImageWithLoader({
  className,
  wrapClassName,
  src,
  alt,
  fallbackSrc,
}: IProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  return (
    <div className={wrapClassName}>
      {isLoading && !isError && <Loader />}

      <img
        className={className}
        src={isError ? fallbackSrc : src}
        style={{ display: isLoading ? "none" : "block" }}
        alt={alt}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsError(true);
          setIsLoading(false);
        }}
      />
    </div>
  );
}
