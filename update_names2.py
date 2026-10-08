import re

with open('d:/Projects/cafe/metallist/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

def add_name(content, img_src_part, name):
    pattern = r'(<div class="lp-card-logo">\s*<img src="assets/img/clients/' + img_src_part + r'"[^>]*>\s*</div>)'
    replacement = r'\1\n                        <p class="lp-card-name">' + name + r'</p>'
    return re.sub(pattern, replacement, content)

content = add_name(content, r'suryadev\.png', 'Suryadev Alloys')
content = add_name(content, r'shyam_steel\.png', 'Shyam Steel')
content = add_name(content, r'tata_steel\.png', 'Tata Steel')
content = add_name(content, r'rungta_group\.png', 'Rungta Mines')

with open('d:/Projects/cafe/metallist/index.html', 'w', encoding='utf-8') as f:
    f.write(content)
