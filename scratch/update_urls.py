import glob, re, os, shutil

replacements = [
    (r'href="index\.html"', 'href="/home"'),
    (r'href="about\.html"', 'href="/about"'),
    (r'href="projects\.html"', 'href="/projects"'),
    (r'href="team\.html"', 'href="/team"'),
    (r'href="services\.html"', 'href="/services"'),
    (r'href="contact\.html"', 'href="/contact"'),
    (r'href="faq\.html"', 'href="/faq"'),
    # Also handle team-detail.html if any
    (r'href="team-detail\.html([^"]*)"', r'href="/team-detail\1"')
]

for ext in ['*.html', 'js/*.js']:
    for file in glob.glob(ext):
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        new_content = content
        for old, new in replacements:
            new_content = re.sub(old, new, new_content)
            
        if content != new_content:
            with open(file, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f'Updated {file}')

if os.path.exists('index.html'):
    shutil.copy2('index.html', 'home.html')
    print('Created home.html (copied from index.html)')
