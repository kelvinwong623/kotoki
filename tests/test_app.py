"""Comprehensive QA & automated test suite for the Kotoki PWA."""

from __future__ import annotations

from html.parser import HTMLParser
import json
from pathlib import Path
import re
import struct
import sys
import threading
import unittest
import urllib.request

ROOT_DIR = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT_DIR / "public"
JS_DIR = PUBLIC_DIR / "js"

if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

import server  # noqa: E402


REGEX_PRECEDERS = set("(=,:!&|?{};[~+-*%^<>")
REGEX_KEYWORDS = {
    "return",
    "throw",
    "case",
    "default",
    "delete",
    "void",
    "typeof",
    "in",
    "instanceof",
    "new",
    "else",
    "do",
    "await",
    "yield",
}


def lex_js(text: str) -> list[tuple[str, str]]:
    """Tokenize ES module JS source while handling comments, strings, templates, and regex literals."""
    tokens: list[tuple[str, str]] = []
    i = 0
    n = len(text)
    can_regex = True

    def skip_template(start: int) -> int:
        j = start + 1
        while j < n:
            c = text[j]
            if c == "\\":
                j += 2
                continue
            if text.startswith("${", j):
                j += 2
                depth = 1
                while j < n and depth > 0:
                    ic = text[j]
                    if text.startswith("//", j):
                        nl = text.find("\n", j)
                        j = n if nl == -1 else nl + 1
                    elif text.startswith("/*", j):
                        end = text.find("*/", j + 2)
                        j = n if end == -1 else end + 2
                    elif ic in ('"', "'"):
                        q = ic
                        j += 1
                        while j < n:
                            if text[j] == "\\":
                                j += 2
                            elif text[j] == q:
                                j += 1
                                break
                            else:
                                j += 1
                    elif ic == "`":
                        j = skip_template(j)
                    elif ic == "{":
                        depth += 1
                        j += 1
                    elif ic == "}":
                        depth -= 1
                        j += 1
                    else:
                        j += 1
                continue
            if c == "`":
                return j + 1
            j += 1
        return n

    while i < n:
        ch = text[i]
        if ch.isspace():
            i += 1
            continue
        if text.startswith("//", i):
            nl = text.find("\n", i)
            i = n if nl == -1 else nl + 1
            continue
        if text.startswith("/*", i):
            end = text.find("*/", i + 2)
            i = n if end == -1 else end + 2
            continue
        if ch in ('"', "'"):
            q = ch
            j = i + 1
            buf: list[str] = []
            escape_map = {"n": "\n", "r": "\r", "t": "\t", "\\": "\\", "'": "'", '"': '"'}
            while j < n:
                c = text[j]
                if c == "\\":
                    if j + 1 < n:
                        esc = text[j + 1]
                        buf.append(escape_map.get(esc, esc))
                    j += 2
                    continue
                if c == q:
                    j += 1
                    break
                buf.append(c)
                j += 1
            else:
                raise ValueError(f"Unterminated string literal at offset {i}")
            tokens.append(("STR", "".join(buf)))
            can_regex = False
            i = j
            continue
        if ch == "`":
            i = skip_template(i)
            tokens.append(("TPL", ""))
            can_regex = False
            continue
        if ch == "/" and can_regex:
            j = i + 1
            in_class = False
            while j < n:
                c = text[j]
                if c == "\\":
                    j += 2
                    continue
                if c == "[":
                    in_class = True
                elif c == "]":
                    in_class = False
                elif c == "/" and not in_class:
                    j += 1
                    while j < n and text[j].isascii() and text[j].isalpha():
                        j += 1
                    break
                elif c == "\n":
                    break
                j += 1
            tokens.append(("REGEX", text[i:j]))
            can_regex = False
            i = j
            continue
        if text.startswith("=>", i):
            tokens.append(("OP", "=>"))
            can_regex = True
            i += 2
            continue
        if ch in "{}()[];,:.":
            tokens.append((ch, ch))
            can_regex = ch in "({[;,:"
            i += 1
            continue
        if (ch.isascii() and ch.isalpha()) or ch in "_$":
            m = re.match(r"[A-Za-z_$][A-Za-z0-9_$]*", text[i:])
            assert m is not None
            ident = m.group(0)
            tokens.append(("ID", ident))
            can_regex = ident in REGEX_KEYWORDS
            i += len(ident)
            continue
        if "0" <= ch <= "9":
            m = re.match(
                r"0[xXbBoO][0-9A-Fa-f_]+|[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?",
                text[i:],
            )
            assert m is not None
            tokens.append(("NUM", m.group(0)))
            can_regex = False
            i += len(m.group(0))
            continue
        tokens.append(("OP", ch))
        can_regex = ch in REGEX_PRECEDERS
        i += 1

    return tokens


