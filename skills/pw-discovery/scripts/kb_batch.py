"""The batch record, .pw-kb/batch.json: what a batch of new transcripts still owes.

A batch may be sent as three updates: the goals and steps, then the needs, then the solutions; the overview ends it.
A run that stops after the first update would leave people in the study without their needs, and a later run would skip
their transcripts as already in. So `context --batch N` starts a record, each merge that wrote moves it on, the overview
removes it, and `context` says first what it still owes. kb_tool loads this file and hands it the kb_tool module
(`kt`). The record never fails a command: one that cannot be read counts as none. The KB is written first and the
record moves after, so a process that dies in between leaves the record one update behind: `context` then names a
step that is already in, and sending it again merges nothing new."""
from __future__ import annotations

import contextlib
import json
import os
from typing import Any

Json = dict[str, Any]
kt: Any = None  # the kb_tool module, set by kb_tool's _sibling() when it loads this file

FILE = "batch.json"
OWES = {"goals": ["needs", "solutions", "overview"], "needs": ["solutions", "overview"], "solutions": ["overview"],
        None: ["overview"]}
ORDER = ("needs", "solutions", "overview")  # an update never drops an owed step that comes before its own
STEP = {"goals": 0, "needs": 0, "solutions": 1, None: 2}  # where each update sits in ORDER
PHASES = {"needs": "needs", "solutions": "solutions", "overview": "summary"}
WORDS = {"overview": "the overview"}
DONE = {"goals": "the goals and steps", "needs": "the needs", "solutions": "the solutions"}
VERDICTS = {"goals": "batch: the goals and steps are in. Send the needs next.",
            "needs": "batch: the needs are in. Send the solutions next.",
            "solutions": "batch: the solutions are in. Write the overview next."}


def path(kb_path: str) -> str:
    return os.path.join(os.path.dirname(os.path.abspath(kb_path)), FILE)


def read(kb_path: str) -> Json:
    """The record, or {} when there is none or it cannot be read."""
    try:
        with open(path(kb_path), encoding="utf-8") as handle:
            data = json.load(handle)
    except (OSError, ValueError):
        return {}
    return data if isinstance(data, dict) else {}


def _owes(record: Json) -> list[str]:
    """What the record owes, in order; a record edited by hand holds only what is known."""
    owes = record.get("owes") if isinstance(record.get("owes"), list) else []
    return [o for o in ORDER if o in owes]


def _people(record: Json) -> list[str]:
    people = record.get("people") if isinstance(record.get("people"), list) else []
    return [str(p) for p in people]


def _write(kb_path: str, data: Json) -> Json:
    kt._sibling("pw_base").write_atomic(path(kb_path), json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    return data


def start(kb_path: str, n: int, since: str, expect_s: int) -> Json:
    """`context --batch N`: a record that still owes needs or solutions is kept as it is; otherwise a new batch
    starts, and one that owed only the overview still owes it."""
    old = read(kb_path)
    owes = _owes(old)
    if owes and owes != ["overview"]:
        return old
    new = {"v": 1, "n": n, "since": since, "expect_s": expect_s, "part": 0, "owes": owes, "people": []}
    with contextlib.suppress(OSError):  # a record that cannot be written never stops the batch
        _write(kb_path, new)
    return new


def advance(kb_path: str, update: str | None, people: list[str]) -> Json:
    """After a merge that wrote: what the batch owes now. `people` are the IDs of the interviews and later
    conversations the merge added. With no record, only an update starts one; a plain merge that added nobody leaves
    the record as it is. A step still owed that comes before this update's own stays owed: solutions sent before the
    needs leave the needs owed."""
    old = read(kb_path)
    if not old:
        if update is None:
            return {}
        n, live = len(people), kt._sibling("kb_map")
        old = {"v": 1, "n": n, "since": live.now_iso(), "expect_s": live.minutes(n) * 60, "part": 0, "owes": [],
               "people": []}
    elif update is None and not people:
        return old
    had = _people(old)
    added = [] if update == "solutions" else [p for p in people if p not in had]
    part = old.get("part") if isinstance(old.get("part"), int) else 0
    kept = [o for o in _owes(old) if ORDER.index(o) < STEP[update]]
    owes = kept + [o for o in OWES[update] if o not in kept]
    return _write(kb_path, {**old, "part": part + 1, "owes": owes, "people": sorted(had + added)})


def merged(args: Any, people: list[str]) -> str:
    """After a merge that wrote: move the record on, log its part when it moved, and return the verdict's batch line;
    "" without --update, where the merge says what it said before."""
    before = read(args.kb).get("part")
    record = advance(args.kb, args.update, people)
    if isinstance(record.get("part"), int) and record["part"] != before:
        args.run.note(batch_part=record["part"])
    if not args.update:
        return ""
    owes, expected = _owes(record), OWES[args.update][0]
    said = VERDICTS[args.update]
    if owes and owes[0] != expected:  # an update came out of order: name what is still to come
        said = f"batch: {DONE[args.update]} are in. The {owes[0]} are still to come: send them next."
    return said + " Until the overview is written, an open map says the study is being updated."


def finish(kb_path: str) -> None:
    """After the overview was written: the batch is done."""
    with contextlib.suppress(FileNotFoundError):
        os.remove(path(kb_path))


def phase(record: Json) -> str:
    owes = _owes(record)
    return PHASES[owes[0]] if owes else "reading"


def _and(items: list[str]) -> str:
    return items[0] if len(items) == 1 else ", ".join(items[:-1]) + " and " + items[-1]


def owes_line(record: Json) -> str:
    """The line `context` prints first while a batch is not finished; "" when nothing is owed."""
    owes, people = _owes(record), _people(record)
    if not owes:
        return ""
    if owes == ["overview"]:
        return "BATCH TO FINISH: the overview is still to come."
    what = f"BATCH TO FINISH: {_and([WORDS.get(o, o) for o in owes])} are still to come"
    if not people:
        return f"{what}. Finish this batch before you start another."
    return (f"{what} for {_and(people)}. Their digests are in {kt.KB_FOLDER}/digests/. Finish this batch before you "
            "start another.")


def owed(args: Any, data: Json) -> None:
    """`context`: put what the batch owes in `data`, and print its line first."""
    record = read(args.kb)
    if not _owes(record):
        return
    data["batch_owes"] = {"owes": _owes(record), "people": _people(record)}
    if not args.json:
        print(owes_line(record))
