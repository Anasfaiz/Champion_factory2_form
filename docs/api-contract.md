# API contract (draft, for CTO review)

This is a proposal from the frontend. Change anything here, then update
`src/features/registration/types.ts` and `src/services/registration.ts` to match.

## POST {NEXT_PUBLIC_API_URL}/registrations

`multipart/form-data`, because of the player photo. Empty optional fields are left out.

| Field | Required | Notes |
| --- | --- | --- |
| studentName | yes | |
| photo | no | JPG, PNG or WebP, up to 5 MB |
| dateOfBirth | yes | YYYY-MM-DD |
| gender | yes | male, female, other |
| schoolName, schoolAddress | no | school or club |
| contactNumber | yes | |
| whatsappNumber, email | no | |
| aadhaarNumber | yes | 12 digits, see below |
| sport | yes | cricket, football |
| guardianName | yes | |
| guardianOccupation | no | public_sector, private_sector, self_business, other |
| guardianOccupationOther | no | text when occupation is other |
| guardianContactNumber | yes | |
| guardianEmail | no | |
| address | yes | |
| landmark, pinCode | no | |
| paymentMethod | yes | upi, cash |

The date and time slot are not collected online. Staff assign them.

Success response: `{ "receiptToken": "...", "paymentSessionId": "..." }`

- UPI: create a Cashfree order on the server and send its `payment_session_id` as `paymentSessionId`.
  Set the order's `return_url` to `https://{site}/receipt?token={receiptToken}` and limit the order to UPI.
  The site then opens Cashfree's payment page (`src/services/cashfree.ts`).
- Cash: leave `paymentSessionId` out. The site opens the receipt straight away.

## GET {NEXT_PUBLIC_API_URL}/receipts/{receiptToken}

| Field | Notes |
| --- | --- |
| arsId | made by the backend, for example ARS-CF2-0001 |
| studentName, sport | |
| contactNumber | masked by the backend, for example `******3210` |
| amountInr | 499 |
| paymentMethod | upi, cash |
| paymentStatus | paid, cash_due, pending, failed |
| registeredAt, paidAt | ISO date and time. paidAt only when paid |
| cashfreePaymentId | Cashfree `cf_payment_id`. UPI only |
| paymentSessionId | Cashfree session for paying again. Only when failed |

| paymentStatus | When to send it |
| --- | --- |
| paid | Cashfree says SUCCESS, checked on the server by webhook or Get Payments |
| cash_due | player chose cash. Staff collect it and keep their own record |
| pending | Cashfree says PENDING |
| failed | FAILED, CANCELLED, USER_DROPPED, VOID, NOT_ATTEMPTED, or no attempt made |

- `receiptToken` must be long and random. The ARS ID can be guessed, so never use it to open a receipt.
- Never return Aadhaar, date of birth, address or photo here.
- An order can have several attempts. If any attempt is SUCCESS, the receipt is paid.
- Coming back to `return_url` does not prove payment. Always check with Cashfree.
- Whitelist the site's domain in the Cashfree dashboard.
- Unknown token: return 404.
- The page checks again every 5 seconds for 2 minutes while the status is pending.
- To see the designs without a backend, run `npm run dev` and open `/receipt?token=sample-paid` (or sample-cash_due, sample-pending, sample-failed).

## Backend must handle

- Set the fee (Rs 499) on the server. The frontend never sends an amount.
- Confirm payment with the gateway on the server, not from the browser redirect.
- Validate every field again, plus photo type and size.
- Allow the site's origin through CORS if the API is on another domain.
- Players are mostly minors: Aadhaar is collected, so encrypt it, limit who can see it, and keep it out of logs and emails.

## Open questions

- Laravel API (like the Kreedashala site) or Next.js route handlers in `src/app/api/`?
- What shape are validation errors returned in?

## WhatsApp message (planned)

Send the receipt link when a registration becomes paid or cash_due. It needs the WhatsApp Business Platform
(directly from Meta or through a provider) and an approved message template. Sent by the backend, never the browser.
