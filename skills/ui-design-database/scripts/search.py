#!/usr/bin/env python3
"""Local BM25-style search over the bundled design CSVs. Stdlib only, no network, read-only.

Usage:
  python3 -I scripts/search.py "fintech dashboard trust" --domain product
  python3 -I scripts/search.py "focus modal" --domain ux -n 8
  python3 -I scripts/search.py "dialog" --stack shadcn
  python3 -I scripts/search.py --list
"""
import argparse
import csv
import math
import re
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"
DOMAINS = {
    "style": "styles.csv",
    "color": "colors.csv",
    "typography": "typography.csv",
    "ux": "ux.csv",
    "landing": "landing.csv",
    "product": "products.csv",
}
STACKS = {"nextjs": "stack-nextjs.csv", "shadcn": "stack-shadcn.csv", "html-tailwind": "stack-html-tailwind.csv"}
TOKEN = re.compile(r"[a-z0-9]+")


def tokens(text):
    return TOKEN.findall(text.lower())


def load(path):
    with open(path, encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


def search(rows, query, limit):
    q = tokens(query)
    if not q or not rows:
        return []
    docs = [tokens(" ".join(r.values())) for r in rows]
    avg = sum(len(d) for d in docs) / len(docs) or 1
    df = {t: sum(1 for d in docs if t in d) for t in set(q)}
    n = len(docs)
    scored = []
    for row, d in zip(rows, docs):
        score = 0.0
        for t in q:
            tf = d.count(t)
            if not tf:
                continue
            idf = math.log((n - df[t] + 0.5) / (df[t] + 0.5) + 1)
            score += idf * tf * 2.5 / (tf + 1.5 * (0.25 + 0.75 * len(d) / avg))
        if score > 0:
            scored.append((score, row))
    scored.sort(key=lambda s: -s[0])
    return scored[:limit]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("query", nargs="?", default="")
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--domain", choices=sorted(DOMAINS))
    g.add_argument("--stack", choices=sorted(STACKS))
    ap.add_argument("-n", "--max-results", type=int, default=5)
    ap.add_argument("--list", action="store_true", help="list domains and stacks")
    a = ap.parse_args()
    if a.list:
        print("domains:", ", ".join(sorted(DOMAINS)))
        print("stacks:", ", ".join(sorted(STACKS)))
        return 0
    if not a.query or not (a.domain or a.stack):
        ap.error("need a query and one of --domain / --stack")
    fname = DOMAINS[a.domain] if a.domain else STACKS[a.stack]
    hits = search(load(DATA / fname), a.query, max(1, a.max_results))
    if not hits:
        print(f"No match in {fname} for '{a.query}'. Retry once with narrower terms; otherwise say it is a general default, not a data match.")
        return 1
    for i, (score, row) in enumerate(hits, 1):
        print(f"--- {i}. [{fname} score {score:.2f}]")
        for k, v in row.items():
            if v:
                print(f"{k}: {v}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
