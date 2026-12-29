#!/usr/bin/env python3
"""Build dist/medium-theme.xml from modular files in src/."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
DIST = ROOT / "dist"
OUTPUT_FILE = DIST / "medium-theme.xml"

SKIN_STYLE_ORDER = [
    "blogger-vars.css",
    "variables.css",
    "base.css",
    "header.css",
    "feed.css",
    "article.css",
    "components.css",
    "responsive.css",
]


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8").strip()


def indent_block(text: str, spaces: int = 2) -> str:
    prefix = " " * spaces
    return "\n".join(f"{prefix}{line}" if line.strip() else "" for line in text.splitlines())


def build() -> Path:
    template = (SRC / "theme.xml").read_text(encoding="utf-8")

    # 1. Expand {{PARTIAL:...}} placeholders
    def replace_partial(match: re.Match[str]) -> str:
        name = match.group(1)
        partial_path = SRC / "partials" / name
        if not partial_path.exists():
            raise FileNotFoundError(f"Missing partial: {partial_path}")
        return partial_path.read_text(encoding="utf-8").rstrip()

    output = re.sub(r"\{\{PARTIAL:([^}]+)\}\}", replace_partial, template)

    # 2. Bundle CSS for <b:skin> (note: blogger-vars.css goes after variables.css so $(var) overrides defaults)
    skin_parts = []
    # Put blogger-vars comment block at the very top, then variables.css defaults, then $(var) overrides, then rest
    blogger_vars_raw = read_text(SRC / "styles" / "blogger-vars.css")
    header_comment_end = blogger_vars_raw.find("*/") + 2
    blogger_var_defs = blogger_vars_raw[:header_comment_end].strip()
    blogger_var_overrides = blogger_vars_raw[header_comment_end:].strip()

    skin_parts.append(blogger_var_defs)
    skin_parts.append(read_text(SRC / "styles" / "variables.css"))
    skin_parts.append(blogger_var_overrides)
    for fname in SKIN_STYLE_ORDER:
        if fname in ("blogger-vars.css", "variables.css"):
            continue
        skin_parts.append(read_text(SRC / "styles" / fname))

    skin_css = "\n\n".join(skin_parts)
    layout_editor_css = read_text(SRC / "styles" / "layout-editor.css")

    # 3. Load JS modules
    theme_init_js = indent_block(read_text(SRC / "scripts" / "theme-init.js"), 2)
    main_js = indent_block(read_text(SRC / "scripts" / "main.js"), 2)

    # 4. Inject assets
    replacements = {
        "{{SKIN_CSS}}": skin_css,
        "{{LAYOUT_EDITOR_CSS}}": layout_editor_css,
        "{{THEME_INIT_JS}}": theme_init_js,
        "{{MAIN_JS}}": main_js,
    }
    for token, value in replacements.items():
        if token not in output:
            raise ValueError(f"Expected placeholder {token} not found in template")
        output = output.replace(token, value)

    leftover = re.findall(r"\{\{[^}]+\}\}", output)
    if leftover:
        raise ValueError(f"Unresolved placeholders remaining: {leftover}")

    DIST.mkdir(parents=True, exist_ok=True)
    OUTPUT_FILE.write_text(output, encoding="utf-8")
    print(f"Built {OUTPUT_FILE.relative_to(ROOT)} ({len(output):,} bytes)")
    return OUTPUT_FILE


if __name__ == "__main__":
    try:
        build()
    except Exception as exc:
        print(f"Build failed: {exc}", file=sys.stderr)
        sys.exit(1)
