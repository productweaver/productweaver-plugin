"""`kb_tool glossary`: add, update and remove the words of the customers' field, with quotes checked word for word.

The glossary is one list for the study: a word, its kind, what it means, and the quotes that show who said it. A word
written from general knowledge has no quote and is not heard yet. An ID (W1, W2...) is never given out twice.

It lives apart from kb_tool.py so the main script stays under the directory's 256 KiB file limit. kb_tool loads it
only for `glossary` and hands it the kb_tool module (`kt`). What every command reads of the layer (`glossary_of`, the
recount, the structure check) stays in kb_tool.py. A batch patch reuses `check_ops` and `apply_ops`."""
from __future__ import annotations

import argparse
import copy
import dataclasses
import re
from collections.abc import Callable
from typing import Any

Json = dict[str, Any]
kt: Any = None  # the kb_tool module, set by kb_tool's _sibling() when it loads this file

PARTS = ("add", "update", "remove")
FIELDS = ("term", "kind", "meaning", "aka", "differs", "see_also", "solution", "evidence")
NEW_WORD = ("term", "kind", "meaning")


def _shape(data: Any, where: str, parts: str) -> str | None:
    """What is wrong with the shape of a glossary file or a batch's glossary part, if anything. `parts` names the
    lists it may hold, for the message."""
    if not isinstance(data, dict):
        return f"{where} must be an object with {parts}, each a list"
    unknown = sorted(str(key) for key in set(data) - set(PARTS))
    if unknown:
        return f"{where}: unknown key {', '.join(unknown)}; it holds {parts} only"
    return next((f"{where}: `{part}` must be a list" for part in PARTS
                 if part in data and not isinstance(data[part], list)), None)


def read_glossary_file(path: str) -> Json:
    data = kt.load_json(path)
    problem = _shape(data, path, "`add`, `update` and `remove`")
    if problem:
        raise kt.KbError(problem, code="glossary_file")
    return data


def _plain(text: str, kind: str, label: str, style: Any, report: Any) -> None:
    """The word limits and clarity checks of a word. A word may be an acronym: that is what it names."""
    shouted = re.findall(r"\b[A-Z]{2,}\b", text)
    kt.clarity(text, kind, label, dataclasses.replace(style, acronyms=[*style.acronyms, *shouted]), report)


def _text(item: Json, key: str, label: str, report: Any) -> str:
    value = item.get(key)
    if value is not None and not isinstance(value, str):
        report.error(f"{label}: {key} must be text", code="glossary_file")
        return ""
    return (value or "").strip()


def _names(entry: Json) -> list[str]:
    return [str(entry.get("term") or ""), *[str(a) for a in entry.get("aka") or []]]


class _Names:
    """Which word names which entry, case-insensitively: a word names only one."""

    def __init__(self, terms: list[Json], leaving: set[str]) -> None:
        self.owner: dict[str, str] = {}
        for entry in terms:
            if str(entry.get("id")) not in leaving:
                for name in _names(entry):
                    self.owner.setdefault(name.casefold(), str(entry.get("id")))

    def take(self, names: list[str], who: str, label: str, report: Any) -> None:
        for name in names:
            key = name.casefold()
            owner = self.owner.get(key)
            if owner and owner != who:
                report.error(f"{label}: '{name}' is already a word of the glossary ({owner}); send an `update` with "
                             f"the ID {owner} to change it, not an `add`", code="term_duplicate")
            elif key:
                self.owner[key] = who


def _check_links(kb: Json, item: Json, label: str, live: set[str], report: Any) -> None:
    """`live` holds the IDs a link may name; for an `add`, also the exact terms of the other words added with it."""
    for ref in item.get("see_also") if isinstance(item.get("see_also"), list) else []:
        if str(ref) not in live:
            report.error(f"{label}: see_also {ref} is not a word of the glossary; link to the ID of a word that is "
                         "there already, or in an add to the exact term of a word added in the same file",
                         code="see_also_unknown")
    ref = item.get("solution")
    if ref:
        found = kt.solutions_by_id(kb).get(str(ref))
        if not found or found.get("merged_into"):
            report.error(f"{label}: solution {ref} is not a live solution of the study", code="solution_missing")
    if "evidence" in item and not isinstance(item["evidence"], list):
        report.error(f"{label}: evidence must be a list of quotes", code="glossary_file")


