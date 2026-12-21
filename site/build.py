#!/usr/bin/env python3
"""Build the GitHub Pages site for the ApostilleXpress design system.

Run from the repo root:  python3 site/build.py
Writes site/components/*.html, site/guidelines/*.html, site/nav.json,
index.html and .nojekyll. Source files are not changed.
"""
import json, os, re, glob, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
OUT = "site"

ds = json.load(open("design-system.json"))
libs = [l["file"] for l in ds.get("libraries", [])]

# /_blob/<id> (asset uploads in Claude) -> files in assets/<group>/
blob = {}
for g, v in ds.get("assetGroups", {}).items():
    for r in v.get("files", {}).values():
        bid = r["blob"].rsplit("/", 1)[-1]
        for c in (f"assets/{g}/{r['name']}", f"assets/{g.lower()}/{r['name']}", f"uploads/{r['name']}"):
            if os.path.exists(c):
                blob[bid] = c
                break

CARD = re.compile(r"^\s*<!--\s*@dsCard(.*?)-->\s*", re.S)

def card_attrs(src):
    m = CARD.match(src)
    a = {}
    if m:
        for k, q, b in re.findall(r'(\w+)=(?:"([^"]*)"|(\S+))', m.group(1)):
            a[k] = q or b
        if re.search(r"\bpage\b", m.group(1)):
            a["page"] = True
    return a, (src[m.end():] if m else src)

def head_inject(depth):
    up = "../" * depth
    tags = [f'<link rel="stylesheet" href="{up}tokens.css">',
            f'<link rel="stylesheet" href="{up}components/bundle.css">']
    tags += [f'<script src="{up}{f}"></script>' for f in libs]
    tags.append(f'<script src="{up}components/bundle.js"></script>')
    return "\n".join(tags)

def fix_blobs(src, depth):
    up = "../" * depth
    return re.sub(r"/_blob/([A-Za-z0-9_-]+)", lambda m: up + blob[m.group(1)] if m.group(1) in blob else m.group(0), src)

def fix_local_src(src, srcdir, depth):
    # scripts/images the preview loads from its own folder (e.g. src="InfoCard.jsx")
    up = "../" * depth
    def rep(m):
        v = m.group(2)
        if re.match(r"^(https?:|//|/|#|data:|\.\./)", v) or not os.path.exists(os.path.join(srcdir, v)):
            return m.group(0)
        return f'{m.group(1)}="{up}{os.path.normpath(os.path.join(srcdir, v))}"'
    return re.sub(r'\b(src|href)="([^"]+)"', rep, src)

def write_page(src, dest, depth, srcdir=".", title="Preview"):
    attrs, body = card_attrs(src)
    body = fix_blobs(body, depth)
    body = fix_local_src(body, srcdir, depth)
    if not re.search(r"<title>", body, re.I):
        inj_title = f"<title>{html.escape(title)}</title>"
    else:
        inj_title = ""
    inj = inj_title + head_inject(depth)
    if re.search(r"<head[^>]*>", body, re.I):
        body = re.sub(r"(<head[^>]*>)", lambda m: m.group(1) + "\n" + inj, body, count=1, flags=re.I)
    else:
        body = f"<!DOCTYPE html><html><head><meta charset='utf-8'>{inj}</head><body>{body}</body></html>"
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    open(dest, "w").write(body)
    return attrs

def height_of(a, default=320):
    if "height" in a:
        try: return int(a["height"])
        except ValueError: pass
    if "viewport" in a and "x" in a["viewport"]:
        try: return int(a["viewport"].split("x")[1])
        except ValueError: pass
    return default

nav = {"title": ds.get("title", "Design System"), "components": [], "guidelines": []}

for p in sorted(glob.glob("components/*/preview.html")):
    name = p.split("/")[1]
    a = write_page(open(p).read(), f"{OUT}/components/{name}.html", 2, os.path.dirname(p), f"{name} preview")
    readme = f"components/{name}/README.md"
    item = {"name": name, "group": a.get("group", "Components"), "subtitle": a.get("subtitle", ""),
            "height": height_of(a), "page": f"{OUT}/components/{name}.html",
            "readme": readme if os.path.exists(readme) else None}
    if name == "Cover":
        nav["cover"] = item
    else:
        nav["components"].append(item)

for p in sorted(glob.glob("guidelines/*.card.html")):
    name = os.path.basename(p)[:-len(".card.html")]
    a = write_page(open(p).read(), f"{OUT}/guidelines/{name}.html", 2, "guidelines", name)
    nav["guidelines"].append({"name": a.get("name", name), "group": a.get("group", "Foundations"),
                              "subtitle": a.get("subtitle", ""), "height": height_of(a, 240),
                              "page": f"{OUT}/guidelines/{name}.html"})

json.dump(nav, open(f"{OUT}/nav.json", "w"), indent=1)
open(".nojekyll", "w").write("")
open("index.html", "w").write(open(f"{OUT}/index.template.html").read())
print(f"Built {len(nav['components'])} components, {len(nav['guidelines'])} guideline cards, {len(blob)} assets mapped.")
