import type { RegistrationInput } from "./types";

/** What the form holds while it is being filled: every answer is text, plus the photo. */
export type TextField = Exclude<keyof RegistrationInput, "photo">;
export type FormValues = Record<TextField, string> & { photo: File | null };
export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const emptyValues: FormValues = {
  studentName: "",
  photo: null,
  dateOfBirth: "",
  gender: "",
  schoolName: "",
  schoolAddress: "",
  contactNumber: "",
  whatsappNumber: "",
  email: "",
  aadhaarNumber: "",
  sport: "",
  guardianName: "",
  guardianOccupation: "",
  guardianOccupationOther: "",
  guardianContactNumber: "",
  guardianEmail: "",
  address: "",
  landmark: "",
  pinCode: "",
  paymentMethod: "",
};

const required: Partial<Record<TextField, string>> = {
  studentName: "Enter the student's name",
  dateOfBirth: "Enter the date of birth",
  gender: "Select a gender",
  contactNumber: "Enter a contact number",
  aadhaarNumber: "Enter the Aadhaar card number",
  sport: "Select a sport",
  guardianName: "Enter the father's or guardian's name",
  guardianContactNumber: "Enter the father's or guardian's number",
  address: "Enter the full address",
  paymentMethod: "Select how you will pay",
};

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const photoTypes = ["image/jpeg", "image/png", "image/webp"];

export const photoError = (file: File) => {
  if (!photoTypes.includes(file.type)) return "Choose a JPG, PNG or WebP photo";
  if (file.size > MAX_PHOTO_BYTES) return "Choose a photo smaller than 5 MB";
  return undefined;
};

const phoneFields: TextField[] = ["contactNumber", "whatsappNumber", "guardianContactNumber"];
const emailFields: TextField[] = ["email", "guardianEmail"];

export const validate = (values: FormValues, today: string): FormErrors => {
  const errors: FormErrors = {};

  for (const field of phoneFields) {
    if (values[field] && !/^[6-9]\d{9}$/.test(values[field])) {
      errors[field] = "Enter a 10-digit mobile number";
    }
  }
  for (const field of emailFields) {
    if (values[field].trim() && !/^\S+@\S+\.\S+$/.test(values[field].trim())) {
      errors[field] = "Enter an email like name@example.com";
    }
  }
  if (values.aadhaarNumber.length !== 12) errors.aadhaarNumber = "Enter all 12 digits";
  if (values.pinCode && !/^[1-9]\d{5}$/.test(values.pinCode)) errors.pinCode = "Enter a 6-digit PIN code";
  if (values.dateOfBirth >= today || values.dateOfBirth < "1900-01-01") {
    errors.dateOfBirth = "Check the date of birth";
  }

  for (const [field, message] of Object.entries(required)) {
    if (!values[field as TextField].trim()) errors[field as TextField] = message;
  }
  if (values.photo) {
    const error = photoError(values.photo);
    if (error) errors.photo = error;
  }
  return errors;
};

const digits = (text: string) => text.replace(/\D/g, "");

/** Accepts pasted numbers such as +91 98765 43210. */
const cleanPhone = (text: string) => {
  const number = digits(text);
  const hasPrefix =
    (number.length === 12 && number.startsWith("91")) || (number.length === 11 && number.startsWith("0"));
  return (hasPrefix ? number.slice(-10) : number).slice(0, 10);
};

export const clean = (field: TextField, text: string) => {
  if (phoneFields.includes(field)) return cleanPhone(text);
  if (field === "aadhaarNumber") return digits(text).slice(0, 12);
  if (field === "pinCode") return digits(text).slice(0, 6);
  return text;
};