def parse_module_imports_exports(text: str) -> tuple[list[tuple[str, list[str]]], set[str]]:
    """Extract top-level ES module imports and exported symbol names."""
    toks = lex_js(text)
    imports: list[tuple[str, list[str]]] = []
    exports: set[str] = set()
    brace = 0
    i = 0
    n = len(toks)

    while i < n:
        kind, val = toks[i]
        if kind == "{":
            brace += 1
            i += 1
            continue
        if kind == "}":
            brace = max(0, brace - 1)
            i += 1
            continue

        if brace == 0 and kind == "ID" and val == "import":
            if i + 1 < n and toks[i + 1][0] == "(":
                i += 1
                continue
            j = i + 1
            if j < n and toks[j][0] == "STR":
                imports.append((toks[j][1], []))
                i = j + 1
                continue

            named: list[str] = []
            while j < n and toks[j] != ("ID", "from"):
                if toks[j][0] == "{":
                    j += 1
                    while j < n and toks[j][0] != "}":
                        if toks[j][0] == "ID":
                            named.append(toks[j][1])
                            j += 1
                            if j < n and toks[j] == ("ID", "as"):
                                j += 2
                        else:
                            j += 1
                    j += 1
                elif toks[j][0] == "ID":
                    if j + 1 < n and (toks[j + 1] == ("ID", "from") or toks[j + 1][0] == ","):
                        named.append("default")
                    j += 1
                elif toks[j][0] == "OP" and toks[j][1] == "*":
                    j += 1
                    if j < n and toks[j] == ("ID", "as"):
                        j += 2
                else:
                    j += 1

            if j + 1 < n and toks[j] == ("ID", "from") and toks[j + 1][0] == "STR":
                imports.append((toks[j + 1][1], named))
                i = j + 2
                continue

        if brace == 0 and kind == "ID" and val == "export":
            j = i + 1
            if j < n and toks[j] == ("ID", "default"):
                exports.add("default")
                i = j + 1
                continue
            if j < n and toks[j] == ("ID", "async"):
                j += 1
            if j < n and toks[j][0] == "ID" and toks[j][1] in (
                "function",
                "const",
                "let",
                "var",
                "class",
            ):
                j += 1
                if j < n and toks[j][0] == "OP" and toks[j][1] == "*":
                    j += 1
                if j < n and toks[j][0] == "ID":
                    exports.add(toks[j][1])
                i = j + 1
                continue
            if j < n and toks[j][0] == "{":
                j += 1
                reexported: list[str] = []
                while j < n and toks[j][0] != "}":
                    if toks[j][0] == "ID":
                        local_name = toks[j][1]
                        export_name = local_name
                        j += 1
                        if j < n and toks[j] == ("ID", "as"):
                            j += 1
                            if j < n and toks[j][0] == "ID":
                                export_name = toks[j][1]
                                j += 1
                        exports.add(export_name)
                        reexported.append(local_name)
                    else:
                        j += 1
                j += 1
                if j + 1 < n and toks[j] == ("ID", "from") and toks[j + 1][0] == "STR":
                    imports.append((toks[j + 1][1], reexported))
                    i = j + 2
                else:
                    i = j
                continue

        i += 1

    return imports, exports


