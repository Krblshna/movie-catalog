import { TextField as TextFieldRadix } from "@radix-ui/themes";
import { type ComponentPropsWithoutRef } from "react";
import cx from "clsx";

import classes from "./TextField.module.scss";

interface IProps {
  className?: string;
  onChange?: (value: string) => void;
  value: string;
  autoFocus?: boolean;
  errorText?: string;
  type?: ComponentPropsWithoutRef<typeof TextFieldRadix.Root>["type"];
  dataTestid?: string;
}

export function TextField({
  className,
  onChange,
  value,
  autoFocus,
  errorText,
  type = "text",
  dataTestid: dataTestId,
}: IProps) {
  return (
    <div>
      <TextFieldRadix.Root
        className={className}
        onChange={(e) => {
          onChange?.(e.target.value);
        }}
        autoFocus={autoFocus}
        type={type}
        value={value}
        data-testid={dataTestId}
      />

      {!!errorText && (
        <div className={cx(classes.caption, { [classes.error]: !!errorText })}>
          {errorText}
        </div>
      )}
    </div>
  );
}
