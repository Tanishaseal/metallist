import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]
print(f'HTML files found: {html_files}')

all_files = set()
for r, d, files in os.walk('.'):
    for f in files:
        rel = os.path.relpath(os.path.join(r, f), '.').replace('\\', '/')
        all_files.add(rel)

print('\n--- SCANNING HTML FILES FOR BROKEN SRC / HREF ---')
broken_count = 0
for hf in sorted(html_files):
    with open(hf, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    srcs = re.findall(r'src=["\']([^"\']+)["\']', content)
    for s in srcs:
        if s.startswith(('http://', 'https://', 'data:', '//', '#', 'mailto:', 'tel:')):
            continue
        clean_s = s.split('?')[0].split('#')[0]
        if clean_s not in all_files and not os.path.exists(clean_s):
            print(f'BROKEN SRC in {hf}: {s}')
            broken_count += 1
            
    hrefs = re.findall(r'href=["\']([^"\']+)["\']', content)
    for href in hrefs:
        if href.startswith(('http://', 'https://', 'data:', '//', 'mailto:', 'tel:', 'javascript:')):
            continue
        if href.startswith('#'):
            continue
        clean_h = href.split('?')[0].split('#')[0]
        if clean_h and clean_h not in all_files and not os.path.exists(clean_h):
            print(f'BROKEN HREF in {hf}: {href}')
            broken_count += 1

print(f'\nTotal broken references found in HTML files: {broken_count}')

print('\n--- SCANNING CSS FOR BROKEN URL(...) ---')
css_files = []
for r, d, files in os.walk('css'):
    for f in files:
        if f.endswith('.css'):
            css_files.append(os.path.join(r, f).replace('\\', '/'))

for cf in css_files:
    with open(cf, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    urls = re.findall(r'url\s*\(\s*["\']?([^"\'\)]+)["\']?\s*\)', content)
    for u in urls:
        if u.startswith(('http://', 'https://', 'data:', '//')):
            continue
        clean_u = u.split('?')[0].split('#')[0]
        # relative to css file directory
        css_dir = os.path.dirname(cf)
        resolved = os.path.normpath(os.path.join(css_dir, clean_u)).replace('\\', '/')
        if resolved not in all_files and not os.path.exists(resolved):
            print(f'BROKEN CSS URL in {cf}: {u} -> resolved to {resolved}')

print('\n--- SCANNING JS FOR FILE PATH REFERENCES ---')
js_files = []
for r, d, files in os.walk('js'):
    for f in files:
        if f.endswith('.js'):
            js_files.append(os.path.join(r, f).replace('\\', '/'))

for jf in js_files:
    with open(jf, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    # Check for paths like assets/... or images/
    paths = re.findall(r'["\'](assets/[^"\']+)["\']', content)
    for p in paths:
        clean_p = p.split('?')[0].split('#')[0]
        if clean_p not in all_files and not os.path.exists(clean_p):
            print(f'BROKEN ASSET in JS {jf}: {p}')
