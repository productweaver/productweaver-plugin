/* The map's Survey view. discovery-map-template.html loads this file from beside itself, and `kb_tool map` puts it
   inside each map. It shows what a core job's survey asks and, when there is an estimate from the interviews: the
   needs that look most unmet, the people who rate alike, each person's ratings in a grid, then every need on one
   chart. It is laid out as an overview first (the top needs beside the chart), then a filter and the list, then the
   people, and each person's ratings last, folded. Every figure, zone, group and side comes from the map's data (generated.survey: kb_survey's status and
   results); this file computes none. It uses the map's M, t, esc, setDrawer and the helpers beside them, and
   defines one global, renderSvView. Its properties opp, tag and box let the outcome drawer and the Themes view show a
   need's opportunity too. Every word is a map.sv.* label; the study's own text is always escaped. */
var renderSvView = (() => {
  const view = document.getElementById("svview");
  const ui = {job: null, theme: null, grid: false};
  const L = (key, vars) => esc(t(key, vars));
  const ZONES = {unmet: "map.sv.zone.unmet", served: "map.sv.zone.served", over: "map.sv.zone.over"};
  const zoneName = zone => hasKey(ZONES, zone) ? t(ZONES[zone]) : "";
  // kb_map puts in the map only the entries kb_survey reads, at most one per job and layer
  const stored = (layer, job) => ((M.raw[layer] || {}).jobs || []).find(e => e.job === job) || null;
  const stateOf = job => (M.made && M.made.survey || {})[job] || null;
  const themeName = id => (M.themes.find(tm => tm.id === id) || {}).label || "";
  const drawn = res => res.needs.filter(n => n.n > 0 && hasKey(ZONES, n.zone));
  const person = id => M.ivById[String(id)];
  const names = ids => ids.map(id => (person(id) || {}).name).filter(Boolean).join(", ");
  const avatar = id => `<i class="sv-av" aria-hidden="true">${esc(initials(person(id).name))}</i>`;
  // a section's heading; "Estimate" sits at its end, so a section read alone never passes for survey answers
  const head = title => `<div class="sv-h"><h3 class="sv-h3">${esc(title)}</h3><span class="sv-est">${L("map.sv.estimate")}</span></div>`;
  const LEAD = 3;  // the needs the page opens with
  const SIDES = {pain: "map.sv.side.pain", between: "map.sv.side.between", fine: "map.sv.side.fine"};
  const tenth = v => Number(v).toLocaleString(locale(), {minimumFractionDigits: 1, maximumFractionDigits: 1});
  // a need's opportunity is kb_survey's figure: importance + max(importance - satisfaction, 0), 0 to 20; null when
  // the core job's estimate has no rating for that outcome
  function opp(ref) {
    const res = (stateOf(M.job) || {}).results, n = res && res.needs.find(x => x.outcome === ref);
    return n && n.n > 0 && n.figure !== null ? n : null;
  }
  // est: the tag stands alone, so it names the estimate itself
  function oppTag(ref, est) {
    const n = opp(ref);
    return n ? `<span class="tag sv-opp" title="${L("map.sv.opp_title")}">${L(est ? "map.sv.opp_est" : "map.sv.opp",
      {n: tenth(n.figure)})}</span>` : "";
  }
  // the outcome drawer's lines: the estimate's opportunity, what it rests on, and where the rest is
  function oppBox(ref) {
    const n = opp(ref);
    return n ? `<div class="sv-obox"><span class="tag sv-tag">${L("map.sv.estimate")}</span> ${oppTag(ref)}`
      + `<p class="hint">${L("map.sv.opp_drawer", {n: n.n})}</p></div>` : "";
  }

  // the source strip: no ratings yet, or an estimate and how much of it rests on evidence; then what is out of date
  function strip(st, res) {
    const why = [st.new_needs.length ? t("map.sv.new_needs", {n: st.new_needs.length}) : "",
      st.gone_needs.length ? t("map.sv.gone_needs", {n: st.gone_needs.length}) : "",
      st.estimate_old && res ? t("map.sv.estimate_old") : ""];
    const cover = res && res.coverage, parts = cover && (cover.said && cover.context ? "map.sv.coverage_both"
      : cover.said ? "map.sv.coverage_said" : cover.context ? "map.sv.coverage_context" : "");
    const head = res  // a part with no rating is not named: never "0 from context"
      ? `<b>${L("map.sv.estimate_note", {n: res.people})}</b><p>${esc(sentences(t("map.sv.coverage",
        {n: cover.cells, possible: res.possible}), parts ? t(parts, {said: cover.said, context: cover.context}) : ""))}</p>`
      : `<b>${L("map.sv.no_ratings")}</b><p>${esc(sentences(t("map.sv.ready", {n: st.needs, version: st.version}),
        t("map.sv.minutes", {n: st.minutes}), t("map.sv.how_estimate")))}</p>`;
    const flag = sentences(...why);
    return `<div class="sv-strip${res ? " sv-dash" : ""}">${head}${flag ? `<div class="flag">${esc(flag)}</div>` : ""}</div>`;
  }

  // how much it matters across, how well it is served today up, both 0 to 10; the zones follow the method's rule
  function chart(res) {
    const W = 560, H = 440, left = 58, right = 14, top = 14, bottom = 50;
    const x = v => left + v / 10 * (W - left - right), y = v => H - bottom - v / 10 * (H - top - bottom);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${L("map.sv.chart_aria")}">`
      + `<polygon class="sv-zu" points="${x(5)},${y(0)} ${x(10)},${y(0)} ${x(10)},${y(10)}"/>`
      + `<polygon class="sv-zo" points="${x(0)},${y(0)} ${x(10)},${y(10)} ${x(0)},${y(10)}"/>`;
    for(let v = 0; v <= 10; v += 2) {
      s += `<line class="sv-gl" x1="${x(v)}" y1="${y(0)}" x2="${x(v)}" y2="${y(10)}"/>`
        + `<line class="sv-gl" x1="${x(0)}" y1="${y(v)}" x2="${x(10)}" y2="${y(v)}"/>`
        + `<text x="${x(v)}" y="${y(0) + 18}" text-anchor="middle">${v}</text>`
        + `<text x="${x(0) - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    }
    s += `<text class="sv-wm" x="${x(5)}" y="${y(9)}" text-anchor="middle" aria-hidden="true">${L("map.sv.estimate")}</text>`
      + `<text class="sv-zl" x="${x(8.6)}" y="${y(1.3)}" text-anchor="middle">${L("map.sv.zone.unmet")}</text>`
      + `<text class="sv-zl" x="${x(2.4)}" y="${y(7.4)}" text-anchor="middle">${L("map.sv.zone.over")}</text>`
      + `<text class="sv-zl" transform="translate(${x(4.6)} ${y(2.6)}) rotate(-38)" text-anchor="middle">${L("map.sv.zone.served")}</text>`
      + `<text x="${x(5)}" y="${H - 6}" text-anchor="middle">${L("map.sv.axis_x")} →</text>`
      + `<text transform="translate(14 ${y(5)}) rotate(-90)" text-anchor="middle">${L("map.sv.axis_y")} →</text>`;
    const dim = n => !!ui.theme && n.theme !== ui.theme, firsts = new Set(res.unmet.slice(0, LEAD));
    drawn(res).sort((a, b) => dim(b) - dim(a)).forEach(n => {
      const cx = x(n.importance), cy = y(n.satisfaction), cls = (n.ranked ? "" : " sv-one") + (dim(n) ? " sv-dim" : "") + (firsts.has(n.outcome) ? " sv-top" : "");
      const say = L("map.sv.dot_aria", {need: n.text, zone: zoneName(n.zone), opp: tenth(n.figure)});
      s += `<g class="sv-dot sv-est${cls}" data-ref="${esc(n.outcome)}" tabindex="0" role="button" aria-label="${say}">`
        + `<title>${say}</title><circle class="sv-hit" cx="${cx}" cy="${cy}" r="13"/><circle class="sv-mark" cx="${cx}" cy="${cy}" r="${n.ranked ? 6 : 3.5}"/></g>`;
    });
    return s + "</svg>";
  }

  // the same data for people who cannot use the chart: most people first, then the highest opportunity
  function table(res) {
    const head = ["map.sv.col.need", "map.sv.col.zone", "map.sv.col.matters", "map.sv.col.served", "map.sv.col.opp",
      "map.sv.col.people"];
    const rows = drawn(res).sort((a, b) => b.n - a.n || b.figure - a.figure).map(n => `<tr data-ref="${esc(n.outcome)}">`
      + `<th scope="row"><button type="button" class="solname">${esc(n.text)}</button></th>`
      + `<td data-l="${L(head[1])}">${esc(zoneName(n.zone))}${n.ranked ? "" : `<small>${L("map.sv.too_few")}</small>`}</td>`
      + `<td data-l="${L(head[2])}">${tenth(n.importance)}</td><td data-l="${L(head[3])}">${tenth(n.satisfaction)}</td>`
      + `<td data-l="${L(head[4])}">${tenth(n.figure)}</td><td data-l="${L(head[5])}">${L("map.sv.of_people", {rated: n.n, n: res.people})}</td></tr>`);
    return `<details class="sv-more"><summary>${L("map.sv.table")}</summary><div class="twrap"><table class="soltable sv-table">`
      + `<caption>${L("map.sv.chart_source", {n: res.people})}</caption><thead><tr>${head.map(k => `<th scope="col">${L(k)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div></details>`;
  }

  // a line of an unmet need, with no rank number. Each row is anchored by its opportunity, with
  // "Estimate" small beside it, so a row read alone never passes for survey answers
  const STYLE = `.sv-unmet{display:grid;gap:8px;max-width:760px;list-style:none;margin:0;padding:0}
.sv-uhead{display:grid;grid-template-columns:96px 1fr;gap:18px;max-width:760px;padding:0 18px;margin-top:6px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.sv-row{display:grid;grid-template-columns:96px 1fr;gap:18px;align-items:start;width:100%;padding:14px 18px;border:1px var(--line) solid;border-radius:14px;background:var(--surface);color:var(--ink);text-align:left;font:inherit;cursor:pointer;transition:border-color .15s,box-shadow .15s}
.sv-row:hover{border-color:var(--edge);box-shadow:0 2px 10px rgba(0,0,0,.06)}
.sv-score{display:grid;gap:6px;justify-items:start}
.sv-num{font-size:30px;line-height:1;font-weight:650;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.sv-of{font-size:13px;font-weight:500;color:var(--muted);letter-spacing:0;margin-left:2px}
.sv-bar{position:relative;display:block;width:72px;height:4px;border-radius:2px;background:var(--fill2)}
.sv-bar i{position:absolute;inset:0 auto 0 0;border-radius:2px;background:var(--accent)}
.sv-bar::after{content:"";position:absolute;left:50%;top:-3px;bottom:-3px;width:1.5px;background:var(--muted);opacity:.6}
.sv-est{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border:1px var(--edge) dashed;border-radius:999px;padding:1px 7px}
.sv-body{display:grid;gap:6px;min-width:0}
.sv-row .sv-need{font-size:17px;line-height:1.35}
.sv-meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:13px;color:var(--muted)}
.sv-meta .tag{font-size:12px}
.sv-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:600px){.sv-row,.sv-uhead{grid-template-columns:90px 1fr;gap:12px;padding-left:12px;padding-right:12px}.sv-num{font-size:24px}.sv-bar{width:56px}}
.sv-dmeta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 14px;font-size:12px}
.sv-sum{display:grid;gap:10px;padding:16px;border:1px var(--line) solid;border-radius:14px;background:var(--surface)}
.sv-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:4px}
.sv-k{font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.sv-m{display:grid;grid-template-columns:1fr auto 72px;gap:12px;align-items:center;font-size:13px;color:var(--muted)}
.sv-m b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}
.sv-m .sv-bar::after{display:none}
.sv-say{margin:2px 0 0;font-size:14px;line-height:1.45}
.sv-sum .hint{margin:-4px 0 0}
.sv-cell{gap:8px;padding:14px 0 4px}
.sv-chead{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 10px}
.sv-who{border:0;background:none;padding:0;font:inherit;font-size:14px;font-weight:600;color:var(--link);cursor:pointer}
.sv-rates{display:flex;align-items:center;gap:8px;font-variant-numeric:tabular-nums}
.sv-cell .sv-q{margin:0}
.sv-why{margin:0;font-size:12.5px;line-height:1.45;color:var(--muted)}
.sv-cell.sv-on{margin:0 -10px;padding:14px 10px 10px;border-radius:12px;background:var(--accent-soft)}
.sv-page .sv-strip{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;max-width:none;padding:9px 14px}
.sv-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-top:26px}
.sv-h .sv-h3{margin:0;font-size:20px;line-height:1.2;font-weight:650;letter-spacing:-.015em;text-wrap:balance}
.sv-h .sv-est{flex:none}
.sv-first{display:grid;gap:28px;align-items:start}
.sv-first{margin-top:8px}
.sv-col{display:grid;gap:12px;min-width:0;align-content:start}
.sv-col .sv-h{margin-top:0}
.sv-col .sv-unmet,.sv-col .sv-uhead,.sv-col .sv-chart{max-width:none}
@media (min-width:1000px){.sv-first{grid-template-columns:minmax(0,1.12fr) minmax(0,1fr)}.sv-two{grid-template-columns:1fr 1fr;max-width:none}}
.sv-dot.sv-top .sv-mark{stroke-width:3.6}
.sv-key.sv-ktop{border-width:3.5px}
.sv-filter{display:grid;gap:8px}
.sv-cin{margin:0;font-size:13px;color:var(--muted)}
.sv-lead .sv-row{grid-template-columns:104px 1fr;padding:13px 18px;border-radius:18px}
.sv-lead .sv-body{gap:5px}
.sv-lead .sv-num{font-size:38px}
.sv-lead .sv-bar{width:88px}
.sv-lead .sv-need{font-size:20px;line-height:1.28}
@media (max-width:600px){.sv-lead .sv-row{grid-template-columns:90px 1fr;padding-left:12px;padding-right:12px}.sv-lead .sv-num{font-size:32px}.sv-lead .sv-bar{width:64px}.sv-lead .sv-need{font-size:19px}}
.sv-groups{list-style:none;margin:0;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))}
.sv-gsee{justify-self:start;margin-top:4px;border:0;background:none;padding:0;font:inherit;font-size:13px;font-weight:500;color:var(--link);cursor:pointer}
.sv-gdet{max-width:none;margin-top:18px}
.sv-gsum .sv-est{margin-left:8px;vertical-align:2px}
.sv-group{display:grid;gap:8px;padding:16px 18px;border:1px var(--line) solid;border-radius:18px;background:var(--surface)}
.sv-gtop{display:flex;align-items:center;justify-content:space-between;gap:10px}
.sv-faces{display:flex;flex-wrap:wrap;gap:4px}
.sv-av{flex:none;width:34px;height:34px;border-radius:50%;background:var(--mono);color:#fff;display:grid;place-items:center;font-size:12.5px;font-weight:600;font-style:normal;letter-spacing:-.02em}
.sv-gwho{font-size:17px;font-weight:600;line-height:1.3}
.sv-gline{margin:0;font-size:14px;line-height:1.4;color:var(--muted)}
.sv-gneeds{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.sv-group .sv-k{margin:6px 0 0}
.sv-glink{border:0;background:none;padding:0;color:var(--ink);text-align:left;cursor:pointer;font-family:var(--font-read);font-size:15px;line-height:1.35}
.sv-glink:hover{color:var(--link)}
.sv-alone{margin:0;font-size:13px}
.sv-gcard{display:grid;gap:12px;padding:18px;border-radius:22px;background:var(--surface);min-width:0}
.sv-gwrap{overflow-x:auto;min-width:0}
.sv-grid{border-collapse:separate;border-spacing:0;width:100%;font-size:14px}
.sv-gh{padding:6px 4px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);text-align:left;vertical-align:bottom;white-space:nowrap}
.sv-gp{padding:4px;text-align:center;vertical-align:bottom;font-size:12px;font-weight:500;color:var(--muted)}
.sv-gp .sv-av{margin:0 auto 4px;width:30px;height:30px}
.sv-gpn{display:block;max-width:68px;margin:0 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sv-gband{padding:0 4px 6px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--link);text-align:center}
.sv-gbandin{display:block;padding-bottom:4px;border-bottom:2px var(--accent) solid}
.sv-gneed{position:sticky;left:0;z-index:1;min-width:210px;padding:7px 12px 7px 0;border-top:1px var(--line) solid;background:var(--surface);text-align:left;font-weight:400}
.sv-gopp{padding:7px 14px 7px 4px;border-top:1px var(--line) solid;font-variant-numeric:tabular-nums;font-weight:600;text-align:right;white-space:nowrap}
.sv-gh.sv-gneed,.sv-gh.sv-gopp{border-top:0;font-weight:600}
.sv-gc{padding:4px 3px;border-top:1px var(--line) solid;text-align:center}
.sv-gend{border-right:1px var(--edge) solid}
.sv-g1{color:var(--muted);font-weight:400}
.sv-c{display:inline-flex;align-items:baseline;justify-content:center;gap:4px;min-width:48px;padding:5px 6px;border:0;border-radius:8px;font:inherit;font-size:13px;font-variant-numeric:tabular-nums;color:var(--ink);cursor:pointer}
.sv-c:hover{box-shadow:0 0 0 2px var(--ink)}
.sv-c:focus-visible{outline:2px var(--accent-ring) solid;outline-offset:1px}
.sv-ci{font-weight:700}
.sv-pain{background:var(--accent);color:#fff}
.sv-between{background:var(--accent-soft)}
.sv-fine{background:var(--fill);color:var(--muted)}
.sv-none{color:var(--muted);opacity:.55}
.sv-sw{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:6px;box-shadow:inset 0 0 0 1px var(--edge)}
.sv-kbox{min-width:0;margin-right:6px;padding:1px 6px;cursor:default;box-shadow:inset 0 0 0 1px var(--edge)}
.sv-gsep{padding:14px 0 6px;border-top:1px var(--line) solid;font-size:12px;font-weight:600;color:var(--muted);text-align:left}
@media (max-width:600px){.sv-gneed{min-width:150px}.sv-gcard{padding:12px}.sv-glink{font-size:14px}}`;
  function css() {
    if (document.getElementById("sv-style")) return;
    const el = document.createElement("style"); el.id = "sv-style"; el.textContent = STYLE; document.head.appendChild(el);
  }
  // a 0 to max bar; the opportunity's bar marks 10, where a need starts to look unmet
  const bar = (v, max) => `<span class="sv-bar" aria-hidden="true"><i style="width:${Math.min(100, v / max * 100)}%"></i></span>`;
  // the big number, its bar and "Estimate" under it: the same block in the list and in the drawer
  const score = (n, name) => `<span class="sv-score" title="${L("map.sv.opp_title")}">${name}`
    + `<span class="sv-num">${tenth(n.figure)}<small class="sv-of">/20</small></span>${bar(n.figure, 20)}`
    + `<span class="sv-est">${L("map.sv.estimate")}</span></span>`;
  const ranked = res => {
    const byRef = Object.fromEntries(res.needs.map(n => [n.outcome, n]));
    return res.unmet.map(ref => byRef[ref]).filter(Boolean);
  };
  function unmetLine(res) {
    return n => `<li data-ref="${esc(n.outcome)}"><button type="button" class="sv-row">`
      + score(n, `<span class="sv-vh">${L("map.sv.col.opp")}</span>`)
      + `<span class="sv-body"><span class="sv-need">${esc(n.text)}</span><span class="sv-meta">`
      + (themeName(n.theme) ? `<span class="tag">${esc(themeName(n.theme))}</span>` : "")
      + `<span>${L("map.sv.unmet_line", {n: n.satisfied, matters: n.matters, rated: n.n})}</span>`
      + (n.n < 3 ? `<span class="sv-thin">${esc(sentences(t("map.sv.rated_for", {rated: n.n, n: res.people}), t("map.sv.few")))}</span>`
        : `<span>${L("map.sv.rated_for", {rated: n.n, n: res.people})}</span>`) + "</span></span></button></li>";
  }
  // what the page opens with: the needs with the highest opportunity, in the order of results().unmet, in large type
  function lead(res) {
    const list = ranked(res).slice(0, LEAD);
    return head(list.length ? t("map.sv.top_h", {n: list.length}) : t("map.sv.unmet_h"))
      + (list.length ? `<ol class="sv-unmet sv-lead">${list.map(unmetLine(res)).join("")}</ol><p class="ov-note">${L("map.sv.top_intro")}</p>`
        : `<p class="ov-todo">${L("map.sv.none_unmet")}</p>`)
      + (res.single ? `<p class="hint sv-single">${L("map.sv.single", {n: res.single})}</p>` : "");
  }
  // the unmet needs after the first ones, beside the chart
  // the list under the overview: the unmet needs after the first ones or, with a value theme picked, that theme's
  // unmet needs, all of them. The buttons above it filter this list and the chart
  function rest(res, chips) {
    const pick = ui.theme && themeName(ui.theme);
    const list = pick ? ranked(res).filter(n => n.theme === ui.theme) : ranked(res).slice(LEAD);
    if(!list.length && !chips) return "";
    return head(pick ? t("map.sv.theme_h", {theme: pick}) : t("map.sv.more_h"))
      + (chips ? `<div class="sv-filter"><p class="ov-note">${L("map.sv.filter_intro")}</p>${chips}</div>` : "")
      + (list.length ? `<ol class="sv-unmet sv-two">${list.map(unmetLine(res)).join("")}</ol>`
        : `<p class="ov-todo">${L(pick ? "map.sv.theme_none" : "map.sv.more_none")}</p>`);
  }

  // the people who rate alike, as kb_survey grouped them: who, how alike, and the needs that are a pain for all of them
  function alike(res) {
    const byRef = Object.fromEntries(res.needs.map(n => [n.outcome, n]));
    const groups = (res.groups || []).map(g => ({...g, people: g.people.filter(person)})).filter(g => g.people.length > 1);
    const card = g => {
      const two = g.people.length === 2, pains = g.needs.map(ref => byRef[ref]).filter(Boolean);
      return `<li class="sv-group"><div class="sv-gtop"><span class="sv-faces">${g.people.map(avatar).join("")}</span>`
        + `<span class="sv-est">${L("map.sv.estimate")}</span></div><b class="sv-gwho">${esc(names(g.people))}</b>`
        + `<p class="sv-gline">${L(two ? "map.sv.group_same" : "map.sv.group_same_many", {same: g.same, shared: g.shared})}</p>`
        + (pains.length ? `<p class="sv-k">${L(two ? "map.sv.group_pains" : "map.sv.group_pains_many")}</p><ul class="sv-gneeds">`
          + pains.map(n => `<li data-ref="${esc(n.outcome)}"><button type="button" class="sv-glink">${esc(n.text)}</button></li>`).join("")
          + "</ul>" + (g.pains > pains.length ? `<p class="hint">${L("map.sv.group_more", {n: g.pains - pains.length})}</p>` : "")
          : `<p class="hint">${L("map.sv.group_no_pains")}</p>`)
        + `<button type="button" class="sv-gsee" data-see>${L("map.sv.group_see")}</button></li>`;
    };
    const alone = names(res.alone || []);
    return head(t("map.sv.groups_h")) + `<p class="ov-note">${L("map.sv.groups_intro", {n: res.alike_min})}</p>`
      + (groups.length ? `<ul class="sv-groups">${groups.map(card).join("")}</ul>` : `<p class="ov-todo">${L("map.sv.groups_none")}</p>`)
      + (groups.length && alone ? `<p class="hint sv-alone">${L("map.sv.groups_alone", {names: alone})}</p>` : "");
  }

  // who rated what: a row for each rated need, the ranked ones first, then the highest opportunity; a column for each person, the people
  // who rate alike side by side. A box holds one person's two ratings and is tinted by its side; no rating, no box
  function grid(res) {
    const cells = {};
    ((stored("simulation", M.job) || {}).cells || []).forEach(c => { if(c) cells[c.interview + " " + c.outcome] = c; });
    const people = (res.order || []).filter(person), sides = res.sides || {}, ends = new Set();
    let band = "", at = 0;
    (res.groups || []).forEach(g => {
      const n = g.people.filter(person).length;
      if(n < 2) return;
      at += n; ends.add(at - 1);
      band += `<th scope="colgroup" colspan="${n}" class="sv-gband"><span class="sv-gbandin">${L("map.sv.grid_band")}</span></th>`;
    });
    const end = i => ends.has(i) ? " sv-gend" : "";
    const box = (n, id, i) => {
      const c = cells[id + " " + n.outcome], sd = c && (sides[id] || {})[n.outcome];
      if(!c || !hasKey(SIDES, sd)) return `<td class="sv-gc${end(i)}"><span class="sv-none" title="${L("map.sv.grid_none")}">–</span></td>`;
      const say = L("map.sv.cell_aria", {name: person(id).name, matters: c.importance, served: c.satisfaction, side: t(SIDES[sd])});
      return `<td class="sv-gc${end(i)}"><button type="button" class="sv-c sv-${sd}" data-who="${esc(id)}" aria-label="${say}" title="${say}">`
        + `<b class="sv-ci">${esc(c.importance)}</b><span>·</span><span class="sv-cs">${esc(c.satisfaction)}</span></button></td>`;
    };
    const rows = drawn(res).sort((a, b) => b.ranked - a.ranked || b.figure - a.figure || b.n - a.n).map(n => `<tr data-ref="${esc(n.outcome)}">`
      + `<th scope="row" class="sv-gneed"><button type="button" class="sv-glink">${esc(n.text)}</button></th>`
      + `<td class="sv-gopp${n.ranked ? "" : " sv-g1"}">${tenth(n.figure)}</td>${people.map((id, i) => box(n, id, i)).join("")}</tr>`);
    const one = drawn(res).filter(n => n.ranked).length;  // the rows after this one rest on 1 person
    if(one < rows.length) rows.splice(one, 0, `<tr><th scope="rowgroup" colspan="${people.length + 2}" class="sv-gsep">${L("map.sv.too_few")}</th></tr>`);
    const key = (cls, label) => `<span><i class="sv-sw ${cls}"></i>${L(label)}</span>`;
    return `<details class="sv-more sv-gdet"${ui.grid ? " open" : ""}><summary class="sv-gsum">${L("map.sv.grid_h")}`
      + `<span class="sv-est">${L("map.sv.estimate")}</span></summary><p class="ov-note">${L("map.sv.grid_intro")}</p>`
      + `<div class="sv-gcard"><p class="sv-src">${L("map.sv.chart_source", {n: res.people})}</p><div class="sv-legend"><span><b class="sv-c sv-kbox">`
      + `<b class="sv-ci">5</b><span>·</span><span>2</span></b>${L("map.sv.key_box")}</span>${key("sv-pain", "map.sv.key_pain")}`
      + `${key("sv-between", "map.sv.key_between")}${key("sv-fine", "map.sv.key_fine")}<span>– ${L("map.sv.key_none")}</span></div><div class="sv-gwrap"><table class="sv-grid"><thead>`
      + (band ? `<tr><td colspan="2"></td>${band}${at < people.length ? `<td colspan="${people.length - at}"></td>` : ""}</tr>` : "")
      + `<tr><th scope="col" class="sv-gh sv-gneed">${L("map.sv.col.need")}</th><th scope="col" class="sv-gh sv-gopp">${L("map.sv.col.opp")}</th>`
      + people.map((id, i) => `<th scope="col" class="sv-gp${end(i)}">${avatar(id)}<span class="sv-gpn">${esc(person(id).name)}</span></th>`).join("")
      + `</tr></thead><tbody>${rows.join("")}</tbody></table></div></div></details>`;
  }

  function estimate(res) {
    const chips = M.themes.length ? `<div class="tags sv-chips" role="group" aria-label="${L("map.sv.themes_aria")}">`
      + M.themes.map(tm => `<button type="button" class="tag" data-theme="${esc(tm.id)}" aria-pressed="${ui.theme === tm.id}">${esc(tm.label)}</button>`).join("")
      + "</div>" : "";
    const top = Math.min(LEAD, res.unmet.length);
    // overview first: the top needs beside the chart of all needs; then the filter and the list; then the people;
    // each person's ratings come last, folded
    return `<div class="sv-first"><div class="sv-col">${lead(res)}</div><div class="sv-col">${head(t("map.sv.chart_h"))}`
      + `<div class="tcard sv-chart"><p class="sv-src">${L("map.sv.chart_source", {n: res.people})}</p>${chart(res)}`
      + `<div class="sv-legend">${top ? `<span><i class="sv-key sv-ktop"></i>${L("map.sv.legend_top", {n: top})}</span>` : ""}`
      + `<span><i class="sv-key"></i>${L("map.sv.legend_est")}</span><span><i class="sv-key sv-small"></i>${L("map.sv.legend_one")}</span></div>`
      + `<p class="sv-cin">${L("map.sv.chart_intro")}</p><p class="sv-scale">${L("map.sv.scale")}</p></div></div></div>${rest(res, chips)}${table(res)}${alike(res)}${grid(res)}`;
  }

  // what the survey asks, in its order: the frame, who answers, the needs step by step, then about the person
  function questions(entry, st, res) {
    const steps = Object.fromEntries(M.steps.map(s => [s.key, s.text]));
    const choices = list => `<div class="tags">${list.filter(Boolean).map(c => `<span class="tag">${esc(c)}</span>`).join("")}</div>`;
    const explain = text => text ? `<small>${esc(text)}</small>` : "";
    const gate = entry.gate || {};
    let needs = "", last = null;
    (entry.needs || []).forEach(n => {
      const step = String(n.outcome).split(".").slice(0, 2).join(".");
      if(step !== last) needs += `${last ? "</ol>" : ""}<h4><span class="mk-numh">${esc(step)}</span> ${esc(steps[step] || "")}</h4><ol>`;
      last = step;
      needs += `<li><span class="sv-need">${esc(n.text)}</span>${explain(n.explain)}</li>`;
    });
    const profile = (entry.profile || []).map(q => `<p class="sv-ask">${esc(q.text)}</p>${explain(q.explain)}`
      + choices([...(q.choices || []).map(c => c && c.label), q.other])).join("");
    return `<details class="sv-more sv-qs"${res ? "" : " open"}><summary>${L("map.sv.questions_h")}</summary>`
      + `<p class="ov-note">${esc(sentences(t("map.sv.questions_intro", {version: st.version}), res ? t("map.sv.questions_estimated") : ""))}</p>`
      + (entry.frame ? `<h4>${L("map.sv.frame_h")}</h4><p>${esc(entry.frame)}</p>` : "")
      + `<h4>${L("map.sv.gate_h")}</h4><p class="sv-ask">${esc(gate.text)}</p>${explain(gate.explain)}${choices([gate.yes, gate.no])}`
      + `<h4>${L("map.sv.needs_h")}</h4>${needs}${last ? "</ol>" : ""}`
      + (profile ? `<h4>${L("map.sv.profile_h")}</h4>${profile}` : "") + "</details>";
  }

  // the drawer, read top down: where the need sits; one card with its opportunity, the two scales behind it and the
  // same in words; then each person: name and the two ratings on one line, their words, and why the assistant rated so.
  // "Estimate" is said once in the card and small on each person's ratings, so no part read alone passes for answers
  function openNeed(ref, who) {
    const found = stateOf(M.job), res = found && found.results, n = res && res.needs.find(x => x.outcome === ref);
    if(!n) return;
    css();
    const cells = ((stored("simulation", M.job) || {}).cells || [])
      .filter(c => c && String(c.outcome) === ref && M.ivById[String(c.interview)]);
    const theme = themeName(n.theme), zone = zoneName(n.zone);
    const scale = (key, v) => `<div class="sv-m"><span>${L(key)}</span><b>${tenth(v)}<small class="sv-of">/10</small></b>${bar(v, 10)}</div>`;
    // the count of people is in the heading below; say it here only when some people have no rating
    const few = n.n < res.people ? `<p class="hint${n.n < 3 ? " sv-thin" : ""}">${L("map.sv.rated_for", {rated: n.n, n: res.people})}</p>` : "";
    const body = `<p class="sv-dmeta"><span class="mk-numh">${esc(n.outcome)}</span>${theme ? `<span class="tag">${esc(theme)}</span>` : ""}</p>`
      + `<div class="sv-sum"><div class="sv-top">${score(n, `<span class="sv-k">${L("map.sv.col.opp")}</span>`)}`
      + (zone ? `<span class="tag">${esc(zone)}</span>` : "") + "</div>"
      + scale("map.sv.col.matters", n.importance) + scale("map.sv.col.served", n.satisfaction)
      + `<p class="sv-say">${L("map.sv.unmet_line", {n: n.satisfied, matters: n.matters, rated: n.n})}</p>${few}</div>`
      + `<div class="sect">${L("map.sv.drawer_people", {n: cells.length})}</div><p class="sv-how">${L("map.sv.drawer_how")}</p>`
      + cells.map(c => `<div class="sv-cell${String(c.interview) === who ? " sv-on" : ""}"><div class="sv-chead"><button type="button" class="sv-who" data-person="${esc(c.interview)}">`
        + `${esc(M.ivById[String(c.interview)].name)}</button><span class="sv-rates"><span class="sv-est">${L("map.sv.estimate")}</span>`
        + `<span>${L("map.sv.matters", {n: c.importance})} · ${L("map.sv.served", {n: c.satisfaction})}</span></span></div>`
        + (c.quote ? `<blockquote class="sv-q">${esc(c.quote)}</blockquote>` : "")
        + `<p class="sv-why">${esc(sentences(t(c.basis === "said" ? "map.sv.basis_said" : "map.sv.basis_context"), c.why || ""))}</p></div>`).join("");
    setDrawer(t("map.sv.estimate"), n.text, body);
    const on = who && document.querySelector("#dBody .sv-on");
    if(on) on.scrollIntoView({block: "center"});
    view.querySelectorAll(".sv-dot").forEach(d => d.classList.toggle("sv-sel", d.dataset.ref === ref));
  }

  function render() {
    const found = stateOf(M.job), entry = stored("survey", M.job);
    if(!found || !entry) { view.innerHTML = ""; return; }
    if(ui.job !== M.job) { ui.job = M.job; ui.theme = null; ui.grid = false; }
    css();
    const st = found.status, res = found.results;
    view.innerHTML = `<div class="solin sv-page">`
      + `<h2>${many() ? L("map.sv.title_job", {job: jobName(M.job)}) : L("map.sv.title")}</h2>${strip(st, res)}`
      + (res ? estimate(res) : "") + questions(entry, st, res)
      + `<details class="sv-more"><summary>${L("map.sv.method_h")}</summary><p>${L("map.sv.method_scale")}</p>`
      + `<p>${L("map.sv.method_figure")}</p><p>${L("map.sv.method_ranked")}</p><p>${L("map.sv.method_groups", {n: (res || {}).alike_min || 5})}</p></details></div>`;
  }

  view.addEventListener("click", e => {
    const chip = e.target.closest(".sv-chips > button");
    if(chip) {
      ui.theme = ui.theme === chip.dataset.theme ? null : chip.dataset.theme;
      render();
      const again = [...view.querySelectorAll(".sv-chips > button")].find(b => b.dataset.theme === chip.dataset.theme);
      if(again) again.focus();
      return;
    }
    if(e.target.closest("[data-see]")) {
      const fold = view.querySelector(".sv-gdet");
      ui.grid = fold.open = true;
      fold.scrollIntoView({block: "start"});
      return;
    }
    const hit = e.target.closest(".sv-dot, [data-ref] button");
    if(hit) openNeed(hit.closest("[data-ref]").dataset.ref, hit.dataset.who);
  });
  // the grid stays as the reader left it, open or folded, when a theme button draws the view again
  view.addEventListener("toggle", e => { if(e.target.classList.contains("sv-gdet")) ui.grid = e.target.open; }, true);
  view.addEventListener("keydown", e => {
    const dot = e.target.closest(".sv-dot");
    if(dot && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openNeed(dot.dataset.ref); }
  });
  return Object.assign(render, {opp, tag: oppTag, box: oppBox});
})();
