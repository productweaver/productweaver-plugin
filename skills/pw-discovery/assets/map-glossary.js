/* The domain glossary in the discovery map. discovery-map-template.html loads this file from beside itself, and
   `kb_tool map` puts it inside each map. The glossary is the study's `glossary.terms`: the words people in the market
   use, each with its kind, its meaning, how they use it (`differs`) and the quotes that show who said it.
   - The Glossary view (#glossview): an A to Z list, filter chips by kind and a search box. Each entry says where its
     meaning comes from, on its own: heard from people, or written by the assistant and not heard yet.
   - Underlines: a glossary word in the text panels (the drawer, Overview, Solutions, Value themes, Next interviews)
     gets a dotted underline, once per panel, and a small card on hover, focus or tap.
   It uses M, t, th, esc, quoted, initials, joinList, locale, setView, pickSol, openPerson, glMode, LV, lvGet, lvSet,
   lvList and lvTime, wraps load and lvSave, and defines one global, pwGloss. Every word is a map.gl.* label; the
   study's own text is always escaped. Label keys built in code, named here for the label test:
   "map.gl.kind.jargon" "map.gl.kind.abbreviation" "map.gl.kind.role" "map.gl.kind.organization" "map.gl.kind.tool"
   "map.gl.chip.jargon" "map.gl.chip.abbreviation" "map.gl.chip.role" "map.gl.chip.organization" "map.gl.chip.tool" */
