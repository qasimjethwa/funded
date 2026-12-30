# Funded — dataset verification log

Verified on **2026-12-30** (Asia/Kolkata). Every kept entry was found via search and then
opened on its official page in the same run; search snippets alone were not treated as
verification. No Apply / Register / Submit control was activated — read-only throughout.
Where an official page did not state a deadline, coverage item, or eligibility rule, the
dataset uses `null` rather than a guess. `covers` is `true` only where the official page
explicitly says the item is covered/included, `false` only where it explicitly says it is
not, otherwise `null`.

Status rule: `open` only where the official page shows applications currently open with a
future deadline; otherwise `watch` (annual/recurring, next window not announced, window
not yet open, or rolling with no deadline). Application deadlines and event dates are
separate fields throughout.

Result: **14 kept (5 open, 9 watch)**, 6 dropped. No paid programmes and no programmes
with an application fee are included.

## Kept entries

### 1. AWS All Builders Welcome Grant (re:Invent) — watch
- Official: https://aws.amazon.com/events/reinvent/experiences/all-builders-welcome/
- Grant page: covers in-person re:Invent attendance for early-career technologists /
  limited university students; "Applications are now closed." No closing date or next
  window stated on the official page.
- Terms linked from the grant page: age 21+, within first 5 years of technology career or
  a university student preparing for a career in technology, plus a barriers/mission
  criterion; benefits are a full conference pass, roundtrip flight and hotel
  accommodations; personal expenses are not eligible for reimbursement (stipend = false).
- re:Invent homepage gives a 2027 save-the-date (29 Nov–3 Dec 2027, Las Vegas); no 2027
  grant window announced.

### 2. PyCon US 2027 Travel Grants — open, deadline 2027-02-19
- Official: https://us.pycon.org/2027/attend/travel-grants/
- Opened 15 Dec 2026, closes 19 Feb 2027 23:59:59 US Eastern; awards 26 Feb 2027,
  accept/decline by 11 Mar 2027. Event 12–16 May 2027, Long Beach, USA.
- Request guidance: $2,000 or less international / $1,500 or less US domestic. Airfare
  (economy) and lodging covered within limits; FAQ: complimentary registration via promo
  code for approved grantees; food/per diems, insurance, baggage and taxis not covered
  (stipend = false). Reimbursement after attendance.
- Eligibility wording is broad (speakers, students, other attendees who might otherwise
  not attend); no age, country or student-only restriction stated.

### 3. PyCon DE 2027 Financial Aid Programme — watch
- Official: https://pycon.de/financial-aid/
- Past window: applications 21 Oct–27 Dec 2026, deadline 27 Dec 2026 23:59 CET (closed
  as of 2026-12-30); notification 20 Jan 2027. Next window not announced. Conference
  20–22 April 2027, Heidelberg, Germany.
- Europe/neighbouring up to €250, intercontinental up to €650 travel reimbursement, plus
  on-site ticket and hotel (own lodging up to €150). Flights may be declined if
  sustainable alternatives are available, so flight = null, not true.
- Open to anyone needing financial assistance; students and job seekers encouraged.
  Reimbursement after the conference; masterclasses not covered.

### 4. PyCon Italia 2027 Grants — open, deadline 2027-01-19
- Official: https://2027.pycon.it/en/grants-info
- Applications open until 19 January 2027 AoE (exact time not stated). Event 2–5 June
  2027, Bologna, Italy.
- Entry ticket (incl. lunches/coffee breaks) plus travel/accommodation reimbursement
  capped at €350 (Italy) / €500 (Europe) / €850 (non-European countries). Airline-ticket
  receipts are explicitly listed (flight = true) but air travel may not be reimbursed if
  land alternatives exist. No reimbursement before the conference; no direct
  accommodation offered — receipts and proof of attendance after the event.
- Categories: people facing financial difficulties, minority groups, Python community
  contributors/speakers.