def _check_fields(item: Json, label: str, style: Any, report: Any) -> None:
    """The checks an `add` and an `update` share, for the fields that are there."""
    unknown = sorted(str(k) for k in set(item) - set(FIELDS) - {"id"})
    if unknown:
        report.error(f"{label}: unknown key {', '.join(unknown)}; a word holds {', '.join(FIELDS)}",
                     code="glossary_file")
    if "kind" in item and item["kind"] not in kt.GLOSSARY_KINDS:
        report.error(f"{label}: kind '{item['kind']}' is not one of {', '.join(kt.GLOSSARY_KINDS)}", code="term_kind")
    for key, kind in (("term", "term"), ("meaning", "term_meaning"), ("differs", "rationale")):
        text = _text(item, key, label, report)
        if key in ("term", "meaning") and key in item and not text and isinstance(item[key], str):
            report.error(f"{label}: {key} must not be empty", code="glossary_file")
        if text:
            (_plain if key == "term" else kt.clarity)(text, kind, f"{label} {key}", style, report)
    for key in ("aka", "see_also"):
        value = item.get(key)
        if value is not None and not (isinstance(value, list) and all(isinstance(v, str) for v in value)):
            report.error(f"{label}: {key} must be a list of text", code="glossary_file")
    for name in item.get("aka") if isinstance(item.get("aka"), list) else []:
        if isinstance(name, str) and name.strip():
            _plain(name, "term", f"{label} aka", style, report)


def _heard(item: Json) -> bool:
    return isinstance(item.get("evidence"), list) and bool(item["evidence"])


def _check_differs(item: Json, label: str, quoted: bool, report: Any) -> None:
    """"How they use it" comes only from what people said: a word with no quote has none."""
    if isinstance(item.get("differs"), str) and item["differs"].strip() and not quoted and not _heard(item):
        report.error(f"{label}: differs (\"How they use it\") needs a quote of the word; leave it out until people "
                     "say the word, or send their quotes in the same change", code="differs_unheard")


def _twice(ids: list[str], what: str, report: Any) -> None:
    for wid in sorted({i for i in ids if ids.count(i) > 1}):
        report.error(f"glossary {what}: {wid} is named twice; name each word once", code="glossary_file")


