import { useParams } from "react-router";

import NotFound from "$/modules/errors/components/NotFound";
import { Like } from "$/modules/like/components/Like";
import { Score } from "$/modules/score/components/Score";
import { ImageWithLoader } from "$/ui/ImageWithLoader";
import { Loader } from "$/ui/Loader";
import { getFilmLabel } from "$/utils/getFilmLabel";
import { movieAdapter } from "../../data/adapter";
import { useMovie } from "../../queries";
import classes from "./MoviePage.module.scss";

export default function MoviePage() {
  const { pid } = useParams();
  const numId = parseInt(pid!);
  const { movie, isLoading, error } = useMovie(numId);
  if (isLoading) {
    return (
      <div className={classes.loaderWrap}>
        <Loader />
      </div>
    );
  }
  if (error || !movie) return <NotFound />;
  const {
    countries,
    image,
    name,
    type,
    rating,
    userLiked,
    userScore,
    description,
    genres,
    ratingKinopoiskVoteCount,
  } = movieAdapter(movie!);
  const countriesText = countries?.map((data) => data.country).join(", ");
  const genresText = genres?.map((data) => data.genre).join(", ");

  return (
    <div className={classes.wrap}>
      <div className={classes.card}>
        <div className={classes.imageContainer}>
          <div className={classes.imageWrap}>
            <ImageWithLoader
              wrapClassName={classes.imageFrameWrap}
              className={classes.image}
              src={image}
              alt={name}
              fallbackSrc="/no-image.jpg"
            />
          </div>
          <div className={classes.descriptionWrap}>
            <header className={classes.header}>
              <h1 className={classes.link}>{name}</h1>
            </header>
            <p className={classes.description}>{description}</p>
          </div>
        </div>
        <div className={classes.cardBody}>
          <div className={classes.userDataWrap}>
            <Score
              className={classes.score}
              id={numId}
              serverState={userScore}
              showLabel
            />
            <Like className={classes.like} id={numId} serverState={userLiked} />
          </div>
          <p className={classes.type}>Тип: {getFilmLabel(type)}</p>
          <p className={classes.ratio}>Рейтинг: {rating}</p>
          <p className={classes.ratio}>Голосов: {ratingKinopoiskVoteCount}</p>
          <p className={classes.country}>Страны: {countriesText}</p>
          <p className={classes.genres}>Жанры: {genresText}</p>
        </div>
      </div>
    </div>
  );
}
