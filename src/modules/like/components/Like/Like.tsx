import { useAuthentication } from "$/modules/auth/handlers";
import clsx from "clsx";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useIsFavoriteMovie } from "../../handlers/useIsFavoriteMovie";
import { useLike } from "../../queries/useLike";
import { useLikeStore } from "../../store";
import classes from "./Like.module.scss";

interface IProps {
  id: number;
  className?: string;
  serverState?: boolean | null;
}

export function Like({ className, id, serverState }: IProps) {
  const isLiked = useIsFavoriteMovie(id, serverState);
  const [localIsLiked, setLocalIsLiked] = useState(isLiked);
  const toggleLike = useLikeStore((state) => state.toggleLike);
  const { authenticated } = useAuthentication();
  const { like } = useLike();

  useEffect(() => {
    setLocalIsLiked(isLiked);
  }, [isLiked]);

  const onClickLike = async () => {
    if (authenticated) {
      const nextLikedState = !localIsLiked;
      setLocalIsLiked(nextLikedState);
      try {
        await like({ movieId: id, userLiked: nextLikedState });
      } catch (e) {
        console.log("Like set error", e);
        setLocalIsLiked(!nextLikedState);
      }
    } else {
      toggleLike(id);
    }
  };

  return (
    <button
      type="button"
      className={clsx(classes.like, className)}
      onClick={onClickLike}
      aria-pressed={!!localIsLiked}
      aria-label={
        localIsLiked ? "Убрать из избранного" : "Добавить в избранное"
      }
    >
      {localIsLiked ? (
        <Heart
          aria-hidden
          color="#cc1111"
          fill="#cc1111"
          strokeWidth={2}
        />
      ) : (
        <Heart aria-hidden color="#cc1111" strokeWidth={2} />
      )}
    </button>
  );
}
