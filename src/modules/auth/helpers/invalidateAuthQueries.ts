import { queryClient } from "$/config/queryClient";
import { CatalogQueries } from "$/modules/catalog/queries/types";
import { MoviePageQueries } from "$/modules/moviePage/queries/types";
import { ProfileQueries } from "$/modules/profile/queries/types";

export function invalidateAuthQueries() {
  queryClient.invalidateQueries({ queryKey: [ProfileQueries.Profile] });
  queryClient.invalidateQueries({ queryKey: [CatalogQueries.Catalog] });
  queryClient.invalidateQueries({ queryKey: [MoviePageQueries.MoviePage] });
}
