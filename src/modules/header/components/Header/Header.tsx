import classes from "./Header.module.scss";
import { AuthPopup } from "$/modules/auth/components/AuthPopup";
import { ProfileHeader } from "$/modules/profile/components/ProfileHeader";
import { useAuthentication } from "$/modules/auth/handlers";

export function Header() {
  const { authenticated } = useAuthentication();
  return (
    <div className={classes.wrap}>
      {authenticated ? <ProfileHeader /> : <AuthPopup />}
    </div>
  );
}
