import glob
import os

html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # The div style containing the slogan
    search_str = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap;">\n            "We Belong Where Metal Does"'
    replace_str = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap; text-align: center; width: fit-content;">\n            "We Belong Where Metal Does"'
    
    # Wait, if width is fit-content and it's not flex, text-align center won't move it. 
    # If we want it centered relative to the items above, and it's longer than them, it needs to be centered in the column.
    # Let's just use text-align: center;
    
    replace_str2 = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap; text-align: center; display: block;">\n            "We Belong Where Metal Does"'

    if search_str in content:
        content = content.replace(search_str, replace_str2)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
            
print("Updated footers to center the slogan.")
