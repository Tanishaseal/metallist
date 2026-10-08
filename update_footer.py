import os
import glob
import re

target_files = glob.glob('*.html')
target_files = [f for f in target_files if f not in ('original_strip.html', 'rollback_temp.html')]

search_pattern = re.compile(
    r'<p>\s*Metalist Consultants Private Limited is a leading engineering consulting firm\.\s*</p>\s*'
    r'<div style="font-weight:\s*700;\s*color:\s*var\(--color-primary-light\);\s*font-size:\s*0\.9rem;">\s*'
    r'"We Belong Where Metal Does"\s*'
    r'</div>',
    re.IGNORECASE | re.MULTILINE
)

replacement = '''<p style="margin-bottom: 0.2rem; color: #FFFFFF;">Metalist Consultants Private Limited</p>
          <p style="color: rgba(255, 255, 255, 0.8);">A leading engineering consulting firm.</p>
          <div style="font-weight: 800; color: #FF6B6B; font-size: 1.25rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem;">
            "We Belong Where Metal Does"
          </div>'''

for file in target_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if search_pattern.search(content):
        new_content = search_pattern.sub(replacement, content)
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file}')
    else:
        print(f'No match found in {file}')