### 5. PyCon Portugal 2027 Opportunity Grants — watch
- Official: https://2027.pycon.pt/information/grants/
- Grants page says applications are open and the deadline will be published; homepage
  says grant applications opened 1 Dec 2026 with a January 2027 deadline to be announced.
  No future deadline date is published, so status is `watch` under the status rule above
  even though the page says applications are open. Event 22–24 April 2027, Leiria, Portugal.
- Coverage stated only as expenses that "could include travel, hotel, registration, etc."
  with no amounts or guarantees — all `covers` values are null.
- Prioritises under-represented or marginalized groups; no student-only, age or country
  rule stated.

### 6. SREcon27 Americas Student Grants — open, deadline 2027-02-16
- Official: https://www.usenix.org/conference/srecon27americas/grants
- Grant applications due Tuesday 16 February 2027 (time/timezone not stated). Event
  12–14 April 2027, Seattle, USA.
- Limited grants for full-time students to help pay travel, accommodations and
  registration; complimentary registration plus travel funds for hotel/airfare; rarely
  covers complete costs. Proof of student status required; do not register before
  notification; attend all three days.
- Graduate students have priority; undergraduates in relevant research are considered;
  postdocs are not eligible for student grants.

### 7. One Young World Summit Scholarship — watch
- Official: https://www.oneyoungworld.com/scholarships?field_impact_country_target_id_1=All&field_impact_country_target_id=All&field_impact_sdg_target_id=All&field_impact_category_target_id=All&field_impact_year_target_id=All&page=29
- Official scholarships page: "No scholarship opportunities open at this time."
  "These fully funded leadership scholarships cover travel, accommodation, and meals";
  "Most scholarships cover the costs of" Summit access, hotel accommodation on a shared
  basis, catering, and "The cost of travel to and from the Summit location."
- "Each scholarship programme has its own set of eligibility criteria"; places open to
  all, priority to first-time Summit attendees. Age/country limits therefore left null
  for the generic entry.
- Official Future Summits page: 28 September – 1 October 2027, Tokyo International
  Forum, Tokyo, Japan.
- Qualifier: the past Leading Scholarship 2026 (Cape Town, 3–6 Nov 2026) was ages 18–35
  with a restricted country list and said transport/accommodation provision is
  case-by-case per scholar — "most cover" is not a guarantee for every scholarship.

### 8. GitHub Campus Experts — watch
- Official: https://docs.github.com/en/education/about-github-education/use-github-at-your-educational-institution/applying-to-be-a-github-campus-expert
- "Applications to the program open every July, and you'll have a full month to apply."
  July 2026 window is past as of 2026-12-30; no exact next-cycle date stated.
- Eligibility: at least 18, enrolled in a formal higher education institution with more
  than one year left before graduating, a GitHub user for at least six months, student
  status validated through the GitHub Student Developer Pack.
- Benefits stated: training, resources and support "such as swag, sponsorship, and the
  opportunity to attend events like GitHub Universe". Flight/stay/pass/stipend coverage
  not stated — all null.

### 9. Microsoft Student Ambassadors — watch
- Official: https://learn.microsoft.com/en-us/training/student-hub/become-a-student-ambassador
- "Register for the Student Ambassadors program now… No application required";
  registration takes less than 5 minutes. Rolling registration with no deadline stated,
  so status is `watch` under the status rule even though the page presents registration
  as currently available.
- "Open to all students, no matter your degree field", all degree fields and levels,
  including 2- or 4-year universities, part-time or full-time. No age limit or country
  list stated on the page opened.
- Benefits: "Microsoft 365, Visual Studio Enterprise, $150 USD monthly Azure credits,
  badges, swag, and more." Flight/stay/pass/stipend not stated — all null.

### 10. CERN openlab Summer Student Programme — open, deadline 2027-01-21
- Official: https://openlab.cern/cern-openlab-summer-student-programme/
- "The call for applications for the 2027 CERN openlab summer student programme is now
  open"; deadline 21 January 2027 at 23:59 (Geneva time). 9 weeks starting 21 or 28 June
  2027, Geneva, Switzerland.
