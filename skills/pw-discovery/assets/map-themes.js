/* The value theme card of the discovery map. discovery-map-template.html loads this file from beside itself, and
   `kb_tool map` puts it inside each map. The template's renderThemeView calls themeCard(tm) for each theme.
   A card has a header (the theme, its need, how many people raised it) and three zones, each with an icon heading:
   - Measures of success: drawn like the map's measure boxes (pale blue, target icon), with the people dots.
   - Used today: drawn like the map's solution pills, each led by its kind's coloured disc and glyph.
   - In their words: the quotes, grouped as Pain, Struggle and Desire.
   The three zones are folded by default (<details>): the heading, its icon and its count stay in view. The card
   keeps the zones the reader opened across a re-render (a live update redraws the view), and opens all to print.
   It uses M, t, th, esc, dots, meter, joinList, scopeTotal, KINDS, kindOf, quoteHTML and HL_KINDS from the template at call
   time, and defines two globals, themeCard and vtOpen. Every word is a map.theme.*, map.count.* or map.common.* label; the
   study's own text is always escaped. */
var vtOpen = new Set();  // "<theme id>:<zone>" for each folded zone the reader opened
function themeCard(tm) {
  if (!document.getElementById("vt-style")) {
    // <details> does not bubble its toggle event, so listen in the capture phase
    document.addEventListener("toggle", e => { const d = e.target, k = d.dataset && d.dataset.vt;
      if (k) d.open ? vtOpen.add(k) : vtOpen.delete(k); }, true);
    addEventListener("beforeprint", () => document.querySelectorAll("details[data-vt]").forEach(d => { d.dataset.vtWas = d.open ? "1" : ""; d.open = true; }));
    addEventListener("afterprint", () => document.querySelectorAll("details[data-vt]").forEach(d => { d.open = d.dataset.vtWas === "1"; }));
    const el = document.createElement("style"); el.id = "vt-style";
    el.textContent = `.tcard.vt{gap:0;padding:24px 26px 26px}
.vt-head{display:grid;gap:12px;padding-bottom:18px}
.vt-head .tneed{margin:4px 0 0;font-family:var(--font-read);font-size:16px;line-height:1.45}
.vt-sig{display:grid;gap:4px;font-size:13px}
.vt-sig small{color:var(--muted);font-size:12px}
.vt-head .twhy{margin:0;font-size:13px;color:var(--muted)}
.vt-zone{border-top:1px solid var(--line);padding-top:16px;margin-top:2px;display:grid;gap:10px}
.vt-zone + .vt-zone{margin-top:18px}
.vt-h{display:flex;align-items:center;gap:8px;margin:0;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}
.vt-h svg{width:18px;height:18px;flex:none}
.vt-h .vt-n{margin-left:auto;font-size:12px;font-weight:600;letter-spacing:0;color:var(--muted);background:var(--fill);border-radius:999px;padding:1px 9px;font-variant-numeric:tabular-nums}
details.vt-zone > summary{list-style:none;cursor:pointer;border-radius:8px;margin:-4px -6px;padding:4px 6px}
details.vt-zone > summary::-webkit-details-marker{display:none}
details.vt-zone > summary:hover{background:var(--fill)}
details.vt-zone > summary:hover > span:nth-child(2){color:var(--link)}
.vt-chev{width:8px;height:8px;flex:none;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(-45deg);margin:0 4px 0 2px;transition:transform .15s}
details.vt-zone[open] .vt-chev{transform:rotate(45deg);margin-top:-4px}
details.vt-zone:not([open]){gap:0}
.vt-out .vt-h svg{color:var(--out-ink)}
.vt-sol .vt-h svg{color:var(--muted)}
.vt-say .vt-h svg{color:var(--accent-ring)}
.vt-list{display:grid;gap:6px}
.vt .oitem{width:100%;flex-wrap:wrap;font-size:14px;line-height:1.35}
.vt .oitem > span:first-child{flex:1 1 10em;min-width:0}
.vt .oitem small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
.vt-out .oitem{background:var(--out-fill);box-shadow:inset 0 0 0 1px var(--out-line);border-radius:8px}
.vt-out .oitem:hover{box-shadow:inset 0 0 0 1.5px var(--out-ink)}
.vt-sol .oitem{background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);border-radius:999px;padding:5px 14px 5px 5px;align-items:center}
.vt-sol .oitem:hover{background:var(--fill)}
.vt-sol .oitem > span:first-child{display:flex;align-items:center;gap:9px;font-weight:600}
.vt-sol .mk-dot{width:24px;height:24px;vertical-align:0}
.vt-sol .mk-dot svg.mk-ic{width:13px;height:13px}
.vt-sol .meta{display:flex;flex-direction:column;align-items:flex-end;gap:1px;color:var(--muted);font-size:12px;white-space:nowrap}
.vt-sol .meta b{font-weight:600;color:var(--ink)}
.vt-say .hlk{display:grid;gap:6px}
.vt-say .hlk + .hlk{margin-top:8px}
.vt-say .hlk .tag{justify-self:start;font-weight:600}
.vt .hint{margin:0}`;
    document.head.appendChild(el);
  }
  const icon = (id, box) => `<svg viewBox="${box || "0 0 16 16"}" aria-hidden="true">${id}</svg>`;
  const ICON_OUT = icon(`<use href="#mk-i-out"/>`), ICON_SOL = icon(`<use href="#mk-i-sol"/>`);
  const ICON_SAY = icon(`<path fill="currentColor" d="M2 9.6C2 6.6 3.6 4.4 6.4 3.4l.6 1.1C5.4 5.3 4.7 6.4 4.6 7.6H7V13H2zm7 0c0-3 1.6-5.2 4.4-6.2l.6 1.1c-1.6.8-2.3 1.9-2.4 3.1H14V13H9z"/>`);
  const pill = count => `<span class="vt-n">${count}</span>`;
  // a folded zone: closed until the reader opens it; the summary holds the same heading, plus a chevron
  const fold = (cls, ic, title, count, body) => { const k = `${tm.id}:${cls}`;
    return `<details class="vt-zone ${cls}" data-vt="${esc(k)}"${vtOpen.has(k) ? " open" : ""}><summary class="vt-h">${ic}`
      + `<span>${title}</span>${pill(count)}<i class="vt-chev" aria-hidden="true"></i></summary>${body}</details>`; };
  const total = scopeTotal();
  const outRow = o => { const also = o.themes.filter(x => x !== tm);
    return `<button class="oitem" type="button" data-go="${esc(o.id)}"><span>${esc(o.text)}`
      + `${also.length ? `<small>${esc(t("map.theme.also_in", {themes: joinList(also.map(x => x.label))}))}</small>` : ""}</span>`
      + `${dots(o.people.length).replace('<span class="dots"',  // a tooltip says what the dots count
        `<span class="dots" title="${esc(t("map.count.people", {n: o.people.length}))}"`)}`
      + `${window.renderSvView ? renderSvView.tag(o.oid, true) : ""}</button>`; };
  const solRow = u => { const [kl, kv] = kindOf(u.sol.kind), kind = KINDS[u.sol.kind] ? u.sol.kind : "other";
    const use = u.cur.length ? t("map.theme.use_it", {n: u.cur.length}) : t("map.common.no_one_now");
    return `<button class="oitem" type="button" data-sol="${esc(u.sol.id)}"><span>`
      + `<span class="mk-dot" style="--k:var(${kv})" title="${esc(t(kl))}"><svg class="mk-ic" viewBox="0 0 16 16" aria-hidden="true"><use href="#mk-i-${kind}"/></svg></span>`
      + `<span>${esc(u.sol.name)}</span></span><span class="meta"><b>${esc(use)}</b><span>${esc(joinList([t(kl),
        u.stop.length ? t("map.common.stopped", {n: u.stop.length}) : ""].filter(Boolean)))}</span></span></button>`; };
  const said = HL_KINDS.map(([k, l]) => { const hs = tm.hl.filter(h => h.kind === k);
    return hs.length ? `<div class="hlk"><span class="tag">${th(l)}</span>${hs.map(quoteHTML).join("")}</div>` : ""; }).join("");
  const signal = th("map.theme.signal", {quotes: th("map.count.quotes", {n: tm.quotes}), outcomes: th("map.count.outcomes", {n: tm.outs.length})});
  // the zone titles hold "({count})"; the count moves into the pill on the right
  const title = (key, n) => th(key, {count: n}).replace(/\s*\(\d+\)\s*$/, "");
  return `<article class="tcard vt" aria-labelledby="th-${esc(tm.id)}">
    <div class="vt-head"><div><h3 id="th-${esc(tm.id)}">${esc(tm.label)}</h3>${tm.need ? `<p class="tneed">${esc(tm.need)}</p>` : ""}</div>
    <div class="vt-sig">${meter(tm.people.length, total)}
      <span>${signal}${tm.dropped.length ? ` · ${th("map.theme.dropped", {n: tm.dropped.length})}` : ""}</span>
      <small>${th("map.theme.counted")}</small></div>
    ${tm.people.length === 1 ? `<div class="flag">${th("map.theme.one_person")}</div>` : ""}
    ${tm.why ? `<p class="twhy">${esc(tm.why)}</p>` : ""}</div>
    ${fold("vt-out", ICON_OUT, title("map.theme.outs_title", tm.outs.length), tm.outs.length,
      `<div class="vt-list">${tm.outs.map(outRow).join("") || `<p class="hint">${th("map.theme.outs_none")}</p>`}</div>`)}
    ${fold("vt-sol", ICON_SOL, title("map.theme.using_title", tm.using.length), tm.using.length,
      `<div class="vt-list">${tm.using.map(solRow).join("") || `<p class="hint">${th("map.theme.using_none")}</p>`}</div>`)}
    ${said ? fold("vt-say", ICON_SAY, th("map.theme.words_title"), tm.hl.length, said) : ""}
  </article>`;
}
