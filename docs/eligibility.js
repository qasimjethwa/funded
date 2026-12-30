/*
 * Funded — eligibility logic.
 * Pure functions only: no DOM, no fetch. Runs in the browser (window.Funded)
 * and in Node (module.exports) so the same code is unit-tested.
 *
 * Honesty rule: we never claim someone IS eligible. The best verdict is
 * "looks-eligible" (confirm on the official page). Anything we cannot
 * verify from the profile or the dataset becomes "check", never a hide.
 * Only a clear, stated rule the profile clearly fails hides an entry.
 */
(function (root) {
  "use strict";

  function isNumber(v) {
    return typeof v === "number" && Number.isFinite(v);
  }

  function norm(s) {
    return String(s == null ? "" : s).trim().toLowerCase();
  }

  /*
   * profile: {
   *   age: number|null,
   *   year: 1|2|3|4|"graduated"|"not-student"|null,
   *   basedIn: "India"|"Other"|null,
   *   field: "cs"|"ai-ml"|"engineering"|"science"|"other"|null
   * }
   * Returns { verdict: "looks-eligible"|"check"|"ineligible",
   *           failures: [string], unknowns: [string] }
   */
  function evaluateEligibility(opp, profile) {
    var e = (opp && opp.eligibility) || {};
    var p = profile || {};
    var failures = [];
    var unknowns = [];

    var isStudent = isNumber(p.year);
    var knownNonStudent = p.year === "graduated" || p.year === "not-student";

    // Student-only rule.
    if (e.studentOnly === true) {
      if (knownNonStudent) failures.push("Open to current students only");
      else if (!isStudent) unknowns.push("Students only — add your year of study");
    } else if (e.studentOnly == null) {
      unknowns.push("Whether students-only is not stated");
    }

    // Age bounds.
    if (isNumber(e.minAge) || isNumber(e.maxAge)) {
      if (!isNumber(p.age)) {
        unknowns.push("Has an age limit — add your age");
      } else {
        if (isNumber(e.minAge) && p.age < e.minAge)
          failures.push("Minimum age is " + e.minAge);
        if (isNumber(e.maxAge) && p.age > e.maxAge)
          failures.push("Maximum age is " + e.maxAge);
      }
    }

    // Year-of-study list.
    if (Array.isArray(e.years) && e.years.length > 0) {
      if (isStudent) {
        if (e.years.indexOf(p.year) === -1)
          failures.push(
            "Open to year " + e.years.join(", ") + " students"
          );
      } else if (knownNonStudent) {
        failures.push("Open to year " + e.years.join(", ") + " students");
      } else {
        unknowns.push("Year-of-study restriction — add your year");
      }
    }

    // Countries: "any" passes, a list is checked, null is unknown.
    if (Array.isArray(e.countries) && e.countries.length > 0) {
      var list = e.countries.map(norm);
      if (!p.basedIn) {
        unknowns.push("Country restriction — add where you are based");
      } else if (norm(p.basedIn) === "india") {
        if (list.indexOf("india") === -1 && list.indexOf("in") === -1)
          failures.push("Not open to applicants based in India");
      } else {
        // "Other" does not tell us which country, so we cannot rule
        // anyone out — that is a check, not a hide.
        unknowns.push("Country restriction — check your country is listed");
      }
    } else if (e.countries == null) {
      unknowns.push("Eligible countries not stated");
    }

    // Field is a soft signal only: fields are fuzzy ("ai-ml" vs "cs"),
    // so a mismatch asks for a check instead of hiding the entry.
    if (Array.isArray(e.fields) && e.fields.length > 0) {
      var fields = e.fields.map(norm);
      var openToAll =
        fields.indexOf("any") !== -1 || fields.indexOf("other") !== -1;
      if (p.field && !openToAll && fields.indexOf(norm(p.field)) === -1) {
        unknowns.push("Listed for " + e.fields.join(", ") + " — check your field counts");
      }
    }

    var verdict = failures.length
      ? "ineligible"
      : unknowns.length
        ? "check"
        : "looks-eligible";
    return { verdict: verdict, failures: failures, unknowns: unknowns };
  }

  function parseDateOnly(s) {
    if (!s || typeof s !== "string") return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return Number.isNaN(d.getTime()) ? null : d;
  }

  function startOfDayUTC(d) {
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  }

  /* Whole days from `today` to the deadline. Negative means passed. */
  function daysUntil(deadline, today) {
    var d = parseDateOnly(deadline);
    if (!d) return null;
    var t = today instanceof Date ? today : new Date();
    return Math.round((startOfDayUTC(d) - startOfDayUTC(t)) / 86400000);
  }

  /*
   * { state: "none"|"passed"|"today"|"open", days: number|null, label }
   * The label never shows a negative countdown.
   */
  function deadlineInfo(opp, today) {
    var days = daysUntil(opp && opp.deadline, today);
    if (days === null)
      return { state: "none", days: null, label: "Deadline not announced" };
    if (days < 0)
      return { state: "passed", days: days, label: "Window passed — watch for next" };
    if (days === 0) return { state: "today", days: 0, label: "Closes today" };
    if (days === 1) return { state: "open", days: 1, label: "1 day left" };
    return { state: "open", days: days, label: days + " days left" };
  }

  /* Deadline ascending, null/invalid deadlines last, then name. */
  function sortByDeadline(opps) {
    return opps.slice().sort(function (a, b) {
      var da = parseDateOnly(a.deadline);
      var db = parseDateOnly(b.deadline);
      if (da && db && da.getTime() !== db.getTime())
        return da.getTime() - db.getTime();
      if (da && !db) return -1;
      if (!da && db) return 1;
      return String(a.name || "").localeCompare(String(b.name || ""));
    });
  }

  function matchesSearch(opp, query) {
    var q = norm(query);
    if (!q) return true;
    var hay = [opp.name, opp.org, opp.location, opp.type]
      .map(norm)
      .join(" ");
    return q.split(/\s+/).every(function (word) {
      return hay.indexOf(word) !== -1;
    });
  }

  /*
   * filters: { profile, search, type, status, showIneligible }
   * status: "all" | "open" | "watch". Returns entries annotated with
   * their eligibility verdict, sorted by deadline.
   */
  function filterOpportunities(opps, filters) {
    var f = filters || {};
    var out = [];
    (opps || []).forEach(function (opp) {
      if (f.type && f.type !== "all" && norm(opp.type) !== norm(f.type)) return;
      if (f.status && f.status !== "all" && norm(opp.status) !== norm(f.status))
        return;
      if (!matchesSearch(opp, f.search)) return;
      var result = evaluateEligibility(opp, f.profile);
      if (result.verdict === "ineligible" && !f.showIneligible) return;
      out.push({ opp: opp, eligibility: result });
    });
    var sorted = sortByDeadline(out.map(function (x) { return x.opp; }));
    var byId = {};
    out.forEach(function (x) { byId[x.opp.id || x.opp.name] = x; });
    return sorted.map(function (opp) { return byId[opp.id || opp.name]; });
  }

  function computeStats(opps, today) {
    var list = opps || [];
    var open = 0;
    var closingSoon = 0;
    list.forEach(function (opp) {
      if (norm(opp.status) === "open") open += 1;
      var days = daysUntil(opp.deadline, today);
      if (days !== null && days >= 0 && days <= 30) closingSoon += 1;
    });
    return { total: list.length, open: open, closingWithin30: closingSoon };
  }

  function escapeICS(text) {
    return String(text == null ? "" : text)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  /* All-day calendar event on the deadline date. Null without a deadline. */
  function buildICS(opp, now) {
    var d = parseDateOnly(opp && opp.deadline);
    if (!d) return null;
    function stamp(date) {
      return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    }
    function dateOnly(date) {
      return date.toISOString().slice(0, 10).replace(/-/g, "");
    }
    var end = new Date(d.getTime() + 86400000);
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Funded//Deadline//EN",
      "BEGIN:VEVENT",
      "UID:" + escapeICS(opp.id || opp.name) + "@funded",
      "DTSTAMP:" + stamp(now instanceof Date ? now : new Date()),
      "DTSTART;VALUE=DATE:" + dateOnly(d),
      "DTEND;VALUE=DATE:" + dateOnly(end),
      "SUMMARY:" + escapeICS("Deadline: " + (opp.name || "Opportunity")),
      "DESCRIPTION:" +
        escapeICS(
          "Application deadline for " +
            (opp.name || "") +
            (opp.org ? " (" + opp.org + ")" : "") +
            ". Confirm the exact closing time and timezone on the official page: " +
            (opp.url || "")
        ),
    ];
    if (opp.url) lines.push("URL:" + opp.url);
    lines.push("END:VEVENT", "END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
  }

  var api = {
    evaluateEligibility: evaluateEligibility,
    parseDateOnly: parseDateOnly,
    daysUntil: daysUntil,
    deadlineInfo: deadlineInfo,
    sortByDeadline: sortByDeadline,
    matchesSearch: matchesSearch,
    filterOpportunities: filterOpportunities,
    computeStats: computeStats,
    buildICS: buildICS,
    escapeICS: escapeICS,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.Funded = api;
})(typeof window !== "undefined" ? window : globalThis);