- Bachelor or Master student (not PhD) in computer science, mathematics, engineering or
  physics, at least 6 semesters (3 academic years) completed by summer 2027, still
  registered as a student during the stay; candidates of all nationalities welcome.
- "Allowance: 94 CHF per calendar day", "Travel allowance on a lump sum basis at the end
  of your stay" toward travel between Geneva and residence (flight = true as travel
  support, not a booked ticket), health-insurance coverage, only "Assistance to find
  accommodation" (stay = null).

### 11. University of Tokyo Research Internship Program (UTRIP) — watch
- Official: https://www.s.u-tokyo.ac.jp/en/utrip/apply-now
- UTRIP 2027 application period was 12 November – 25 December 2026 until 17:00 Japan
  Standard Time (GMT+0900), recommendation form same deadline — closed as of 2026-12-30,
  next window not announced. Programme 23 June – 3 August 2027, Tokyo, Japan.
- Bachelor's student in a natural science or related field at a university outside Japan,
  at least one full year completed at application, expected to return to the degree
  afterwards; priority to 3rd year of a 4-year / 2nd year of a 3-year bachelor's.
  Nationality not stated (criterion is university location), so countries = null.
- "free housing will be provided for the duration of the stay for all participants";
  one-time allowance 140,000 / 160,000 / 170,000 JPY by university location "to support
  both the round trip airfare to Japan and daily expenses", paid on arrival. Official
  note: costs beyond the scholarship are the participant's own (flight support is partial).

### 12. Aalto University Science Institute (AScI) International Summer Research Programme — watch
- Official: https://www.aalto.fi/en/aalto-university-science-institute-asci/aalto-university-science-institute-international-summer-research-programme
- "Application period: January 7–31, 2027 (strict deadline, UTC+2)" — not yet open on
  2026-12-30, hence `watch` despite the future deadline being kept in the dataset.
  Projects posted 14 December 2026. 12 weeks June–August 2027, Otaniemi, Espoo/Helsinki,
  Finland; remote employment is not possible.
- Open to bachelor's, master's and — in exceptional cases — doctoral students worldwide;
  no year-of-study minimum stated on the page (years = null).
- "Salary: 2000+ EUR/month depending on # of years of study", "modest travel bonus
  (400/800EUR for those coming from inside/outside Europe)" (flight = true as travel
  support, not a booked ticket), "assistance finding low-cost student housing"
  (stay = null).

### 13. ESO Summer Research Programme — open, deadline 2027-01-31
- Official: https://www.eso.org/sci/meetings/2027/SummerResearch2027/eligibilitydates.html
- Applications open 7 December 2026; deadline for application and reference letter
  31 January 2027, 23:59 CET. Programme 28 June – 6 August 2027, Garching, Germany,
  full six weeks in person.
- University students in any STEM field who have not started a PhD and will have
  completed at least two years of university studies by 30 June 2027; completed
  bachelor's/master's graduates who have not started a PhD may also apply
  (studentOnly = false). Any nationality, priority to ESO Member States, Chile and
  Australia.
- "ESO books and pays for your travel to and from Garching in advance, including
  international economy-class flights or rail from any country"; shared apartment
  arranged, paid through a modest stipend covering accommodation and basic living
  expenses including food; visa fees are not covered.

### 14. Research Internships at Max Planck Institutes in Computer Science (MPI-CIS) — watch
- Official: https://www.cis.mpg.de/internships/
- Substitute entry, added after DESY could not be verified live (see Dropped).
- "All internships are fully funded, covering living costs, housing and roundtrip travel
  costs"; monthly stipend sufficient to comfortably cover living costs. Typically
  12–14 weeks, any time of year, most starting May–August; Saarbrücken, Kaiserslautern
  or Bochum, Germany.
- Summer starts: strict deadline 1 November of the previous year (1 Nov 2026 for summer
  2027, past). Non-summer starts: no fixed deadline, apply at least 5 months before the
  intended start — no single future deadline date, hence `watch` with deadline null.
