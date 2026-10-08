css_path = r"d:\Projects\cafe\metallist\css\style.css"
with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

# 1. Remove the margin-top: -8px; if it exists
css_content = css_content.replace('margin-top: -8px;\n', '')
css_content = css_content.replace('margin-top: -22px;\n', '')

# 2. Add brand-logo styling to ensure clean stacking without overlap
clean_style = """
.brand-logo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  text-decoration: none;
  gap: 2px;
}

.brand-logo img {
  display: block;
  max-height: 45px; /* ensure image doesn't blow up */
}
"""

if '.brand-logo {' not in css_content:
    css_content += clean_style
else:
    # If it exists, let's just append our fixes at the end
    css_content += "\n/* Override */\n" + clean_style

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(css_content)

print("Added clean flex layout to .brand-logo")
