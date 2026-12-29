import hashlib, pathlib, re, subprocess, sys, zipfile
root = pathlib.Path(__file__).parent
html = (root/"index.html").read_text()
checks = []
def chk(name, ok): checks.append((name, bool(ok)))
chk("title", "SAINT DECEM" in html)
chk("zero external urls", not re.search(r"https?://", html))
chk("custom webgl", 'getContext("webgl"' in html)
chk("wasm embedded base64", "__WASM_B64__" not in html and "WebAssembly.instantiate" in html)
chk("core honest hud", "CORE: RUST/WASM" in html and "CORE: JS FALLBACK" in html)
for t in ["THORN JAB","HALO UPPERCUT","DECEM RUSH","PETAL BREAKER","CROWN KICK",
          "CUSTOM COMBO","LOCKED","GUARD BREAK","COUNTER OPEN","backflip","sidestep","duck",
          "FEINT","PETAL BOMB","SAINT ROULETTE","SIGNAL LOST. SAINT FOUND",
          "TAPE10 NOISE CONFESSION","HAND REMEMBERS","ZERO MANNERS","SHOWING OFF",
          "HALO COMBO","CROWD SCARED","COMBAT","HACK","GHOST","Kick door. Pray later.",
          "Lock believes you.","Nobody saw saint.","DOOR CLOSED. MIRACLE LOGGED.",
          "MACHINE KEPT CHANGE","PULSE","WAVE SURGE","CHOOSE A DOOR","BULLET-TIME DRAFT","ARENA MUTATION","BOSS PHASE","CASH-OUT GATE","180","DIE AGAIN DARLING","DARLING AGAIN","BREATHE","BANKED","426","pixelated","PS1 jitter","collage","fxoff","DARLING AGAIN","KISS TIMER","DIE PRETTY","PERFECT GATE","SOUL ESSENCE","HARSH NOISE","480p","12fps","never player","HERALD FILED","THORN NOVA","FINAL PRAYER","DARLING IS CLOSE","NEAR MISS","rubber-band","TUNE","CASE ARCHIVE","outline beacon","TEACHING TAPE","KeyZ","KeyC","BANKED+AT-RISK","halftone","scan","cutin","announcer","noiseBurst"]:
    chk("token "+t, t in html)
chk("english only no polish diacritics", not re.search(r"[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]", html))
chk("10 augs", html.count('rare:"') >= 10)
chk("rust source", (root/"rust/src/lib.rs").exists())
chk("paw mirror", (root/"paw/core-check.paw").exists())
# JS syntax via node
m = re.search(r"<script>([\s\S]*)</script>", html)
r = subprocess.run(["node","-e","new Function(require('fs').readFileSync(0,'utf8'))"],
                   input=m.group(1), capture_output=True, text=True)
chk("node js syntax", r.returncode == 0)
# wasm exports + values vs fallback expectations
wasm = root/"rust/target/wasm32-unknown-unknown/release/saint_decem_core.wasm"
chk("wasm built", wasm.exists() and wasm.stat().st_size < 4096)
node_test = """
const fs=require('fs');const b=fs.readFileSync(process.argv[1]);
WebAssembly.instantiate(b,{}).then(r=>{const e=r.instance.exports;
 const exp={combo_mul:[25,3],rng_next:[2077,636124861],roulette_pick:[2077,1],
  guard_break_hits:[3,2],rank_of:[12500,4],juggle_bonus:[3,120]};
 for(const[k,[a,v]]of Object.entries(exp))if(e[k](a)!==v){console.error(k,e[k](a),v);process.exit(1)}
 if(e.damage_calc(10,2,1,1,3)!==97)process.exit(2);
 if(e.die_next(3,1,0,0)!==4)process.exit(3);
 if(e.essence_value(2,15,1)!==6)process.exit(4);
 if(e.hitstop_ms(65,1)!==155)process.exit(5);
 console.log('wasm exports OK')}).catch(e=>{console.error(e);process.exit(9)})"""
r = subprocess.run(["node","-e",node_test,str(wasm)], capture_output=True, text=True)
chk("wasm instantiate+values "+r.stdout.strip(), r.returncode == 0)
# zip root
zp = root/"saint-decem-v4.zip"
with zipfile.ZipFile(zp,"w",zipfile.ZIP_DEFLATED) as z:
    z.write(root/"index.html","index.html")
    z.write(root/"README.md","README.md")
with zipfile.ZipFile(zp) as z:
    chk("zip root index", z.namelist()[0]=="index.html")
    chk("zip hash match", hashlib.sha256(z.read("index.html")).hexdigest()
        == hashlib.sha256((root/"index.html").read_bytes()).hexdigest())
fails=[n for n,ok in checks if not ok]
for n,ok in checks: print(("PASS " if ok else "FAIL ")+n)
print(f"{len(checks)-len(fails)}/{len(checks)} PASS")
sys.exit(1 if fails else 0)