- Exceptional Bachelor's, Master's and Doctoral students worldwide; industry applicants
  interested in academic CS research may also apply (studentOnly = false), with
  background roughly equivalent to the first three years of a CS bachelor's by start.

## Dropped candidates

- **DESY Summer Student Programme — dropped, 2027 window unconfirmable live.** Official
  DESY pages returned only stale copies describing the 2026 programme ("Applications are
  now closed!", 21 July–10 Sept 2026); a fresh-copy request failed. Secondary sources
  claim a 2027 edition (deadline 31 Jan 2027), but snippets/secondary sites are not
  verification, so nothing from them was published. Re-verify on the official site
  before adding.
- **Google Developer Student Clubs / GDG organiser — dropped, eligibility unconfirmable.**
  The official Google page confirms the current programme name is "Google Developer
  Groups on Campus" with a "Lead a GDG on Campus" route, but neither it nor Google
  support states student eligibility criteria, age, year of study, application
  window/deadline, or funding coverage.
- **European Youth Summit (Madrid) — dropped, application fee.** The official summit page
  confirms 13–16 April 2027 in Madrid, scholarship deadline 20 January 2027 23:59 CET,
  ages 18–50, all nationalities, 50 fully funded / 100 partially funded / 150 forum-access
  places — but the official scholarship product page
  (https://thecda.co/product/eys-2027-scholarships/) lists "Price: 17 USD" for
  "EYS 2027 Scholarships". A fee to apply excludes it. Note the main summit page does
  not state this fee.
- **Youth America Summit — dropped, unclear / not shown as funded.** No official funded
  programme by that name was found. The closest real entity, the Young Americas Forum
  (YABT), describes a past edition (2–3 December 2025, Punta Cana) with no travel/stay/
  pass funding, current application window, or student eligibility stated on its
  official page.
- **OIST Research Internship — rejected as substitute, application fee.** Official page
  states a 5,000 JPY application fee.
- **ISTernship (ISTA) — not used.** A current open call could not be verified on an
  official page in this run; secondary sources conflict / suggest a pause.

## Conflicts and cautions found on official pages

- **PyCon Portugal** says grant applications are open but publishes no deadline date
  (January 2027, to be announced). Kept as `watch`; it is effectively open-with-TBA-deadline.
- **Microsoft Student Ambassadors** presents rolling registration as available now with
  no deadline; kept as `watch` under the future-deadline rule for `open`.
- **Aalto AScI** has a future deadline (31 Jan 2027) but applications do not open until
  7 Jan 2027; kept as `watch` with the deadline recorded.
- **One Young World** generic page says "most scholarships" cover travel/accommodation,
  while a past flagship scholarship page made transport/accommodation case-by-case.
  Coverage in the dataset reflects the generic page; each scholarship's own terms govern.
- **PyCon US** main page says free tickets can no longer be offered to everyone who
  applies, while its FAQ describes complimentary registration for approved grantees.
  Pass = true for recipients, not all applicants.
- **PyCon DE / Italia** flight coverage is conditional on low-carbon/land alternatives;
  DE flight is null, Italia flight is true only because airline-ticket receipts are
  explicitly listed, with the condition noted.
- **CERN openlab / Aalto / UTRIP** "flight" means a travel allowance/bonus toward costs,
  not a booked or fully paid ticket (unlike ESO and MPI-CIS). The `coversNote` wording
  preserves this distinction.
- **CERN openlab** announcement links to a careers URL containing "2026" in the slug
  while announcing the 2027 programme with a 21 Jan 2027 deadline; programme/FAQ pages
  consistently say 2027, treated as a slug artefact.
- **European Youth Summit** main page omits the $17 scholarship application fee that its
  own product page charges (reason for dropping).
- AWS community/Builder Center posts mention a past July closing date and extra perks;
  not used — the official grant page/terms do not state that date or those perks.
