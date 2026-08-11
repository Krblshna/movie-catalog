import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { catalogApi } from "../api/methods";
import { CatalogQueries } from "./types";
import { useSearchParams } from "react-router";
import { DEFAULT_INIT_PAGE, DEFAULT_SORT } from "../constants";

export const useCatalog = () => {
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || DEFAULT_INIT_PAGE;
  const sort = searchParams.get("sort") || DEFAULT_SORT;
  const { data, error, isPending } = useQuery({
    queryKey: [CatalogQueries.Catalog, page, sort],
    queryFn: () => catalogApi.getCatalog(page, sort),
    placeholderData: keepPreviousData,
  });

  return {
    catalog: data,
    error,
    isPending,
  };
};
