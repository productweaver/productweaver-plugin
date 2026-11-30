"""`kb_tool digest`: check a digest, the facts and quotes a helper wrote from one transcript, against that transcript.

It lives apart from kb_tool.py so the main script stays small. kb_tool loads it for `digest` and hands it the kb_tool
module (`kt`), whose helpers it uses. It reads and checks; it never writes the KB."""
from __future__ import annotations

import argparse
import json
import os
from dataclasses import dataclass
from typing import Any

Json = dict[str, Any]
kt: Any = None  # the kb_tool module, set by kb_tool's _sibling() when it loads this file

DIGESTS = "digests"  # a folder under .pw-kb/
KINDS = ("does", "judges", "uses", "stopped", "feels", "seen_as", "other_work")
THIN = 0.05  # the quotes cover less of the transcript than this: a warning


@dataclass
class Tally:
    """What one check holds: the transcript's normalized text (None when it was not found), the report, and the
    quotes seen so far with their length."""

    text: str | None
    report: Any
    quotes: int = 0
    length: int = 0


def _quote(quote: Any, label: str, tally: Tally) -> None:
    report, text = tally.report, tally.text
    if not isinstance(quote, dict) or not isinstance(quote.get("quote"), str):
        report.error(f"{label}: each quote must be an object with source and quote", code="digest_shape")
        return
    tally.quotes += 1
    if quote.get("source") not in kt.SOURCES:
        report.error(f"{label}: source must be one of {list(kt.SOURCES)}", code="source_invalid")
    wanted = kt.norm(quote["quote"])
    if not wanted:
        report.error(f"{label}: empty quote", code="quote_empty")
    elif text is None:
        return
    elif wanted not in text:
        hint = kt.closest_span(text, wanted)
        report.error(f'{label}: quote not found word for word in the transcript: "{kt.short(quote["quote"])}"'
                     + (f'; closest span in the transcript: "{hint}"' if hint else ""), code="quote_not_found")
    else:
        tally.length += len(wanted)


def _quotes(item: Json, label: str, limits: tuple[int, int | None], tally: Tally) -> None:
    """Check the quotes of one moment or one `trying_to` item: at least limits[0], at most limits[1] (if not None)."""
    quotes = item.get("quotes")
    low, high = limits
    if not isinstance(quotes, list) or len(quotes) < low or (high is not None and len(quotes) > high):
        wanted = f"{low} or {high}" if high is not None else f"{low} or more"
        tally.report.error(f"{label}: needs {wanted} quote(s)", code="digest_shape")
        return
    for quote in quotes:
        _quote(quote, label, tally)


def _filled(value: Any) -> bool:
    return isinstance(value, str) and bool(value.strip())


def _header(data: Json, tally: Tally) -> list[Any]:
    """Check `file`, `person` and the `trying_to` items. Returns the `trying_to` list."""
    report = tally.report
    if not _filled(data.get("file")):
        report.error("digest: `file` must name the transcript", code="digest_shape")
    person = data.get("person")
    if not isinstance(person, dict) or not _filled(person.get("role")):
        report.error("digest: `person` must be an object with a `role`", code="digest_shape")
    trying = data.get("trying_to")
    if not isinstance(trying, list) or not trying:
        report.error("digest: `trying_to` must be a list with at least one item", code="digest_shape")
        return []
    for i, item in enumerate(trying, 1):
        if not isinstance(item, dict) or not _filled(item.get("text")):
            report.error(f"trying_to {i}: needs a `text`", code="digest_shape")
        if isinstance(item, dict):
            _quotes(item, f"trying_to {i}", (1, None), tally)
    return trying


