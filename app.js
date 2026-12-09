"use strict";

(() => {
  const calendar = window.GRANT_CALENDAR;
  const stages = {
    R0: "Bachelor’s and master’s students",
    R1: "Doctoral researchers",
    R2: "Recognised researchers",
    R3: "Established researchers",
    R4: "Leading researchers",
    TEAM: "Research teams and consortia",
    STAFF: "Technical and professional staff"
  };
  const regions = { ES: "Spain", CAT: "Catalonia", UPC: "UPC", EU: "European Union", OTHER: "Other funders" };
  const stageTerms = { R0: "undergraduate bachelor master grau màster", R1: "PhD predoctoral doctoral", R2: "postdoc postdoctoral", R3: "established faculty", R4: "senior leading faculty", TEAM: "PI principal investigator research group consortium", STAFF: "technician administrative management PTGAS" };
  const studentGuide = "https://www.upc.edu/sga/ca/Beques/beques-per-a-estudis/BequesEstudi/GuiaBeques";
  const phases = {
    application: { name: "Application", short: "Apply", icon: "apply" },
    decision: { name: "Decision", short: "Decision", icon: "check" },
    start: { name: "Start", short: "Start", icon: "flag" }
  };
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fullMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const storageKey = "grant-atlas.upc.saved.v1";
  const $ = (id) => document.getElementById(id);
  const first = monthIndex(calendar.firstMonth);
  const last = monthIndex(calendar.lastMonth);
  const years = [...new Set(Array.from({ length: last - first + 1 }, (_, i) => String(yearOf(first + i))))];
  const today = new Date();
  const currentMonth = today.getFullYear() * 12 + today.getMonth();
  const defaultYear = years.includes(String(today.getFullYear())) ? String(today.getFullYear()) : "all";
  const narrowScreen = window.matchMedia("(max-width: 650px)");
  const defaultView = narrowScreen.matches ? "list" : "timeline";
  const data = calendar.programmes.map((p) => {
    const audiences = [p.stage, ...(p.alsoFor || [])];
    const terms = audiences.flatMap((code) => [code, stages[code], stageTerms[code]]);
    return {
      ...p, audiences,
      searchText: fold([p.name, p.id, p.aliases, p.description, ...terms, p.region, regions[p.region], ...p.periods.map((w) => w.label)].filter(Boolean).join(" ")),
      windows: p.periods.map((period, index) => ({
        ...period, index, from: monthIndex(period.start), to: monthIndex(period.end || period.start)
      })).sort((a, b) => a.start.localeCompare(b.start) || a.index - b.index)
    };
  });
  const byId = new Map(data.map((p) => [p.id, p]));
  const collapsed = new Set();
  let saved = readSaved();
  let state = readLocation();
  let exploreSnapshot;
  let opener;
  let sheetKey = "";

  function monthIndex(iso) {
    const [year, month] = iso.split("-").map(Number);
    return year * 12 + month - 1;
  }
  function yearOf(index) { return Math.floor(index / 12); }
  function isoMonth(index) { return yearOf(index) + "-" + String(index % 12 + 1).padStart(2, "0"); }
  function monthAndYear(index) { return months[index % 12] + " " + yearOf(index); }
  function rangeLabel(from, to) {
    if (from === to) return monthAndYear(from);
    if (yearOf(from) === yearOf(to)) return months[from % 12] + "–" + monthAndYear(to);
    return monthAndYear(from) + " – " + monthAndYear(to);
  }
  function periodDates(w) {
    if (w.rolling) return "Year-round vacancies";
    if (w.start.length === 7 && (!w.end || w.end.length === 7)) return rangeLabel(w.from, w.to);
    const format = (iso) => {
      const month = monthAndYear(monthIndex(iso));
      return iso.length === 10 ? Number(iso.slice(8)) + " " + month : month;
    };
    let dates = format(w.start);
    if (w.end && w.end !== w.start) {
      const sameMonth = w.from === w.to && w.start.length === 10 && w.end.length === 10;
      dates = sameMonth ? Number(w.start.slice(8)) + "–" + format(w.end) : dates + " – " + format(w.end);
    }
    return dates + (w.time ? ", " + w.time : "");
  }
  function timingLabel(w) {
    return w.timing === "published" ? "Published" : "Estimated";
  }
  function fold(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[-–—/]/g, " ");
  }
  function plural(count, noun) { return count + " " + noun + (count === 1 ? "" : "s"); }
  function element(tag, className = "", text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#i-" + name);
    svg.append(use);
    return svg;
  }
  function button(className, action, id, label) {
    const node = element("button", className);
    node.type = "button";
    node.dataset.action = action;
    if (id) node.dataset.id = id;
    if (label) node.setAttribute("aria-label", label);
    return node;
  }
  function link(label, url, className = "source-link") {
    const a = element("a", className);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.append(label, icon("external"));
    return a;
  }
  function headingName(programme, tag) {
    const node = element(tag, "", programme.name);
    if (programme.internalReview) {
      const star = element("sup", "review-star", "*");
      star.setAttribute("aria-hidden", "true");
      star.title = "UPC internal evaluation";
      node.append(star, element("span", "sr-only", " (UPC internal evaluation)"));
    }
    return node;
  }
  function defaultState() {
    return { q: "", stage: "", region: "", phase: "", year: defaultYear, month: "", view: defaultView, savedOnly: false, grant: "", period: null, about: false };
  }
  function readLocation() {
    const p = new URLSearchParams(location.hash.slice(1));
    const s = defaultState();
    const valid = (key, values, fallback) => values.includes(p.get(key)) ? p.get(key) : fallback;
    s.q = (p.get("q") || "").slice(0, 160);
    s.stage = valid("stage", Object.keys(stages), "");
    s.region = valid("region", Object.keys(regions), "");
    s.phase = valid("phase", Object.keys(phases), "");
    s.year = valid("year", [...years, "all"], defaultYear);
    const month = p.get("month") || "";
    if (/^\d{4}-(0[1-9]|1[0-2])$/.test(month) && month >= calendar.firstMonth && month <= calendar.lastMonth
        && (s.year === "all" || month.startsWith(s.year + "-"))) s.month = month;
    s.view = valid("view", ["timeline", "list"], defaultView);
    s.savedOnly = p.get("saved") === "1";
    s.about = p.get("about") === "1";
    s.grant = !s.about && byId.has(p.get("grant")) ? p.get("grant") : "";
    if (s.grant && /^\d+$/.test(p.get("period") || "")) {
      const index = Number(p.get("period"));
      if (index < byId.get(s.grant).periods.length) s.period = index;
    }
    return s;
  }
  function writeLocation(method = "replaceState", isSheet = false) {
    const p = new URLSearchParams();
    p.set("year", state.year);
    p.set("view", state.view);
    for (const key of ["q", "stage", "region", "phase", "month"]) if (state[key]) p.set(key, state[key]);
    if (state.savedOnly) p.set("saved", "1");
    if (state.grant) p.set("grant", state.grant);
    if (state.period !== null) p.set("period", String(state.period));
    if (state.about) p.set("about", "1");
    history[method]({ atlasSheet: isSheet }, "", "#" + p.toString());
  }
  function filterSignature(s) {
    return JSON.stringify([s.q, s.stage, s.region, s.phase, s.year, s.month, s.view, s.savedOnly]);
  }
  function readSaved() {
    try {
      const items = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return new Set(Array.isArray(items) ? items.filter((id) => byId.has(id)) : []);
    } catch { return new Set(); }
  }
  function updateSaveButton(node, p) {
    const on = saved.has(p.id);
    const label = (on ? "Remove " : "Save ") + p.name + (on ? " from saved programmes" : "");
    node.setAttribute("aria-pressed", String(on));
    node.setAttribute("aria-label", label);
    node.title = label;
    const text = node.querySelector(".save-text");
    if (text) text.textContent = on ? "Saved" : "Save programme";
  }
  function saveButton(p, withText = false) {
    const b = button(withText ? "action-save" : "icon-btn bookmark-toggle", "save", p.id);
    b.append(icon("bookmark"));
    if (withText) b.append(element("span", "save-text"));
    updateSaveButton(b, p);
    return b;
  }
  function toggleSaved(id) {
    const p = byId.get(id);
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    let persistent = true;
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); }
    catch { persistent = false; }
    const on = saved.has(id);
    $("announcement").textContent = on ? p.name + (persistent ? " saved on this device." : " saved for this session.") : p.name + " removed from saved programmes.";
    $("saved-count").textContent = String(saved.size);
    if (state.savedOnly) {
      const outsideDialog = !$("detail").open;
      render();
      if (outsideDialog) ($("results").querySelector("button") || $("saved-nav")).focus({ preventScroll: true });
    }
    document.querySelectorAll('[data-action="save"]').forEach((b) => {
      if (b.dataset.id === id) updateSaveButton(b, p);
    });
  }
  function range() {
    if (state.year === "all") return { from: first, to: last };
    const jan = Number(state.year) * 12;
    return { from: Math.max(first, jan), to: Math.min(last, jan + 11) };
  }
  function filtered(range) {
    const tokens = fold(state.q.trim()).split(/\s+/).filter(Boolean);
    const from = state.month ? monthIndex(state.month) : range.from;
    const to = state.month ? from : range.to;
    const results = [];
    for (const p of data) {
      if ((state.savedOnly && !saved.has(p.id)) || (state.stage && !p.audiences.includes(state.stage))
          || (state.region && state.region !== p.region) || !tokens.every((t) => p.searchText.includes(t))) continue;
      const windows = p.windows.filter((w) => w.from <= to && w.to >= from && (!state.phase || state.phase === w.phase));
      const showUndated = !p.windows.length && p.undated && !state.month && !state.phase
        && (!p.undatedYears || state.year === "all" || p.undatedYears.includes(state.year));
      if (windows.length || showUndated) results.push({ p, windows });
    }
    return results;
  }
  function setPressed(selector, attr, value) {
    document.querySelectorAll(selector).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[attr] === value)));
  }
  function syncMonthOptions(span) {
    const select = $("month");
    if (select.dataset.year !== state.year) {
      select.replaceChildren(new Option("All months", ""));
      let group;
      for (let i = span.from; i <= span.to; i++) {
        const year = String(yearOf(i));
        if (!group || group.label !== year) {
          group = element("optgroup");
          group.label = year;
          select.append(group);
        }
        group.append(new Option(state.year === "all" ? monthAndYear(i) : fullMonths[i % 12], isoMonth(i)));
      }
      select.dataset.year = state.year;
    }
    select.value = state.month;
  }
  function render() {
    const span = range();
    const rows = filtered(span);
    $("search").value = state.q;
    for (const key of ["stage", "region", "phase"]) {
      $(key).value = state[key];
      $(key).closest("label").classList.toggle("chosen", Boolean(state[key]));
    }
    $("saved-count").textContent = String(saved.size);
    $("explorer-title").textContent = state.savedOnly ? "Saved programmes" : "Programme explorer";
    for (const [id, active] of [["explore-nav", !state.savedOnly], ["saved-nav", state.savedOnly]]) {
      $(id).classList.toggle("active", active);
      if (active) $(id).setAttribute("aria-current", "page");
      else $(id).removeAttribute("aria-current");
    }
    setPressed("[data-view]", "view", state.view);
    setPressed("[data-year]", "year", state.year);
    syncMonthOptions(span);
    const selectedTime = state.month ? monthAndYear(monthIndex(state.month)) : state.year === "all" ? "the full calendar" : state.year;
    const summary = plural(rows.length, "programme") + " shown for " + selectedTime;
    $("result-status").textContent = summary;
    $("filter-summary").textContent = summary;
    $("student-guide").hidden = state.stage !== "R0";
    $("active-filter-line").hidden = !(state.q || state.stage || state.region || state.phase || state.month);
    const content = !rows.length ? emptyState() : state.view === "timeline" ? timeline(rows, span) : directory(rows);
    $("results").replaceChildren(content);
  }
  function emptyState() {
    const noSaves = state.savedOnly && !saved.size;
    const box = element("div", "empty");
    box.append(icon(noSaves ? "bookmark" : "search"));
    box.append(element("h3", "", noSaves ? "No saved programmes yet" : "No matching programmes"));
    box.append(element("p", "", noSaves ? "Use the bookmark beside a programme to keep it here on this device." : "Try another search, funding source or year."));
    const b = button("primary-btn", noSaves ? "explore" : "clear-all");
    b.textContent = noSaves ? "Explore programmes" : "Reset filters and show all years";
    box.append(b);
    return box;
  }
  function dateHeader(span, count) {
    const head = element("div", "table-head");
    const label = element("div", "column-title", "Programme");
    label.append(element("span", "column-count", String(count)));
    const dates = element("div", "date-head");
    const segments = element("div", "quarter-head");
    const monthRow = element("div", "month-head");
    let previous = "";
    let segment;
    let startColumn = 0;
    for (let i = span.from; i <= span.to; i++) {
      const year = yearOf(i);
      const quarter = "Q" + (Math.floor(i % 12 / 3) + 1);
      const group = state.year === "all" ? String(year) : quarter;
      if (group !== previous) {
        startColumn = i - span.from + 1;
        segment = element("span", "", group);
        segments.append(segment);
        previous = group;
      }
      segment.style.gridColumn = startColumn + " / " + (i - span.from + 2);
      const key = isoMonth(i);
      const month = button(i === currentMonth ? "this-month" : "", "month", key);
      month.textContent = months[i % 12];
      month.setAttribute("aria-pressed", String(state.month === key));
      month.title = "Filter to " + fullMonths[i % 12] + " " + year + (i === currentMonth ? " · current month" : "");
      month.setAttribute("aria-label", month.title);
      monthRow.append(month);
    }
    dates.append(segments, monthRow);
    head.append(label, dates);
    return head;
  }
  function stageBadge(code) { return /^R\d$/.test(code) ? element("span", "stage-code stage-" + code, code) : document.createDocumentFragment(); }
  function timeline(rows, span) {
    const scroll = element("div", "scroller");
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Grant timeline. Scroll to explore the programmes and months.");
    const canvas = element("div", "table-canvas");
    canvas.style.setProperty("--months", span.to - span.from + 1);
    canvas.append(dateHeader(span, rows.length));
    for (const [code, name] of Object.entries(stages)) {
      const group = rows.filter(({ p }) => (state.stage || p.stage) === code);
      if (!group.length) continue;
      const section = element("section", "stage-section stage-" + code);
      const heading = element("h3", "stage-heading");
      const toggle = button("stage-bar", "collapse", code);
      toggle.setAttribute("aria-controls", "rows-" + code);
      toggle.setAttribute("aria-expanded", String(!collapsed.has(code)));
      const label = element("span", "stage-label");
      label.append(icon("down"), stageBadge(code), name, element("span", "group-count", "(" + group.length + ")"));
      toggle.append(label);
      heading.append(toggle);
      const body = element("div", "stage-rows");
      body.id = "rows-" + code;
      body.hidden = collapsed.has(code);
      group.forEach(({ p, windows }) => body.append(timelineRow(p, windows, span)));
      section.append(heading, body);
      canvas.append(section);
    }
    scroll.append(canvas);
    return scroll;
  }
  function timelineRow(p, windows, span) {
    const row = element("div", "grant-line");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", p.name);
    const nameCell = element("div", "name-cell");
    const name = button("name-btn", "grant", p.id);
    name.append(headingName(p, "strong"), element("small", "", regions[p.region]));
    nameCell.append(name, saveButton(p));
    const track = element("div", "track");
    if (!windows.length) track.append(element("span", "undated-track", p.undated));
    const laneEnds = [];
    for (const w of windows) {
      const left = Math.max(span.from, w.from);
      const right = Math.min(span.to, w.to);
      let lane = laneEnds.findIndex((end) => end < left);
      if (lane === -1) lane = laneEnds.length;
      laneEnds[lane] = right;
      const phase = phases[w.phase];
      const b = periodButton(p, w, "bar " + w.phase + (w.rolling ? " rolling" : ""));
      b.style.gridColumn = (left - span.from + 1) + " / " + (right - span.from + 2);
      b.style.gridRow = String(lane + 1);
      const text = element("span", "bar-name");
      text.append(element("span", "bar-full", w.label || (w.rolling ? "Applications throughout the year" : phase.name)));
      text.append(element("span", "bar-short", w.rolling ? "Year-round" : phase.short));
      if (w.cohort) text.append(element("span", "bar-cohort", "· " + w.cohort));
      b.append(icon(phase.icon), text);
      track.append(b);
    }
    row.append(nameCell, track);
    return row;
  }
  function periodButton(p, w, className) {
    const description = [w.label || phases[w.phase].name, periodDates(w), w.rolling ? rangeLabel(w.from, w.to) : "", w.cohort ? w.cohort + " call" : "", timingLabel(w)].filter(Boolean).join(" · ");
    const b = button(className, "grant", p.id, p.name + " · " + description);
    b.dataset.period = String(w.index);
    b.title = description;
    return b;
  }
  function directory(rows) {
    const out = element("div", "directory");
    for (const [code, name] of Object.entries(stages)) {
      const group = rows.filter(({ p }) => (state.stage || p.stage) === code);
      if (!group.length) continue;
      const section = element("section", "list-stage");
      const heading = element("h3", "list-stage-heading");
      heading.append(stageBadge(code), name, element("span", "group-count", "(" + group.length + ")"));
      const grid = element("div", "card-grid");
      for (const { p, windows } of group) {
        const card = element("article", "programme-card");
        const name = element("h4", "list-name");
        const b = button("list-open", "grant", p.id);
        b.append(headingName(p, "span"));
        name.append(b);
        card.append(name, saveButton(p), element("p", "card-region", regions[p.region]));
        const list = element("ul", "card-periods");
        for (const w of windows.slice(0, 3)) {
          const item = element("li");
          const jump = periodButton(p, w, "card-period");
          const phase = element("span", "phase-name " + w.phase);
          phase.append(element("i", "swatch " + w.phase), w.label || phases[w.phase].name);
          const when = (w.timing === "published" ? "" : "Est. ") + periodDates(w);
          jump.append(phase, element("span", "date-text", when + (w.cohort ? " · " + w.cohort + " call" : "")));
          item.append(jump);
          list.append(item);
        }
        card.append(list);
        if (!windows.length) card.append(element("p", "undated-card", p.undated));
        if (windows.length > 3) {
          const more = button("text-btn more-dates", "grant", p.id);
          more.textContent = plural(windows.length - 3, "more date");
          card.append(more);
        }
        grid.append(card);
      }
      section.append(heading, grid);
      out.append(section);
    }
    return out;
  }
  function phaseIcon(phase) {
    const wrap = element("span", "phase-icon " + phase);
    wrap.append(icon(phases[phase].icon));
    return wrap;
  }
  function detailBody(p) {
    const body = document.createDocumentFragment();
    const tags = element("div", "sheet-tags");
    tags.append(stageBadge(p.stage), p.audiences.map((code) => stages[code]).join(" · "), element("span", "tag-break"), regions[p.region]);
    const title = headingName(p, "h2");
    title.id = "sheet-title";
    const actions = element("div", "sheet-actions");
    actions.append(link(p.source, p.url, "primary-btn"), saveButton(p, true));
    body.append(tags, title, element("p", "", p.description), actions);
    if (p.internalReview) body.append(element("div", "review-note", "UPC internal evaluation applies. The university uses its protocol for selecting and prioritising candidates for research appointments."));
    if (p.note) {
      const note = element("div", "timing-note");
      note.append(p.note);
      if (p.noteUrl) note.append(element("br"), link(p.noteSource || "Official information", p.noteUrl));
      body.append(note);
    }
    body.append(element("h3", "", "Schedule"));
    if (p.undated) body.append(element("p", "fine", p.undated));
    if (!p.windows.length) return body;
    if (p.windows.some((w) => w.time)) body.append(element("p", "fine", "Times are local to Barcelona."));
    const dates = element("ul", "dates-list");
    for (const w of p.windows) {
      const item = element("li");
      if (state.period === w.index) {
        item.className = "selected";
        item.setAttribute("aria-current", "true");
      }
      const phase = element("span", "date-phase");
      phase.append(phaseIcon(w.phase), w.label || phases[w.phase].name);
      const value = element("span", "date-value", periodDates(w));
      value.append(element("small", "", [w.cohort ? w.cohort + " call" : "", timingLabel(w)].filter(Boolean).join(" · ")));
      if (w.rolling) value.append(element("small", "", rangeLabel(w.from, w.to)));
      item.append(phase, value);
      dates.append(item);
    }
    body.append(dates);
    return body;
  }
  function aboutBody() {
    const body = document.createDocumentFragment();
    const title = element("h2", "", "About this calendar");
    title.id = "sheet-title";
    body.append(title, element("p", "", "Grant Atlas is an independent guide to research funding for students, staff and research groups at the Universitat Politècnica de Catalunya. It combines UPC’s calendar with calls published by the university and funders."));
    body.append(element("h3", "", "Reading the timeline"));
    const legend = element("ul", "about-list");
    const explain = {
      application: "Application windows, submission deadlines and internal deadlines.",
      decision: "Award decisions and selection results.",
      start: "When a project, placement or contract can begin."
    };
    for (const type of Object.keys(phases)) {
      const li = element("li");
      li.append(phaseIcon(type), element("span", "", explain[type]));
      legend.append(li);
    }
    body.append(legend, element("p", "", "Each bar covers one or more calendar months. Open it for exact dates and the call year. Schedules distinguish published dates from estimates. Year-round vacancies have individual deadlines, and programmes without fixed dates appear when browsing without a month or phase filter."));
    body.append(element("h3", "", "Checking a call"), element("p", "", "Official notices can add rounds or change dates. Open a programme to reach its funder or UPC call page for deadlines, eligibility and application instructions. An asterisk marks calls subject to UPC’s internal selection and prioritisation procedure."));
    body.append(element("h3", "", "Sources"));
    const links = element("div", "source-links");
    links.append(
      link("Original UPC chart", "https://talenthub.upc.edu/en/img/estimated-call-calendar.png"),
      link("UPC Talent Hub", "https://talenthub.upc.edu/en"),
      link("UPC jobs and current calls", "https://talenthub.upc.edu/en/jobs"),
      link("UPC student scholarship guide", studentGuide)
    );
    body.append(links);
    return body;
  }
  function syncSheet() {
    const dialog = $("detail");
    const key = state.about ? "about" : (state.grant ? state.grant + ":" + state.period : "");
    if (key === sheetKey) return;
    sheetKey = key;
    if (!key) {
      if (dialog.open) dialog.close();
      document.body.classList.remove("modal-open");
      const restore = opener?.isConnected ? opener : $("explorer");
      restore.focus({ preventScroll: true });
      return;
    }
    $("sheet-context").textContent = state.about ? "Grant Atlas" : "Programme details";
    $("sheet-body").replaceChildren(state.about ? aboutBody() : detailBody(byId.get(state.grant)));
    $("sheet-body").scrollTop = 0;
    if (!dialog.open) {
      opener = document.activeElement;
      dialog.showModal();
      document.body.classList.add("modal-open");
    }
    $("close-sheet").focus({ preventScroll: true });
  }
  function openSheet(id, period = null) {
    state.about = id === "about";
    state.grant = state.about ? "" : id;
    state.period = period;
    writeLocation("pushState", true);
    syncSheet();
  }
  function closeSheet() {
    if (history.state?.atlasSheet) {
      history.back();
      return;
    }
    state.grant = "";
    state.period = null;
    state.about = false;
    writeLocation();
    syncSheet();
  }
  function changeFilters(changes) {
    Object.assign(state, changes);
    collapsed.clear();
    writeLocation();
    render();
  }
  function clearFilters(allYears = false) {
    changeFilters({ q: "", stage: "", region: "", phase: "", month: "", ...(allYears ? { year: "all" } : {}) });
  }
  function showSaved(on) {
    if (on !== state.savedOnly) {
      if (on) {
        exploreSnapshot = { ...state };
        state = { ...defaultState(), savedOnly: true, view: "list", year: "all" };
      } else {
        state = exploreSnapshot || defaultState();
        exploreSnapshot = undefined;
      }
      collapsed.clear();
      writeLocation();
      render();
    }
    $("explorer").focus({ preventScroll: true });
    $("explorer").scrollIntoView({ block: "start" });
  }
  function handleAction(event) {
    const b = event.target.closest("button[data-action]");
    if (!b) return;
    const { action, id, period } = b.dataset;
    if (action === "grant") openSheet(id, period === undefined ? null : Number(period));
    if (action === "save") toggleSaved(id);
    if (action === "explore") showSaved(false);
    if (action === "clear-all") clearFilters(true);
    if (action === "month") {
      const left = b.closest(".scroller").scrollLeft;
      changeFilters({ month: state.month === id ? "" : id });
      const scroller = $("results").querySelector(".scroller");
      if (scroller) {
        scroller.scrollLeft = left;
        scroller.querySelector('[data-action="month"][data-id="' + id + '"]').focus({ preventScroll: true });
      } else $("month").focus({ preventScroll: true });
    }
    if (action === "collapse") {
      const hide = !collapsed.has(id);
      if (hide) collapsed.add(id);
      else collapsed.delete(id);
      $("rows-" + id).hidden = hide;
      b.setAttribute("aria-expanded", String(!hide));
    }
  }
  function addOptions(id, choices) {
    for (const [value, name] of Object.entries(choices)) $(id).add(new Option(name, value));
    $(id).addEventListener("change", (e) => changeFilters({ [id]: e.currentTarget.value }));
  }
  addOptions("stage", Object.fromEntries(Object.entries(stages).map(([code, name]) => [code, /^R\d$/.test(code) ? code + " · " + name : name])));
  addOptions("region", regions);
  addOptions("phase", Object.fromEntries(Object.entries(phases).map(([code, phase]) => [code, phase.name])));
  function syncFilterHints() {
    $("search").placeholder = narrowScreen.matches ? "Search grants…" : "Search programmes…";
    $("region").options[0].text = narrowScreen.matches ? "All sources" : "All funding sources";
    $("stage").options[0].text = "All applicants";
  }
  syncFilterHints();
  narrowScreen.addEventListener("change", syncFilterHints);
  $("month").addEventListener("change", (e) => changeFilters({ month: e.currentTarget.value }));
  for (const year of [...years, "all"]) {
    const b = element("button", year === "all" ? "all-years" : "", year === "all" ? "All years" : year);
    b.type = "button";
    b.dataset.year = year;
    b.addEventListener("click", () => changeFilters({ year, month: state.year === year ? state.month : "" }));
    $("year-switch").append(b);
  }
  $("coverage-label").textContent = rangeLabel(first, last);
  $("total-label").textContent = plural(data.length, "programme");
  $("search").addEventListener("input", (e) => changeFilters({ q: e.currentTarget.value }));
  $("clear-filters").addEventListener("click", () => clearFilters());
  $("results").addEventListener("click", handleAction);
  $("sheet-body").addEventListener("click", handleAction);
  document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => changeFilters({ view: b.dataset.view })));
  $("saved-nav").addEventListener("click", () => showSaved(true));
  $("explore-nav").addEventListener("click", () => showSaved(false));
  $("about-nav").addEventListener("click", () => openSheet("about"));
  document.querySelector(".skip").addEventListener("click", (e) => {
    e.preventDefault();
    $("explorer").focus();
    $("explorer").scrollIntoView({ block: "start" });
  });
  $("home-link").addEventListener("click", (e) => {
    e.preventDefault();
    state = defaultState();
    exploreSnapshot = undefined;
    collapsed.clear();
    writeLocation();
    render();
    window.scrollTo(0, 0);
  });
  $("close-sheet").addEventListener("click", closeSheet);
  $("detail").addEventListener("cancel", (e) => { e.preventDefault(); closeSheet(); });
  $("detail").addEventListener("click", (e) => {
    if (e.target !== $("detail")) return;
    const bounds = $("detail").getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) closeSheet();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.altKey || e.ctrlKey || e.metaKey || $("detail").open || e.target.closest("input,textarea,select,[contenteditable=true]")) return;
    e.preventDefault();
    $("search").focus();
  });
  window.addEventListener("hashchange", () => {
    const next = readLocation();
    const changed = filterSignature(state) !== filterSignature(next);
    state = next;
    if (changed) {
      collapsed.clear();
      render();
    }
    syncSheet();
  });
  window.addEventListener("storage", (e) => {
    if (e.key !== storageKey && e.key !== null) return;
    saved = readSaved();
    render();
    document.querySelectorAll('#detail [data-action="save"]').forEach((b) => updateSaveButton(b, byId.get(b.dataset.id)));
  });
  render();
  syncSheet();
})();