def parse_js_data_exports(path: Path) -> dict[str, object]:
    """Parse top-level `export const/let/var NAME = <literal>` bindings into Python objects."""
    toks = lex_js(path.read_text(encoding="utf-8"))
    idx = 0
    n = len(toks)

    def parse_value() -> object:
        nonlocal idx
        kind, val = toks[idx]
        if kind == "{":
            idx += 1
            obj: dict[str, object] = {}
            while toks[idx][0] != "}":
                k_kind, k_val = toks[idx]
                if k_kind not in ("ID", "STR"):
                    raise ValueError(f"Expected object key in {path}, got {toks[idx]}")
                idx += 1
                if toks[idx][0] != ":":
                    raise ValueError(f"Expected ':' in {path}, got {toks[idx]}")
                idx += 1
                obj[k_val] = parse_value()
                if toks[idx][0] == ",":
                    idx += 1
            idx += 1
            return obj
        if kind == "[":
            idx += 1
            arr: list[object] = []
            while toks[idx][0] != "]":
                arr.append(parse_value())
                if toks[idx][0] == ",":
                    idx += 1
            idx += 1
            return arr
        if kind == "STR":
            idx += 1
            return val
        if kind == "NUM":
            idx += 1
            return float(val) if ("." in val or "e" in val or "E" in val) else int(val)
        if kind == "OP" and val == "-":
            idx += 1
            num_kind, num_val = toks[idx]
            if num_kind != "NUM":
                raise ValueError(f"Expected number after '-' in {path}, got {toks[idx]}")
            idx += 1
            return -float(num_val) if ("." in num_val or "e" in num_val or "E" in num_val) else -int(num_val)
        if kind == "ID":
            idx += 1
            if val == "true":
                return True
            if val == "false":
                return False
            if val == "null":
                return None
            raise ValueError(f"Unsupported identifier value {val!r} in {path}")
        raise ValueError(f"Unexpected token {toks[idx]} in {path}")

    exports: dict[str, object] = {}
    while idx < n:
        if (
            toks[idx] == ("ID", "export")
            and idx + 3 < n
            and toks[idx + 1][0] == "ID"
            and toks[idx + 1][1] in ("const", "let", "var")
            and toks[idx + 2][0] == "ID"
            and toks[idx + 3] == ("OP", "=")
        ):
            name = toks[idx + 2][1]
            idx += 4
            exports[name] = parse_value()
            if idx < n and toks[idx][0] == ";":
                idx += 1
            continue
        idx += 1
    return exports


class ShellHTMLParser(HTMLParser):
    """Collect element IDs, data-route attributes, and module script tags from index.html."""

    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.routes: list[str] = []
        self.module_scripts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if "id" in attr_map and attr_map["id"]:
            self.ids.add(attr_map["id"])
        if "data-route" in attr_map and attr_map["data-route"]:
            self.routes.append(attr_map["data-route"])
        if tag == "script" and attr_map.get("type") == "module" and attr_map.get("src"):
            self.module_scripts.append(attr_map["src"])


