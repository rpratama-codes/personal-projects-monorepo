#!/usr/bin/env python3
"""Validate compiled Blogger theme XML in dist/medium-theme.xml."""

from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "dist" / "medium-theme.xml"
NS = {"b": "http://www.google.com/2005/gml/b"}


def validate(path: Path = TARGET) -> None:
    if not path.exists():
        raise FileNotFoundError(f"Compiled theme not found: {path}. Run scripts/build.py first.")

    raw = path.read_text(encoding="utf-8")

    # 1. Strict XML parse
    root = ET.fromstring(raw)

    # 2. Blogger Layout v3 / Widget v2 attributes
    assert root.attrib.get("{http://www.google.com/2005/gml/b}layoutsVersion") == "3", "Missing b:layoutsVersion='3'"
    assert root.attrib.get("{http://www.google.com/2005/gml/b}defaultwidgetversion") == "2", "Missing b:defaultwidgetversion='2'"

    # 3. Unique b:section and b:widget IDs
    sections = root.findall(".//b:section", NS)
    widgets = root.findall(".//b:widget", NS)
    sec_ids = [s.attrib["id"] for s in sections]
    wid_ids = [w.attrib["id"] for w in widgets]
    assert len(sec_ids) == len(set(sec_ids)), f"Duplicate section IDs: {sec_ids}"
    assert len(wid_ids) == len(set(wid_ids)), f"Duplicate widget IDs: {wid_ids}"

    # 4. Ensure Blog1 is not hidden inside a conditional block
    blog1 = next((w for w in widgets if w.attrib["id"] == "Blog1"), None)
    assert blog1 is not None and blog1.attrib.get("type") == "Blog", "Missing Blog1 widget"
    parent_map = {c: p for p in root.iter() for c in p}
    cur = blog1
    while cur in parent_map:
        cur = parent_map[cur]
        if cur.tag.endswith("}if") or cur.tag.endswith("}elseif"):
            raise AssertionError(f"Blog1 must not be wrapped in conditional: {cur.attrib.get('cond')}")

    # 5. Validate b:skin <Variable> XML block and $(var) references
    skin_el = root.find(".//b:skin", NS)
    assert skin_el is not None and skin_el.text, "Missing <b:skin>"
    skin = skin_el.text
    var_block = re.search(r"(<Variable[\s\S]*?</Group>)", skin)
    assert var_block, "Missing Blogger <Variable> block in <b:skin>"
    ET.fromstring("<vars>" + var_block.group(1) + "</vars>")

    defined_vars = set(re.findall(r'<Variable\s+[^>]*name="([^"]+)"', skin))
    used_vars = set(re.findall(r"\$\(([^)]+)\)", skin))
    missing_vars = used_vars - defined_vars
    assert not missing_vars, f"Undefined b:skin variables: {missing_vars}"

    # 6. Check for unsupported JS methods in Blogger expressions
    for el in root.iter():
        for k, v in el.attrib.items():
            if k.startswith("{http://www.google.com/2005/gml/expr}") or k == "expr":
                for forbidden in (".substring(", ".slice(", ".split(", ".toLowerCase("):
                    if forbidden in v:
                        raise AssertionError(f"Unsupported JS method '{forbidden}' in Blogger expr: {v}")

    print(f"XML well-formed: PASS ({path.relative_to(ROOT)})")
    print(f"Sections ({len(sec_ids)}): {', '.join(sec_ids)}")
    print(f"Widgets ({len(wid_ids)}): {', '.join(wid_ids)}")
    print(f"b:skin Variables ({len(used_vars)}/{len(defined_vars)}): PASS")


if __name__ == "__main__":
    try:
        validate()
    except Exception as exc:
        print(f"Validation failed: {exc}", file=sys.stderr)
        sys.exit(1)
