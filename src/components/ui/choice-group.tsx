import type { ReactNode } from "react";
import { FieldError, RequiredMark } from "./field-error";

type ChoiceGroupProps = {
  name: string;
  label: string;
  options: { value: string; label: string; icon?: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  className?: string;
};

export const ChoiceGroup = ({
  name, label, options, value, onChange, required, error, className = "",
}: ChoiceGroupProps) => (
  <fieldset
    className={`min-w-0 ${className}`}
    role="radiogroup"
    aria-required={required}
    aria-invalid={Boolean(error)}
    aria-describedby={error ? `${name}-error` : undefined}
  >
    <legend className="mb-1 text-sm font-semibold">
      {label}
      {required && <RequiredMark />}
    </legend>
    <div className="flex flex-wrap gap-2">
      {options.map((option, index) => (
        <label
          key={option.value}
          className={`flex min-h-11 grow cursor-pointer items-center gap-2 bg-white px-1.5 text-base font-medium hover:bg-gold-100 has-checked:pen-box-gold has-checked:bg-black has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold-500 ${
            error ? "pen-box-error" : "pen-box"
          } ${option.icon ? "wiggle-checked basis-0 has-checked:[&_svg]:text-gold-500" : ""}`}
        >
          <input
            type="radio"
            id={index === 0 ? name : undefined}
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="size-4.5 shrink-0 appearance-none rounded-full border-2 border-olive-700 bg-white outline-none checked:border-5 checked:border-gold-500 checked:bg-black"
          />
          <span className="grow">{option.label}</span>
          {option.icon}
        </label>
      ))}
    </div>
    <FieldError id={`${name}-error`} message={error} />
  </fieldset>
);
