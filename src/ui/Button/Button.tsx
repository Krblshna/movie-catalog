import { ButtonVariant } from "$/interfaces/components.interfaces";
import { Button as ButtonRadix } from "@radix-ui/themes";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import clsx from "clsx";

import classes from "./Button.module.scss";

type ButtonType = ComponentPropsWithoutRef<typeof ButtonRadix>;

interface IProps {
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
  variant?: ButtonVariant;
  type?: ButtonType["type"];
  asChild?: boolean;
}

export function Button({
  className,
  onClick,
  type = "button",
  variant = ButtonVariant.Primary,
  asChild,
  children,
}: IProps) {
  let props: ButtonType = {};

  switch (variant) {
    case ButtonVariant.Gray: {
      props = { variant: "soft", color: "gray" };
      break;
    }
  }

  return (
    <ButtonRadix
      className={clsx(classes.button, className)}
      type={type}
      {...props}
      onClick={onClick}
      asChild={asChild}
    >
      {children}
    </ButtonRadix>
  );
}
