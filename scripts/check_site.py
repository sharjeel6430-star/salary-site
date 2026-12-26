"""Checks the ready-built site in ./site before it is deployed. Stops the deploy if anything is wrong."""
import os, re, sys
from urllib.parse import unquote
S = 'site'
rd = lambda p: open(os.path.join(S, p), encoding='utf-8').read()
files = {os.path.relpath(os.path.join(r, f), S) for r, _, fs in os.walk(S) for f in fs}
pages = {'/' if p == 'index.html' else '/' + p[:-5] for p in files if p.endswith('.html')}
red = dict(l.split()[:2] for l in rd('_redirects').splitlines() if l.startswith('/'))
ids = {u: set(re.findall(r'\bid="([^"]+)"', rd('index.html' if u == '/' else u[1:] + '.html'))) for u in pages}
def ok(t):
    a, _, h = t.partition('#')
    return (a or '/') in pages and (not h or h in ids[a or '/'])
err = [f'redirect {k} -> {v}' for k, v in red.items() if not ok(v) or v in red or k in pages]
for u in pages:
    for h in set(re.findall(r'(?:href|src)="(/[^"?]*)', rd('index.html' if u == '/' else u[1:] + '.html'))):
        a = h.split('#')[0].rstrip('/') or '/'
        if a in red: err.append(f'{u}: link through redirect {h}')
        elif a not in pages and not os.path.exists(S + unquote(h.split('#')[0])): err.append(f'{u}: broken link {h}')
# Page scripts carry their own copy of each link and can put an old address back after the page loads.
for u in pages:
    for h in set(re.findall(r'\\"href\\":\\"(/[^"#?\\]*)', rd('index.html' if u == '/' else u[1:] + '.html'))):
        if h in red: err.append(f'{u}: page script links to redirected address {h}')
sm = [x or '/' for x in re.findall(r'<loc>https://www\.uksalarytools\.co\.uk(/[^<]*|)</loc>', rd('sitemap.xml'))]
err += [f'sitemap page missing: {x}' for x in sm if x not in pages]
if len(sm) != len(set(sm)): err.append('duplicate URLs in sitemap')
if len(sm) >= 100: err.append(f'{len(sm)} pages in sitemap; the agreed limit is under 100')
print(len(pages), 'pages,', len(sm), 'in sitemap,', len(red), 'redirects,', len(err), 'problems')
print('\n'.join(err[:30])); sys.exit(bool(err))
