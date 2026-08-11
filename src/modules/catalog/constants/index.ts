export enum CatalogSortType {
  Rating = "RATING",
  NumVote = "NUM_VOTE",
  Year = "YEAR",
}

export const catalogSortLabels = {
  [CatalogSortType.Rating]: "По рейтингу",
  [CatalogSortType.NumVote]: "По числу отзывов",
  [CatalogSortType.Year]: "По дате выпуска",
};

export const catalogSortOptions = Object.entries(catalogSortLabels).map(
  ([value, label]) => ({ label, value }),
);

export const DEFAULT_INIT_PAGE = 1;
export const DEFAULT_SORT = CatalogSortType.Rating;
