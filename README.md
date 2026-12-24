# Cuez QA assessment: Part 3, test automation

Playwright tests in JavaScript for the [Restful Booker Platform](https://automationintesting.online) (target B).

## Run the tests

You need Node 18 or later and internet access. Works on macOS and Windows.

```
npm run setup
npm test
npm run report
```

`setup` installs the dependencies and Chromium. `report` opens the HTML report. My own run is in `report/`.

## What I automated and why

| Test | Why |
| --- | --- |
| A guest booking is confirmed and appears in admin | The main flow of the business. It crosses search, price, booking and admin, and a failure means lost bookings. |
| Check-out before check-in never shows a negative price | The known defect in Finding 3 of my written answers. |

**The second test documents a known defect.** It is marked with `test.fail()`, so the run stays green while the bug exists. When the bug is fixed, the test is reported as "expected to fail, but passed", and the mark should be removed. The mark is set only after the page has loaded, so an outage is not mistaken for the defect.

**Not automated:** the visual state of the calendar, the contact form and Finding 2 (booked dates). I preferred two reliable tests to many shallow ones.

## Approach

- Page objects in `pages/`, data in `utils/`, scenarios in `tests/`.
- Locators use roles, visible text and placeholders. Where the site has no accessible name, a comment explains the choice.
- Each test creates its own data: a unique last name and a random stay 1 to 4 years ahead. Tests can run alone and in any order.
- No fixed waits. Playwright waits for the expected state.

## A slow or unavailable site

Timeouts are generous and each test retries once. A failure keeps a screenshot and a trace. If the site resets between the booking and the admin check (about every 10 minutes), the retry makes a new booking.

## Assumptions

- Fees are £25 for cleaning and £15 for service, as shown on the site.
- Room 1 exists, as it does after each reset.

## With more time

API tests for booking validation, the past-date and booked-date findings, Firefox and WebKit, and deleting the test booking at the end.