def _moments(data: Json, tally: Tally) -> int:
    """Check the moments. Returns how many are objects."""
    report = tally.report
    listed = data.get("moments")
    if not isinstance(listed, list) or not listed:
        report.error("digest: `moments` must be a list with at least one item", code="digest_shape")
        return 0
    count = 0
    for i, item in enumerate(listed, 1):
        label = f"moment {item.get('n', i) if isinstance(item, dict) else i}"
        if not isinstance(item, dict):
            report.error(f"{label}: must be an object", code="digest_shape")
            continue
        count += 1
        if item.get("kind") not in KINDS:
            report.error(f"{label}: kind must be one of {list(KINDS)}", code="moment_kind")
        if not _filled(item.get("what")):
            report.error(f"{label}: needs a `what`", code="digest_shape")
        _quotes(item, label, (1, 2), tally)
    return count


def check_digest(data: Any, text: str | None, report: Any) -> Json:
    """Check one digest against its transcript's normalized text (None when the transcript was not found, so only
    the shape is checked). Returns what it holds: moments, quotes, and the share of the transcript the quotes cover."""
    if not isinstance(data, dict):
        report.error("the digest must be a JSON object", code="digest_shape")
        return {"moments": 0, "quotes": 0, "coverage": 0.0}
    tally = Tally(text, report)
    _header(data, tally)
    moments = _moments(data, tally)
    coverage = tally.length / len(text) if text else 0.0
    if text and tally.quotes and coverage < THIN:
        report.warn(f"the quotes cover {coverage:.1%} of the transcript, under {THIN:.0%}: the digest may be thin",
                    code="digest_thin")
    return {"moments": moments, "quotes": tally.quotes, "coverage": round(coverage, 4)}


def _line(text: Any) -> str:
    return " ".join(str(text).split())


def _quoted(quotes: Any) -> str:
    """` | "<quote>"` for each quote; a source other than `transcript` follows in square brackets."""
    out = ""
    for quote in quotes or []:
        source = quote.get("source")
        out += f' | "{_line(quote.get("quote"))}"' + (f" [{source}]" if source != "transcript" else "")
    return out


def as_text(data: Json) -> str:
    """The compact text copy of a digest that passed the check: what the main chat reads instead of the JSON."""
    person = data.get("person") or {}
    lines = [_line(data.get("file")), f"role: {_line(person.get('role'))}"]
    facts = [_line(fact) for fact in person.get("facts") or []]
    if facts:
        lines.append("facts: " + "; ".join(facts))
    for item in data.get("trying_to") or []:
        lines.append(f"trying to: {_line(item.get('text'))}{_quoted(item.get('quotes'))}")
    for moment in sorted(data.get("moments") or [], key=lambda m: m.get("n") if isinstance(m.get("n"), int) else 0):
        head = f"{moment.get('n')} {moment.get('kind')}: {_line(moment.get('what'))}"
        lines.append(head + _quoted(moment.get("quotes")))
    return "\n".join(lines) + "\n"


def _text_copy(path: str, data: Any, ok: bool, args: argparse.Namespace) -> str | None:
    """Write the text copy beside a passing digest, or remove a stale one beside a refused digest."""
    target = (path[:-5] if path.endswith(".json") else path) + ".txt"
    if not ok:
        if os.path.isfile(target):
            os.remove(target)
        return None
    kt._sibling("pw_base").write_atomic(target, as_text(data))
    root = os.path.dirname(os.path.dirname(os.path.abspath(args.kb)))
    return os.path.relpath(os.path.abspath(target), root)


def _one(path: str, transcripts: Any, args: argparse.Namespace) -> Json:
    """Check one digest file. Returns its line of the result."""
    report = kt.Report()
    result: Json = {"file": os.path.basename(path), "moments": 0, "quotes": 0, "coverage": 0.0}
    try:
        with open(path, encoding="utf-8-sig") as handle:
            data = json.load(handle)
    except (OSError, ValueError) as exc:
        report.error(f"cannot read the digest as JSON: {exc}", code="digest_shape")
        data = None
    text = None
    if isinstance(data, dict) and isinstance(data.get("file"), str) and data["file"].strip():
        result["file"] = data["file"]
        try:
            found = transcripts.get(data["file"])
        except kt.KbError as exc:
            report.error(str(exc), code=exc.code)
            found = None
        else:
            if found is None:
                report.error(f"transcript '{data['file']}' not found in {kt.KB_FOLDER}/{kt.COPIES}/ or --transcripts",
                             code="interview_unresolved")
        text = found.text if found else None
    result.update(check_digest(data, text, report))
    args.run.add_report(report)
    result.update(ok=not report.errors, errors=report.errors, warnings=report.warnings)
    text_path = _text_copy(path, data, result["ok"], args)
    if text_path:
        result["text"] = text_path
    return result


