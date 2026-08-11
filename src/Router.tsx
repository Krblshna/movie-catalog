import { BrowserRouter, Route, Routes } from "react-router";
import { lazy, Suspense } from "react";
import { Loader } from "./ui/Loader";
import { MainLayout } from "./layouts/MainLayout";

const Catalog = lazy(
  () => import("./modules/catalog/components/Catalog/Catalog"),
);
const MoviePage = lazy(
  () => import("./modules/moviePage/components/MoviePage/MoviePage"),
);
const NotFound = lazy(() => import("./modules/errors/components/NotFound"));

export const Router = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Catalog />} />
            <Route path="movie/:pid" element={<MoviePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
};
