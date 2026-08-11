import { axios } from "$/config/axios";
import type { GetOneResponse } from "$/interfaces/api.interfaces";
import { profileEndpoints } from "./endpoints";
import type { ProfileData } from "./interfaces";

const profile = async (): GetOneResponse<ProfileData> => {
  const { data } = await axios.request<ProfileData>({
    method: "GET",
    url: profileEndpoints.profile(),
  });
  return data;
};

export const profileApi = {
  profile,
};
