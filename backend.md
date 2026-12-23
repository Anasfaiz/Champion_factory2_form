# Backend guide: how the frontend works

Champions Factory Edition 2, player registration. The frontend is finished. This file explains what it does and
what it needs from the backend. Exact fields for every request and response are in
[docs/api-contract.md](docs/api-contract.md).

Tested so far with a fake backend and a fake Cashfree script only. No real API or payment has been used yet.

## In short

The frontend needs two endpoints and one webhook:

| Build this | Called by | Purpose |
| --- | --- | --- |
| `POST /registrations` | the form | Save the player, create the ARS ID, start the payment |
| `GET /receipts/{receiptToken}` | the receipt page | Return the receipt and payment status |
| Cashfree webhook (any URL you choose) | Cashfree | Learn that a payment succeeded or failed |

The browser never sends an amount, never decides that a payment succeeded and never holds a secret key.

## Pages

| URL | What it does |
| --- | --- |
| `/` | Registration form |
| `/receipt?token=...` | Receipt. Cashfree must send the player back here |
| `/blank-form` | Source of the printed A4 form. No backend needed |

## What happens

```mermaid
sequenceDiagram
    participant P as Player's browser
    participant B as Backend
    participant C as Cashfree
    P->>B: POST /registrations
    alt UPI
        B->>C: Create order (499, return_url)
        C-->>B: payment_session_id
        B-->>P: receiptToken + paymentSessionId
        P->>C: Opens the payment page and pays
        C->>B: Webhook with the result
        C-->>P: Back to /receipt?token=...
    else Cash
        B-->>P: receiptToken only
        P->>P: Opens /receipt?token=...
    end
    P->>B: GET /receipts/{receiptToken}
    B-->>P: Receipt with paymentStatus
```

**`paymentSessionId` decides the path.** If it is in the response, the site opens Cashfree. If not, it opens the
receipt straight away. So for UPI always send it, and for cash always leave it out.

If Cashfree's script does not load, the player goes to the receipt page. They are already registered by then, so
return `failed` with a `paymentSessionId` and they get a "Pay ₹499 again" button.

## 1. POST /registrations

Sent as `multipart/form-data` because of the photo. No cookies, login or CSRF token are sent.

UPI response:

```json
{ "receiptToken": "long-random-value", "paymentSessionId": "session_from_cashfree" }
```

Cash response:

```json
{ "receiptToken": "long-random-value" }
```

The form checks these rules, but anyone can skip the form, so check them again:

| Field | Rule |
| --- | --- |
| contactNumber, whatsappNumber, guardianContactNumber | 10 digits, starts with 6 to 9, no +91 |
| aadhaarNumber | exactly 12 digits, no spaces |
| pinCode | 6 digits, does not start with 0 |
| dateOfBirth | `YYYY-MM-DD`, before today |
| email, guardianEmail | normal email format |
| photo | JPG, PNG or WebP, up to 5 MB |

**Errors:** any status that is not 2xx shows one general "not sent" message, and the player's answers stay on the
page. The response body is not read, so errors for a single field are not shown yet. Tell us the format if you want that.

**Duplicates:** after an error or a slow connection, a player may send the form again. Decide how to spot the same
player, so they do not get two ARS IDs or pay twice.

## 2. GET /receipts/{receiptToken}

```json
{
  "arsId": "ARS-CF2-0001",
  "studentName": "Sample Player",
  "sport": "football",
  "contactNumber": "******3210",
  "amountInr": 499,
  "paymentMethod": "upi",
  "paymentStatus": "paid",
  "registeredAt": "2026-12-26T10:12:00+05:30",
  "paidAt": "2026-12-26T10:15:00+05:30",
  "cashfreePaymentId": "1234567890"
}
```

Send dates with the time zone, as above. Send `cashfreePaymentId` as a string.

| paymentStatus | Player sees | Page does |
| --- | --- | --- |
| `paid` | Paid | Shows "Save receipt" |
| `cash_due` | Pay at venue | Shows "Save receipt" |
| `pending` | Processing | Asks again every 5 seconds for 2 minutes |
| `failed` | Not paid | Shows "Pay ₹499 again" if `paymentSessionId` is sent |

