import { Pagination } from "$/ui/Pagination";
import { useSearchParams } from "react-router";

import classes from "./CatalogPagination.module.scss";
import { DEFAULT_INIT_PAGE } from "../../constants";

interface IProps {
  maxPages: number;
}

export function CatalogPagination({ maxPages }: IProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || DEFAULT_INIT_PAGE;

  const handlePageChange = (newPage: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("page", String(newPage));
    setSearchParams(newParams);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <Pagination
      className={classes.wrap}
      outerPageState={currentPage}
      maxPages={maxPages}
      onNextCallback={handlePageChange}
      onPrevCallback={handlePageChange}
    />
  );
}
