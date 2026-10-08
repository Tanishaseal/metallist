import re

# 1. Update index.html
with open('index.html', 'r', encoding='utf-8') as f:
    index_content = f.read()

# Remove from marquee (two occurrences)
marquee_pattern = re.compile(
    r'\s*<div class="marquee-logo-item">\s*<div class="marquee-logo-wrapper">\s*<img src="assets/img/clients/adani\.png" alt="Adani">\s*</div>\s*<div class="marquee-name">Adani</div>\s*</div>',
    re.IGNORECASE | re.MULTILINE
)
index_content = marquee_pattern.sub('', index_content)

# Remove from Live Projects slider
lp_card_pattern = re.compile(
    r'\s*<div class="lp-card" onclick="window\.location\.href=\'projects\.html\?id=add_8\'">\s*<div class="lp-card-content">\s*<div class="lp-card-logo">\s*<img src="assets/img/clients/adani\.png" alt="Adani">\s*</div>\s*</div>\s*</div>',
    re.IGNORECASE | re.MULTILINE
)
index_content = lp_card_pattern.sub('', index_content)

# Remove one lp-dot
lp_dot_pattern = re.compile(
    r'(<div class="lp-pagination"[^>]*>[\s\S]*?)(\s*<div class="lp-dot"></div>)([\s\S]*?</div>)',
    re.IGNORECASE | re.MULTILINE
)
# Just replace one occurrence of lp-dot
index_content = lp_dot_pattern.sub(r'\1\3', index_content, count=1)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(index_content)
print("Updated index.html")

# 2. Update js/data.js
with open('js/data.js', 'r', encoding='utf-8') as f:
    data_content = f.read()

# Remove the object from data.js
data_pattern = re.compile(
    r'\s*,\s*\{\s*id:\s*\'add_8\'[^}]*client:\s*\'Adani\'[^}]*\}',
    re.IGNORECASE | re.MULTILINE
)
data_content = data_pattern.sub('', data_content)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(data_content)
print("Updated js/data.js")
