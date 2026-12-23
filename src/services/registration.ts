import type { RegistrationInput, RegistrationResult } from "@/features/registration/types";

/** The only place the UI talks to the backend. Contract: docs/api-contract.md */
export const submitRegistration = async (
  input: RegistrationInput,
): Promise<RegistrationResult> => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) throw new Error("NEXT_PUBLIC_API_URL is not set");

  const body = new FormData();
  for (const [key, value] of Object.entries(input)) {
    if (value !== undefined && value !== null && value !== "") body.append(key, value);
  }

  const response = await fetch(`${baseUrl}/registrations`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body,
  });
  if (!response.ok) throw new Error(`Registration failed (${response.status})`);

  return response.json();
};
