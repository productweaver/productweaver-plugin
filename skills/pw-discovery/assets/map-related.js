/* Related jobs in the discovery map. discovery-map-template.html loads this file from beside itself, and `kb_tool map`
   puts it inside each map. A related job is a core job with `related_to`: the main job it is done alongside. It has
   its own steps and measures of success. This file keeps related jobs folded away until the reader opens them:
   - on the map, a "Related jobs" box hangs under the main goal; opened, it lists each related job, and a click on
     one shows that job's map. A related job's map shows the main goal above its own, as the way back.
   - in the bar of core jobs, a related job sits after its main job, behind the same switch.
   It wraps the map's render, renderJobs and renderHeader, uses M, flat, t, esc, wrap, doers, setJob and fit, and defines one global,
   pwRelated. Every word is a map.rel.* or a map.count.* label; the study's own text is always escaped. */
var pwRelated = (() => {
  let open = false;  // folded away by default
  const W = 260, GAP = 26;  // the root box is this wide; the gap leaves room for the line between two boxes
  const rawJob = id => ((M.raw && Array.isArray(M.raw.core_jobs) && M.raw.core_jobs) || []).find(j => j && String(j.id) === id);
  const parentOf = id => { const j = rawJob(id), p = j && j.related_to ? String(j.related_to) : "";
    return p && p !== id && M.jobById[p] ? p : ""; };
  const kidsOf = id => M.jobs.filter(j => parentOf(j.id) === id);
  const peopleOf = j => new Set([...j.main, ...j.also]).size;
  const metaOf = j => [t("map.count.people", {n: peopleOf(j)}), t("map.count.steps", {n: j.steps.length}),
    t("map.count.measures", {n: j.outs.length})].join(" · ");

  function style() {
    if (document.getElementById("rj-style")) return;
    const el = document.createElement("style"); el.id = "rj-style";
    el.textContent = `.node.rj rect.box{fill:var(--surface);stroke:var(--accent-ring);stroke-dasharray:4 3}
.node.rj.rj-head rect.box{fill:var(--accent-soft)}
.node.rj.rj-up rect.box{stroke:var(--accent);stroke-width:1.5;stroke-dasharray:none}
.node.rj.rj-up .t2{fill:var(--link);font-weight:600}
.node.rj .rj-k{font-size:11px;font-weight:600;fill:var(--muted)}
.edge.rj-e{stroke:var(--accent-ring);stroke-dasharray:4 3}
.jobbtn.rj-sub{background:transparent;box-shadow:inset 0 0 0 1px var(--line)}
.jobbtn.rj-sub .jl{background:var(--muted)}
.jobbtn.rj-more{padding:4px 12px;color:var(--link);font-weight:600}`;
    document.head.appendChild(el);
  }

  // one box in the root's column: a small kicker line, the wrapped text, a meta line
  function box(n) {
    const lines = n.lines, kick = n.kick ? 15 : 0;
    n.h = 14 + kick + lines.length * 17 + (n.meta ? 20 : 6); n.w = W; n.kids = []; n.type = "rj";
    let g = `<g class="node rj ${n.cls}" data-rj="${esc(n.act)}" transform="translate(${n.x},${n.y})" tabindex="0" role="button"`
      + ` aria-label="${esc(n.label)}"${n.cls === "rj-head" ? ` aria-expanded="${open}"` : ""}>`
      + `<rect class="ap-sh" y="1.5" width="${W}" height="${n.h}" rx="12"/><rect class="box" width="${W}" height="${n.h}" rx="12"/>`;
    if (n.kick) g += `<text class="rj-k" x="14" y="19">${esc(n.kick)}</text>`;
    lines.forEach((l, i) => { g += `<text class="t1" x="14" y="${22 + kick + i * 17}">${esc(l)}</text>`; });
    if (n.meta) g += `<text class="t2" x="14" y="${22 + kick + lines.length * 17 + 4}">${esc(n.meta)}</text>`;
    if (n.cls === "rj-head") g += `<g class="tog" transform="translate(${W},${n.h / 2})"><circle r="11"/><text text-anchor="middle" y="4">${open ? "−" : "+"}</text></g>`;
    return g + "</g>";
  }
  const line = (x, y1, y2) => `<path class="edge rj-e" d="M${x},${y1} L${x},${y2}"/>`;

  function draw() {
    const root = flat.find(n => n.type === "root"); if (!root || !M.job) return;
    const kids = kidsOf(M.job), up = parentOf(M.job), chars = Math.floor((W - 28) / 7.1), mid = root.x + W / 2;
    const nodes = [], edges = [];
    if (up) {  // the people of a related job are all "also" people, so the box counts them together
      const meta = document.querySelector('#nodes .node.root .t2');
      if (meta) meta.textContent = t("map.rel.job", {id: M.job}) + " · " + doers(peopleOf(M.jobById[M.job]));
    }
    if (up) {  // a related job's map: the main goal sits above, as the way back
      const p = M.jobById[up];
      const n = {id: "rj-up", cls: "rj-up", act: "job:" + up, x: root.x, kick: t("map.rel.of"), lines: wrap(p.statement, chars),
        meta: t("map.rel.back"), label: t("map.rel.back_to", {job: p.statement})};
      n.y = 0; box(n); n.y = root.y - GAP - n.h; nodes.push(n); edges.push(line(mid, n.y + n.h, root.y));
    }
    if (kids.length) {
      let y = root.y + root.h + GAP;
      const head = {id: "rj-head", cls: "rj-head", act: "toggle", x: root.x, y, lines: [t("map.rel.title", {n: kids.length})],
        meta: open ? "" : t("map.rel.closed"), label: t(open ? "map.rel.hide" : "map.rel.show", {n: kids.length})};
      nodes.push(head); edges.push(line(mid, root.y + root.h, y)); box(head); y += head.h;
      if (open) kids.forEach(j => {
        const n = {id: "rj-" + j.id, cls: "rj-job", act: "job:" + j.id, x: root.x, y: y + 10, lines: wrap(j.statement, chars),
          meta: metaOf(j), label: t("map.rel.open", {job: j.statement})};
        edges.push(line(mid, y, y + 10)); box(n); nodes.push(n); y = n.y + n.h;
      });
    }
    if (!nodes.length) return;
    document.getElementById("edges").insertAdjacentHTML("beforeend", edges.join(""));
    document.getElementById("nodes").insertAdjacentHTML("beforeend", nodes.map(box).join(""));
    nodes.forEach(n => flat.push(n));  // so that "fit" keeps them on screen
    document.querySelectorAll("#nodes [data-rj]").forEach(el => {
      const go = ev => { ev.stopPropagation(); act(el.dataset.rj); };
      el.addEventListener("click", go);
      el.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(ev); } });
    });
  }
  function act(what) {
    if (what === "toggle") { open = !open; render("root"); renderJobs(); return; }
    setJob(what.slice(4));
  }

  // the bar of core jobs: related jobs move behind their main job and stay hidden until opened or chosen
  function bar() {
    const el = document.getElementById("jobs"); if (!el || el.hidden) return;
    const btn = id => [...el.querySelectorAll("[data-job]")].find(b => b.dataset.job === id);
    M.jobs.filter(j => !parentOf(j.id)).forEach(main => {
      const kids = kidsOf(main.id); if (!kids.length) return;
      let after = btn(main.id); if (!after) return;
      const shown = open || kids.some(j => j.id === M.job);
      kids.forEach(j => { const b = btn(j.id); if (!b) return; b.classList.add("rj-sub"); b.hidden = !shown; after.after(b); after = b;
        const small = b.querySelector("small");
        if (small) small.textContent = [doers(peopleOf(j)), j.status === "proposed" ? t("map.jobs.proposed") : ""].filter(Boolean).join(" · "); });
      const more = document.createElement("button");
      more.type = "button"; more.className = "jobbtn rj-more"; more.setAttribute("aria-expanded", String(shown));
      more.textContent = t(shown ? "map.rel.hide" : "map.rel.show", {n: kids.length});
      more.addEventListener("click", () => { open = !shown; renderJobs(); render("root"); });
      after.after(more);
    });
  }

  // the line under the title counts main jobs and related jobs apart
  function header() {
    const el = document.getElementById("subtitle"), rel = M.jobs.filter(j => parentOf(j.id)).length;
    const node = el && el.firstChild; if (!rel || !node || node.nodeType !== 3) return;
    node.textContent = node.textContent.replace(t("map.header.jobs", {n: M.jobs.length}),
      t("map.rel.header", {main: t("map.rel.mains", {n: M.jobs.length - rel}), related: t("map.rel.title", {n: rel})}));
  }

  function start() {
    if (typeof render !== "function" || typeof renderJobs !== "function") return;
    const baseRender = render, baseJobs = renderJobs;
    render = function (keep) { baseRender(keep); try { draw(); } catch (_) { /* the map still shows without them */ } };
    renderJobs = function () { baseJobs(); try { bar(); } catch (_) { /* the plain bar stays */ } };
    if (typeof renderHeader === "function") { const baseHeader = renderHeader;
      renderHeader = function () { baseHeader(); try { header(); } catch (_) { /* the plain line stays */ } }; }
    style();
    try { header(); renderJobs(); render(); if (typeof fit === "function" && Date.now() > ((typeof LV === "object" && LV.keep) || 0)) fit(true); } catch (_) { /* as above */ }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else setTimeout(start, 0);
  return {parentOf, kidsOf, isOpen: () => open};
})();
