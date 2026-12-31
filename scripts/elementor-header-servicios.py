"""Pone en el header de la tienda (docs/elementor/header-nativo) el menú de Servicios de la web.

Lee el menú de la web ya compilada: `python3 scripts/elementor-header-servicios.py <carpeta out>`.
Parte de los archivos 1-logo-menu y 4-boton-movil; se puede repetir sin duplicar nada.
"""
import hashlib, json, re, sys, html
from pathlib import Path

OUT, DIR = Path(sys.argv[1]), Path("docs/elementor/header-nativo")
WEB = "https://retuertographicdesign.com"
L = {
    "es": dict(old="tienda", page="servicios", contact="contacto", name="Servicios", home="Inicio",
               groups=["Web y mantenimiento", "Aplicaciones", "Automatización e IA", "Marketing y diseño"]),
    "en": dict(old="shop", page="services", contact="contact", name="Services", home="Home",
               groups=["Web and maintenance", "Applications", "Automation and AI", "Marketing and design"]),
}
CSS = """/* Panel de Servicios: cuatro columnas */
.rgd-h .rgd-h__item--wide{position:static}
.rgd-h__drop--wide{left:50%;width:min(1152px,calc(100% - 48px));transform:translateX(-50%)}
.rgd-h__wide{max-height:calc(100dvh - 6rem);overflow-y:auto;border:1px solid var(--line);border-radius:16px;background:#fff;padding:20px;box-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1)}
.rgd-h__cols{display:grid;grid-template-columns:repeat(4,1fr);gap:0 20px}
.rgd-h__cols>div>ul+a{margin-top:16px}
.rgd-h__cols a{display:block;border-radius:8px;padding:6px 10px;font-size:14px;line-height:1.375;color:var(--ink)}
.rgd-h__cols li a:hover{background:var(--brand-soft);color:var(--brand-dark)}
.rgd-h__cols a.rgd-h__group{padding:0 10px 4px;font-family:"Poppins",sans-serif;font-size:15px;font-weight:600;color:var(--brand-dark)}
.rgd-h__cols a.rgd-h__group:hover{color:var(--ink)}
.rgd-h__try{display:inline-block;border-radius:999px;padding:3px 8px;background:var(--brand-soft);font-size:11px;font-weight:700;line-height:1;color:var(--brand-dark)}
.rgd-h__msub details{margin:0}
.rgd-h__msub summary{display:flex;min-height:44px;align-items:center;justify-content:space-between;padding:8px 4px 8px 16px;font-size:15px;font-weight:600;color:var(--ink);cursor:pointer;list-style:none}
.rgd-h__msub summary::-webkit-details-marker{display:none}
.rgd-h__msub details[open] summary svg{transform:rotate(180deg)}
.rgd-h__msub details ul{margin:0 0 8px 16px!important;border-left:1px solid var(--line)}
.rgd-h__msub a.rgd-h__group{font-weight:600;color:var(--brand-dark)}
/* fin panel */
"""
CHEV = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'

def once(pattern, repl, s):
    s, n = re.subn(pattern, lambda m: repl, s, flags=re.S)
    assert n == 1, (n, pattern)
    return s

def link(label, href, cls="", badge=""):
    c = f' class="{cls}"' if cls else ""
    b = f' <span class="rgd-h__try">{badge}</span>' if badge else ""
    return f'<a{c} href="{WEB}{href}">{label}{b}</a>'