Only `pending` is checked again. **`failed` is not**, so do not send `failed` just because the webhook has not arrived.

Cash stays `cash_due`. Staff collect it at the venue and keep their own record, so no staff page is needed.

## 3. Cashfree

1. When the player chooses UPI, create an order for ₹499 on the server. Take the amount from the server, not the request.
2. Set `return_url` to `https://{site}/receipt?token={receiptToken}`. Cashfree allows up to 250 characters.
3. Limit the order to UPI, because that is the only online option the form offers.
4. Return Cashfree's `payment_session_id` as `paymentSessionId`.
5. In the webhook, verify Cashfree's signature before trusting it. The same event may arrive more than once.
6. The player can get back before the webhook does. If the result is still unknown when the receipt is requested,
   ask Cashfree (Get Payments for an Order), then answer.
7. One order can have several attempts. If any attempt is `SUCCESS`, the receipt is `paid`.
8. For "Pay again", return a session that still works. If the old order has expired, create a new one.
9. Whitelist the site's domain in the Cashfree dashboard.

Docs: [Create Order](https://www.cashfree.com/docs/api-reference/payments/latest/orders/create-order),
[Get Payments for an Order](https://www.cashfree.com/docs/api-reference/payments/latest/payments/get-payments-for-an-order),
[Hosted Web Checkout](https://www.cashfree.com/docs/payments/online/web/redirect)

## 4. ARS ID and receipt token

- **ARS ID:** `ARS-CF2-0001`, `ARS-CF2-0002` and so on. Must be unique even when two players register at the same moment.
- **Receipt token:** long and random. Anyone with the link can open the receipt, so never use the ARS ID or a database ID.

## 5. Private data

Most players are minors, and the form collects Aadhaar and a photo.

- Encrypt Aadhaar and limit who can see it.
- Keep Aadhaar, photos and form data out of logs, emails and error reports.
- Do not store photos at a public URL.
- The receipt must never return Aadhaar, date of birth, address, photo or the full phone number.

## Settings

Copy `.env.example` to `.env.local`:

| Setting | Value |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Backend address without a slash at the end, for example `https://api.example.com` |
| `NEXT_PUBLIC_CASHFREE_MODE` | `sandbox` for testing, `production` for real payments. Must match your Cashfree keys |

Both are public and are fixed when the site is built, so **build again after changing them**. Keep the Cashfree secret
key only on the backend, never in a `NEXT_PUBLIC_` setting.

- **Backend on another domain (such as Laravel):** allow the site's address through CORS.
- **Backend inside this Next.js project:** add it under `src/app/api/` and set `NEXT_PUBLIC_API_URL=/api`.

## Where the code is

| File | What it does |
| --- | --- |
| `src/services/registration.ts` | Sends the form |
| `src/services/receipt.ts` | Loads the receipt |
| `src/services/cashfree.ts` | Opens Cashfree's payment page |
| `src/features/registration/types.ts` | Form fields and the response |
| `src/features/registration/validation.ts` | Form rules |
| `src/features/receipt/types.ts` | Receipt fields |

If you change a field name, change it in `types.ts` and `docs/api-contract.md` too.

## See it without a backend

Run `npm install` and `npm run dev`, then open:

- http://localhost:3000
- http://localhost:3000/receipt?token=sample-paid (also `sample-cash_due`, `sample-pending`, `sample-failed`)

The samples work only in development.

## Test before going live

- [ ] UPI success in sandbox: receipt shows Paid with the Cashfree ID
- [ ] UPI failed or cancelled: receipt shows Not paid, and paying again works
- [ ] Webhook arrives late: receipt changes from Processing to Paid
- [ ] Cash: receipt shows Pay at venue
- [ ] Same form sent twice: no second ARS ID and no second payment
- [ ] Wrong receipt token: 404
- [ ] Production keys: one real ₹499 payment

## Please decide

1. Laravel, or Next.js inside this project?
2. How should the same player registering twice be handled? For example, if they want both sports.
3. What format will field errors use?

WhatsApp receipts are planned but not built. See the end of [docs/api-contract.md](docs/api-contract.md).
