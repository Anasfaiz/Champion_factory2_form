import type { RegistrationFormState } from "../use-registration-form";
import type { TextField } from "../validation";

export type SectionProps = { form: RegistrationFormState };

/** Connects one text input to the form. */
export const bindInput = (form: RegistrationFormState, name: TextField) => ({
  name,
  value: form.values[name],
  error: form.errorFor(name),
  onChange: (e: { target: { value: string } }) => form.setField(name, e.target.value),
  onBlur: () => form.blurField(name),
});

/** Connects one set of radio buttons to the form. */
export const bindChoice = (form: RegistrationFormState, name: TextField) => ({
  name,
  value: form.values[name],
  error: form.errorFor(name),
  onChange: (value: string) => form.setField(name, value),
});
