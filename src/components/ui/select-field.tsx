import type { ChangeEvent } from "react";
import { FieldError } from "./field-error";

type SelectFieldProps = {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: () => void;
  error?: string;
  className?: string;
};

export const SelectField = ({ name, label, options, error, className = "", ...select }: SelectFieldProps) => (
  <div className={className}>
    <label htmlFor={name} className="mb-1 block text-sm font-semibold">
      {label}
    </label>
    <select
      id={name}
      name={name}
      className="h-11 w-full pen-box min-w-0 bg-white px-0.5 text-base focus:pen-box-gold focus:outline-none"
      {...select}
    >
      <option value="">Select</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <FieldError id={`${name}-error`} message={error} />
  </div>
);
