"""Write src/breaks.json: phrase breaks for the Japanese strings in content.mjs. Needs: pip install budoux, and node."""
import json, pathlib, re, subprocess, budoux
here = pathlib.Path(__file__).parent
js = "import('./content.mjs').then(({C})=>{const o=[];const w=(v)=>typeof v==='string'?o.push(v):v&&typeof v==='object'&&Object.values(v).forEach(w);w(C.ja);console.log(JSON.stringify(o))})"
strings = json.loads(subprocess.run(["node", "-e", js], cwd=here, capture_output=True, check=True).stdout.decode("utf8"))
parser = budoux.load_default_japanese_parser()
# words that must stay in one piece
GLUE = ["はみ出し", "はみ出す", "として", "それぞれ", "見出し", "見た目"]
# a comma is always a good place to break, and a tag is never left alone with its particle
def parts(s):
    out = [q for p in parser.parse(s.replace("<picture> を", "\ue000を")) for q in re.findall(r"[^、]+、?", p.replace("\ue000", "<picture> "))]
    for g in GLUE:
        i = 0
        while i < len(out) - 1:
            a, b = out[i], out[i + 1]
            if any(a.endswith(g[:k]) and b.startswith(g[k:]) for k in range(1, len(g))): out[i:i + 2] = [a + b]
            else: i += 1
    return out
out = {s: parts(s) for s in strings if len(parts(s)) > 1}
(here / "src/breaks.json").write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n", encoding="utf8", newline="\n")
print(len(out), "strings")
