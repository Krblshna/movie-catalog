import { axios } from "$/config/axios";
import { catalogEndpoints } from "./endpoints";
import type { ICatalog } from "./interfaces";

const getCatalog = async (
  page: number,
  sort: string,
  bypassMsw = false,
): Promise<ICatalog> => {
  const { data } = await axios.request<ICatalog>({
    method: "GET",
    url: catalogEndpoints.getCatalog(),
    params: { page, order: sort },
    headers: { "x-bypass-msw": String(bypassMsw) },
  });
  return data;
};

export const catalogApi = {
  getCatalog,
};
