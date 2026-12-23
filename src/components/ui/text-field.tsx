import type { InputHTMLAttributes } from "react";
import { FieldError, RequiredMark } from "./field-error";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  name: string;
  label: string;
  error?: string;
};

export const TextField = ({ name, label, error, required, className = "", ...input }: TextFieldProps) => (
  <div className={className}>
    <label htmlFor={name} className="mb-1 block text-sm font-semibold">
      {label}
      {required && <RequiredMark />}
    </label>
    <input
      id={name}
      name={name}
      aria-required={required}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${name}-error` : undefined}
      className={`h-11 w-full min-w-0 bg-white px-1.5 text-base focus:pen-box-gold focus:outline-none placeholder:text-neutral-500 ${
        error ? "pen-box-error" : "pen-box"
      }`}
      {...input}
    />
    <FieldError id={`${name}-error`} message={error} />
  </div>
);
