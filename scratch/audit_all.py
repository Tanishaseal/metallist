import os
import re

html_files = [f for f in os.listdir('.') if f.endswith('.html')]

print('=== 1. ONCLICK TARGETS IN HTML FILES ===')
for hf in sorted(html_files):
    with open(hf, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    clicks = re.findall(r"onclick=[\"']window\.location\.href=['\"]([^'\"]+)['\"]", content)
    for c in clicks:
        print(f'{hf}: onclick -> {c}')

print('\n=== 2. DATA.JS PROJECT IDS VS PROJECT REFERENCES ===')
with open('js/data.js', 'r', encoding='utf-8') as f:
    data_content = f.read()

project_ids = re.findall(r"id:\s*['\"]([^'\"]+)['\"],\s*(?:client|name):", data_content)
director_ids = [d['id'] for d in [{'id': x} for x in re.findall(r"id:\s*['\"]([a-z-]+)['\"],\s*\n\s*name:", data_content)]]

print(f'Total project IDs in data.js: {len(project_ids)}')
print(f'Total director IDs in data.js: {len(director_ids)}')

# Check every project ID query param in HTML or JS
all_files_to_check = html_files + ['js/main.js', 'js/carousel.js', 'js/team.js', 'js/team-detail.js', 'js/map.js']
for af in all_files_to_check:
    if not os.path.exists(af): continue
    with open(af, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    proj_refs = re.findall(r'projects\.html\?id=([a-zA-Z0-9_-]+)', content)
    for pr in proj_refs:
        if pr not in project_ids:
            print(f'UNKNOWN PROJECT ID REF in {af}: {pr}')
        else:
            print(f'VALID PROJECT ID REF in {af}: {pr}')

    team_refs = re.findall(r'team-detail\.html\?id=([a-zA-Z0-9_-]+)', content)
    for tr in team_refs:
        if tr not in director_ids:
            print(f'UNKNOWN TEAM ID REF in {af}: {tr}')
        else:
            print(f'VALID TEAM ID REF in {af}: {tr}')

print('\n=== 3. CHECKING ALL IMAGES REFERENCED IN HTML ===')
for hf in sorted(html_files):
    with open(hf, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    imgs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content)
    for img in imgs:
        if not os.path.exists(img):
            print(f'MISSING IMG in {hf}: {img}')

print('\n=== 4. CHECKING ALL ANCHOR LINKS (A HREF) ===')
for hf in sorted(html_files):
    with open(hf, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    hrefs = re.findall(r'<a[^>]+href=["\']([^"\']+)["\']', content)
    for h in hrefs:
        if h.startswith(('http://', 'https://', 'mailto:', 'tel:', '#', 'javascript:')):
            continue
        clean_h = h.split('?')[0].split('#')[0]
        if not os.path.exists(clean_h):
            print(f'MISSING HREF in {hf}: {h}')

print('\n=== 5. CHECKING DATA.JS IMAGE REFERENCES ===')
data_imgs = re.findall(r"image:\s*['\"]([^'\"]+)['\"]", data_content)
for di in data_imgs:
    if not os.path.exists(di):
        print(f'MISSING DATA.JS IMAGE: {di}')

print('\nAudit complete.')
