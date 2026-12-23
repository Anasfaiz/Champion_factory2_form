import type { Gender, Occupation, PaymentMethod, Sport } from "./types";

export type Option<T extends string = string> = { value: T; label: string };

export const genders: Option<Gender>[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

export const sports: Option<Sport>[] = [
  { value: "cricket", label: "Cricket" },
  { value: "football", label: "Football" },
];

export const occupations: Option<Occupation>[] = [
  { value: "public_sector", label: "Public Sector" },
  { value: "private_sector", label: "Private Sector" },
  { value: "self_business", label: "Self/Business" },
  { value: "other", label: "Other" },
];

export const paymentMethods: Option<PaymentMethod>[] = [
  { value: "upi", label: "UPI" },
  { value: "cash", label: "Cash" },
];
