import glob
import os

html_files = glob.glob(r"d:\Projects\cafe\metallist\*.html")

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    search_str = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap; text-align: center; display: block;">\n            "We Belong Where Metal Does"'
    replace_str = 'font-size: 1.75rem; text-shadow: 0 0 12px rgba(255, 107, 107, 0.5); letter-spacing: 0.5px; margin-top: 1rem; white-space: nowrap; display: flex; justify-content: center; width: 100%;">\n            "We Belong Where Metal Does"'

    if search_str in content:
        content = content.replace(search_str, replace_str)
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
            
print("Updated footers to use flex centering.")
