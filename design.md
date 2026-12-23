# Champions Factory Edition 2: design

The registration page looks like an official form, not a poster or landing page.
The CF2 poster was used for its content only, not its look.

## Decisions

| | |
| --- | --- |
| Look | An official form with a sporty black header |
| Colours | Black, gold and olive shades. Red only for errors and required marks |
| Main shape | One slanted edge, taken from the logo, on headings |
| Runner | From the ARS Kreed logo, large in the header |
| Language | English only |
| Layout | One page, phone layout on every screen (at most 576 px wide), because about 90% of players use a phone |
| Background | Form page: white and olive dithered circle, `#747C27` at 40%. Inside the form: smooth white to pale olive circle. Receipt: olive gradient, `#A3AD45` to `#747C27` to `#5E6520` |
| Dithered patterns | The runner, and the circle outside the form. Never behind the fields |
| Hand-drawn patterns | Input boxes, choices, doodles, section drawings, lines under headings, ring around the fee |
| Fonts | Saira for headings (same as the Kreedashala website), Inter for the form |
| Logo | ARS Kreed olive logo |

## Colours

Defined once in `src/app/globals.css`.

| Name | Value | Used for |
| --- | --- | --- |
| Black | `#000000` | Header, section headings, selected choices, text |
| gold-500 | `#E3B02C` | Form title, main button, lines, fee |
| gold-300 | `#F2D27A` | Small labels on black, button on hover |
| gold-100 | `#FDF5DC` | Choices on hover |
| olive-700 | `#5E6520` | Title strip, runner, phone number |
| olive-500 | `#747C27` | Input borders, heading stripe |

Patterns stay out of the boxes and lines people write on. `scripts/build-patterns.mjs` draws them all.

Gold is never used for text on white, because it is too light to read.

## Animation

- On opening: the runner slides in, dots stream off its back and the header doodles wobble. All of it stops within 5 seconds.
- On scrolling: heading lines, section drawings and the fee ring draw themselves.
- On choosing a sport: its icon wiggles once.
- On hover: dots thicken around the mouse outside the form, and the runner's dots stream again. On a phone, tapping the header does this.
- Phones set to reduce motion show everything still.

## Sections

1. Header: logo, company, event, venue, dates
2. Personal Information
3. Parents / Guardian Details
4. Sport and Payment
5. Fee and register button

## Form rules

- Inputs are 44 px high with 16 px text, so phones do not zoom in.
- Phone, Aadhaar and PIN open the number keypad and accept pasted numbers.
- Errors appear under the field. Submitting jumps to the first one.
- If sending fails, everything typed stays on the page.
- Aadhaar is never saved in the browser.

## Printed form (A4, one page)

[Champions Factory 2 registration form](docs/champions-factory-2-registration-form.pdf): blank, for printing in bulk.

Same design and fields as the online form, plus S. No., date, time slot and signatures.
To make it again after a change: open `/blank-form` in Chrome, print, and save as PDF with background graphics on.
Code: `src/features/registration/components/printable-form.tsx`.

## Receipt

![The four receipts](docs/design/receipts.png)

Opens after payment with the ARS ID, player, sport, masked phone number, payment details and amount. No Aadhaar.

| Result | Shown when |
| --- | --- |
| Paid | Cashfree confirmed the UPI payment |
| Pay at venue | Player chose cash |
| Processing | Bank has not confirmed the UPI payment yet |
| Not paid | UPI payment failed |

## Content choices

- One phone number: +91 9205290015
- Payment: UPI or Cash
- No referral code

## Other designs to consider

![Four more designs](docs/design/more-designs.png)

| Design | Good | Bad |
| --- | --- | --- |
| 1. Side panel | Event details stay in view on a computer | On phones it looks much like the current form |
| **2. Three short steps (recommended)** | Almost no scrolling on phones | Players cannot see the whole form at once |
| 3. Player pass | Most fun: the pass fills in as they type | Takes the most space and work |
| 4. Black edition | Most dramatic | Harder to read outdoors and for long forms |

The printed A4 form stays the same with any of them.
