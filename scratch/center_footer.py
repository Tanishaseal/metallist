import glob, re

for file in glob.glob('*.html'):
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Center header logo text by updating style.css instead (wait, I'll update style.css)
    
    # Remove margin-left: 10px from footer brand logo
    content = re.sub(
        r'class="brand-logo" style="margin-bottom: 0; margin-left: 10px;"',
        r'class="brand-logo" style="margin-bottom: 0; margin: 0 auto;"',
        content
    )
    
    # We want to make sure the footer brand is perfectly centered.
    content = re.sub(
        r'<div class="footer-brand">',
        r'<div class="footer-brand" style="display: flex; flex-direction: column; align-items: center; text-align: center;">',
        content
    )
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
