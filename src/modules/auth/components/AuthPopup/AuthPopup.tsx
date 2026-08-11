import { Modal } from "$/ui";
import { LogIn } from "lucide-react";
import { useState } from "react";

import { authData, AuthSteps } from "../../constants";
import classes from "./AuthPopup.module.scss";
import { LoginStep } from "./LoginStep";
import { RegistrationStep } from "./RegistrationStep";

export function AuthPopup() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<AuthSteps>(AuthSteps.Login);
  const closePopup = () => onChangeOpen(false);

  const { title, description } = authData[step];

  const onChangeOpen = (open: boolean) => {
    setOpen(open);
    if (open) setStep(AuthSteps.Login);
  };

  return (
    <Modal
      title={title}
      description={description}
      trigger={<LogIn className={classes.icon} aria-hidden />}
      triggerAriaLabel="Войти"
      open={open}
      onChange={onChangeOpen}
    >
      {step === AuthSteps.Login && (
        <LoginStep closePopup={closePopup} setStep={setStep} open={open} />
      )}
      {step === AuthSteps.Registration && (
        <RegistrationStep
          closePopup={closePopup}
          setStep={setStep}
          open={open}
        />
      )}
    </Modal>
  );
}
