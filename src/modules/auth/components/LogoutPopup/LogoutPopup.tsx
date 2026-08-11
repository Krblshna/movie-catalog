import { Button, Modal } from "$/ui";
import { LogOut } from "lucide-react";
import { useState } from "react";

import classes from "./LogoutPopup.module.scss";
import { ButtonVariant } from "$/interfaces/components.interfaces";
import { invalidateAuthQueries } from "../../helpers/invalidateAuthQueries";
import { useAuthentication } from "../../handlers";

export function LogoutPopup() {
  const [open, setOpen] = useState(false);
  const { logout: onLogout } = useAuthentication();

  const logout = () => {
    onLogout?.();
    invalidateAuthQueries();
    setOpen(false);
  };

  return (
    <Modal
      title="Хотите выйти из аккаунта?"
      trigger={<LogOut className={classes.icon} aria-hidden />}
      triggerAriaLabel="Выйти"
      open={open}
      onChange={setOpen}
    >
      <div className={classes.buttonsWrap}>
        <Button
          className={classes.button}
          variant={ButtonVariant.Primary}
          onClick={logout}
        >
          Да
        </Button>
        <Button
          className={classes.button}
          variant={ButtonVariant.Gray}
          onClick={() => setOpen(false)}
        >
          Нет
        </Button>
      </div>
    </Modal>
  );
}
