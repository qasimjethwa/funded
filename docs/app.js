"use strict";
/* Funded — app wiring. All decisions live in eligibility.js (tested);
   this file only reads the dataset, renders, and listens. */
(function () {
  var F = window.Funded;
  var DATA_URL = "data/opportunities.json";
  var opportunities = [];
  var datasetVerifiedOn = null;

  /* Destination photography, mapped by entry id (dataset stays clean).
     Generic place photos captioned by place — see assets/CREDITS.md. */
  var PHOTOS = {
    "aws-all-builders-welcome-grant-reinvent":
      ["assets/las-vegas.jpg", "Las Vegas, USA", "The Strip at night, Las Vegas"],
    "pycon-us-2027-travel-grants":
      ["assets/long-beach.jpg", "Long Beach, USA", "Waterfront and palm trees, Long Beach"],
    "pycon-de-2027-financial-aid":
      ["assets/heidelberg.jpg", "Heidelberg, Germany", "Heidelberg old town, castle and Old Bridge"],
    "pycon-italia-2027-grants":
      ["assets/bologna.jpg", "Bologna, Italy", "The Two Towers of Bologna against the sky"],
    "pycon-portugal-2027-opportunity-grants":
      ["assets/leiria.jpg", "Leiria, Portugal", "Leiria Castle on its hill"],
    "srecon27-americas-student-grants":
      ["assets/seattle.jpg", "Seattle, USA", "The Space Needle and Seattle skyline at sunset"],
    "one-young-world-summit-scholarship":
      ["assets/tokyo.jpg", "Tokyo, Japan", "Shibuya Scramble Crossing at night, Tokyo"],
    "github-campus-experts":
      ["assets/campus.jpg", "Remote / global", "Students with a laptop on a campus lawn"],
    "microsoft-student-ambassadors":
      ["assets/campus.jpg", "Remote / global", "Students with a laptop on a campus lawn"],
    "cern-openlab-summer-student-programme":
      ["assets/geneva.jpg", "Geneva, Switzerland", "The Jet d'Eau fountain on Lake Geneva"],
    "utrip-university-of-tokyo":
      ["assets/tokyo-university.jpg", "Tokyo, Japan", "Yasuda Auditorium, University of Tokyo"],
    "aalto-asci-international-summer-research":
      ["assets/helsinki.jpg", "Helsinki, Finland", "Senate Square and Helsinki Cathedral"],
    "eso-summer-research-programme":
      ["assets/munich.jpg", "Munich, near Garching", "Munich skyline and Frauenkirche towers"],
    "mpi-cis-research-internships":
      ["assets/saarbruecken.jpg", "Saarbrücken, Germany", "Ludwigskirche, Saarbrücken"],
  };

  var els = {};
  [
    "stats", "stat-total", "stat-open", "stat-closing", "dataset-note",
    "filters", "age", "year", "based-in", "field", "search", "type",
    "status", "show-ineligible", "reset", "result-count", "list",
    "empty", "empty-reset", "error", "retry",
  ].forEach(function (id) { els[id] = document.getElementById(id); });

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    var d = F.parseDateOnly(iso);
    if (!d) return iso || "";
    return d.toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    });
  }

  function readProfile() {
    var age = parseInt(els.age.value, 10);
    var yearRaw = els.year.value;
    var year = /^[1-4]$/.test(yearRaw) ? parseInt(yearRaw, 10)
      : yearRaw || null;
    return {
      age: Number.isFinite(age) ? age : null,
      year: year,
      basedIn: els["based-in"].value || null,
      field: els.field.value || null,
    };
  }

  function coverCell(label, value) {
    var state = value === true ? ["yes", "✓", "Covered"]
      : value === false ? ["no", "✕", "Not covered"]
      : ["unknown", "?", "Not stated"];
    return '<div class="cover ' + state[0] + '">' +
      '<span class="mark-box" aria-hidden="true">' + state[1] + "</span>" +
      '<span><span class="cover-name">' + label + "</span> " +
      '<span class="cover-state">' + state[2] + "</span></span></div>";
  }

  function verdictTag(result) {
    if (result.verdict === "looks-eligible")
      return '<span class="tag verdict-looks-eligible">Looks eligible — confirm on official page</span>';
    if (result.verdict === "ineligible")
      return '<span class="tag verdict-ineligible">Rules you out</span>';
    return '<span class="tag">Check eligibility</span>';
  }

  function stubHTML(opp) {
    var info = F.deadlineInfo(opp, new Date());
    var isOpen = String(opp.status).toLowerCase() === "open";
    var big, detail;
    if (info.state === "none") {
      big = "—<small>no date yet</small>";
      detail = "<strong>Deadline not announced.</strong> " +
        esc(opp.deadlineNote || "Watch the official page for the next window.");
    } else if (info.state === "passed") {
      big = "—<small>window passed</small>";
      detail = "<strong>Window passed — watch for next.</strong> " +
        "Last deadline was " + esc(formatDate(opp.deadline)) + ". " +
        esc(opp.deadlineNote || "");
    } else if (info.state === "today") {
      big = "0<small>days left</small>";
      detail = "<strong>Closes today, " + esc(formatDate(opp.deadline)) +
        ".</strong> Check the closing time and timezone on the official page. " +
        esc(opp.deadlineNote || "");
    } else {
      big = info.days + "<small>" +
        (info.days === 1 ? "day left" : "days left") + "</small>";
      detail = "<strong>Deadline " + esc(formatDate(opp.deadline)) + ".</strong> " +
        esc(opp.deadlineNote || "");
    }
    var urgent = info.days !== null && info.days >= 0 && info.days <= 14;
    return '<div class="ticket-stub">' +
      '<span class="stamp ' + (isOpen ? "open" : "watch") + '">' +
        (isOpen ? "Open now" : "Watch") + "</span>" +
      '<div class="deadline' + (urgent ? " urgent" : "") + '">' +
        '<span class="deadline-days">' + big + "</span></div>" +
      '<p class="deadline-detail">' + detail + "</p></div>";
  }

  function rowHTML(entry, index) {
    var opp = entry.opp;
    var result = entry.eligibility;
    var covers = opp.covers || {};
    var num = String(index + 1).padStart(2, "0");

    var reasons = result.failures.concat(
      result.verdict === "check" ? result.unknowns : []
    );
    var reasonsHTML = reasons.length
      ? '<ul class="check-reasons">' + reasons.map(function (r) {
          return "<li>" + esc(r) + "</li>";
        }).join("") + "</ul>"
      : "";

    var checklist = Array.isArray(opp.checklist) && opp.checklist.length
      ? '<details class="checklist"><summary>Application checklist</summary><ol>' +
        opp.checklist.map(function (item) {
          return "<li>" + esc(item) + "</li>";
        }).join("") + "</ol></details>"
      : "";

    var calendar = opp.deadline
      ? '<button type="button" class="button ghost" data-ics="' +
        esc(opp.id) + '">Add deadline to calendar</button>'
      : "";

    var photo = PHOTOS[opp.id];
    var photoHTML = photo
      ? '<figure class="ticket-photo"><img src="' + esc(photo[0]) +
        '" alt="' + esc(photo[2]) + '" loading="lazy" width="1200" height="800">' +
        "<figcaption>" + esc(photo[1]) + "</figcaption></figure>"
      : "";

    return '<article class="ticket">' +
      photoHTML +
      '<div class="ticket-body">' +
        '<div class="ticket-top">' +
          '<span class="ticket-index" aria-hidden="true">No. ' + num + "</span>" +
          (opp.type ? '<span class="tag">' + esc(opp.type) + "</span>" : "") +
          verdictTag(result) +
        "</div>" +
        "<h3>" + (opp.url
          ? '<a href="' + esc(opp.url) + '" target="_blank" rel="noopener noreferrer">' +
            esc(opp.name) + "</a>"
          : esc(opp.name)) + "</h3>" +
        '<p class="ticket-meta">' +
          [opp.org, opp.location, opp.eventDates].filter(Boolean)
            .map(esc).join('<span class="sep">/</span>') +
        "</p>" +
        '<div class="covers" aria-label="What the funding covers">' +
          coverCell("Flight", covers.flight) +
          coverCell("Stay", covers.stay) +
          coverCell("Pass", covers.pass) +
          coverCell("Stipend", covers.stipend) +
        "</div>" +
        (opp.coversNote
          ? '<p class="ticket-note"><strong>Coverage:</strong> ' + esc(opp.coversNote) + "</p>"
          : "") +
        (opp.eligibility && opp.eligibility.note
          ? '<p class="ticket-note"><strong>Who can apply:</strong> ' +
            esc(opp.eligibility.note) + "</p>"
          : "") +
        reasonsHTML +
        checklist +
        '<div class="ticket-actions">' +
          (opp.url
            ? '<a class="button" href="' + esc(opp.url) +
              '" target="_blank" rel="noopener noreferrer">Official page</a>'
            : "") +
          calendar +
        "</div>" +
        (opp.verifiedOn
          ? '<p class="mono-label verified">Verified ' +
            esc(formatDate(opp.verifiedOn)) + " — confirm before you rely on it</p>"
          : "") +
      "</div>" +
      stubHTML(opp) +
      "</article>";
  }

  var observer = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        });
      }, { threshold: 0.08 })
    : null;

  function render() {
    var entries = F.filterOpportunities(opportunities, {
      profile: readProfile(),
      search: els.search.value,
      type: els.type.value,
      status: els.status.value,
      showIneligible: els["show-ineligible"].checked,
    });

    els.list.innerHTML = entries.map(rowHTML).join("");
    els.empty.hidden = entries.length !== 0;
    els["result-count"].textContent =
      "Showing " + entries.length + " of " + opportunities.length +
      " — sorted by deadline";

    els.list.querySelectorAll(".ticket").forEach(function (row) {
      if (observer) observer.observe(row);
      else row.classList.add("revealed");
    });
    els.list.querySelectorAll("[data-ics]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        downloadICS(btn.getAttribute("data-ics"));
      });
    });
  }

  function downloadICS(id) {
    var opp = opportunities.filter(function (o) { return o.id === id; })[0];
    if (!opp) return;
    var ics = F.buildICS(opp, new Date());
    if (!ics) return;
    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = (opp.id || "funded-deadline") + "-deadline.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function renderStats() {
    var stats = F.computeStats(opportunities, new Date());
    els["stat-total"].textContent = stats.total;
    els["stat-open"].textContent = stats.open;
    els["stat-closing"].textContent = stats.closingWithin30;
    els["dataset-note"].textContent = datasetVerifiedOn
      ? "Dataset verified " + formatDate(datasetVerifiedOn) +
        " — always confirm on the official page"
      : "Always confirm on the official page";
  }

  function populateTypes() {
    var seen = {};
    opportunities.forEach(function (o) {
      if (o.type) seen[String(o.type)] = true;
    });
    Object.keys(seen).sort().forEach(function (type) {
      var opt = document.createElement("option");
      opt.value = type;
      opt.textContent = type;
      els.type.appendChild(opt);
    });
  }

  function resetAll() {
    els.filters.reset();
    render();
  }

  function load() {
    els.error.hidden = true;
    els["dataset-note"].textContent = "Loading the index…";
    fetch(DATA_URL, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        opportunities = Array.isArray(data.opportunities)
          ? data.opportunities : [];
        datasetVerifiedOn = data.verifiedOn || null;
        populateTypes();
        renderStats();
        render();
      })
      .catch(function () {
        opportunities = [];
        els.list.innerHTML = "";
        els.empty.hidden = true;
        els.error.hidden = false;
        els["result-count"].textContent = "";
        els["dataset-note"].textContent = "The index could not be loaded.";
      });
  }

  ["age", "year", "based-in", "field", "search", "type", "status",
   "show-ineligible"].forEach(function (id) {
    els[id].addEventListener("input", render);
    els[id].addEventListener("change", render);
  });
  els.filters.addEventListener("submit", function (e) { e.preventDefault(); });
  els.reset.addEventListener("click", resetAll);
  els["empty-reset"].addEventListener("click", resetAll);
  els.retry.addEventListener("click", load);

  load();
})();
