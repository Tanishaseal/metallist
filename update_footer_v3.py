import os
import glob
import re

target_files = glob.glob('*.html')

search_pattern = re.compile(
    r'(<div class="footer-brand">.*?<a href="index\.html" class="brand-logo" style="margin-bottom: 0;">\s*<img src="assets/img/logo_white\.png" alt="Metalist Consultants">\s*</a>\s*<p style="margin-top: 0; margin-bottom: 0\.2rem; color: #FFFFFF;">Metalist Consultants Private Limited</p>)\s*<p style="margin-top: 2\.5rem; margin-bottom: 1\.5rem; color: rgba\(255, 255, 255, 0\.8\);">A leading engineering consulting firm\.</p>\s*(<div style="font-weight: 700; color: #E52E2D; font-size: 1\.4rem; letter-spacing: 0\.5px; margin-top: 1rem; white-space: nowrap;">\s*"We Belong Where Metal Does"\s*</div>)',
    re.IGNORECASE | re.DOTALL
)

for file in target_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We will also add margin-left to the a tag
    def replacer(match):
        part1 = match.group(1)
        part2 = match.group(2)
        # Add margin left to brand-logo
        part1 = part1.replace('style="margin-bottom: 0;"', 'style="margin-bottom: 0; margin-left: 10px;"')
        # Shift "We Belong Where Metal Does" slightly top
        part2 = part2.replace('margin-top: 1rem;', 'margin-top: 0.5rem;')
        return f"{part1}\n          {part2}"

    if search_pattern.search(content):
        new_content = search_pattern.sub(replacer, content)
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file}')
    else:
        print(f'No match found in {file}')
