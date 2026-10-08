import glob
import re

html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Update the phone number
    content = content.replace('Phone: +91-33-48111803', 'Phone: +91-33-48111803 / 793')

    # 2. Shift the two items (paragraph and slogan) slightly to the right (indent)
    
    # Paragraph
    old_p2 = '<p style="margin-top: 0.3rem; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.8);">'
    new_p2 = '<p style="margin-top: 0.3rem; margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.8); margin-left: 1.5rem;">'
    if old_p2 in content:
        content = content.replace(old_p2, new_p2)
        
    # Slogan
    old_slogan = '<div style="font-weight: 700; color: #E52E2D; font-size: 1.4rem; letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap;">'
    new_slogan = '<div style="font-weight: 700; color: #E52E2D; font-size: 1.4rem; letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap; margin-left: 1.5rem;">'
    if old_slogan in content:
        content = content.replace(old_slogan, new_slogan)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updated phone number and shifted the two items.")
