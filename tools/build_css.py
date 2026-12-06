#!/usr/bin/env python3
"""Build css/main.css from scss/main.scss.

Why a build step? Browsers read CSS, not SCSS. The built file is kept
in the repository, so GitHub Pages and local copies need no build.

Needs: pip install libsass
(Dart Sass works too: sass --no-source-map scss/main.scss css/main.css)
"""

from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scss" / "main.scss"
TARGET = ROOT / "css" / "main.css"
HEADER = (
    "/* napchat – built from scss/ by tools/build_css.py.\n"
    "   Do not edit here: change the .scss files and build again. */\n"
)


def build():
    """Compile the SCSS and write the CSS file."""
    try:
        import sass  # libsass
    except ImportError:
        sys.exit("Please install libsass first: pip install libsass")
    css = sass.compile(filename=str(SOURCE), output_style="expanded")
    TARGET.parent.mkdir(exist_ok=True)
    TARGET.write_text(HEADER + css, encoding="utf-8")
    print(f"Built {TARGET.relative_to(ROOT)}")


if __name__ == "__main__":
    build()
