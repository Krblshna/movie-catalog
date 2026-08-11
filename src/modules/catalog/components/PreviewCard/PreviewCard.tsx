import { useMemo } from "react";
import { Link } from "react-router";
import type { IPreviewCard } from "../../data/types";

import { Like } from "$/modules/like/components/Like";
import { Score } from "$/modules/score/components/Score";
import { Button } from "$/ui";
import { ImageWithLoader } from "$/ui/ImageWithLoader";
import React from "react";
import classes from "./PreviewCard.module.scss";
import { getFilmLabel } from "$/utils/getFilmLabel";

export const PreviewCard = React.memo(
  ({
    id,
    image,
    name,
    rating,
    type,
    userLiked,
    userScore,
    countries,
  }: IPreviewCard) => {
    const countriesText = useMemo(
      () => countries.map((data) => data.country).join(", "),
      [countries],
    );
    const pageUrl = "movie/" + id.toString();
    return (
      <div className={classes.card}>
        <Link className={classes.imageWrap} to={pageUrl}>
          <ImageWithLoader
            wrapClassName={classes.imageFrameWrap}
            className={classes.image}
            src={image}
            alt={name}
            fallbackSrc="/no-image.jpg"
          />
        </Link>
        <div className={classes.cardBody}>
          <Like id={id} className={classes.like} serverState={userLiked} />
          <div className={classes.headerWrap}>
            <header className={classes.header}>
              <Link className={classes.link} to={pageUrl}>
                {name}
              </Link>
            </header>
          </div>
          <Score className={classes.score} id={id} serverState={userScore} />
          <p className={classes.type}>Тип: {getFilmLabel(type)}</p>
          <p className={classes.ratio}>Рейтинг: {rating}</p>
          <p className={classes.country}>Страны: {countriesText}</p>
          <Button asChild className={classes.linkButton}>
            <Link to={pageUrl}>Перейти на страницу</Link>
          </Button>
        </div>
      </div>
    );
  },
);
