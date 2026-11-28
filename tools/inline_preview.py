"""Turn a Next.js static export (out/) into one self-contained HTML file for previews."""
import base64, mimetypes, re, sys, pathlib
out = pathlib.Path(sys.argv[1]); dest = pathlib.Path(sys.argv[2])
html = (out / "index.html").read_text()

def data_uri(rel):
    rel = rel.split("?")[0]
    p = out / rel.lstrip("/")
    mt = mimetypes.guess_type(p.name)[0] or ("font/woff2" if p.suffix == ".woff2" else "application/octet-stream")
    return f"data:{mt};base64," + base64.b64encode(p.read_bytes()).decode()

# inline stylesheets (with fonts as data URIs)
def inline_css(m):
    css = (out / m.group(1).lstrip("/")).read_text()
    css = re.sub(r"url\((?:\.\./media/|/_next/static/media/)([^)]+)\)", lambda u: f"url({data_uri('/_next/static/media/' + u.group(1))})", css)
    return f"<style>{css}</style>"
html = re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*/>', inline_css, html)
# drop preloads, scripts, favicons; we re-add a data-URI icon
html = re.sub(r'<link rel="(preload|icon|modulepreload)"[^>]*/>', "", html)
html = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
html = re.sub(r'src="(/images/[^"]+)"', lambda m: f'src="{data_uri(m.group(1))}"', html)
icon = f'<link rel="icon" href="{data_uri("/images/monogram.png")}"/>'
typing = """<script>{const p=document.querySelector('[data-lines]');if(p){const L=JSON.parse(p.dataset.lines),t=p.querySelector('[data-terminal-text]');let i=0,s='',d=false;const tick=()=>{const f=L[i%L.length];let w=d?22:48;if(!d&&s===f){d=true;w=1800}else if(d&&s===''){d=false;i++;w=300}else{s=f.slice(0,s.length+(d?-1:1))}t.textContent=s;setTimeout(tick,w)};tick()}}</script>"""
html = html.replace("</head>", icon + "</head>").replace("</body>", typing + "</body>")
dest.write_text(html)
print(dest, round(len(html)/1024), "KB")
