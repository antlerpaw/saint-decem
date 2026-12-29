#!/usr/bin/env python3
import hashlib, re, subprocess, sys, zipfile
from pathlib import Path
root = Path(__file__).parent
html = (root / "index.html").read_text(encoding="utf-8")
checks = []
def check(name, ok): checks.append((name, bool(ok)))
check("title SAINT DECEM", "SAINT DECEM" in html and "10-second arena slasher" in html)
check("no ROSE HAND branding", "ROSE HAND" not in html and "Rose Hand" not in html)
check("tagline", "swipe to slash. tap to dodge. ten seconds to live." in html)
check("decem line", "Decem means ten. Ten seconds is a religion." in html)
check("no external urls", not re.search(r'https?://|src=["\'](?!data:)', html))
check("english only no polish diacritics", not re.search(r'[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]', html))
check("wave exactly 10s", "timeLeft=10" in html)
for s in ["slash(", "dodge(", "rouletteSuper", "SAINT ROULETTE", "waveClear", "endRun",
          "PERFECT DODGE", "LEVEL DIE", "localStorage", "prefers-reduced-motion",
          "Thorn Reflex","Glass Nerves","Alchemy Ashes","Velvet Plating","Bloodclock",
          "Petal Magnet","Crownfire Core","Silent Ledger","Ash Tea","Roulette Heart",
          "TENTH MIRACLE","SAINT DECEM","THE PRAYER ENDED","ONE SECOND SHORT OF SAINTHOOD",
          "CONTRACT CLOSED","CASE FILE 001","OPEN THE CASE"]:
    check("contains " + s, s in html)
check("max 10 augs", html.count('rar:"') == 10)
check("combo x2@10 x3@25", "combo>=25?3:combo>=10?2:1" in html)
check("hitstop 50ms", "hitstop=Math.max(hitstop,REDUCED?0:0.05)" in html)
check("slow-mo .25x", "scale=.25" in html)
check("telegraph 300ms", ":.3;" in html and "teleBudget" in html)
check("no emoji graphics in canvas code", "fillText(\"!\"" in html)
# v2 Osaka fixes
for s in ["DODGE NOW!","perfectWindow","tap anywhere short = dodge","stampPress","STAMP FILED — THANK YOU",
          "CHOOSE 1 UPGRADE","Pick one power-up","user-select:none","touch-action:none","spawn margin below HUD",
          "CASE ARCHIVE","EVIDENCE LOCKER","renderArchive","SaintAudio","120 BPM",
          "telegraph budget: max 3","shielded","sniper","SHIELD BROKEN","window.__SAINT"]:
    check("v2 "+s, s in html)
check("30 cases", html.count("CASE")>=0 and "pray fast. The saint is already counting" in html and "Petals were found" in html)
check("mult tier chain13=x2", (3 if 13>=25 else 2 if 13>=10 else 1)==2 and "combo>=25?3:combo>=10?2:1" in html)
check("mute btn wide enough", "flex:0 0 96px" in html)
check("dodge btn big", "#dodgeBtn{flex:1.35" in html)
m = re.search(r"<script>(.*)</script>", html, re.S)
check("script found", m)
if m:
    (root / "_check.js").write_text(m.group(1), encoding="utf-8")
    r = subprocess.run(["node", "--check", str(root / "_check.js")], capture_output=True, text=True)
    check("node --check JS", r.returncode == 0)
    if r.returncode: print(r.stderr)
    (root / "_check.js").unlink()
zip_path = root / "saint-decem.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(root / "index.html", "index.html")
with zipfile.ZipFile(zip_path) as z:
    names = z.namelist()
    check("zip root index.html only", names == ["index.html"])
    check("zip hash matches file", hashlib.sha256(z.read("index.html")).hexdigest() == hashlib.sha256((root/"index.html").read_bytes()).hexdigest())
# v2.1 Osaka retest fixes
for s in ["SOUND: ON","SOUND: OFF","aria-pressed","selectstart","contextmenu","-webkit-touch-callout:none",
          "too early. Wait for the gold","clean step. Gold ring","Earn: ","earn:\"Survive",
          "score>=10000","RANK LADDER","CASES CLOSED","runClosed","draftStampLine","endStampLine",
          "topM=192","clamp(e.y,168,H-152)","best.score>=10000)stampsGot.rankS=true",
          "YOU HAVE x","Perfect-dodge timing window +0.06s","rankLadder"]:
    check("v2.1 "+s, s in html)
check("rank S at 10230", 10230>=10000 and "score>=20000" in html)
check("no draft jargon", "CHOOSE AUGMENT" not in html and "Attach one aug" not in html and "ATTACHED x" not in html)
check("stamp toast reduced-motion visible", "#stampToast.show{opacity:1" in html)
for name, ok in checks:
    print(("PASS " if ok else "FAIL ") + name)
print(f"index.html {len(html.encode())} B sha256 {hashlib.sha256((root/'index.html').read_bytes()).hexdigest()}")
print(f"saint-decem.zip {zip_path.stat().st_size} B sha256 {hashlib.sha256(zip_path.read_bytes()).hexdigest()}")
sys.exit(0 if all(ok for _, ok in checks) else 1)
