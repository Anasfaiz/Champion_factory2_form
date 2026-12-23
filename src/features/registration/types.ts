/** Fields carried over from the Champion Factory 1 form. Mirrors docs/api-contract.md. */
export type Gender = "male" | "female" | "other";
export type Sport = "cricket" | "football";
export type Occupation = "public_sector" | "private_sector" | "self_business" | "other";
export type PaymentMethod = "upi" | "cash";

export type RegistrationInput = {
  // Personal
  studentName: string;
  photo: File | null;
  /** YYYY-MM-DD */
  dateOfBirth: string;
  gender: Gender;
  schoolName?: string;
  schoolAddress?: string;
  contactNumber: string;
  whatsappNumber?: string;
  email?: string;
  /** 12 digits, no spaces */
  aadhaarNumber: string;

  // Event
  sport: Sport;

  // Parent / guardian
  guardianName: string;
  guardianOccupation?: Occupation;
  guardianOccupationOther?: string;
  guardianContactNumber: string;
  guardianEmail?: string;
  address: string;
  landmark?: string;
  pinCode?: string;

  paymentMethod: PaymentMethod;
};

export type RegistrationResult = {
  /** Long random value that opens /receipt. Never the ARS ID, which can be guessed. */
  receiptToken: string;
  /** Cashfree payment_session_id. Left out for cash. */
  paymentSessionId?: string;
};
