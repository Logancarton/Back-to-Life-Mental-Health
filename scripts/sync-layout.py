#!/usr/bin/env python3
"""Keep the shared header and footer identical on every public page.

Edit scripts/layout/header.html or scripts/layout/footer.html, then run:

    python3 scripts/sync-layout.py

The script replaces each page's <header class="site-header"> and
<footer class="site-footer"> blocks with the shared versions, marks the current
page in the navigation (aria-current="page"), and highlights the menu group
that contains it. Pages without those blocks (none today) are left alone.
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LAYOUT = Path(__file__).resolve().parent / "layout"

HEADER_RE = re.compile(r"<header class=\"site-header\"[^>]*>.*?</header>", re.S)
FOOTER_RE = re.compile(r"<footer class=\"site-footer\"[^>]*>.*?</footer>", re.S)


def mark_current(header: str, page: str) -> str:
    """Add aria-current to the link for this page and flag its menu group."""
    link = f'<a href="{page}">'
    if link not in header:
        return header
    header = header.replace(link, f'<a href="{page}" aria-current="page">', 1)

    # Highlight the <summary> of the dropdown that contains the current link.
    def flag_group(match: re.Match[str]) -> str:
        block = match.group(0)
        if 'aria-current="page"' in block:
            block = block.replace("<summary>", '<summary class="is-current">', 1)
        return block

    return re.sub(r"<details class=\"nav-group.*?</details>", flag_group, header, flags=re.S)


def main() -> int:
    header_template = (LAYOUT / "header.html").read_text(encoding="utf-8").strip()
    footer_template = (LAYOUT / "footer.html").read_text(encoding="utf-8").strip()
    changed = 0
    for path in sorted(ROOT.glob("*.html")):
        text = path.read_text(encoding="utf-8")
        updated = text
        if HEADER_RE.search(updated):
            header = mark_current(header_template, path.name)
            updated = HEADER_RE.sub(lambda _: header, updated, count=1)
        if FOOTER_RE.search(updated):
            updated = FOOTER_RE.sub(lambda _: footer_template, updated, count=1)
        if updated != text:
            path.write_text(updated, encoding="utf-8")
            changed += 1
    print(f"Synced shared header/footer on {changed} page(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