def check_ops(kb: Json, ops: Json, quotes: Any, report: Any, *, may_remove: bool) -> None:
    """Every check of one set of changes to the glossary, against the KB as it is now. Errors go to the report."""
    style = kt.style_of(kb)
    terms = {str(t.get("id")): t for t in kt.glossary_of(kb)}
    gone = [str(i) for i in ops.get("remove") or []]
    _twice(gone, "remove", report)
    _twice([str(u.get("id")) for u in ops.get("update") or [] if isinstance(u, dict)], "update", report)
    if gone and not may_remove:
        report.error("glossary: a remove is not allowed here; use `glossary` to remove a word", code="glossary_remove")
    for wid in gone:
        if wid not in terms:
            report.error(f"glossary remove: {wid} is not a live word of the glossary", code="term_unknown")
    leaving = {wid for wid in gone if wid in terms}
    live = set(terms) - leaving
    names = _Names(list(terms.values()), leaving | {str(u.get("id")) for u in ops.get("update") or []
                                                    if isinstance(u, dict)})
    for index, item in enumerate(ops.get("update") or []):
        wid = str(item.get("id")) if isinstance(item, dict) else ""
        label = f"glossary update {wid or index}"
        if not isinstance(item, dict) or wid not in live:
            report.error(f"{label}: needs the `id` of a live word of the glossary", code="term_unknown")
            continue
        _check_fields(item, label, style, report)
        _check_differs(item, label, bool(terms[wid].get("evidence")), report)
        _check_links(kb, item, label, live, report)
        if isinstance(item.get("evidence"), list) and item["evidence"]:
            quotes.check(item["evidence"], label, report)
            if not terms[wid].get("evidence") and "meaning" not in item:
                report.warn(f"{label}: {wid} '{terms[wid].get('term', '')}' gets its first quote: send its meaning "
                            "again, cut to what people said", code="term_meaning_unread")
        entry = {**terms[wid], **{k: v for k, v in item.items() if k in ("term", "aka") and v}}
        names.take(_names(entry), wid, label, report)
    adds = [item for item in ops.get("add") or [] if isinstance(item, dict)]
    for index, item in enumerate(ops.get("add") or []):
        label = f"glossary add {item.get('term') if isinstance(item, dict) and item.get('term') else index + 1}"
        if not isinstance(item, dict):
            report.error(f"{label}: must be an object with term, kind and meaning", code="glossary_file")
            continue
        missing = [key for key in NEW_WORD if not str(item.get(key) or "").strip()]
        if missing:
            report.error(f"{label}: {', '.join(missing)} is missing", code="glossary_file")
        _check_fields(item, label, style, report)
        _check_differs(item, label, False, report)
        others = {str(a.get("term")) for a in adds if a is not item and isinstance(a.get("term"), str)}
        _check_links(kb, item, label, live | others, report)
        if isinstance(item.get("evidence"), list) and item["evidence"]:
            quotes.check(item["evidence"], label, report)
        names.take(_names(item), f"new:{index}", label, report)


def check_patch_part(patch: Json, ctx: Any) -> None:
    """The `glossary` part of a batch patch: add and update only, quotes from the study's interviews or from the
    new ones of the same patch (cited by their key)."""
    part = patch["glossary"]
    if not kt.has_glossary(ctx.kb):
        ctx.report.error("glossary: this study has no glossary yet; ask the user before starting one, then use the "
                         "glossary command", code="glossary_missing")
    elif problem := _shape(part, "glossary", "`add` and `update`"):
        ctx.report.error(problem, code="glossary_file")
    else:
        check_ops(ctx.kb, part, ctx.checker, ctx.report, may_remove=False)


def has_changes(part: Any) -> bool:
    """A batch's glossary part counts as something to merge only when it adds or updates a word."""
    return isinstance(part, dict) and any(isinstance(part.get(key), list) and part[key] for key in ("add", "update"))


def drop_skipped(part: Any, skipped: dict[str, str]) -> int:
    """A batch run again: cut the quotes of skipped interviews. An `add` whose quotes all came from them, and an
    `update` left with nothing but its ID, go. Returns how many went."""
    dropped = 0
    for key in ("add", "update") if isinstance(part, dict) else ():
        if not isinstance(part.get(key), list):
            continue
        kept = []
        for item in part[key]:
            if isinstance(item, dict) and _heard(item):
                live = kt._live(item["evidence"], skipped)
                if len(live) < len(item["evidence"]):
                    item["evidence"] = live
                    if not live and (key == "add" or not set(item) - {"id", "evidence"}):
                        dropped += 1
                        continue
            kept.append(item)
        part[key] = kept
    return dropped


def _same(entry: Json, item: Json, keymap: dict[str, str], ids: dict[str, str]) -> bool:
    """True when `item` would change nothing of the stored word: every field it gives is already the stored one, and
    every quote is already there. `ids`: the live words' IDs by term, for an add's see_also that names a term."""
    for key, given in item.items():
        if key in ("id", "evidence"):
            continue
        stored = entry.get(key)
        value = [ids.get(str(ref), ref) for ref in given] if key == "see_also" and isinstance(given, list) else given
        if isinstance(value, str) and (value.strip() != str(stored or "").strip()):
            return False
        if not isinstance(value, str) and value != (stored or [] if isinstance(value, list) else stored):
            return False
    evidence = item.get("evidence") or []
    if not isinstance(evidence, list) or not all(isinstance(e, dict) and "interview" in e for e in evidence):
        return False
    have = {kt.evidence_key(e) for e in entry.get("evidence") or []}
    return all(kt.evidence_key(e) in have for e in kt.remap(evidence, keymap))


