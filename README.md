# Champions Factory 2: player registration

Next.js 16 (App Router), React 19, TypeScript, Tailwind 4.

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

## Structure

```
design.md                     colours, layout and form rules
backend.md                    how the frontend works, for the backend developer (start here)
docs/api-contract.md          exact request and response fields
docs/champions-factory-2-registration-form.pdf   the A4 form to print
docs/design/                  receipt and design pictures
public/images/brand/          logo
public/images/patterns/       dithered and hand-drawn patterns
scripts/build-patterns.mjs    draws the patterns
src/app/                      routes: form, receipt, blank-form (for the A4 PDF), layout, global styles
src/components/ui/            generic inputs and buttons
src/components/layout/        header, footer
src/config/event.ts           venue, dates, fee, company contact details
src/features/registration/
  components/                 photo upload, section heading, printable A4 form
  sections/                   Personal, Guardian, Sport and Payment
  registration-form.tsx       puts the page together
  use-registration-form.ts    form state and submit
  validation.ts               rules and error messages
  options.ts                  gender, sport, occupation, payment choices
  types.ts                    data sent to the backend
src/features/receipt/          receipt page and its four payment results
src/services/                  the only files that call the backend
```

UI code never calls `fetch` directly; it goes through `src/services/`.
