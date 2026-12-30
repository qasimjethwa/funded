"use strict";
/* Plain Node assert tests. Run: node test/eligibility.test.js */
const assert = require("node:assert");
const F = require("../docs/eligibility.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log("ok - " + name);
}

// Own fixture only — the real dataset lives in docs/data/opportunities.json.
function opp(overrides) {
  return Object.assign(
    {
      id: "fixture-one",
      name: "Fixture Summit",
      org: "Fixture Org",
      type: "summit",
      location: "Berlin, Germany",
      eventDates: "1–3 Jun 2027",
      deadline: "2027-01-15",
      deadlineNote: null,
      status: "open",
      covers: { flight: true, stay: true, pass: true, stipend: false },
      coversNote: "Travel grant for selected students.",
      eligibility: {
        studentOnly: true,
        minAge: 18,
        maxAge: 25,
        years: [2, 3],
        countries: "any",
        fields: ["cs", "ai-ml"],
        note: "Current students in year 2 or 3.",
      },
      url: "https://example.org/fixture",
      verifiedOn: "2026-12-30",
      checklist: ["Confirm eligibility", "Submit application"],
    },
    overrides || {}
  );
}

const qasimLike = { age: 20, year: 2, basedIn: "India", field: "ai-ml" };
const today = new Date(Date.UTC(2026, 11, 30)); // 2026-12-30

test("matching profile looks eligible (never guaranteed)", () => {
  const r = F.evaluateEligibility(opp(), qasimLike);
  assert.strictEqual(r.verdict, "looks-eligible");
  assert.deepStrictEqual(r.failures, []);
});

test("age below minimum is ineligible", () => {
  const r = F.evaluateEligibility(opp(), { ...qasimLike, age: 17 });
  assert.strictEqual(r.verdict, "ineligible");
});

test("age above maximum is ineligible", () => {
  const r = F.evaluateEligibility(opp(), { ...qasimLike, age: 26 });
  assert.strictEqual(r.verdict, "ineligible");
});

test("missing age with an age limit is a check, not a hide", () => {
  const r = F.evaluateEligibility(opp(), { ...qasimLike, age: null });
  assert.strictEqual(r.verdict, "check");
  assert.ok(r.unknowns.length > 0);
});

test("studentOnly hides graduates and non-students", () => {
  for (const year of ["graduated", "not-student"]) {
    const r = F.evaluateEligibility(opp(), { ...qasimLike, year });
    assert.strictEqual(r.verdict, "ineligible", year);
  }
});

test("year outside the listed years is ineligible", () => {
  const r = F.evaluateEligibility(opp(), { ...qasimLike, year: 1 });
  assert.strictEqual(r.verdict, "ineligible");
});

test("unknown year with a year restriction is a check", () => {
  const r = F.evaluateEligibility(opp(), { ...qasimLike, year: null });
  assert.strictEqual(r.verdict, "check");
});

test("country list without India hides an India-based profile", () => {
  const o = opp();
  o.eligibility = { ...o.eligibility, countries: ["Germany", "France"] };
  assert.strictEqual(F.evaluateEligibility(o, qasimLike).verdict, "ineligible");
});

test("country list with India passes an India-based profile", () => {
  const o = opp();
  o.eligibility = { ...o.eligibility, countries: ["India", "Nepal"] };
  assert.strictEqual(F.evaluateEligibility(o, qasimLike).verdict, "looks-eligible");
});

test('"Other" base with a country list is a check, never a hide', () => {
  const o = opp();
  o.eligibility = { ...o.eligibility, countries: ["Germany"] };
  const r = F.evaluateEligibility(o, { ...qasimLike, basedIn: "Other" });
  assert.strictEqual(r.verdict, "check");
});

test("null eligibility fields never hide an entry", () => {
  const o = opp({
    eligibility: {
      studentOnly: null, minAge: null, maxAge: null,
      years: null, countries: null, fields: [], note: null,
    },
  });
  const r = F.evaluateEligibility(o, qasimLike);
  assert.strictEqual(r.verdict, "check");
  assert.deepStrictEqual(r.failures, []);
});

test("field mismatch is a check, not a hide", () => {
  const r = F.evaluateEligibility(opp(), { ...qasimLike, field: "science" });
  assert.strictEqual(r.verdict, "check");
});