def drop_repeats(kb: Json, part: Any, keymap: dict[str, str], report: Any) -> int:
    """A batch run again: an `add` the glossary already holds as it is (the earlier run added it), and an `update`
    that changes nothing, go with a warning. Returns how many went."""
    words = kt.glossary_of(kb)
    by_id, by_term = {str(t.get("id")): t for t in words}, {str(t.get("term")): t for t in words}
    ids = {term: str(t.get("id")) for term, t in by_term.items()}
    dropped = 0
    for key in ("add", "update") if isinstance(part, dict) else ():
        if not isinstance(part.get(key), list):
            continue
        kept = []
        for item in part[key]:
            entry = isinstance(item, dict) and (by_id.get(str(item.get("id"))) if key == "update"
                                                else by_term.get(str(item.get("term") or "").strip()))
            if entry and _same(entry, item, keymap, ids):
                report.warn(f"glossary {key} {entry.get('id')} '{entry.get('term')}': the glossary already holds it as "
                            "it is here; ignored", code="term_repeated")
                dropped += 1
            else:
                kept.append(item)
        part[key] = kept
    return dropped


def _next_id(kb: Json) -> str:
    numbers = [int(i[1:]) for i in kt.glossary_ids(kb) if re.fullmatch(r"W\d+", i)]
    return f"W{max(numbers, default=0) + 1}"


def _remove_word(layer: Json, wid: str) -> None:
    entry = next(t for t in layer["terms"] if str(t.get("id")) == wid)
    layer["terms"].remove(entry)
    layer["removed"].append({"id": wid, "term": entry.get("term", ""), "date": kt.today()})
    for other in layer["terms"]:
        if wid in (other.get("see_also") or []):
            other["see_also"] = [r for r in other["see_also"] if r != wid]


def _update_word(entry: Json, item: Json, remap: Callable[[list[Json]], list[Json]]) -> int:
    """Given fields replace the stored ones. Returns how many quotes the word gained."""
    for key in FIELDS:
        if key not in item or key == "evidence":
            continue
        if key == "differs" and not item[key]:
            entry.pop("differs", None)
        elif key == "term" and item[key] != entry.get("term"):
            entry.setdefault("history", []).append({"date": kt.today(), "was": entry.get("term", "")})
            entry["term"] = item[key]
        else:
            entry[key] = copy.deepcopy(item[key])
    return kt.add_evidence(entry, remap(copy.deepcopy(item["evidence"]))) if item.get("evidence") else 0


def _new_word(wid: str, item: Json, remap: Callable[[list[Json]], list[Json]]) -> tuple[Json, int]:
    entry = {"id": wid, **{key: copy.deepcopy(item[key]) for key in NEW_WORD},
             "aka": copy.deepcopy(item.get("aka") or [])}
    entry.update({key: copy.deepcopy(item[key]) for key in ("differs", "see_also", "solution") if item.get(key)})
    entry["evidence"] = []
    entry["added"] = kt.today()
    quotes = kt.add_evidence(entry, remap(copy.deepcopy(item["evidence"]))) if item.get("evidence") else 0
    return entry, quotes