def cmd_digest(args: argparse.Namespace) -> int:
    report = kt.Report()
    transcripts = kt.transcripts_for(args.transcripts or [], report, kt.copies_folder(args.kb))
    results = [_one(path, transcripts, args) for path in args.digests]
    ok = all(r["ok"] for r in results)
    if args.json:
        print(json.dumps({"ok": ok, "digests": results}, ensure_ascii=False, indent=2))
        return 0 if ok else 1
    for warning in report.warnings:
        print(f"WARN {warning}")
    for r in results:
        print(f"digest: {r['file']} ok, {r['moments']} moments, {r['quotes']} quotes" if r["ok"]
              else f"digest: {r['file']} refused")
        for problem in r["errors"]:
            print(f"  ERROR {problem}")
        for warning in r["warnings"]:
            print(f"  WARN {warning}")
    return 0 if ok else 1


MAX_AROUND = 20
LINE_MAX = 600  # no printed line is longer than this, so a file with few line breaks is never printed whole
CUT = "\u2026"


def _best_line(lines: list[str], wanted: set[str]) -> int:
    best, best_score = 0, -1
    for i, line in enumerate(lines):
        score = len(wanted & set(kt.norm(line).split()))
        if score > best_score:
            best, best_score = i, score
    return best


def find_passage(lines: list[str], near: str, around: int) -> tuple[int, int]:
    """First and last line index (inclusive) of the passage: `around` lines either side of the line that shares the
    most words with `near`; on a tie, the first. With no shared word, the passage starts at the top."""
    best = _best_line(lines, set(kt.norm(near).split()))
    return max(0, best - around), min(len(lines) - 1, best + around)


def _clip(line: str) -> str:
    return line if len(line) <= LINE_MAX else line[:LINE_MAX] + CUT


def _window(line: str, near: str) -> str:
    """The best line, cut to LINE_MAX characters around the first place where a word of `near` occurs."""
    if len(line) <= LINE_MAX:
        return line
    lower = line.lower()
    spots = [at for at in (lower.find(word) for word in kt.norm(near).split()) if at >= 0]
    if not spots:
        return _clip(line)
    start = max(0, min(min(spots) - LINE_MAX // 2, len(line) - LINE_MAX))
    end = start + LINE_MAX
    return (CUT if start else "") + line[start:end] + (CUT if end < len(line) else "")


def cmd_passage(args: argparse.Namespace) -> int:
    if not 0 <= args.lines <= MAX_AROUND:
        raise kt.KbError(f"--lines is at most {MAX_AROUND}: a passage must stay short", code="passage_too_long")
    report = kt.Report()
    transcripts = kt.transcripts_for(args.transcripts or [], report, kt.copies_folder(args.kb))
    found = transcripts.get(args.transcript)
    if found is None:
        raise kt.KbError(f"transcript '{args.transcript}' not found in {kt.KB_FOLDER}/{kt.COPIES}/ or --transcripts",
                         code="interview_unresolved")
    lines = kt.read_text(found.path).splitlines()
    if not lines:
        print(f"passage: {args.transcript}, no lines")
        return 0
    first, last = find_passage(lines, args.near, args.lines)
    best = _best_line(lines, set(kt.norm(args.near).split()))
    print(f"passage: {args.transcript}, lines {first + 1} to {last + 1} of {len(lines)}")
    for i in range(first, last + 1):
        print(_window(lines[i], args.near) if i == best else _clip(lines[i]))
    return 0
