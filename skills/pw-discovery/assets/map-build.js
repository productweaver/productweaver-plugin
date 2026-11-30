/* The discovery map while the assistant builds a study. discovery-map-template.html loads this file from beside itself,
   and `kb_tool map` puts it inside each map. A batch of conversations comes in three updates (goals and steps, needs,
   solutions and the overview). kb_tool builds the map after the first, and puts what the batch still owes in the map's
   data, as generated.work. While the batch owes something:
   - the map opens on the Map view, not on an Overview with nothing written yet;
   - the Overview says that the written findings come when the assistant is done (ovAsk in the template asks busy()).
   The title bar's status text comes from lvDoing in the template, which builds the key from the phase in status.js:
   "map.live.reading", "map.live.needs", "map.live.solutions", and "map.live.writing" for the summary.
   It wraps the map's load, uses M, viewNow, setView, START_VIEW, LV, view, applyView and fit, and defines one global,
   pwBuild. A map of a study
   that is not in the middle of a batch has no generated.work, and this file changes nothing in it. */
var pwBuild = (() => {
  // the rule of lvWork in the template: a run past twice its estimate plus 5 minutes has stopped
  function busy() {
    try {
      const w = M && M.made && M.made.work;
      if (!w || typeof w !== "object" || !Array.isArray(w.owes) || !w.owes.some(o => typeof o === "string")) return false;
      const since = Date.parse(w.since), expect = (+w.expect_s || 0) * 1000;
      return !isNaN(since) && expect > 0 && Date.now() <= since + 2 * expect + 300000;
    } catch (_) { return false; }  // no map yet
  }

  // the Map view while the Overview has nothing written. The address keeps no "#map", so a reload after the
  // overview is written opens on the Overview again. At a live reload the template brings back the reader's place on
  // the map only when it opens on the Map view, and skips its own fit (LV.keep); so this brings the place back here
  function toMap(first) {
    if (!busy() || M.jobs.some(j => j.over) || viewNow() !== "over") return;
    setView("map", true);
    try { history.replaceState(null, "", location.pathname + location.search); } catch (_) { /* the view stays */ }
    const st = first && typeof LV === "object" && LV.st;
    if (st && +st.k > 0) { view.x = +st.x || 0; view.y = +st.y || 0; view.k = +st.k; applyView(); } else fit(true);
  }

  // load(SAMPLE) runs before this, in the template's own script; a KB dropped onto the map later runs the wrapper
  function start() {
    if (typeof load !== "function" || typeof setView !== "function" || typeof viewNow !== "function") return;
    const baseLoad = load;
    load = function (raw, own) { baseLoad(raw, own); try { toMap(); } catch (_) { /* the view load() chose stays */ } };
    try { if (!START_VIEW) toMap(true); } catch (_) { /* as above */ }  // a view in the address is the reader's own choice
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else setTimeout(start, 0);
  return {busy};
})();