def apply_ops(kb: Json, ops: Json, remap: Callable[[list[Json]], list[Json]]) -> Json:
    """Make the changes the checks passed: remove, then update, then add. `remap` turns the evidence of a file into
    evidence of the KB (a batch patch names its interviews by key). Returns what changed."""
    if not isinstance(kb.get("glossary"), dict):
        kb["glossary"] = {"started": kt.today(), "terms": [], "removed": []}
    layer = kb["glossary"]
    layer.setdefault("started", kt.today())
    layer.setdefault("terms", [])
    layer.setdefault("removed", [])
    result: Json = {"new_terms": [], "updated_terms": [], "removed_terms": [], "term_quotes": 0}
    for wid in (str(i) for i in ops.get("remove") or []):
        _remove_word(layer, wid)
        result["removed_terms"].append(wid)
    for item in ops.get("update") or []:
        entry = next(t for t in layer["terms"] if str(t.get("id")) == str(item["id"]))
        result["term_quotes"] += _update_word(entry, item, remap)
        result["updated_terms"].append(str(item["id"]))
    added: dict[str, str] = {}
    for item in ops.get("add") or []:
        entry, quotes = _new_word(_next_id(kb), item, remap)
        layer["terms"].append(entry)
        added[str(entry["term"])] = entry["id"]
        result["term_quotes"] += quotes
        result["new_terms"].append(entry["id"])
    for entry in layer["terms"]:  # a link to a word added in the same file names its term: it now has an ID
        if entry["id"] in result["new_terms"] and entry.get("see_also"):
            entry["see_also"] = [added.get(str(ref), ref) for ref in entry["see_also"]]
    return result


def _lookup(kb: Json, args: argparse.Namespace, report: Any) -> Callable[[str], tuple[str | None, str | None]]:
    """The text of each interview a quote may come from, read the first time one is asked for."""
    cache: dict[str, str | None] = {}

    def lookup(reference: str) -> tuple[str | None, str | None]:
        if not cache:
            transcripts = kt.transcripts_for([], report, kt.copies_folder(args.kb))
            cache.update(kt._transcript_texts(kb, transcripts, kt.Report())[0])
        if reference not in cache:
            return None, f"unknown interview '{reference}'"
        if cache[reference] is None:
            return None, f"transcript for interview {reference} not found"
        return cache[reference], None

    return lookup


def _people(count: int) -> str:
    return "not heard yet" if not count else f"heard from {count} {'person' if count == 1 else 'people'}"


def _text_lines(kb: Json, result: Json) -> list[str]:
    words = {str(t["id"]): t for t in kt.glossary_of(kb)}
    lines = [f"GLOSSARY: {kt.plural(len(words), 'word')}"]
    for key, what in (("new_terms", "added"), ("updated_terms", "updated")):
        lines += [f"  {what} {wid} {words[wid]['term']} ({words[wid]['kind']}), "
                  f"{_people(words[wid].get('people', 0))}" for wid in result[key] if wid in words]
    lines += [f"  removed {wid}" for wid in result["removed_terms"]]
    return lines


def cmd_glossary(args: argparse.Namespace) -> int:
    """Check the changes to the glossary and write them. The dry run and the real run share every step up to the
    write."""
    kb = kt.load_kb(args.kb)
    report = kt.Report()
    ops = read_glossary_file(args.glossary)
    args.run.note(dry_run=bool(args.dry_run))
    kt._PatchReader(kt.id_width(kb)).walk(ops)  # a bare interview number becomes "07"
    check_ops(kb, ops, kt.QuoteChecker(_lookup(kb, args, report)), report, may_remove=True)
    result: Json = {"ok": False, "dry_run": bool(args.dry_run), "written": False, "run_id": args.run.id}
    if report.errors:
        return kt.finish_write(args, report, result, [])
    candidate = copy.deepcopy(kb)
    changes = apply_ops(candidate, ops, lambda items: items)
    kt.recount(candidate)
    result.update({"ok": True, **changes})
    summary = "glossary: " + "; ".join(f"{what} {', '.join(changes[key])}" for key, what in (
        ("new_terms", "added"), ("updated_terms", "updated"), ("removed_terms", "removed")) if changes[key])
    return kt.write_layer(args, report, result, _text_lines(candidate, changes), candidate, layer="glossary",
                          summary=summary or "glossary: no change", what="this glossary",
                          checked="every quote is word for word in its transcript", **changes)
