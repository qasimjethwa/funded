# Contributing to Funded

Funded is only as good as its dataset. One wrong deadline costs a student a
real opportunity, so the rules below are not bureaucracy — they are the
product.

## Adding or updating an opportunity

Edit `docs/data/opportunities.json` and open a pull request. One entry per
opportunity, following the existing schema:

```json
{
  "id": "kebab-case-unique-id",
  "name": "Programme name",
  "org": "Organiser",
  "type": "conference | summit | ambassador | research | fellowship | grant",
  "location": "City, Country (or Remote)",
  "eventDates": "Human-readable dates, or null",
  "deadline": "YYYY-MM-DD or null",
  "deadlineNote": "What the official page says about timing, or null",
  "status": "open | watch",
  "covers": { "flight": true, "stay": true, "pass": null, "stipend": false },
  "coversNote": "Coverage in the official page's own terms",
  "eligibility": {
    "studentOnly": true,
    "minAge": null,
    "maxAge": null,
    "years": null,
    "countries": "any",
    "fields": ["cs", "ai-ml"],
    "note": "Who can apply, in plain words"
  },
  "url": "https://official-page.example/apply",
  "verifiedOn": "YYYY-MM-DD",
  "checklist": ["Step one", "Step two"]
}
```

## The rules

1. **Official link required.** `url` must be the programme's own page —
   not an aggregator, a blog post, a social post, or a search result.
2. **No invented deadlines or coverage.** Every date, age limit, country
   restriction and coverage claim must come from that official page. If
   the page doesn't state it, use `null` ("not stated") — never guess,
   never copy last year's terms as if they were this year's.
3. **`verifiedOn` is the date you checked.** Set it to the day you read
   the official page, in `YYYY-MM-DD`. Updating an entry means
   re-verifying it and moving the date.
4. **`status` means what it says.** `"open"` only while applications are
   actually being accepted. Announced-but-not-open, closed, or
   next-cycle programmes are `"watch"`, with a `deadlineNote` explaining
   the state in the official page's terms.
5. **Eligibility fields are filters, not decoration.** Only fill
   `minAge` / `maxAge` / `years` / `countries` when the official page
   states the restriction. A wrong restriction hides the opportunity from
   students who could have applied. When in doubt, leave it `null` and
   explain in `eligibility.note` — the UI will mark it "check eligibility"
   instead of hiding it.
6. **Coverage booleans are claims.** `true` means the official page says
   it's covered for selected applicants, `false` means it says it isn't,
   `null` means it doesn't say. Put the nuance (caps, reimbursements,
   "up to", conditions) in `coversNote`.
7. **No paid programmes.** If applying or participating requires paying
   for the programme itself, it doesn't belong here. Funded is for
   opportunities that fund the student, not the other way round.

## Code contributions

- The site is 100% static: no build step, no dependencies, no external
  requests, no CDNs, no web fonts. Keep it that way.
- Eligibility logic belongs in `docs/eligibility.js` as pure functions,
  with tests in `test/eligibility.test.js`. Run them before opening a PR:

  ```sh
  node test/eligibility.test.js
  ```

- The honesty rule is load-bearing: never label anyone "eligible", never
  hide an entry on an unknown, never show a negative countdown.

## Fixing a wrong entry

Found a deadline that moved or coverage that changed? That's the most
valuable PR you can send. Update the entry, move `verifiedOn` to today,
and link the official page that proves the change in your PR description.
