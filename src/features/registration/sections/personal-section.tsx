import { ChoiceGroup } from "@/components/ui/choice-group";
import { TextField } from "@/components/ui/text-field";
import { FormSection, marks } from "../components/form-section";
import { PhotoUpload } from "../components/photo-upload";
import { genders } from "../options";
import { bindChoice, bindInput, type SectionProps } from "./section-props";

const groupAadhaar = (digits: string) => digits.replace(/(\d{4})(?=\d)/g, "$1 ");

export const PersonalSection = ({ form, photoUrl }: SectionProps & { photoUrl: string | null }) => (
  <FormSection id="personal" title="Personal Information" mark={marks.play}>
    <TextField label="Student name" required autoComplete="off" className="col-span-4" {...bindInput(form, "studentName")} />
    <PhotoUpload
      previewUrl={photoUrl}
      onChange={form.setPhoto}
      error={form.errorFor("photo")}
      className="col-span-2 col-start-5 row-span-2 row-start-1"
    />
    <TextField label="Date of birth" type="date" required max={form.today || undefined} className="col-span-4" {...bindInput(form, "dateOfBirth")} />
    <ChoiceGroup label="Gender" required options={genders} className="col-span-6" {...bindChoice(form, "gender")} />
    <TextField
      label="Aadhaar card number"
      required
      inputMode="numeric"
      autoComplete="off"
      placeholder="0000 0000 0000"
      className="col-span-6"
      {...bindInput(form, "aadhaarNumber")}
      value={groupAadhaar(form.values.aadhaarNumber)}
    />
    <TextField label="Contact number" required type="tel" inputMode="numeric" className="col-span-3" {...bindInput(form, "contactNumber")} />
    <TextField label="WhatsApp" type="tel" inputMode="numeric" className="col-span-3" {...bindInput(form, "whatsappNumber")} />
    <TextField label="Email ID" type="email" className="col-span-6" {...bindInput(form, "email")} />
    <TextField label="Name of school / club" className="col-span-6" {...bindInput(form, "schoolName")} />
    <TextField label="School / club address" className="col-span-6" {...bindInput(form, "schoolAddress")} />
  </FormSection>
);
