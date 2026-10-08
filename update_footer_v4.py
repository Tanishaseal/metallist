import os
import glob
import re

target_files = glob.glob('*.html')

search_pattern = re.compile(
    r'(<div style="font-weight: 700; color: #E52E2D; font-size: 1\.4rem; letter-spacing: 0\.5px; )margin-top: 0\.5rem;( white-space: nowrap;">\s*"We Belong Where Metal Does"\s*</div>)',
    re.IGNORECASE | re.DOTALL
)

for file in target_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if search_pattern.search(content):
        # Change margin-top to 4rem to push it vertically to the middle
        new_content = search_pattern.sub(r'\1margin-top: 4.5rem;\2', content)
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file}')
    else:
        print(f'No match found in {file}')
