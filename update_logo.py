import os
import glob

# 1. Update style.css
css_path = 'css/style.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

# Update header height and logo size, add text class
css = css.replace('height: 84px;', 'min-height: 100px;\\n  padding: 10px 0;')

old_brand_logo = '''
.brand-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  z-index: 1010;
}'''
new_brand_logo = '''
.brand-logo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
  z-index: 1010;
  text-decoration: none;
}'''
css = css.replace(old_brand_logo.strip(), new_brand_logo.strip())

css = css.replace('height: 48px;', 'height: 68px;')
css = css.replace('min-height: 44px;', 'min-height: 60px;')

# Add the brand-logo-text class logic
text_css = '''
.brand-logo-text {
  color: #FFFFFF;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.5px;
  white-space: nowrap;
  font-family: var(--font-body);
}
.site-header.scrolled .brand-logo-text,
.site-header.header-light .brand-logo-text {
  color: #0F172A;
}
'''
if '.brand-logo-text' not in css:
    css += text_css

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(css)

# 2. Update HTML files
html_files = glob.glob('*.html')
for html_file in html_files:
    with open(html_file, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Add text below logo
    target_block = '''<a href="index.html" class="brand-logo" aria-label="Metalist Home">
        <img src="assets/img/logo_dark.png" alt="Metalist Consultants" class="logo-dark">
        <img src="assets/img/logo_white.png" alt="Metalist Consultants" class="logo-light">
      </a>'''
    new_block = '''<a href="index.html" class="brand-logo" aria-label="Metalist Home" style="margin-top: 10px;">
        <img src="assets/img/logo_dark.png" alt="Metalist Consultants" class="logo-dark">
        <img src="assets/img/logo_white.png" alt="Metalist Consultants" class="logo-light">
        <div class="brand-logo-text">Metalist Consultants Private Limited</div>
      </a>'''
    
    html = html.replace(target_block, new_block)
    
    # Update padding-top for fixed header (replace both versions just in case)
    html = html.replace('padding-top: 84px;', 'padding-top: 105px;')
    
    with open(html_file, 'w', encoding='utf-8') as f:
        f.write(html)
        
print("Updated all files successfully.")