for lang, t in L.items():
    page = (OUT / t["page"] / "index.html").read_text()
    nav = page[page.index('<nav class="ml-auto'):]
    panel = nav[nav.index("grid-cols-4"):nav.index('<div class="mt-4 flex')]
    foot = nav[nav.index('<div class="mt-4 flex'):]
    all_, cat = re.findall(r'<a href="([^"]+)"[^>]*>(.*?)</a>', foot, re.S)[:2]
    clean = lambda s: re.sub(r"\s+", " ", re.sub(r"<!--.*?-->|→", "", s)).strip()
    columns = []
    for col in panel.split('<div class="space-y-4">')[1:]:
        blocks = []
        for b in re.split(r'(?=<div><a )', col)[1:]:
            head = re.search(r'<a href="([^"]+)"[^>]*>(.*?)</a>', b, re.S)
            items = []
            for href, body in re.findall(r'<li><a href="([^"]+)"[^>]*>(.*?)</a>', b, re.S):
                badge = re.search(r"<span[^>]*>(.*?)</span>", body)
                items.append((clean(re.sub(r"<span.*", "", body, flags=re.S)), href, badge[1] if badge else ""))
            blocks.append((clean(head[2]), head[1], items))
        columns.append(blocks)
    count = sum(len(i) for c in columns for _, _, i in c)
    assert len(columns) == 4 and count == 25, (len(columns), count)

    desk = "".join("<div>" + "".join(link(n, h, "rgd-h__group") + "<ul>" + "".join(f"<li>{link(a, b, '', c)}</li>" for a, b, c in items) + "</ul>" for n, h, items in col) + "</div>" for col in columns)
    ends = [link(clean(x[1]), x[0]) for x in (all_, cat)]
    desk = f'<div class="rgd-h__drop rgd-h__drop--wide"><div class="rgd-h__wide"><div class="rgd-h__cols">{desk}</div><div class="rgd-h__blogfoot">{ends[0].replace("</a>", " →</a>")}{ends[1].replace("</a>", " →</a>")}</div></div></div>'
    mob = "".join(f"<li>{e}</li>" for e in ends) + "".join(
        f"<li><details><summary>{g}{CHEV}</summary><ul>" + "".join(f'<li>{link(n, h, "rgd-h__group")}</li>' + "".join(f"<li>{link(a, b, '', c)}</li>" for a, b, c in items) for n, h, items in col) + "</ul></details></li>"
        for g, col in zip(t["groups"], columns))

    old, new = f'{WEB}/{t["old"]}/', f'{WEB}/{t["page"]}/'
    def links(s):
        s = re.sub(re.escape(old) + r"(contacto|contact)/", f'{WEB}/{t["contact"]}/', s)
        return s.replace(old, new)

    f1 = DIR / f"1-logo-menu-{lang}.html"
    s = links(f1.read_text())
    s = re.sub(r"/\* Panel de Servicios.*?/\* fin panel \*/\n", "", s, flags=re.S).replace("</style>", CSS + "</style>")
    s = re.sub(rf'(<nav class="rgd-h__nav"[^>]*>)<div class="rgd-h__item"><a class="rgd-h__link" href="[^"]+">{t["home"]}</a></div>', r"\1", s)
    s = once(rf'<div class="rgd-h__item(?: rgd-h__item--wide)?"><a class="rgd-h__link" href="{re.escape(new)}".*?(?=<div class="rgd-h__item"><a class="rgd-h__link" href="[^"]*/industri)',
             f'<div class="rgd-h__item rgd-h__item--wide"><a class="rgd-h__link" href="{new}" aria-haspopup="true">{t["name"]}{CHEV.replace("16", "14")}</a>{desk}</div>', s)
    f1.write_text(s)

    f4 = DIR / f"4-boton-movil-{lang}.html"
    m = links(f4.read_text())
    m = once(rf'(?<=id="rgd-h-m-{lang}-1" hidden>).*?(?=</ul></div><div class="rgd-h__mitem">)', mob, m)
    f4.write_text(m)

    jf = DIR / f"header-nativo-{lang}.json"
    j = json.loads(jf.read_text())
    els = j["content"][0]["elements"]
    els[0]["settings"]["html"], els[3]["settings"]["html"] = s.rstrip("\n"), m.rstrip("\n")
    jf.write_text(json.dumps(j, ensure_ascii=False))
    print(lang, count, *[hashlib.sha1(x.strip().encode()).hexdigest() for x in (s, m)], len(s), len(m), "enlaces antiguos:", (s + m).count(old))
