"""Check every tool of the app, as it runs, on the target phone's screen.

    python tools/check_app.py            (the dark theme, the app's own)
    python tools/check_app.py --light    (the same checks on the light theme)
    python tools/check_app.py --both     (the two themes, side by side)

For each tool: it opens, nothing is wider than the screen, the first result
sits above the tab bar, no JavaScript error is raised, and the reference
cases in tools/check_cases.js give the values they were checked against.
The tools are shared out among several headless pages running at once.
Exits non-zero if anything fails, so it can gate a commit.
"""

import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_manual import PORT, ROOT, run_chrome, serve  # noqa: E402

import subprocess  # noqa: E402
import tempfile  # noqa: E402
from concurrent.futures import ThreadPoolExecutor  # noqa: E402
import shutil  # noqa: E402

from build_manual import chrome  # noqa: E402


PARTS = 5  # pages per theme


def dump_dom(url):
    profile = tempfile.mkdtemp(prefix="cc-check-")
    try:
        out = subprocess.run(
            [chrome(), "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
             f"--user-data-dir={profile}", "--window-size=560,1000",
             "--virtual-time-budget=1800000", "--dump-dom", url],
            capture_output=True, timeout=1800)
        return out.stdout.decode("utf-8", "replace")
    finally:
        shutil.rmtree(profile, ignore_errors=True)


def read_report(dom):
    # Anchored on the <pre>: the page's own script also contains the markers.
    m = re.search(r'<pre id="report">REPORT(.*?)END</pre>', dom, re.S)
    if not m:
        sys.exit("The check page did not finish; no report found.")
    report = json.loads(m.group(1).replace("&lt;", "<").replace("&gt;", ">").replace("&quot;", '"').replace("&amp;", "&"))
    if isinstance(report, dict) and "fatal" in report:
        sys.exit(f"The check page failed: {report['fatal']}")
    return report


def main():
    themes = ["dark", "light"] if "--both" in sys.argv else ["light"] if "--light" in sys.argv else ["dark"]
    jobs = [(t, p) for t in themes for p in range(PARTS)]
    httpd = serve()
    try:
        with ThreadPoolExecutor(len(jobs)) as pool:
            doms = list(pool.map(lambda j: dump_dom(
                f"http://127.0.0.1:{PORT}/tools/check.html?theme={j[0]}&part={j[1]}&parts={PARTS}"), jobs))
    finally:
        httpd.shutdown()
    bad = 0
    for theme in themes:
        report = sorted((r for (t, _), d in zip(jobs, doms) if t == theme for r in read_report(d)), key=lambda r: r["order"])
        # Every tool must be there exactly once, or a lost share would pass unseen.
        if [r["order"] for r in report] != list(range(report[0]["total"] if report else 1)):
            sys.exit(f"The {theme} run did not cover every tool once.")
        print(f"{theme} theme")
        bad += show(report)
    sys.exit(1 if bad else 0)


def show(report):
    bad = 0
    cases = sum(r["cases"] for r in report)
    for r in report:
        issues = r["problems"] + r["failed"]
        if issues:
            bad += 1
            print(f"✗ {r['name']} ({r['calc']})")
            for i in issues:
                print(f"    {i}")
    if "--drawings" in sys.argv:
        noted = [r for r in report if r.get("notes")]
        for r in noted:
            print(f"· {r['name']} ({r['calc']})")
            for n in r["notes"]:
                print(f"    {n}")
        print(f"{len(noted)} of {len(report)} tools have drawing notes")
    tight = sorted((r for r in report if "clearance" in r and 0 <= r["clearance"] < 20), key=lambda r: r["clearance"])
    for r in tight:
        print(f"  note: {r['name']} ({r['calc']}) has only {r['clearance']} px above the tab bar")
    print(f"{len(report)} tools, {cases} reference cases: "
          + ("all passed" if not bad else f"{bad} tool(s) with problems"))
    return bad


if __name__ == "__main__":
    main()
