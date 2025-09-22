import * as React from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
  CommandEmpty,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";

const GENDER_OPTIONS = [
  { value: "male", label: "Masculino" },
  { value: "female", label: "Femenino" },
  { value: "not_informed", label: "No informado" },
];

export interface GenderComboboxProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const GenderCombobox: React.FC<GenderComboboxProps> = ({ value, onChange, disabled }) => {
  const [open, setOpen] = React.useState(false);
  const selected = GENDER_OPTIONS.find(opt => opt.value === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="w-full justify-start text-left font-normal bg-white flex h-10 rounded-md border border-input px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:border-ring disabled:cursor-not-allowed disabled:opacity-50"
          disabled={disabled}
        >
          {selected ? selected.label : "Selecciona género"}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 bg-background">
        <Command>
          <CommandInput placeholder="Buscar género..." />
          <CommandList>
            <CommandEmpty>No se encontraron opciones.</CommandEmpty>
            {GENDER_OPTIONS.map(opt => (
              <CommandItem
                  key={opt.value}
                  value={opt.value}
                  onSelect={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`$${value === opt.value ? "bg-accent text-accent-foreground" : ""} hover:bg-accent hover:text-accent-foreground`}
                >
                  {opt.label}
                </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
