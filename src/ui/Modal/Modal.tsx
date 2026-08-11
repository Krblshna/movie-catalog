import { type ReactNode } from "react";

import { Dialog, IconButton } from "@radix-ui/themes";
import { X } from "lucide-react";

interface IProps {
  open?: boolean;
  trigger?: ReactNode;
  triggerAriaLabel?: string;
  title: string;
  description?: string;
  children: ReactNode;
  onChange?: (open: boolean) => void;
}

export function Modal({
  trigger,
  triggerAriaLabel,
  title,
  description,
  children,
  open,
  onChange,
}: IProps) {
  return (
    <Dialog.Root onOpenChange={onChange} open={open}>
      <Dialog.Trigger aria-label={triggerAriaLabel}>{trigger}</Dialog.Trigger>

      <Dialog.Content maxWidth="450px">
        <Dialog.Close>
          <IconButton
            variant="ghost"
            color="gray"
            highContrast
            aria-label="Закрыть"
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              cursor: "pointer",
            }}
          >
            <X width="18" height="18" aria-hidden />
          </IconButton>
        </Dialog.Close>
        <Dialog.Title>{title}</Dialog.Title>
        {description && (
          <Dialog.Description size="2" mb="4">
            {description}
          </Dialog.Description>
        )}

        {children}
      </Dialog.Content>
    </Dialog.Root>
  );
}