class TestProjectStructureAndAssets(unittest.TestCase):
    """Verify required files, PNG icon binaries, web manifest, and service worker precache."""

    REQUIRED_FILES = [
        "server.py",
        "firebase.json",
        "firestore.rules",
        "generate_icons.py",
        "README.md",
        "public/index.html",
        "public/tutor.html",
        "public/manifest.webmanifest",
        "public/sw.js",
        "public/css/styles.css",
        "public/icons/icon-180.png",
        "public/icons/icon-192.png",
        "public/icons/icon-512.png",
        "public/js/app.js",
        "public/js/tutor.js",
        "public/js/state.js",
        "public/js/cloud-sync.js",
        "public/js/audio.js",
        "public/js/conjugator.js",
        "public/js/data/curriculum-track1.js",
        "public/js/data/curriculum-track2.js",
        "public/js/data/kana-kanji.js",
        "public/js/data/script-courses.js",
        "public/js/data/natural-japanese.js",
        "public/js/data/readings.js",
        "public/js/data/roleplay.js",
        "public/js/views/roadmap.js",
        "public/js/views/reader.js",
        "public/js/views/flashcards.js",
        "public/js/views/drills.js",
        "public/js/views/writing.js",
        "public/js/views/chat.js",
        "public/js/views/custom.js",
    ]

    def test_required_files_exist_and_non_empty(self) -> None:
        for rel_path in self.REQUIRED_FILES:
            full_path = ROOT_DIR / rel_path
            with self.subTest(file=rel_path):
                self.assertTrue(full_path.is_file(), f"Missing file: {rel_path}")
                self.assertGreater(full_path.stat().st_size, 0, f"Empty file: {rel_path}")

    def test_png_icons_signatures_and_dimensions(self) -> None:
        expected = [
            ("public/icons/icon-180.png", 180, 180),
            ("public/icons/icon-192.png", 192, 192),
            ("public/icons/icon-512.png", 512, 512),
        ]
        for rel_path, expected_w, expected_h in expected:
            with self.subTest(icon=rel_path):
                data = (ROOT_DIR / rel_path).read_bytes()
                self.assertGreaterEqual(len(data), 24, f"PNG too short: {rel_path}")
                self.assertEqual(data[:8], b"\x89PNG\r\n\x1a\n", f"Invalid PNG signature: {rel_path}")
                ihdr_len, chunk_type, width, height = struct.unpack(">I4sII", data[8:24])
                self.assertEqual(ihdr_len, 13, f"Unexpected IHDR length in {rel_path}")
                self.assertEqual(chunk_type, b"IHDR", f"First chunk must be IHDR in {rel_path}")
                self.assertEqual((width, height), (expected_w, expected_h))

    def test_manifest_webmanifest_valid_and_icons_exist(self) -> None:
        manifest_path = PUBLIC_DIR / "manifest.webmanifest"
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        self.assertIsInstance(manifest, dict)
        self.assertTrue(isinstance(manifest.get("name"), str) and manifest["name"].strip())
        self.assertTrue(isinstance(manifest.get("short_name"), str) and manifest["short_name"].strip())
        self.assertTrue(isinstance(manifest.get("start_url"), str) and manifest["start_url"].strip())
        self.assertEqual(manifest.get("display"), "standalone")

        icons = manifest.get("icons")
        self.assertIsInstance(icons, list)
        self.assertGreater(len(icons), 0, "manifest.webmanifest must list icons")
        for icon in icons:
            src = icon.get("src", "")
            self.assertTrue(isinstance(src, str) and src, f"Invalid icon entry: {icon}")
            rel = src.lstrip("/")
            resolved = (PUBLIC_DIR / rel).resolve()
            self.assertTrue(resolved.is_relative_to(PUBLIC_DIR.resolve()))
            self.assertTrue(resolved.is_file(), f"Manifest icon missing in public/: {src}")
            self.assertGreater(resolved.stat().st_size, 0)

        shortcuts = manifest.get("shortcuts", [])
        if shortcuts:
            self.assertIsInstance(shortcuts, list)
            for shortcut in shortcuts:
                url = shortcut.get("url", "")
                self.assertTrue(isinstance(url, str) and url.startswith("/"), f"Invalid shortcut URL: {shortcut}")
                rel = url.split("#", 1)[0].split("?", 1)[0].lstrip("/")
                if rel:
                    resolved = (PUBLIC_DIR / rel).resolve()
                    self.assertTrue(resolved.is_relative_to(PUBLIC_DIR.resolve()))
                    self.assertTrue(resolved.is_file(), f"Manifest shortcut target missing: {url}")

    def test_service_worker_precache_assets_exist(self) -> None:
        sw_text = (PUBLIC_DIR / "sw.js").read_text(encoding="utf-8")
        toks = lex_js(sw_text)
        precache_paths: list[str] = []
        for idx in range(len(toks) - 3):
            if toks[idx] == ("ID", "PRECACHE_ASSETS") and toks[idx + 1] == ("OP", "=") and toks[idx + 2][0] == "[":
                j = idx + 3
                while j < len(toks) and toks[j][0] != "]":
                    if toks[j][0] == "STR":
                        precache_paths.append(toks[j][1])
                    j += 1
                break

        self.assertGreater(len(precache_paths), 0, "Could not extract PRECACHE_ASSETS from sw.js")
        slash_paths = [p for p in precache_paths if p.startswith("/")]
        self.assertEqual(len(slash_paths), len(precache_paths), "All PRECACHE_ASSETS entries must start with '/'")
        self.assertIn("/", slash_paths)
        self.assertTrue((PUBLIC_DIR / "index.html").is_file())

        for asset_path in slash_paths:
            if asset_path == "/":
                continue
            with self.subTest(precache=asset_path):
                resolved = (PUBLIC_DIR / asset_path.lstrip("/")).resolve()
                self.assertTrue(resolved.is_relative_to(PUBLIC_DIR.resolve()))
                self.assertTrue(resolved.is_file(), f"Precache asset missing in public/: {asset_path}")
                self.assertGreater(resolved.stat().st_size, 0)


