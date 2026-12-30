# Funded

**Travel the world. Pay for none of it.**

An eligibility-first finder for funded conferences, summits, ambassador
programmes and research stays for students.

**Live demo:** https://qasimjethwa.github.io/funded/

Most students don't miss funded opportunities because they aren't good
enough. They miss them because they find out after the deadline — or apply
to things they were never eligible for. Funded fixes the order: tell it who
you are, and it shows only what you can actually apply to, sorted by what
closes first.

## What it does

- **Profile filter** — age, year of study, where you're based, your field.
  Entries a stated rule clearly rules you out of are hidden.
- **Honest verdicts** — the best label is *"Looks eligible — confirm on
  official page."* Anything the data or your profile can't settle is marked
  *"Check eligibility"* instead of being hidden or oversold. Funded never
  claims you are eligible.
- **Coverage at a glance** — flight, stay, pass, stipend: covered, not
  covered, or not stated. "Not stated" is shown as exactly that.
- **Deadline countdowns** — big numerals, soonest first. No announced
  deadline says so; a passed window says *"watch for next"* — never a
  negative countdown.
- **Checklists and calendar export** — each entry carries an application
  checklist and a one-click `.ics` deadline download.
- **No account, no tracking, no backend.** One static page, one JSON
  dataset, zero external requests. Your profile never leaves your browser.

## How eligibility filtering works

The logic lives in [`docs/eligibility.js`](docs/eligibility.js) — pure
functions, shared between the browser and the Node test suite in
[`test/eligibility.test.js`](test/eligibility.test.js).

An entry is hidden only when a **stated** rule clearly fails:

- your age is outside the stated minimum/maximum,
- the programme is students-only and you're not a student,
- your year of study isn't in the stated list of years,
- the stated country list doesn't include the country you're based in.

Unknown or unstated fields never hide an entry — they produce a
*"Check eligibility"* tag with the reason. Field of study is a soft signal
(fields are fuzzy), so a mismatch asks for a check rather than hiding.
There's also a toggle to show the entries that rule you out, so you can see
exactly what the filter removed and why.

## The dataset

Opportunities live in
[`docs/data/opportunities.json`](docs/data/opportunities.json). Each entry
records the name, organiser, type, location, event dates, deadline, what
the funding covers, who can apply, an application checklist, the official
link, and the date the entry was last verified against that official page.

## Contributing an opportunity

Know a funded opportunity students keep missing? Add it:

1. Fork this repo.
2. Add one entry to `docs/data/opportunities.json`, following the existing
   schema.
3. Open a pull request.

The rules are short and strict — see [CONTRIBUTING.md](CONTRIBUTING.md).
The short version: an official link is required, deadlines and coverage
must come from that official page (never invented, never copied from an
aggregator), and every entry carries the date you verified it.

## Design

A travel-magazine index crossed with a departure board: off-white paper,
black type, one stamp-red, and real destination photography. Huge tight
headline with a single italic serif accent word — *none* — a photo strip
of places actually in the index, and each opportunity presented as a
ticket stub: destination photo with a place caption, a printed coverage
checklist, and a perforated stub carrying the status stamp
("OPEN NOW" / "WATCH", slightly rotated, like ink on paper) and the big
deadline numeral. System fonts only, no webfonts, no gradients, no
glass, no glow — print, not dashboard.

Photographs are licence-clear place photography (Wikimedia Commons
CC BY / CC BY-SA, one Unsplash image), stored locally in
[`docs/assets/`](docs/assets/) so the page makes zero external requests.
They show the destination named in each caption, never the programme
itself. Full credits: [`docs/assets/CREDITS.md`](docs/assets/CREDITS.md).

## Run it locally

```sh
git clone https://github.com/qasimjethwa/funded.git
cd funded
python3 -m http.server --directory docs 8000
# open http://localhost:8000
```

Opening `docs/index.html` straight from disk mostly works, but browsers
block the dataset fetch from `file://` — the page says so honestly instead
of showing a blank index. Serving the folder (or GitHub Pages) is the
intended path.

Run the tests:

```sh
node test/eligibility.test.js
```

## Honesty note

Deadlines and coverage were verified on the date shown on each entry.
Programmes change rules, dates and funding without telling anyone, so
**always confirm on the official page** before you plan around a date.
Funded does not guarantee selection, funding, visas or travel — it stops
you missing the door; walking through it is still on you.

## Licence

MIT — see [LICENSE](LICENSE).
