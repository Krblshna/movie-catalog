import { useSearchParams } from "react-router";

import { Select } from "$/ui/Select";
import {
  catalogSortOptions,
  DEFAULT_INIT_PAGE,
  DEFAULT_SORT,
} from "../../constants";

import classes from "./CatalogSort.module.scss";

export function CatalogSort() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get("sort") || DEFAULT_SORT;

  const handleSortChange = (newSort: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("sort", newSort);
    newParams.set("page", String(DEFAULT_INIT_PAGE));
    setSearchParams(newParams);
  };

  return (
    <div className={classes.wrap}>
      <Select
        className={classes.select}
        options={catalogSortOptions}
        value={sort}
        onChange={handleSortChange}
        ariaLabel="Сортировка каталога"
      />
    </div>
  );
}