class TestESModulesAndDOMIntegrity(unittest.TestCase):
    """Verify static ES module import/export linkage and shell DOM IDs/routes."""

    def test_all_js_imports_resolve_to_files_and_exported_symbols(self) -> None:
        js_files = sorted(JS_DIR.rglob("*.js"))
        self.assertGreaterEqual(len(js_files), 14)

        parsed: dict[Path, tuple[list[tuple[str, list[str]]], set[str]]] = {}
        for js_file in js_files:
            parsed[js_file.resolve()] = parse_module_imports_exports(
                js_file.read_text(encoding="utf-8")
            )

        import_count = 0
        for js_file, (imports, _) in parsed.items():
            rel_source = js_file.relative_to(ROOT_DIR)
            for specifier, imported_names in imports:
                import_count += 1
                with self.subTest(source=str(rel_source), specifier=specifier):
                    self.assertTrue(
                        specifier.startswith("./") or specifier.startswith("../"),
                        f"Expected relative ES module import in {rel_source}, got {specifier!r}",
                    )
                    target = (js_file.parent / specifier).resolve()
                    self.assertTrue(
                        target.is_relative_to(PUBLIC_DIR.resolve()),
                        f"Import escapes public/: {specifier} from {rel_source}",
                    )
                    self.assertTrue(target.is_file(), f"Missing imported module {specifier} from {rel_source}")
                    self.assertEqual(target.suffix, ".js")

                    _, target_exports = parsed[target]
                    for symbol in imported_names:
                        self.assertIn(
                            symbol,
                            target_exports,
                            f"{rel_source} imports {symbol!r} from {specifier!r}, "
                            f"but {target.relative_to(ROOT_DIR)} exports only {sorted(target_exports)}",
                        )

        self.assertGreater(import_count, 0, "Expected at least one ES module import across public/js/**")

    def test_app_dom_ids_and_routes_exist_in_index_html(self) -> None:
        index_html = (PUBLIC_DIR / "index.html").read_text(encoding="utf-8")
        parser = ShellHTMLParser()
        parser.feed(index_html)

        self.assertIn("/js/app.js", parser.module_scripts, "index.html must load /js/app.js as module")

        app_text = (JS_DIR / "app.js").read_text(encoding="utf-8")
        referenced_ids: set[str] = set()
        for m in re.finditer(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", app_text):
            referenced_ids.add(m.group(1))
        for m in re.finditer(r"querySelector(?:All)?\(\s*['\"]#([A-Za-z0-9_-]+)['\"]\s*\)", app_text):
            referenced_ids.add(m.group(1))

        required_shell_ids = {
            "header-title",
            "toggle-furigana",
            "toggle-romaji",
            "toggle-theme",
            "stat-streak",
            "stat-xp",
            "app-main",
            "modal-root",
            "toast-root",
        }
        self.assertTrue(
            required_shell_ids.issubset(referenced_ids),
            f"app.js missing expected shell ID refs: {sorted(required_shell_ids - referenced_ids)}",
        )
        for dom_id in sorted(referenced_ids | required_shell_ids):
            with self.subTest(dom_id=dom_id):
                self.assertIn(dom_id, parser.ids, f"DOM id {dom_id!r} missing from public/index.html")

        expected_routes = {"roadmap", "reader", "flashcards", "drills", "writing", "chat", "custom"}
        found_routes = set(parser.routes)
        self.assertEqual(
            found_routes,
            expected_routes,
            f"Mismatch in data-route values in index.html: found={sorted(found_routes)}",
        )
        for route in expected_routes:
            self.assertEqual(
                parser.routes.count(route),
                2,
                f"Expected route {route!r} in both sidebar and bottom nav in index.html",
            )

    def test_tutor_html_and_es_module_imports(self) -> None:
        tutor_html_path = PUBLIC_DIR / "tutor.html"
        tutor_js_path = JS_DIR / "tutor.js"

        tutor_html = tutor_html_path.read_text(encoding="utf-8")
        parser = ShellHTMLParser()
        parser.feed(tutor_html)
        self.assertIn(
            "/js/tutor.js",
            parser.module_scripts,
            "tutor.html must load /js/tutor.js as an ES module",
        )

        tutor_text = tutor_js_path.read_text(encoding="utf-8")
        imports, _ = parse_module_imports_exports(tutor_text)
        self.assertGreater(len(imports), 0, "tutor.js must import shared ES modules")

        for specifier, imported_names in imports:
            with self.subTest(specifier=specifier):
                self.assertTrue(
                    specifier.startswith("./") or specifier.startswith("../"),
                    f"Expected relative ES module import in public/js/tutor.js, got {specifier!r}",
                )
                target = (tutor_js_path.parent / specifier).resolve()
                self.assertTrue(target.is_relative_to(PUBLIC_DIR.resolve()))
                self.assertTrue(target.is_file(), f"Missing imported module {specifier} in tutor.js")
                _, target_exports = parse_module_imports_exports(
                    target.read_text(encoding="utf-8")
                )
                for symbol in imported_names:
                    self.assertIn(
                        symbol,
                        target_exports,
                        f"tutor.js imports {symbol!r} from {specifier!r}, "
                        f"but {target.relative_to(ROOT_DIR)} exports only {sorted(target_exports)}",
                    )

        referenced_shell_ids = {
            m.group(1)
            for m in re.finditer(r"document\.getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", tutor_text)
        }
        required_tutor_ids = {
            "tutor-furigana",
            "tutor-romaji",
            "tutor-autospeak",
            "tutor-theme",
            "tutor-xp",
            "tutor-main",
            "toast-root",
        }
        self.assertTrue(
            required_tutor_ids.issubset(referenced_shell_ids),
            f"tutor.js missing expected shell ID refs: {sorted(required_tutor_ids - referenced_shell_ids)}",
        )
        for dom_id in sorted(referenced_shell_ids | required_tutor_ids):
            with self.subTest(dom_id=dom_id):
                self.assertIn(dom_id, parser.ids, f"DOM id {dom_id!r} missing from public/tutor.html")


class TestDatasetsAndCopyrightSafety(unittest.TestCase):
    """Verify curriculum/kana/roleplay dataset counts and absence of prohibited references."""

    def test_curriculum_track1_lessons(self) -> None:
        exports = parse_js_data_exports(JS_DIR / "data" / "curriculum-track1.js")
        lessons = exports["TRACK1_LESSONS"]
        self.assertIsInstance(lessons, list)
        self.assertEqual(len(lessons), 12)
        self.assertEqual([lesson["id"] for lesson in lessons], list(range(1, 13)))
        for lesson in lessons:
            self.assertEqual(lesson["track"], 1)
            self.assertTrue(lesson["title"])
            self.assertGreater(len(lesson["grammar"]), 0)
            self.assertGreater(len(lesson["vocab"]), 0)
            self.assertGreater(len(lesson["quiz"]), 0)

    def test_curriculum_track2_lessons(self) -> None:
        exports = parse_js_data_exports(JS_DIR / "data" / "curriculum-track2.js")
        lessons = exports["TRACK2_LESSONS"]
        self.assertIsInstance(lessons, list)
        self.assertEqual(len(lessons), 11)
        self.assertEqual([lesson["id"] for lesson in lessons], list(range(13, 24)))
        for lesson in lessons:
            self.assertEqual(lesson["track"], 2)
            self.assertTrue(lesson["title"])
            self.assertGreater(len(lesson["grammar"]), 0)
            self.assertGreater(len(lesson["vocab"]), 0)
            self.assertGreater(len(lesson["quiz"]), 0)

    def test_kana_kanji_counts(self) -> None:
        exports = parse_js_data_exports(JS_DIR / "data" / "kana-kanji.js")
        self.assertEqual(len(exports["HIRAGANA"]), 46)
        self.assertEqual(len(exports["KATAKANA"]), 46)
        self.assertEqual(len(exports["DAKUTEN_KANA"]), 25)
        self.assertGreaterEqual(len(exports["STARTER_KANJI"]), 60)

    def test_roleplay_and_particle_drills_counts(self) -> None:
        exports = parse_js_data_exports(JS_DIR / "data" / "roleplay.js")
        self.assertGreaterEqual(len(exports["ROLEPLAY_SCENARIOS"]), 8)
        self.assertGreaterEqual(len(exports["PARTICLE_DRILLS"]), 32)

    def test_graded_readings_dataset(self) -> None:
        exports = parse_js_data_exports(JS_DIR / "data" / "readings.js")
        readings = exports["GRADED_READINGS"]
        self.assertIsInstance(readings, list)
        self.assertEqual(len(readings), 12)
        self.assertEqual([r["lesson"] for r in readings], list(range(1, 13)))
        for story in readings:
            self.assertTrue(story["id"])
            self.assertTrue(story["title"])
            self.assertGreaterEqual(len(story["sentences"]), 4)
            for sent in story["sentences"]:
                self.assertGreater(len(sent["tokens"]), 0)
            self.assertGreaterEqual(len(story["questions"]), 2)
            for q in story["questions"]:
                self.assertIn(q["answer"], q["options"])

    def test_script_courses_dataset(self) -> None:
        exports = parse_js_data_exports(JS_DIR / "data" / "script-courses.js")
        courses = exports["SCRIPT_COURSES"]
        self.assertIsInstance(courses, list)
        self.assertEqual(len(courses), 3)
        self.assertEqual(
            [c["id"] for c in courses],
            ["script-hiragana", "script-katakana", "script-kanji"],
        )
        total_subs = 0
        for course in courses:
            subs = course["subLessons"]
            total_subs += len(subs)
            for sub in subs:
                self.assertTrue(sub["id"])
                self.assertGreaterEqual(len(sub["items"]), 6)
                self.assertGreaterEqual(len(sub["quiz"]), 5)
                for q in sub["quiz"]:
                    self.assertIn(q["answer"], q["options"])
        self.assertEqual(total_subs, 20)

    def test_natural_japanese_dataset(self) -> None:
        exports = parse_js_data_exports(JS_DIR / "data" / "natural-japanese.js")
        packs = exports["NATURAL_PHRASE_PACKS"]
        scenarios = exports["LOCAL_CONVERSATION_SCENARIOS"]
        self.assertIsInstance(packs, list)
        self.assertEqual(len(packs), 6)
        self.assertGreaterEqual(sum(len(p["phrases"]) for p in packs), 30)
        self.assertIsInstance(scenarios, list)
        self.assertEqual(len(scenarios), 6)
        for sc in scenarios:
            self.assertEqual(sc.get("style"), "local")
            self.assertGreaterEqual(len(sc["turns"]), 4)

    def test_zero_forbidden_copyright_or_local_path_references_in_public(self) -> None:
        forbidden_patterns = [
            ("Downloads", re.compile(r"\bDownloads\b")),
            ("downloads path", re.compile(r"[/\\]downloads\b", re.IGNORECASE)),
            ("Genki", re.compile(r"\bGenki\b")),
            ("Integrated Course", re.compile(r"Integrated\s+Course", re.IGNORECASE)),
            (r"C:\Users", re.compile(r"C:[\\/]Users", re.IGNORECASE)),
        ]
        files_checked = 0
        for file_path in sorted(PUBLIC_DIR.rglob("*")):
            if not file_path.is_file():
                continue
            files_checked += 1
            text = file_path.read_text(encoding="utf-8", errors="ignore")
            rel = file_path.relative_to(ROOT_DIR)
            for label, pattern in forbidden_patterns:
                match = pattern.search(text)
                self.assertIsNone(
                    match,
                    f"Prohibited reference ({label}) found in {rel}: {match.group(0)!r}"
                    if match
                    else "",
                )
        self.assertGreater(files_checked, 0)


class TestHttpServerAndMimeTypes(unittest.TestCase):
    """Spin up server.py on an ephemeral localhost port and verify HTTP status, Cache-Control, and MIME types."""

    def test_static_routes_status_headers_and_mime_types(self) -> None:
        srv = server.create_server(port=0, host="127.0.0.1")
        thread = threading.Thread(target=srv.serve_forever, daemon=True)
        thread.start()
        try:
            port = srv.server_address[1]
            expected_routes = [
                ("/", "text/html"),
                ("/index.html", "text/html"),
                ("/tutor.html", "text/html"),
                ("/js/app.js", "application/javascript"),
                ("/js/tutor.js", "application/javascript"),
                ("/js/cloud-sync.js", "application/javascript"),
                ("/js/data/script-courses.js", "application/javascript"),
                ("/js/data/natural-japanese.js", "application/javascript"),
                ("/js/data/readings.js", "application/javascript"),
                ("/js/views/roadmap.js", "application/javascript"),
                ("/js/views/reader.js", "application/javascript"),
                ("/css/styles.css", "text/css"),
                ("/manifest.webmanifest", "application/manifest+json"),
                ("/icons/icon-192.png", "image/png"),
                ("/sw.js", "application/javascript"),
            ]
            for route, expected_mime in expected_routes:
                with self.subTest(route=route):
                    url = f"http://127.0.0.1:{port}{route}"
                    with urllib.request.urlopen(url, timeout=5) as resp:
                        body = resp.read()
                        self.assertEqual(resp.status, 200)
                        self.assertEqual(resp.headers.get("Cache-Control"), "no-cache")
                        content_type = resp.headers.get("Content-Type", "")
                        media_type = content_type.split(";")[0].strip().lower()
                        self.assertEqual(
                            media_type,
                            expected_mime,
                            f"Unexpected Content-Type {content_type!r} for {route}",
                        )
                        self.assertGreater(len(body), 0)
                        if route.endswith(".png"):
                            self.assertEqual(body[:8], b"\x89PNG\r\n\x1a\n")
        finally:
            srv.shutdown()
            srv.server_close()
            thread.join(timeout=5)

    def test_lan_profile_sync_api_roundtrip(self) -> None:
        import hashlib
        import urllib.parse

        test_email = "unittest-sync-check@example.com"
        digest = hashlib.sha256(test_email.encode("utf-8")).hexdigest()
        profile_file = ROOT_DIR / ".profiles" / f"{digest}.json"
        if profile_file.exists():
            profile_file.unlink()

        srv = server.create_server(port=0, host="127.0.0.1")
        thread = threading.Thread(target=srv.serve_forever, daemon=True)
        thread.start()
        try:
            port = srv.server_address[1]
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/health", timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                health = json.loads(resp.read().decode("utf-8"))
                self.assertTrue(health.get("ok"))
                self.assertTrue(health.get("lanSync"))

            encoded_key = urllib.parse.quote(test_email, safe="")
            profile_url = f"http://127.0.0.1:{port}/api/profile?key={encoded_key}"
            with urllib.request.urlopen(profile_url, timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                empty_payload = json.loads(resp.read().decode("utf-8"))
                self.assertFalse(empty_payload.get("found"))

            sample_state = {
                "stats": {"xp": 150, "streak": 3},
                "lessons": {"hira-1": {"completed": True, "quizBestScore": 100}},
                "srs": {},
                "customCards": [],
                "lessonNotes": {},
                "profile": {"email": test_email, "displayName": "Test Learner"},
            }
            req = urllib.request.Request(
                profile_url,
                data=json.dumps({"state": sample_state}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                saved = json.loads(resp.read().decode("utf-8"))
                self.assertTrue(saved.get("ok"))

            with urllib.request.urlopen(profile_url, timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                loaded = json.loads(resp.read().decode("utf-8"))
                self.assertTrue(loaded.get("found"))
                self.assertEqual(loaded["state"]["stats"]["xp"], 150)
                self.assertTrue(loaded["state"]["lessons"]["hira-1"]["completed"])
        finally:
            srv.shutdown()
            srv.server_close()
            thread.join(timeout=5)
            if profile_file.exists():
                profile_file.unlink()


if __name__ == "__main__":
    unittest.main()
