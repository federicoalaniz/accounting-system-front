import React, { useRef, useEffect } from "react";
import IMask from "imask";

interface MaskedCuilInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const MaskedCuilInput: React.FC<MaskedCuilInputProps> = ({ value, onChange, ...props }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      const mask = IMask(inputRef.current, {
        mask: "00-00000000-0",
      });
      return () => mask.destroy();
    }
  }, []);

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={onChange}
      {...props}
    />
  );
};
