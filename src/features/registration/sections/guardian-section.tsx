import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { FormSection, marks } from "../components/form-section";
import { occupations } from "../options";
import { bindInput, type SectionProps } from "./section-props";

export const GuardianSection = ({ form }: SectionProps) => (
  <FormSection id="guardian" title="Parents / Guardian Details" mark={marks.trophy}>
    <TextField label="Father's / guardian's name" required className="col-span-6" {...bindInput(form, "guardianName")} />
    <TextField label="Parent / Guardian Contact" required type="tel" inputMode="numeric" className="col-span-6" {...bindInput(form, "guardianContactNumber")} />
    <SelectField label="Occupation" options={occupations} className="col-span-6" {...bindInput(form, "guardianOccupation")} />
    {form.values.guardianOccupation === "other" && (
      <TextField label="Other occupation" className="col-span-6" {...bindInput(form, "guardianOccupationOther")} />
    )}
    <TextField label="Email ID" type="email" className="col-span-6" {...bindInput(form, "guardianEmail")} />
    <TextField label="Full address" required className="col-span-6" {...bindInput(form, "address")} />
    <TextField label="Landmark" className="col-span-3" {...bindInput(form, "landmark")} />
    <TextField label="PIN code" inputMode="numeric" className="col-span-3" {...bindInput(form, "pinCode")} />
  </FormSection>
);
