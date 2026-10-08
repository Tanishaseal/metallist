import glob

# 1. Add lazy loading to images
for file in glob.glob('*.html'):
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Simple replacement for all <img tags to include loading='lazy' if not present
    lines = content.split('\n')
    new_lines = []
    for line in lines:
        if '<img ' in line and 'loading="lazy"' not in line and 'logo_dark' not in line and 'logo_white' not in line:
            line = line.replace('<img ', '<img loading="lazy" ')
        new_lines.append(line)
        
    new_content = '\n'.join(new_lines)
    
    if content != new_content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
