import glob

html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Paragraph: change margin-top to a fixed value instead of auto
    old_p2 = '<p style="margin-top: auto; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.8); padding-top: 2rem;">A leading engineering consulting firm.</p>'
    new_p2 = '<p style="margin-top: 2.5rem; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.8);">A leading engineering consulting firm.</p>'
    
    if old_p2 in content:
        content = content.replace(old_p2, new_p2)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Reduced the gap by using a fixed margin-top.")