test("empty profile checks rather than hides a restricted entry", () => {
  const r = F.evaluateEligibility(opp(), {});
  assert.strictEqual(r.verdict, "check");
});

test("daysUntil counts whole days and handles null", () => {
  assert.strictEqual(F.daysUntil("2027-01-15", today), 16);
  assert.strictEqual(F.daysUntil("2026-12-30", today), 0);
  assert.strictEqual(F.daysUntil(null, today), null);
  assert.strictEqual(F.daysUntil("not-a-date", today), null);
});

test("deadlineInfo never shows a negative countdown", () => {
  const past = F.deadlineInfo(opp({ deadline: "2026-12-01" }), today);
  assert.strictEqual(past.state, "passed");
  assert.strictEqual(past.label, "Window passed — watch for next");
  assert.ok(!/-\d/.test(past.label));
  assert.strictEqual(F.deadlineInfo(opp({ deadline: null }), today).label,
    "Deadline not announced");
  assert.strictEqual(F.deadlineInfo(opp({ deadline: "2026-12-30" }), today).label,
    "Closes today");
  assert.strictEqual(F.deadlineInfo(opp({ deadline: "2026-12-31" }), today).label,
    "1 day left");
});

test("sortByDeadline puts null deadlines last", () => {
  const sorted = F.sortByDeadline([
    opp({ id: "c", name: "C", deadline: null }),
    opp({ id: "b", name: "B", deadline: "2027-02-01" }),
    opp({ id: "a", name: "A", deadline: "2027-01-01" }),
  ]);
  assert.deepStrictEqual(sorted.map((o) => o.id), ["a", "b", "c"]);
});

test("filter hides ineligible unless showIneligible is on", () => {
  const list = [opp(), opp({ id: "two", name: "Second" })];
  const young = { ...qasimLike, age: 16 };
  assert.strictEqual(
    F.filterOpportunities(list, { profile: young }).length, 0);
  assert.strictEqual(
    F.filterOpportunities(list, { profile: young, showIneligible: true }).length, 2);
  assert.strictEqual(
    F.filterOpportunities(list, { profile: qasimLike }).length, 2);
});

test("filter applies search, type and status", () => {
  const list = [
    opp(),
    opp({ id: "two", name: "Robotics Residency", org: "Lab", type: "research",
          status: "watch", location: "Tokyo, Japan", deadline: null }),
  ];
  const base = { profile: qasimLike };
  assert.strictEqual(F.filterOpportunities(list, { ...base, search: "tokyo" }).length, 1);
  assert.strictEqual(F.filterOpportunities(list, { ...base, type: "summit" }).length, 1);
  assert.strictEqual(F.filterOpportunities(list, { ...base, status: "watch" }).length, 1);
  assert.strictEqual(F.filterOpportunities(list, { ...base, search: "zzz" }).length, 0);
});

test("computeStats counts total, open and closing within 30 days", () => {
  const stats = F.computeStats([
    opp({ deadline: "2027-01-10" }),                    // 11 days, open
    opp({ id: "b", deadline: "2027-06-01" }),           // open, far
    opp({ id: "c", deadline: null, status: "watch" }),  // watch
    opp({ id: "d", deadline: "2026-12-01" }),           // passed, open
  ], today);
  assert.deepStrictEqual(stats, { total: 4, open: 3, closingWithin30: 1 });
});

test("buildICS makes an all-day event and needs a deadline", () => {
  const ics = F.buildICS(opp(), today);
  assert.ok(ics.includes("BEGIN:VEVENT"));
  assert.ok(ics.includes("DTSTART;VALUE=DATE:20270115"));
  assert.ok(ics.includes("DTEND;VALUE=DATE:20270116"));
  assert.ok(ics.includes("URL:https://example.org/fixture"));
  assert.strictEqual(F.buildICS(opp({ deadline: null }), today), null);
});

test("buildICS escapes commas and semicolons in text", () => {
  const ics = F.buildICS(opp({ name: "Summit, Berlin; 2027" }), today);
  assert.ok(ics.includes("Summit\\, Berlin\\; 2027"));
});

console.log("\n" + passed + " tests passed");
