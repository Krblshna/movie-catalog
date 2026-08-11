import { type SelectItem } from "$/interfaces/components.interfaces";
import { Select as SelectRadix } from "@radix-ui/themes";

interface IProps {
  className?: string;
  options: SelectItem[];
  onChange: (value: SelectItem["value"]) => void;
  value: SelectItem["value"];
  defaultValue?: SelectItem["value"];
  ariaLabel?: string;
}

export function Select({
  className,
  options,
  onChange,
  value,
  defaultValue,
  ariaLabel,
}: IProps) {
  return (
    <SelectRadix.Root
      value={value}
      onValueChange={onChange}
      size="3"
      defaultValue={defaultValue}
    >
      <SelectRadix.Trigger aria-label={ariaLabel} />
      <SelectRadix.Content className={className}>
        {options.map((item) => (
          <SelectRadix.Item key={item.value} value={item.value}>
            {item.label}
          </SelectRadix.Item>
        ))}
      </SelectRadix.Content>
    </SelectRadix.Root>
  );
}
