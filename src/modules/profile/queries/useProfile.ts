import { useQuery } from "@tanstack/react-query";

import { profileApi, type ProfileData } from "../api";
import { ProfileQueries } from "./types";
import { useAuthentication } from "$/modules/auth/handlers";

export const useProfile = () => {
  const { authenticated } = useAuthentication();
  const { data, isPending, isError } = useQuery<ProfileData>({
    queryKey: [ProfileQueries.Profile],
    queryFn: () => profileApi.profile(),
    enabled: authenticated,
  });

  return {
    data,
    isPending,
    isError,
  };
};
