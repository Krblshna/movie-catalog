import { useProfile } from "../../queries";

import classes from "./ProfileHeader.module.scss";
import { LogoutPopup } from "$/modules/auth/components/LogoutPopup";
import { useAuthentication } from "$/modules/auth/handlers";

export function ProfileHeader() {
  const { authenticated } = useAuthentication();
  const { data } = useProfile();
  return (
    <div className={classes.wrap}>
      <span>{authenticated && data?.user?.login}</span>
      <LogoutPopup />
    </div>
  );
}
