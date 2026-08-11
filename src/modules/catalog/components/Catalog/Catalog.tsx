import NotFound from "$/modules/errors/components/NotFound";
import { Loader } from "$/ui/Loader";
import { catalogAdapter } from "../../data/catalogAdapter";
import { useCatalog } from "../../queries/useCatalog";
import { CatalogPagination } from "../CatalogPagination";
import { CatalogSort } from "../CatalogSort";
import { PreviewCard } from "../PreviewCard";

import classes from "./Catalog.module.scss";

export default function Catalog() {
  const { catalog, isPending, error } = useCatalog();
  if (isPending) {
    return (
      <div className={classes.loaderWrap}>
        <Loader />
      </div>
    );
  }
  if (error || !catalog)
    return <NotFound error={"Ошибка загрузки каталога"} hideLink />;
  const cards = catalog?.items.map((data) => {
    const props = catalogAdapter(data);
    return <PreviewCard key={props.id} {...props} />;
  });
  return (
    <>
      <CatalogSort />
      <section className={classes.catalog}>{cards}</section>
      <CatalogPagination maxPages={catalog.totalPages} />
    </>
  );
}
