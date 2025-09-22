import React, { useRef, useEffect } from "react";
import IMask from "imask";
import type { InputMask } from "imask";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export interface MaskedInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  mask: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export const MaskedInput: React.FC<MaskedInputProps> = ({
  label,
  name,
  value,
  onChange,
  mask,
  placeholder,
  required = false,
  className = "",
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const maskRef = useRef<InputMask<any> | null>(null);

  useEffect(() => {
    if (inputRef.current) {
      // Destroy previous mask if exists
      if (maskRef.current) {
        maskRef.current.destroy();
      }
      maskRef.current = IMask(inputRef.current, { mask });
      maskRef.current.on('accept', () => {
        // Only update parent state from mask
        const maskedValue = maskRef.current?.value || "";
        if (maskedValue !== value) {
          // Create a synthetic event to pass to parent
          const event = {
            target: {
              name,
              value: maskedValue,
            },
          } as React.ChangeEvent<HTMLInputElement>;
          onChange(event);
        }
      });
    }
    return () => {
      if (maskRef.current) {
        maskRef.current.destroy();
        maskRef.current = null;
      }
    };
  }, [mask, onChange, name, value]);

  useEffect(() => {
    if (maskRef.current && inputRef.current) {
      if (maskRef.current.value !== value) {
        maskRef.current.value = value || "";
      }
    }
  }, [value]);

  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        ref={inputRef}
        name={name}
        id={name}
        value={value}
        onChange={() => {}}
        required={required}
        className={className}
        placeholder={placeholder || mask}
        autoComplete="off"
      />
    </div>
  );
};
