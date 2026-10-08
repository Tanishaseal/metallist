import glob

# 1. Update style.css
css_path = r"d:\Projects\cafe\metallist\css\style.css"
with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

footer_brand_style = """
.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: 100%;
}
"""

if '.footer-brand {' not in css_content:
    # insert it before .footer-brand p {
    css_content = css_content.replace('.footer-brand p {', footer_brand_style + '\n.footer-brand p {')
    with open(css_path, 'w', encoding='utf-8') as f:
        f.write(css_content)

# 2. Update HTML files
html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Paragraph: change margin-top to auto, remove margin-left
    old_p2 = '<p style="margin-top: 0.3rem; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.8); margin-left: 1.5rem;">A leading engineering consulting firm.</p>'
    new_p2 = '<p style="margin-top: auto; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.8); padding-top: 2rem;">A leading engineering consulting firm.</p>'
    # I added padding-top: 2rem so that on mobile (when height is just content height), there is a gap.
    
    if old_p2 in content:
        content = content.replace(old_p2, new_p2)

    # Slogan: remove margin-left
    old_slogan = '<div style="font-weight: 700; color: #E52E2D; font-size: 1.4rem; letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap; margin-left: 1.5rem;">'
    new_slogan = '<div style="font-weight: 700; color: #E52E2D; font-size: 1.4rem; letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap;">'
    if old_slogan in content:
        content = content.replace(old_slogan, new_slogan)
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Footer pushed to bottom.")