var pwGloss = (() => {
  const KINDS = ["jargon", "abbreviation", "role", "organization", "tool"];
  const ROOTS = ["drawer", "overview", "solview", "themeview", "nextview"];  // the text panels that get underlines
  // never underline inside these: controls, and containers whose own click does something (a Solutions row, a
  // drawer's <summary>), where a tap on the word must stay the container's click
  const SKIP = "button,a,input,textarea,select,svg,summary,[data-row],[role=button],.gl-w,.gl-card";
  let kind = "all", find = "", restored = false, shownFor = null;  // the view's state, kept across a live reload
  const opened = new Set();  // entries that show all their quotes

  /* ---------- the words ---------- */
  const words = () => {
    const g = M && M.raw && M.raw.glossary;
    return (g && Array.isArray(g.terms) ? g.terms : [])
      .filter(x => x && x.id != null && typeof x.term === "string" && x.term.trim());
  };
  const byId = id => words().find(x => String(x.id) === String(id));
  const akas = x => (Array.isArray(x.aka) ? x.aka : []).filter(a => typeof a === "string" && a.trim());
  const quotes = x => (Array.isArray(x.evidence) ? x.evidence : []).filter(e => e && typeof e.quote === "string");
  const heard = x => Math.max(typeof x.people === "number" ? x.people : 0,
    new Set(quotes(x).map(e => String(e.interview))).size);
  const kindName = x => KINDS.includes(x.kind) ? t("map.gl.kind." + x.kind) : "";
  const digitFirst = s => /^\p{N}/u.test(s.trim());
  const letter = s => { const c = [...s.trim().normalize("NFD")][0] || "";
    return /\p{L}/u.test(c) ? c.toLocaleUpperCase(locale()) : "#"; };
  const sorted = () => words().slice().sort((a, b) => (digitFirst(a.term) - digitFirst(b.term))
    || a.term.trim().localeCompare(b.term.trim(), locale(), {sensitivity: "base"}));
  const shows = x => {
    const f = find.trim().toLocaleLowerCase();
    return (kind === "all" || x.kind === kind)
      && (!f || [x.term, ...akas(x), String(x.meaning || "")].some(s => s.toLocaleLowerCase().includes(f)));
  };
  // the words that a write after the reader's baseline added, as lvFresh finds new people and measures
  function fresh() {
    const f = new Set();
    try {
      if (LV.own) lvList(M.raw.changelog).forEach(c => {
        if (c && lvTime(c) > LV.base) lvList(c.new_terms).forEach(id => f.add(String(id)));
      });
    } catch (_) { /* no live status: nothing is new */ }
    return f;
  }

  function style() {
    if (document.getElementById("gl-style")) return;
    const el = document.createElement("style"); el.id = "gl-style";
    el.textContent = `.gl-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gl-find{font:inherit;font-size:14px;padding:6px 12px;border-radius:999px;border:1px solid var(--edge);background:var(--surface);color:var(--ink);min-width:200px}
.gl-chips{display:flex;flex-wrap:wrap;gap:6px}
.gl-chip{font:inherit;font-size:13px;border:0;border-radius:999px;padding:5px 12px;background:var(--fill);color:var(--ink);cursor:pointer}
.gl-chip[aria-pressed="true"]{background:var(--ink);color:var(--bg)}
.gl-chip span{opacity:.6;margin-left:4px}
.gl-sheet{background:var(--surface);border-radius:14px;box-shadow:var(--shadow-sm);padding:4px 24px}
.solin .gl-letter{font-size:13px;font-weight:600;color:var(--muted);margin:18px 0 0;padding-bottom:6px;border-bottom:1px solid var(--line)}
.gl-e{display:grid;grid-template-columns:220px minmax(0,1fr);gap:4px 28px;padding:16px 0;border-bottom:1px solid var(--line);scroll-margin-top:var(--soltop)}
.gl-e:last-child{border-bottom:0}
.gl-e.gl-flash{animation:glflash 1.6s var(--ease)}
@keyframes glflash{0%,40%{background:var(--accent-soft)}100%{background:transparent}}
.gl-term h4{margin:0;font-size:17px;font-weight:600;overflow-wrap:anywhere}
.gl-kind{font-size:12px;color:var(--muted)}
.gl-body{display:grid;gap:8px;min-width:0;justify-items:start}
.gl-mean{margin:0;font-size:15px;line-height:1.45;max-width:66ch}
.gl-aka,.gl-see{margin:0;font-size:13px;color:var(--muted)}
.gl-diff{font-size:14px;line-height:1.45;max-width:66ch;padding:8px 12px;border-radius:10px;background:var(--accent-soft)}
.gl-diff b{display:block;font-size:12px;color:var(--link);font-weight:600;margin-bottom:2px}
.gl-src{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:13px;border:0;background:none;padding:0}
.gl-src i{width:9px;height:9px;border-radius:50%;flex:none}
.gl-heard{color:var(--link)}.gl-heard i{background:var(--accent)}
button.gl-heard{cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.gl-gen{color:var(--muted)}.gl-gen i{border:1.5px solid var(--muted)}
.gl-q{display:flex;gap:10px;align-items:flex-start;max-width:66ch;width:100%;cursor:pointer}
.gl-q blockquote{flex:1;font-size:14px;min-width:0}
.gl-who{flex:none;width:52px;display:grid;justify-items:center;gap:2px;font:inherit;font-size:12px;color:var(--muted);border:0;background:none;padding:4px 0 0;cursor:pointer;overflow-wrap:anywhere}
.gl-pp{width:26px;height:26px;border-radius:50%;background:var(--mono);color:#fff;font-size:11px;font-weight:600;display:grid;place-items:center}
.gl-link{border:0;background:none;padding:0;font:inherit;font-size:13px;color:var(--link);cursor:pointer;text-align:start}
.gl-link:hover{text-decoration:underline}
.gl-empty{color:var(--muted);font-size:14px;padding:20px 0;margin:0}
.gl-w{text-decoration:underline dotted var(--link);text-decoration-thickness:2px;text-underline-offset:3px;cursor:help}
.gl-w:hover,.gl-w:focus-visible,.gl-w[aria-describedby]{text-decoration-style:solid;outline:none}
.gl-card{position:fixed;z-index:60;width:min(280px,calc(100vw - 16px));box-sizing:border-box;overflow:auto;background:var(--surface);color:var(--ink);border-radius:12px;box-shadow:var(--shadow);padding:12px 14px;display:grid;gap:8px;justify-items:start;font-family:var(--font);font-size:14px;line-height:1.4}
.gl-card[hidden]{display:none}
.gl-card h5{margin:0;font-size:15px}.gl-card h5 span{font-weight:400;font-size:12px;color:var(--muted);margin-left:6px}
.gl-card p{margin:0}.gl-card .gl-diff{font-size:13px}
/* the Glossary tab makes the view switch wider: on a narrow screen its tabs get tighter, so all of them still fit */
@media (max-width:700px){.viewsw:has(#vGloss:not([hidden])){gap:0;padding:2px}
.viewsw:has(#vGloss:not([hidden])) button{padding:5px 2px;font-size:12px;gap:4px}}
@media (max-width:700px){.gl-e{grid-template-columns:minmax(0,1fr)}.gl-sheet{padding:4px 16px}.gl-find{min-width:0;flex:1}}
@media print{.gl-card{display:none}.gl-w{text-decoration:none}}`;
    document.head.appendChild(el);
  }

  /* ---------- the Glossary view ---------- */
  // where the meaning comes from, clear on its own; a button when the entry holds more quotes than it shows
  function mark(x, more) {
    const n = heard(x);
    if (!n) return `<span class="gl-src gl-gen"><i></i>${th("map.gl.written")}</span>`;
    // the form follows the total: the study's people, as the header counts them, and never fewer than heard it
    const inner = `<i></i>${th("map.gl.heard", {heard: n, n: Math.max(n, M.ivs.length)})}`;
    return more ? `<button type="button" class="gl-src gl-heard" data-more="${esc(x.id)}" title="${esc(t("map.gl.more",
      {n: more}))}">${inner}</button>` : `<span class="gl-src gl-heard">${inner}</span>`;
  }
  // a quote with the person's initials and first name; a click opens the person
  function quote(e) {
    const id = String(e.interview ?? ""), iv = M.ivById[id], name = iv ? iv.name : t("map.common.person_fallback", {id});
    const first = String(name).trim().split(/\s+/)[0] || name, who = `<span class="gl-pp">${esc(initials(name))}</span>${esc(first)}`;
    return iv ? `<div class="gl-q" data-person="${esc(id)}"><button type="button" class="gl-who" data-person="${esc(id)}"`
      + ` title="${esc(name)}">${who}</button><blockquote>${esc(quoted(e.quote))}</blockquote></div>`
      : `<div class="gl-q"><span class="gl-who">${who}</span><blockquote>${esc(quoted(e.quote))}</blockquote></div>`;
  }
  function entry(x, isNew) {
    const qs = quotes(x), all = opened.has(String(x.id)), more = qs.length > 2 && !all ? qs.length : 0;
    const aka = akas(x), sol = x.solution != null && M.solById[String(x.solution)];
    const see = (Array.isArray(x.see_also) ? x.see_also : []).map(byId).filter(Boolean);
    const badge = isNew ? `<span class="lv-new" title="${esc(t("map.live.new_tip"))}">${th("map.live.new")}</span>` : "";
    return `<article class="gl-e" id="gl-${esc(x.id)}">
  <div class="gl-term"><h4>${esc(x.term)}${badge}</h4><div class="gl-kind">${esc(kindName(x))}</div></div>
  <div class="gl-body">
    <p class="gl-mean">${esc(x.meaning || "")}</p>
    ${aka.length ? `<p class="gl-aka">${th("map.gl.aka", {words: esc(joinList(aka))})}</p>` : ""}
    ${x.differs && qs.length ? `<div class="gl-diff"><b>${th("map.gl.how")}</b>${esc(x.differs)}</div>` : ""}
    <div>${mark(x, more)}</div>
    ${(all ? qs : qs.slice(0, 2)).map(quote).join("")}
    ${more ? `<button type="button" class="gl-link" data-more="${esc(x.id)}">${th("map.gl.more", {n: more})}</button>` : ""}
    ${see.length ? `<p class="gl-see">${th("map.gl.see")} ${see.map(s => `<button type="button" class="gl-link" data-open="${
      esc(s.id)}">${esc(s.term)}</button>`).join(esc(t("map.text.list_sep")))}</p>` : ""}
    ${sol ? `<button type="button" class="gl-link gl-sol" data-sol="${esc(sol.id)}">${th("map.gl.sol", {name: esc(sol.name)})}</button>` : ""}
  </div></article>`;
  }
  function sheet() {
    const box = document.querySelector("#glossview .gl-sheet"); if (!box) return;
    const isNew = fresh(); let html = "", last = null;
    sorted().filter(shows).forEach(x => {
      const l = letter(x.term);
      if (l !== last) { html += `<h3 class="gl-letter">${esc(l)}</h3>`; last = l; }
      html += entry(x, isNew.has(String(x.id)));
    });
    box.innerHTML = html || `<p class="gl-empty">${th("map.gl.none")}</p>`;
    document.querySelectorAll("#glossview .gl-chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === kind)));
  }
  // after a live reload, the filter, the search and the opened quotes come back from lvSave's copy
  function restore() {
    if (restored) return; restored = true;
    try {
      const s = LV.st && lvGet(LV.ss, "gloss"); if (!s || typeof s !== "object") return;
      if (typeof s.k === "string") kind = s.k;
      if (typeof s.f === "string") find = s.f;
      lvList(s.more).forEach(id => opened.add(String(id)));
    } catch (_) { /* no saved state */ }
  }
  function render() {
    const view = document.getElementById("glossview"); if (!view || !M) return;
    restore(); shownFor = M;
    const all = words(), counts = {};
    all.forEach(x => { counts[x.kind] = (counts[x.kind] || 0) + 1; });
    if (kind !== "all" && !counts[kind]) kind = "all";
    const chips = ["all", ...KINDS.filter(k => counts[k])].map(k => `<button type="button" class="gl-chip" data-k="${k}"`
      + ` aria-pressed="${k === kind}">${k === "all" ? th("map.gl.all") : th("map.gl.chip." + k)}<span>${
        k === "all" ? all.length : counts[k]}</span></button>`).join("");
    view.innerHTML = `<div class="solin">
  <h2>${th("map.gl.title")}</h2>
  <p class="ov-note">${th("map.gl.intro")}</p>
  <div class="gl-tools"><input id="gl-find" class="gl-find" type="search" value="${esc(find)}" placeholder="${
    esc(t("map.gl.find"))}" aria-label="${esc(t("map.gl.find"))}"><div class="gl-chips">${chips}</div></div>
  <div class="gl-sheet"></div>
</div>`;
    sheet();
  }
  // show one word in the Glossary view, with the filters cleared if they hide it
  function open(id) {
    const x = byId(id); if (!x) return;
    hideCard();
    if (!shows(x)) { kind = "all"; find = ""; }
    setView("gloss"); render();
    const view = document.getElementById("glossview"), el = document.getElementById("gl-" + x.id); if (!el) return;
    view.scrollTop += el.getBoundingClientRect().top - view.getBoundingClientRect().top - parseFloat(getComputedStyle(view).paddingTop);
    el.classList.remove("gl-flash"); void el.offsetWidth; el.classList.add("gl-flash");
  }
  function onClick(e) {
    const el = e.target.closest("[data-k],[data-more],[data-open],[data-sol],[data-person]"); if (!el) return;
    const d = el.dataset;
    if (d.k) { kind = d.k; sheet(); }
    else if (d.more) { opened.add(d.more); sheet(); }
    else if (d.open) open(d.open);
    else if (d.sol) { setView("sol"); pickSol(d.sol); }
    else if (d.person) openPerson(d.person);
  }

  /* ---------- the underlines ---------- */
  const rx = s => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  const BEFORE = "(?<![\\p{L}\\p{N}-])(", AFTER = ")(?![\\p{L}\\p{N}-])";
  let rules = null;
  // the patterns for this study: longest form first; a plural for all kinds but abbreviations, which keep their case
  function rulesFor() {
    if (rules && rules.m === M) return rules;
    const subject = M.jobs.map(j => String(j.executor || "")).filter(Boolean);
    const forms = [], cs = new Map(), ci = new Map();
    words().forEach(x => {
      const names = [x.term, ...akas(x)].map(s => s.trim()).filter(Boolean), id = String(x.id);
      // never the study's own subject: a role that its core jobs' "who" names
      if (x.kind === "role" && names.some(n => subject.some(s => new RegExp(BEFORE + rx(n) + "(?:e?s)?" + AFTER, "iu").test(s)))) return;
      names.forEach(n => {
        const abbr = x.kind === "abbreviation", key = abbr ? n : n.toLowerCase(), map = abbr ? cs : ci;
        if (!map.has(key)) { map.set(key, id); forms.push([n, abbr]); }
      });
    });
    forms.sort((a, b) => b[0].length - a[0].length);
    const pattern = (list, plural, flags) => list.length
      ? new RegExp(BEFORE + list.map(([f]) => rx(f) + (plural ? "(?:e?s)?" : "")).join("|") + AFTER, flags) : null;
    const who = new Set([...M.ivs.map(i => i.who), ...subject].map(s => String(s || "").trim()).filter(Boolean));
    rules = {m: M, cs, ci, who, res: [pattern(forms.filter(f => f[1]), false, "gu"), pattern(forms.filter(f => !f[1]), true, "giu")]
      .filter(Boolean)};
    return rules;
  }
  const idOf = (r, w, folded) => {
    if (!folded) return r.cs.get(w);
    const l = w.toLowerCase();
    return r.ci.get(l) || (l.endsWith("es") && r.ci.get(l.slice(0, -2))) || (l.endsWith("s") && r.ci.get(l.slice(0, -1))) || "";
  };
  function wrap(root) {
    const r = rulesFor(); if (!r.res.length) return;
    const used = new Set([...root.querySelectorAll(".gl-w")].map(s => s.dataset.gl));  // each word once per panel
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT,
      {acceptNode: n => n.nodeValue.trim() && !n.parentElement.closest(SKIP) ? 1 : 2});
    const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const n of nodes) {
      const p = n.parentElement;
      if (r.who.has(p.textContent.trim())) continue;  // a person's description, as the drawer and the sidebar show it
      if (parseFloat(getComputedStyle(p).fontSize) > 19) continue;  // never in big headings
      const text = n.nodeValue, hits = [], kept = [];
      // every match at every start, from both patterns, so that a longer word that starts later is found too
      r.res.forEach(re => { re.lastIndex = 0; let m;
        while ((m = re.exec(text))) { hits.push([m.index, m[0], re.flags.includes("i")]); re.lastIndex = m.index + 1; } });
      // the longest wins; a word it overlaps is left out, even when the longest is not underlined again
      hits.sort((a, b) => b[1].length - a[1].length || a[0] - b[0]);
      hits.forEach(h => { if (!kept.some(k => h[0] < k[0] + k[1].length && k[0] < h[0] + h[1].length)) kept.push(h); });
      kept.sort((a, b) => a[0] - b[0]);
      let cut = 0, frag = null;
      for (const [i, w, folded] of kept) {
        const id = idOf(r, w, folded); if (!id || used.has(id)) continue;
        used.add(id); frag = frag || document.createDocumentFragment();
        const s = document.createElement("span"); s.className = "gl-w"; s.dataset.gl = id; s.tabIndex = 0; s.textContent = w;
        frag.append(text.slice(cut, i), s); cut = i + w.length;
      }
      if (frag) { frag.append(text.slice(cut)); n.replaceWith(frag); }
    }
  }
  // one observer per panel, off while it writes, so its own spans do not call it again
  function watch() {
    ROOTS.forEach(id => {
      const root = document.getElementById(id); if (!root) return;
      const mo = new MutationObserver(() => pass());
      const pass = () => { mo.disconnect(); try { if (M) wrap(root); } catch (_) { /* the map is not loaded yet */ }
        mo.observe(root, {childList: true, subtree: true}); };
      pass();
    });
  }

  /* ---------- the card ---------- */
  let card = null, cardFor = null, shownAt = 0, hideT = 0, showT = 0;
  function hideCard() {
    clearTimeout(hideT); clearTimeout(showT);
    if (card) card.hidden = true;
    if (cardFor) cardFor.removeAttribute("aria-describedby");
    cardFor = null;
  }
  function showCard(w) {
    const x = byId(w.dataset.gl); if (!x) return;
    clearTimeout(hideT); clearTimeout(showT);
    if (!card) { card = document.createElement("div"); card.className = "gl-card"; card.id = "gl-card"; card.hidden = true;
      card.setAttribute("role", "dialog"); document.body.appendChild(card); }
    if (cardFor === w && !card.hidden) return;
    hideCard(); cardFor = w; shownAt = Date.now(); w.setAttribute("aria-describedby", "gl-card"); card.setAttribute("aria-label", x.term);
    card.innerHTML = `<h5>${esc(x.term)}<span>${esc(kindName(x))}</span></h5><p>${esc(x.meaning || "")}</p>${
      x.differs && quotes(x).length ? `<div class="gl-diff"><b>${th("map.gl.how")}</b>${esc(x.differs)}</div>` : ""}<div>${mark(x, 0)}</div>`
      + `<button type="button" class="gl-link" data-open="${esc(x.id)}">${th("map.gl.open")}</button>`;
    card.hidden = false; place(w);
  }
  // how much of a rectangle covers the controls, quotes and replies of the word's panel, as seen on screen
  const BUSY = "button,a,input,textarea,select,[role=button],blockquote,.dc-reply,.gl-q";
  function covers(w, top, bottom, left, right) {
    const panel = w.closest(ROOTS.map(id => "#" + id).join(",")) || document.body, v = panel.getBoundingClientRect();
    let sum = 0;
    panel.querySelectorAll(BUSY).forEach(el => {
      if (el.contains(w)) return;
      const b = el.getBoundingClientRect();
      const x = Math.min(right, b.right, v.right) - Math.max(left, b.left, v.left);
      const y = Math.min(bottom, b.bottom, v.bottom) - Math.max(top, b.top, v.top);
      if (x > 0 && y > 0) sum += x * y;
    });
    return sum;
  }
  // below or above the word's line, never over it: where both fit, the side that covers less (a tie stays below);
  // else the side it fits on, or the bigger one
  function place(w) {
    const r = w.getBoundingClientRect(), gap = 6, edge = 8;
    card.style.maxHeight = ""; let h = card.offsetHeight;
    const below = innerHeight - r.bottom - gap - edge, above = r.top - gap - edge;
    const x = Math.max(edge, Math.min(r.left, innerWidth - card.offsetWidth - edge)), x2 = x + card.offsetWidth;
    const down = h <= below && h <= above
      ? covers(w, r.bottom + gap, r.bottom + gap + h, x, x2) <= covers(w, r.top - gap - h, r.top - gap, x, x2)
      : h <= below || (h > above && below >= above);
    if (h > (down ? below : above)) { card.style.maxHeight = Math.max(80, down ? below : above) + "px"; h = card.offsetHeight; }
    card.style.top = (down ? r.bottom + gap : r.top - gap - h) + "px";
    card.style.left = x + "px";
  }
  const inCard = el => !!(el && card && card.contains(el));
  function listen() {
    document.addEventListener("mouseover", e => {
      const w = e.target.closest && e.target.closest(".gl-w");
      if (w && w !== cardFor) { clearTimeout(showT); showT = setTimeout(() => showCard(w), 200); }
      else if (w || inCard(e.target)) clearTimeout(hideT);
    });
    document.addEventListener("mouseout", e => {
      if (!e.target.closest || !e.target.closest(".gl-w,.gl-card")) return;
      if (inCard(e.relatedTarget) || (cardFor && e.relatedTarget === cardFor)) return;
      clearTimeout(showT); if (cardFor) hideT = setTimeout(hideCard, 200);
    });
    document.addEventListener("focusin", e => { const w = e.target.closest && e.target.closest(".gl-w"); if (w) showCard(w); });
    document.addEventListener("focusout", e => {
      if (e.target === cardFor && !inCard(e.relatedTarget)) hideT = setTimeout(hideCard, 200);
    });
    document.addEventListener("click", e => {
      const o = inCard(e.target) && e.target.closest("[data-open]");
      if (o) { e.stopPropagation(); open(o.dataset.open); return; }
      const w = e.target.closest(".gl-w");
      if (w) {  // a tap opens the card, a second tap closes it; the tap's own mouseover and focus come first
        e.stopPropagation();
        if (w === cardFor && card && !card.hidden && Date.now() - shownAt > 400) hideCard(); else showCard(w);
        return;
      }
      if (!inCard(e.target)) hideCard();
    }, true);
    addEventListener("keydown", e => {
      if (e.key === "Escape" && card && !card.hidden) { e.stopPropagation(); hideCard(); return; }
      const w = e.key === "Enter" && e.target.closest && e.target.closest(".gl-w"); if (w) { e.preventDefault(); open(w.dataset.gl); }
    }, true);
    document.addEventListener("scroll", e => { if (!inCard(e.target)) hideCard(); }, true);
    addEventListener("resize", hideCard);
  }

  /* ---------- start ---------- */
  style(); watch(); listen();
  const view = document.getElementById("glossview");
  if (view) {
    view.addEventListener("click", onClick);
    view.addEventListener("input", e => { if (e.target.id === "gl-find") { find = e.target.value; sheet(); } });
  }
  // the template's first load ran before this: setView("gloss") rendered it then. Later loads (a file dropped on the
  // map) keep the view, so render it again; a live reload saves the view's state beside lvSave's own.
  document.addEventListener("DOMContentLoaded", () => {
    const load0 = window.load, save0 = window.lvSave;
    if (typeof load0 === "function") window.load = function () {
      const out = load0.apply(this, arguments); if (glMode && shownFor !== M) render(); return out; };
    if (typeof save0 === "function") window.lvSave = function () {
      save0.apply(this, arguments);
      try { lvSet(LV.ss, "gloss", {k: kind, f: find, more: [...opened]}); } catch (_) { /* no session storage */ }
    };
  });
  // the IDs underlined in a panel, by default the view on screen
  const underlined = id => {
    const root = id ? document.getElementById(id)
      : ROOTS.slice(1).map(r => document.getElementById(r)).find(p => p && !p.hidden);
    return root ? [...new Set([...root.querySelectorAll(".gl-w")].map(s => s.dataset.gl))] : [];
  };
  return {render, open, words: underlined};
})();
