import { TextVariant } from "$/interfaces/components.interfaces";
import { Text as TextRadix } from "@radix-ui/themes";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type TextType = ComponentPropsWithoutRef<typeof TextRadix>;

interface IProps {
  className?: string;
  children?: ReactNode;
  variant?: TextVariant;
}

export function Text({
  className,
  variant = TextVariant.Common,
  children,
}: IProps) {
  let props: TextType = {};

  switch (variant) {
    case TextVariant.Common: {
      props = { as: "div", size: "2", mb: "1", weight: "bold" };
      break;
    }
  }

  return (
    <TextRadix className={className} {...props}>
      {children}
    </TextRadix>
  );
}
